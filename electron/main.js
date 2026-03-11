import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  const isDev = !app.isPackaged;
  console.log({ isDev });

  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile("dist/index.html");
  }
}

app.whenReady().then(createWindow);
