import express, { Request, Response } from "express";
import cors from "cors";
import { chromium, Browser, Page } from "patchright";
import path from "path";
import fs from "fs/promises";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/screenshots", express.static(path.join(__dirname, "screenshots")));

// Ensure screenshots directory exists
const screenshotsDir = path.join(__dirname, "screenshots");
fs.mkdir(screenshotsDir, { recursive: true }).catch(console.error);

interface ScreenshotRequest {
  url: string;
}

interface ScreenshotResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

// Browser instance (reuse for performance)
let browser: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browser) {
    browser = await chromium.launch({
      headless: false, // Set to false to see the browser
      channel: "chrome", // Use regular Chrome
    });
  }
  return browser;
}

// Take screenshot endpoint
app.post(
  "/api/screenshot",
  async (
    req: Request<object, object, ScreenshotRequest>,
    res: Response<ScreenshotResponse>,
  ) => {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: "URL is required",
      });
    }

    let page: Page | null = null;

    try {
      // Validate URL
      new URL(url);

      const browserInstance = await getBrowser();
      page = await browserInstance.newPage();

      // Set viewport size
      await page.setViewportSize({ width: 1280, height: 800 });

      // Navigate to URL
      await page.goto(url, {
        waitUntil: "networkidle",
        timeout: 30000,
      });

      // Wait a bit for any animations/lazy loading
      await page.waitForTimeout(1000);

      // Generate unique filename
      const timestamp = Date.now();
      const filename = `screenshot-${timestamp}.png`;
      const filepath = path.join(screenshotsDir, filename);

      // Take screenshot
      await page.screenshot({
        path: filepath,
        fullPage: false, // Only visible viewport
      });

      // Close the page
      await page.close();

      // Return the URL to access the screenshot
      const imageUrl = `http://localhost:${PORT}/screenshots/${filename}`;

      res.json({
        success: true,
        imageUrl,
      });
    } catch (error) {
      if (page) {
        await page.close().catch(console.error);
      }

      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";

      console.error("Screenshot error:", errorMessage);

      res.status(500).json({
        success: false,
        error: errorMessage,
      });
    }
  },
);

// Delete screenshot endpoint
app.delete(
  "/api/screenshot/:filename",
  async (req: Request<{ filename: string }>, res: Response) => {
    const { filename } = req.params;

    try {
      const filepath = path.join(screenshotsDir, filename);

      // Check if file exists
      await fs.access(filepath);

      // Delete the file
      await fs.unlink(filepath);

      res.json({ success: true });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";

      res.status(500).json({
        success: false,
        error: errorMessage,
      });
    }
  },
);

// Health check endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// Cleanup on server shutdown
process.on("SIGINT", async () => {
  console.log("Shutting down server...");
  if (browser) {
    await browser.close();
  }
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("Shutting down server...");
  if (browser) {
    await browser.close();
  }
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
