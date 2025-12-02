import { createFileRoute } from "@tanstack/react-router";
import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import NavigationMenu from "@/components/navigation-menu";

interface ScreenshotData {
  imageUrl: string;
  filename: string;
}

function ScreenshotPage() {
  const [url, setUrl] = useState<string>("");
  const [screenshot, setScreenshot] = useState<ScreenshotData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/screenshot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (data.success && data.imageUrl) {
        // Extract filename from URL
        const filename = data.imageUrl.split("/").pop() || "";
        setScreenshot({ imageUrl: data.imageUrl, filename });
      } else {
        setError(data.error || "Failed to capture screenshot");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to connect to server",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!screenshot) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/screenshot/${screenshot.filename}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (data.success) {
        setScreenshot(null);
        setUrl("");
        setError("");
      } else {
        setError(data.error || "Failed to delete screenshot");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete screenshot",
      );
    }
  };

  return (
    <>
      <NavigationMenu />
      <div className="flex h-full flex-col">
        <div className="flex flex-1 flex-col items-center justify-start gap-6 pt-10">
          <div className="w-full max-w-2xl space-y-6">
            <div className="text-center">
              <h1 className="font-mono text-3xl font-bold">
                URL Screenshot Tool
              </h1>
              <p className="text-muted-foreground mt-2">
                Capture screenshots of any website
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter URL (e.g., https://example.com)"
                  className="bg-background border-input placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 flex-1 rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={loading || !!screenshot}
                  required
                />
                <Button
                  type="submit"
                  disabled={loading || !!screenshot || !url}
                >
                  {loading ? "Capturing..." : "Take Screenshot"}
                </Button>
              </div>
            </form>

            {error && (
              <div className="rounded-md border border-red-500 bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">
                {error}
              </div>
            )}

            {screenshot && (
              <div className="space-y-4">
                <div className="border-border overflow-hidden rounded-lg border">
                  <img
                    src={screenshot.imageUrl}
                    alt="Screenshot"
                    className="h-auto w-full"
                  />
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleDelete} variant="destructive">
                    Delete Screenshot
                  </Button>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center py-8">
                <div className="border-primary h-8 w-8 animate-spin rounded-full border-t-2 border-b-2"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export const Route = createFileRoute("/screenshot")({
  component: ScreenshotPage,
});
