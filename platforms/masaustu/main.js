// Kalbimin Labirenti — masaüstü kabuğu (Windows .exe / Linux / macOS)
// Oyun tek dosyadır (oyun/index.html); ağ gerektirmez. Kayıtlar uygulamanın kendi
// tarayıcı deposunda (localStorage) kalır ve güncellemelerde korunur.
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

app.setName("Kalbimin Labirenti");
function pencere() {
  const w = new BrowserWindow({
    width: 1280, height: 860, minWidth: 360, minHeight: 600,
    backgroundColor: "#0d0b1f", title: "Kalbimin Labirenti", autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  // dış bağlantılar sistem tarayıcısında açılır; oyun penceresi başka sayfaya gitmez
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  w.webContents.on("will-navigate", (e) => e.preventDefault());
  w.webContents.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.key === "F11" || (i.alt && i.key === "Enter"))) { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
  w.loadFile(path.join(__dirname, "oyun", "index.html"));
  if (process.env.KL_TEST) {
    // otomatik test: oyun açıldı mı, hata var mı
    const hatalar = [];
    w.webContents.on("console-message", (ev) => { if (ev.level === "error") hatalar.push(ev.message); });
    w.webContents.on("did-finish-load", () => setTimeout(async () => {
      const r = await w.webContents.executeJavaScript("({baslik: document.title, oyun: !!document.getElementById('mazeGrid'), pixi: !!window.PIXI, ses: !!window.KLZZFX})");
      console.log("KLTEST " + JSON.stringify(Object.assign(r, { hatalar })));
      app.quit();
    }, 2500));
  }
}
app.whenReady().then(pencere);
app.on("window-all-closed", () => app.quit());
