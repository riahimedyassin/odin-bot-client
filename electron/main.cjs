const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

const isDev = !app.isPackaged;
let apiServerProcess = null;

function startApiServer() {
  const apiServerPath = isDev
    ? path.join(__dirname, "../../Analyser/api_server.py")
    : path.join(process.resourcesPath, "api_server", "api_server.exe");

  console.log("Starting API server from:", apiServerPath);

  if (isDev) {
    // In development, run Python directly
    apiServerProcess = spawn("python", [apiServerPath], {
      cwd: path.dirname(apiServerPath),
      stdio: "inherit",
    });
  } else {
    // In production, run the bundled executable
    apiServerProcess = spawn(apiServerPath, [], {
      cwd: path.dirname(apiServerPath),
      stdio: "inherit",
    });
  }

  apiServerProcess.on("error", (err) => {
    console.error("Failed to start API server:", err);
  });

  apiServerProcess.on("exit", (code) => {
    console.log(`API server exited with code ${code}`);
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(() => {
  startApiServer();
  
  // Wait a bit for API server to start before opening window
  setTimeout(createWindow, 2000);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    if (apiServerProcess) {
      apiServerProcess.kill();
    }
    app.quit();
  }
});

app.on("before-quit", () => {
  if (apiServerProcess) {
    apiServerProcess.kill();
  }
});
