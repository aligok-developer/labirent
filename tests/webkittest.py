import time, sys, json
from selenium import webdriver
from selenium.webdriver.webkitgtk.options import Options
import os
URL=os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html"); OUT=os.environ.get("KL_SHOTS","/tmp")+"/webkit"
o=Options()
d=webdriver.WebKitGTK(options=o)
d.set_window_size(1280,900)
d.get(URL); time.sleep(2)
d.execute_script("window.__errs=[];window.addEventListener('error',e=>__errs.push(String(e.message)));")
res={}
d.execute_script("__kl.start(171)"); time.sleep(6)
res['engine']=d.execute_script("const l=document.querySelector('.kl-hd-layer');return l&&l.dataset.engine")
res['floor']=d.execute_script("const f=document.querySelector('#mazeGrid .kl-hd-floor');return f?[f.width,f.height]:null")
for a,b in [(1,0),(1,0),(0,1)]: d.execute_script(f"__kl.move({a},{b})"); time.sleep(1)
res['pos']=d.execute_script("const g=__kl.game;return g&&g.player?[g.player.x,g.player.y]:null")
d.save_screenshot(OUT+"_171.png")
d.execute_script("__kl.start(5)"); time.sleep(4)
d.execute_script("__kl.spray && __kl.spray()"); time.sleep(2.5); d.save_screenshot(OUT+"_s1.png")
d.execute_script("__kl.mini('gems','bulut')"); time.sleep(4); d.save_screenshot(OUT+"_mini.png")
res['errs']=d.execute_script("return __errs")
res['ua']=d.execute_script("return navigator.userAgent")
print(json.dumps(res)); d.quit()
print("WEBKITSONUC", "OK" if (res['engine'] in ('pixi','2d') and res['floor'] and res['pos']!=None and not res['errs']) else "HATA")
