// dist/index.html → www/index.html (Capacitor web klasörü). Önce: python tools/build.py dist
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, "..", "..", "dist", "index.html");
if (!fs.existsSync(src)) { console.error("Önce derle: python tools/build.py dist"); process.exit(1); }
fs.mkdirSync(path.join(__dirname, "www"), { recursive: true });
fs.copyFileSync(src, path.join(__dirname, "www", "index.html"));
console.log("www/index.html hazır (" + fs.statSync(src).size + " bayt)");
