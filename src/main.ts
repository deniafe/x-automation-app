import { app, BrowserWindow } from "electron";
import path from "path";
import { fork, ChildProcess } from "child_process";
import {
  installExtension,
  REACT_DEVELOPER_TOOLS,
} from "electron-devtools-installer";
import { ipcMain } from "electron/main";
import { ipcContext } from "@/ipc/context";
import { IPC_CHANNELS } from "./constants";
import { updateElectronApp, UpdateSourceType } from "update-electron-app";

const inDevelopment = process.env.NODE_ENV === "development";

let serverProcess: ChildProcess | null = null;

/**
 * 🔥 Spawn server.ts as a separate Node.js process
 */
function startServerProcess() {
  const serverPath = inDevelopment
    ? path.join(__dirname, "server.js") // Dev: compiled JS lives in same folder
    : path.join(process.resourcesPath, "server.js"); // Prod: place server.js in /resources

  console.log("Starting server process at:", serverPath);

  serverProcess = fork(serverPath, [], {
    env: { ...process.env },
    stdio: "inherit",
  });

  serverProcess.on("error", (err) => {
    console.error("❌ Server process error:", err);
  });

  serverProcess.on("exit", (code) => {
    console.log("🛑 Server process exited with code:", code);
  });
}

/** Kill the child server cleanly */
function stopServerProcess() {
  if (serverProcess) {
    console.log("🔻 Stopping server process...");
    serverProcess.kill("SIGTERM");
    serverProcess = null;
  }
}

function createWindow() {
  const preload = path.join(__dirname, "preload.js");
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      devTools: inDevelopment,
      contextIsolation: true,
      nodeIntegration: true,
      preload,
    },
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "hidden",
    trafficLightPosition:
      process.platform === "darwin" ? { x: 5, y: 5 } : undefined,
  });

  ipcContext.setMainWindow(mainWindow);

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }
}

async function installExtensions() {
  try {
    const result = await installExtension(REACT_DEVELOPER_TOOLS);
    console.log(`Extensions installed successfully: ${result.name}`);
  } catch {
    console.error("Failed to install extensions");
  }
}

function checkForUpdates() {
  updateElectronApp({
    updateSource: {
      type: UpdateSourceType.ElectronPublicUpdateService,
      repo: "LuanRoger/electron-shadcn",
    },
  });
}

async function setupORPC() {
  const { rpcHandler } = await import("./ipc/handler");

  ipcMain.on(IPC_CHANNELS.START_ORPC_SERVER, (event) => {
    const [serverPort] = event.ports;

    serverPort.start();
    rpcHandler.upgrade(serverPort);
  });
}

/** APP LIFECYCLE */
app
  .whenReady()
  .then(startServerProcess)
  .then(createWindow)
  .then(installExtensions)
  .then(checkForUpdates)
  .then(setupORPC);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    stopServerProcess(); // Kill server
    app.quit();
  }
});

app.on("before-quit", () => {
  stopServerProcess();
});

app.on("quit", () => {
  stopServerProcess();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Handle Ctrl+C when running locally
process.on("SIGINT", () => {
  stopServerProcess();
  process.exit();
});

// Handle kill signals
process.on("SIGTERM", () => {
  stopServerProcess();
  process.exit();
});
