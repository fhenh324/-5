const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
function create() {
  const w = new BrowserWindow({ width: 1100, height: 800, backgroundColor: "#000000", autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, webSecurity: false } });
  w.loadFile(path.join(__dirname, "www", "index.html"));
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
