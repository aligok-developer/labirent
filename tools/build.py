import re, os, sys, json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'src')
OUT=sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'dist')
os.makedirs(OUT,exist_ok=True)
# İngilizce sözlük (Faz H2): levels/dil_en.json → sozluk {türkçe: ingilizce}
def dil_sozluk():
    p=os.path.join(ROOT,'levels','dil_en.json')
    if not os.path.exists(p): return {}
    return json.load(open(p, encoding='utf-8')).get('sozluk', {})
DIL_SOZLUK_JS = 'var DIL_SOZLUK = ' + json.dumps(dil_sozluk(), ensure_ascii=False) + ';\n'
assert '</script' not in DIL_SOZLUK_JS
syms = open(SRC+'/semboller.svg', encoding='utf-8').read().split('\n%%SEP%%\n')
helpers = open(SRC+'/yardimcilar.js', encoding='utf-8').read()
# core from maze_v3.js minus startMazeLevel
core = open(SRC+'/maze_v3.js', encoding='utf-8').read()
a = core.index("      function startMazeLevel(level) {"); b = core.index("      // ===== İpucu: sıradaki hedefe")
core = core[:a] + core[b:]
core = core.replace("mazeWorldTimerId = window.setInterval(mazeWorldTick, 100);", "mazeWorldTimerId = window.setInterval(gameTick, 100);")
assert "setInterval(gameTick" in core
# css: v3 maze css (has v2 + obstacles) + theme maze section
v3css = open(SRC+'/maze_v3.css', encoding='utf-8').read()
theme = open(SRC+'/theme.css', encoding='utf-8').read()
t0 = theme.index("    /* --- Labirent ekranı --- */"); t1 = theme.index("  </style>")
theme_maze = "  <style id=\"kl-theme\">\n" + theme[t0:t1] + "  </style>\n"
base = open(SRC+'/sa_base.css', encoding='utf-8').read()
extra_css = """  <style id="kl-final">
    #screenGame .maze-shell { width:100%; }
    #mazeGrid .maze-cell.is-goal { z-index:1; }
    .maze-stat strong { min-width:0; overflow:hidden; text-overflow:ellipsis; }
    #mazeGrid .maze-heart-marker { clip-path:polygon(50% 94%,8% 50%,5% 31%,13% 14%,30% 8%,50% 27%,70% 8%,87% 14%,95% 31%,92% 50%); }
    #mazeGrid .maze-cell.is-floor.obj-water { border-radius:28%; background:radial-gradient(ellipse at 35% 30%,rgba(255,255,255,.55) 0 8%,transparent 9%),linear-gradient(160deg,#5fd0ff,#2a96e0 55%,#1f64b4); box-shadow:inset 0 0 0 3px rgba(20,40,110,.9),inset 0 4px 10px rgba(0,20,60,.45),0 0 16px rgba(43,182,255,.5); }
    #mazeGrid .maze-cell.is-floor.obj-ice { background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.6) 42%,transparent 52%) 0 0 / 260% 260%,linear-gradient(150deg,#e0f6ff,#a6dcf5 55%,#7cbde3); box-shadow:inset 0 0 0 1px rgba(255,255,255,.75),inset 0 -4px 6px rgba(40,100,150,.3),0 0 10px rgba(143,230,255,.3); animation:maze-ice-shine 3.4s linear infinite; }
    #mazeGrid .maze-cell.is-floor.obj-fire { background:radial-gradient(circle at 50% 70%,rgba(255,110,40,.8),rgba(160,30,20,.5) 55%,transparent 78%),linear-gradient(160deg,#3a1720,#22122a); }
    #mazeGrid .maze-cell.is-floor.obj-ash { background:radial-gradient(circle at 50% 55%,rgba(120,120,140,.45) 0 28%,rgba(90,90,110,.2) 45%,transparent 65%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-portal { background:radial-gradient(circle,rgba(190,120,255,.6),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-gate.is-open { background:linear-gradient(160deg,#1f2550,#191e43); box-shadow:inset 0 0 0 3px rgba(255,211,77,.45),inset 0 0 14px rgba(255,211,77,.2); }
    #mazeGrid .maze-cell.is-floor.is-goal { background:radial-gradient(circle,rgba(255,120,170,.75),rgba(255,80,140,.25) 45%,transparent 72%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-bucket { background:radial-gradient(circle,rgba(43,182,255,.3),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-hplate { background:radial-gradient(circle,rgba(255,110,170,.3),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-hgate { background:linear-gradient(160deg,#3a1636,#2a0f2a); }
    #mazeGrid .maze-cell.is-floor.obj-iceblock { background:linear-gradient(160deg,#1a3552,#142a44); }
    #mazeGrid .maze-cell.is-floor.obj-guitar { background:radial-gradient(circle,rgba(255,60,80,.3),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-dye { background:radial-gradient(circle,rgba(60,160,255,.35),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-portalout { background:radial-gradient(circle,rgba(170,110,255,.25),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-plate { background:radial-gradient(circle,rgba(170,110,255,.35),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-tgate { background:linear-gradient(160deg,#2a1d55,#1d1645); }
    #mazeGrid .maze-cell.is-floor.obj-crystal { background:radial-gradient(circle,rgba(160,240,255,.3),transparent 70%),linear-gradient(160deg,#1f2550,#191e43); }
    #mazeGrid .maze-cell.is-floor.obj-vent { background:radial-gradient(circle,rgba(255,120,40,.12),transparent 70%),linear-gradient(160deg,#262a40,#1b1e30); }
    @media (max-width:640px) {
      .maze-board-wrap { padding:8px; gap:8px; } .game-top { margin-bottom:6px; }
      .maze-hud { gap:4px; padding:7px 6px; }
      .maze-stat { min-width:0; padding:5px 2px; }
      .maze-stat strong { max-width:100%; font-size:12px; letter-spacing:-.01em; }
      .maze-stat:nth-child(3) strong { font-size:15px; }
      .maze-stat span { font-size:10px; line-height:1.1; max-width:100%; white-space:normal; overflow-wrap:anywhere; text-align:center; }
    }
  </style>
"""
# Yazı tipleri (L18.2d): Baloo 2 (Ek Type) ve Bangers (Vernon Adams), ikisi de SIL OFL 1.1; Türkçe harflerle alt küme woff2,
# base64 gömülür (çevrimdışı çalışır). Lisans metinleri src/vendor/fontlar/*_ofl.txt.
import base64 as _b64
def _font(ad, dosya, agirlik):
    v = _b64.b64encode(open(os.path.join(SRC, 'vendor', 'fontlar', dosya), 'rb').read()).decode()
    return '@font-face{font-family:"%s";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:%s;font-style:normal;font-display:swap}' % (ad, v, agirlik)
font_css = ('  <style id="kl-font">/*! Baloo 2: Copyright 2019 The Baloo 2 Project Authors, SIL OFL 1.1 · Bangers: Copyright 2010 The Bangers Project Authors, SIL OFL 1.1 */'
            + _font('KL Baloo', 'baloo800.woff2', 800) + _font('KL Baloo', 'baloo600.woff2', 600) + _font('KL Bangers', 'bangers.woff2', 400) + '</style>\n')
head = """<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#10131d">
  <title>Labirent</title>
  <meta name="kl-surum" content="%%KL_SURUM%%">
  <link rel="preconnect" href="https://labirent-relay.betteraligok.workers.dev" crossorigin>
  <meta name="description" content="İki kahramanlı bulmaca-labirent oyunu: güneş ve bulut birlikte yıldızları birleştirir. 200 bölüm, etkileşimli hikâye kitabı, online ya da aynı cihazda birlikte oyna. Ücretsiz, tarayıcıda çalışır.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Labirent">
  <meta property="og:description" content="İki kahramanlı bulmaca-labirent: 200 bölüm, etkileşimli Yıldız Atlası kitabı, online birlikte oyna.">
  <meta property="og:locale" content="tr_TR">
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 29c-3-3-13-9.5-13-17.5C3 7 6.5 3.5 10.5 3.5c2.6 0 4.4 1.5 5.5 3.4 1.1-1.9 2.9-3.4 5.5-3.4 4 0 7.5 3.5 7.5 8 0 8-10 14.5-13 17.5Z' fill='%23ff4f8b'/%3E%3C/svg%3E">
""" + base + v3css + theme_maze + extra_css + font_css + "</head>\n"
syms.append(open(SRC+'/gunes_syms.svg', encoding='utf-8').read())
body = open(SRC+'/sa_body.html', encoding='utf-8').read().replace("%%SYMBOLS%%", "\n".join(syms))
apphead = open(SRC+'/sa_app_head.js', encoding='utf-8').read().replace("%%ORIGINAL_HELPERS%%", helpers)
tail = open(SRC+'/sa_app_tail.js', encoding='utf-8').read()
tail = tail.replace('%%SKIN_EDITOR%%', open(SRC+'/sa_skin_gen.js', encoding='utf-8').read() + open(SRC+'/sa_skin.js', encoding='utf-8').read())
tail = tail.replace('%%MAPART%%', open(SRC+'/sa_mapart.js', encoding='utf-8').read())
tail = tail.replace('%%ONLINE%%', open(SRC+'/sa_online.js', encoding='utf-8').read())
tail = tail.replace('%%GLOBAL%%', open(SRC+'/sa_global.js', encoding='utf-8').read() + open(SRC+'/sa_scroll.js', encoding='utf-8').read() + (open(SRC+'/sa_adventure.js', encoding='utf-8').read() + open(SRC+'/sa_mini.js', encoding='utf-8').read() + open(SRC+'/sa_anim.js', encoding='utf-8').read() + open(SRC+'/sa_music.js', encoding='utf-8').read() + open(SRC+'/sa_hero.js', encoding='utf-8').read() + open(SRC+'/sa_arena.js', encoding='utf-8').read() + open(SRC+'/sa_hint.js', encoding='utf-8').read() + open(SRC+'/sa_story.js', encoding='utf-8').read() + open(SRC+'/sa_durak.js', encoding='utf-8').read() + open(SRC+'/sa_sinema.js', encoding='utf-8').read() + open(SRC+'/sa_erisim.js', encoding='utf-8').read() + open(SRC+'/sa_stil.js', encoding='utf-8').read() + open(SRC+'/sa_hd.js', encoding='utf-8').read() + open(SRC+'/sa_tepki.js', encoding='utf-8').read() + open(SRC+'/sa_ani.js', encoding='utf-8').read() + open(SRC+'/sa_sahne.js', encoding='utf-8').read() + open(SRC+'/sa_diyalog.js', encoding='utf-8').read() + open(SRC+'/sa_hikaye_200.js', encoding='utf-8').read() + open(SRC+'/sa_sayfa.js', encoding='utf-8').read() + open(SRC+'/sa_aygit.js', encoding='utf-8').read() + open(SRC+'/sa_genel.js', encoding='utf-8').read() + open(SRC+'/sa_hiz.js', encoding='utf-8').read() + open(SRC+'/sa_olcum.js', encoding='utf-8').read() + DIL_SOZLUK_JS + open(SRC+'/sa_dil.js', encoding='utf-8').read()).replace('%%ADVLEVELS%%', __import__('json').dumps({k: {kk: v[kk] for kk in ('name', 'intro', 't', 'map', 'macro', 'hs') if kk in v} for k, v in __import__('json').load(open(os.path.join(ROOT,'levels','levels.json'), encoding='utf-8')).items()}, ensure_ascii=False)))
pixi = open(SRC+'/vendor/pixi.min.js', encoding='utf-8').read()
assert '</script' not in pixi
zzfx = open(SRC+'/vendor/zzfxm.js', encoding='utf-8').read()
assert '</script' not in zzfx
full = head + body + '  <script>' + pixi + '</script>\n  <script>' + zzfx + '</script>\n' + apphead + core + tail
hook = '      window.__kl = { get game() { return mazeGame; }, start: function (l) { startMazeLevel(l); }, store: store, setMode: setMode, use: function (i) { heroUse(i); }, move: function (dx, dy) { moveMazePlayer(dx, dy); }, solo: function (n) { playGuitarSolo(n); }, coop: function (l, seed) { startCoop(l, { seed: seed }); }, online: function () { return online; }, coopNext: function (l, r) { coopNext(l, r); }, mini: function (id, who) { miniStart(id, who); }, objSvg: function (type, obj) { return mazeObjSvg(type, obj); }, gameplayStandards: GAMEPLAY_STANDARDS, inspectStage: function (l, seed, mode, isCoop) { var m = MODES.indexOf(mode) >= 0 ? mode : store.mode, wasCoop = coopActive; coopActive = Boolean(isCoop); try { var d = getMazeModeLevel(l, m), r = generateQualityStage(d, { x: 1, y: 1 }, l, m, [], seed, GAMEPLAY_STANDARDS.qualityAttempts); return r && { quality: r.plan.quality, attempts: r.attempts, size: d.size, signature: r.grid.map(function (row) { return row.join(\"\"); }).join(\"|\") + \"#\" + Object.keys(r.plan.objects).sort().map(function (k) { return k + \":\" + r.plan.objects[k].type; }).join(\";\") }; } finally { coopActive = wasCoop; } } };\n'
assert hook in full
test_hook = hook.replace('objSvg: function (type, obj) { return mazeObjSvg(type, obj); }, gameplayStandards:', 'objSvg: function (type, obj) { return mazeObjSvg(type, obj); }, pets: { kittens: mazeKittenTick, dog: mazeDogTick }, heroBuf: function (type, face, char) { var L = hdLook(), c0 = L.char, m0 = L.mode; L.mode = "hd"; if (char) L.char = char; try { var a = JSON.parse(JSON.stringify(hdState(type))); a.dirY = 0; a.face = face; a.moving = true; a.hold = true; a.walkAmt = 0; a.blink = 0; a.blinkT = 9; a.turnK = 0; a.sq = 0; a.cheer = 0; a.live = false; a.lookX = 0; var b = hdDrawHeroBuf({ h: { type: type }, a: a, look: hdHeroLook(type), light: HD_DEF[type].light, cell: 48 }, 1, 1000); return b.c.toDataURL(); } finally { L.char = c0; L.mode = m0; } }, finish: function (ok, why) { finishMazeLevel(ok, why); }, adv: function (l) { advStart(l); }, enemies: { tick: mazeWorldExtraTick, nextStep: mazeShadowNextStep, tuning: getMazeTuning }, verifyPhysics: function (grid, start, goal, objects, duo, mode) { return verifyMazePhysics(grid, start, goal, objects, Boolean(duo), getMazeTuning(mode || "easy"), null); }, inspectPlan: function (grid, start, goal, level, mode) { return planMazeStage(grid, start, goal, level || 3, mode || "easy"); }, gameplayStandards:')
assert test_hook != hook
test_hook = test_hook.replace('store: store, setMode:', 'store: store, setAllLevelsOpen: function (value) { ALL_LEVELS_OPEN = Boolean(value); }, levels: function () { renderLevelsInner.scrolled = false; goLevels(); }, setMode:')
test_full = full.replace(hook, test_hook)
test_full = test_full.replace('var ALL_LEVELS_OPEN = false;', 'var ALL_LEVELS_OPEN = true;', 1)
assert 'var ALL_LEVELS_OPEN = false;' not in test_full
# Küçültme (L15): uygulama betiği ve stiller esbuild ile küçültülür (sürüm package.json'da sabit, CI ile aynı çıktı).
# PixiJS zaten küçük. KL_KUCULTME=0 ile kapatılabilir (hata ayıklama).
import subprocess, shutil
def _esbuild():
    yol = os.path.join(ROOT, 'node_modules', '.bin', 'esbuild.cmd' if os.name == 'nt' else 'esbuild')
    if not os.path.exists(yol):
        sys.exit("esbuild yok: depo kökünde 'npm ci' çalıştır")
    return yol
def kucult(kod, loader):
    r = subprocess.run([_esbuild(), '--loader=' + loader, '--minify', '--charset=utf8', '--legal-comments=inline', '--log-level=error'],
                       input=kod.encode('utf-8'), capture_output=True)
    if r.returncode: sys.exit('esbuild hatası (' + loader + '):\n' + r.stderr.decode('utf-8', 'replace'))
    return r.stdout.decode('utf-8').strip()
def kucult_html(html):
    if os.environ.get('KL_KUCULTME') == '0': return html
    def js(m):
        kod = m.group(1)
        if kod is pixi or kod.startswith(pixi[:200]): return m.group(0)
        out = kucult(kod, 'js'); assert '</script' not in out
        return '<script>' + out + '</script>'
    def css(m):
        out = kucult(m.group(2), 'css'); assert '</style' not in out
        return m.group(1) + out + '</style>'
    html = re.sub(r'<script>(.*?)</script>', js, html, flags=re.S)
    i = html.index('</head>')
    return re.sub(r'(<style id="[^"]+">)(.*?)</style>', css, html[:i], flags=re.S) + html[i:]
son = kucult_html(full.replace(hook,''))
# Sürüm (L15): yayın sayfasının içerik özeti; sayfadaki meta etikete ve sw.js'e yazılır (aynı kaynak = aynı sürüm).
import hashlib
KL_SURUM = hashlib.sha256(son.encode('utf-8')).hexdigest()[:12]
son = son.replace('%%KL_SURUM%%', KL_SURUM)
assert 'window.__kl={' not in son.replace(' ','')
test_path=os.path.join(OUT,'_kl_test.html')
if os.path.basename(os.path.normpath(OUT)).lower() == 'docs':
    if os.path.exists(test_path): os.remove(test_path)
else:
    open(test_path,'w',encoding='utf-8').write(kucult_html(test_full).replace('%%KL_SURUM%%', KL_SURUM))
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(son)
sw = open(SRC+'/sw.js', encoding='utf-8').read().replace('%%KL_SURUM%%', KL_SURUM)
assert KL_SURUM in sw
open(os.path.join(OUT,'sw.js'),'w',encoding='utf-8').write(sw)
print("built", len(full), "->", len(son), "surum", KL_SURUM)
