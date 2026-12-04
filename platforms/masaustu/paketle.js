// Kullanım: node paketle.js win32|linux|darwin
// Önce oyunu derler (tools/build.py), sonra Electron ile paketler. Çıktı: platforms/masaustu/cikti/
const { execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const platform = process.argv[2] || "win32";
const kok = path.resolve(__dirname, "..", "..");
const oyun = path.join(__dirname, "oyun");
fs.mkdirSync(oyun, { recursive: true });
execFileSync("python3", [path.join(kok, "tools", "build.py"), oyun], { stdio: "inherit" });
fs.rmSync(path.join(oyun, "_kl_test.html"), { force: true });
(async () => {
  const { packager } = require("@electron/packager");
  const yollar = await packager({
    dir: __dirname, out: path.join(__dirname, "cikti"), platform, arch: "x64", overwrite: true, asar: true,
    name: "Kalbimin Labirenti", executableName: "KalbiminLabirenti", appCopyright: "Kalbimin Labirenti",
    ignore: [/^\/cikti/, /^\/paketle\.js$/, /^\/node_modules\/(?!$)/]
  });
  console.log("Paket hazır:", yollar.join(", "));
})().catch((e) => { console.error(e); process.exit(1); });
