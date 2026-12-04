      // ===== Bölüm haritası: her dünyaya kendi kıvrımlı yolu ve temasına uygun dekor =====
      // x: 0..1 genişlik oranı; y verilmezse eşit aralık
      var MAP_SHAPES = {
        temple: { x: [.5, .72, .8, .62, .34, .2, .36, .64, .78, .52] },
        crystal: { x: [.28, .72, .3, .74, .3, .72, .28, .7, .34, .56] },
        duo: { x: [.5, .26, .2, .38, .64, .8, .74, .5, .28, .48] },
        rock: { x: [.22, .46, .78, .8, .5, .2, .22, .52, .8, .6] },
        ankara: { x: [.5, .76, .8, .6, .34, .2, .28, .52, .74, .5] },
        ice: { x: [.5, .72, .78, .56, .3, .22, .42, .7, .62, .4] },
        forest: { x: [.34, .22, .38, .64, .78, .6, .34, .26, .52, .72] },
        portal: { x: [.5, .76, .82, .7, .5, .3, .2, .3, .52, .62], y: [0, .1, .22, .34, .42, .46, .56, .7, .84, 1] },
        chaos: { x: [.24, .76, .36, .8, .28, .7, .2, .66, .4, .76], y: [0, .08, .22, .3, .45, .52, .66, .74, .9, 1] },
        heart: { x: [.5, .7, .84, .8, .64, .5, .36, .2, .16, .3], y: [.1, 0, .12, .34, .6, .86, .6, .34, .12, 0] },
        palace: { x: [.5, .72, .5, .28, .5, .72, .5, .28, .5, .5] },
        station: { x: [.5, .28, .5, .72, .5, .28, .5, .72, .5, .5] },
        garden: { x: [.5, .72, .5, .28, .5, .72, .5, .28, .5, .5] },
        wind: { x: [.5, .25, .5, .75, .5, .25, .5, .75, .5, .5] },
        mine: { x: [.5, .3, .25, .45, .7, .78, .6, .35, .45, .65] },
        clock: { x: [.5, .7, .78, .62, .38, .22, .3, .5, .7, .5] },
        factory: { x: [.5, .72, .8, .6, .35, .2, .3, .55, .75, .5] },
        glacier: { x: [.5, .3, .2, .34, .6, .8, .7, .45, .3, .55] },
        mirror: { x: [.5, .76, .5, .24, .5, .76, .5, .24, .4, .6] },
        workshop: { x: [.5, .24, .24, .5, .76, .76, .5, .24, .36, .66], y: [0, .08, .26, .3, .38, .56, .62, .72, .9, 1] }
      };
      // Dekor çizimleri (viewBox 0 0 100 100)
      var ANK_FLAG = '<rect x="62" y="10" width="2" height="26" fill="#ddd"/><rect x="64" y="10" width="22" height="14" fill="#e30a17"/><circle cx="72" cy="17" r="4.4" fill="#fff"/><circle cx="73.6" cy="17" r="3.5" fill="#e30a17"/><path d="M78.6 14.8l.9 1.5 1.7-.3-1.1 1.4.8 1.5-1.6-.6-1.2 1.3.1-1.7-1.6-.6 1.7-.3z" fill="#fff"/>';
      var MAP_ART = {
        palace: [
          '<g><path d="M14 90V46l12-14 12 14v44ZM62 90V46l12-14 12 14v44Z" fill="#ffc7d9" stroke="#7a2a4a" stroke-width="2.5"/><path d="M34 90V36l16-22 16 22v54Z" fill="#ffd9e6" stroke="#7a2a4a" stroke-width="2.5"/><path d="M44 90V72a6 6 0 0 1 12 0v18Z" fill="#7a2a4a"/><path d="M50 8v8" stroke="#ffd36a" stroke-width="3"/><path d="M50 6l10 3-10 3Z" fill="#ff5a8a"/></g>',
          '<g><path d="M50 84C20 64 14 44 26 32c9-9 20-5 24 5 4-10 15-14 24-5 12 12 6 32-24 52Z" fill="#ff5a8a" stroke="#7a2a4a" stroke-width="3"/><path d="M34 40c3-4 8-5 11-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>',
          '<g><path d="M20 70l8-34 14 16 8-22 8 22 14-16 8 34Z" fill="#ffd36a" stroke="#8a5a10" stroke-width="3"/><circle cx="28" cy="34" r="4" fill="#ff5a8a"/><circle cx="50" cy="26" r="4" fill="#9adcff"/><circle cx="72" cy="34" r="4" fill="#ff5a8a"/><rect x="20" y="70" width="60" height="8" rx="2" fill="#e0b040" stroke="#8a5a10" stroke-width="2"/></g>',
          '<g fill="#ffd36a"><path d="M50 14l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/><path d="M24 58l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5Z" opacity=".8"/><path d="M76 62l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5Z" opacity=".8"/></g>'
        ],
        station: [
          '<g><circle cx="50" cy="50" r="22" fill="#4a5378" stroke="#cfe0ff" stroke-width="3"/><ellipse cx="50" cy="50" rx="40" ry="10" fill="none" stroke="#ffd36a" stroke-width="3" transform="rotate(-20 50 50)"/><circle cx="42" cy="44" r="5" fill="#cfe0ff" opacity=".6"/></g>',
          '<g><rect x="8" y="44" width="84" height="18" rx="6" fill="#2a2f45" stroke="#7a86b8" stroke-width="2"/><path d="M20 47l7 6-7 6M40 47l7 6-7 6M60 47l7 6-7 6M80 47l7 6-7 6" fill="none" stroke="#ffd36a" stroke-width="3" stroke-linecap="round"/></g>',
          '<g fill="#fff"><path d="M50 14l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/><path d="M22 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" opacity=".8"/><path d="M78 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" opacity=".7"/></g>',
          '<g><path d="M30 86l10-40h20l10 40Z" fill="#4a5378" stroke="#cfe0ff" stroke-width="2"/><path d="M50 46V18" stroke="#cfe0ff" stroke-width="3"/><circle cx="50" cy="16" r="5" fill="#ff5a6a"/><rect x="42" y="60" width="16" height="12" rx="2" fill="#ffd36a"/></g>'
        ],
        garden: [
          '<g><path d="M50 92V44" stroke="#2a6a1a" stroke-width="4"/><circle cx="50" cy="34" r="16" fill="#ff8ab0" stroke="#7a2a4a" stroke-width="2"/><circle cx="50" cy="34" r="6" fill="#ffe27a"/><path d="M50 70c-14-2-20-12-20-18 10 0 18 6 20 18ZM50 62c12-2 18-10 18-16-9 0-16 5-18 16Z" fill="#7ad85a" stroke="#2a6a1a" stroke-width="2"/></g>',
          '<g fill="none" stroke-linecap="round"><path d="M8 80C26 40 50 90 70 50S92 30 94 20" stroke="#3f8a2a" stroke-width="7"/><path d="M8 80C26 40 50 90 70 50S92 30 94 20" stroke="#7ad85a" stroke-width="2.5"/></g>',
          '<g><path d="M14 88c4-24 18-36 36-38 18 2 32 14 36 38Z" fill="#3f6a2a" stroke="#1d3512" stroke-width="3"/><path d="M24 70l-8-4 9 0ZM76 70l8-4-9 0ZM40 56l-4-9 6 6ZM60 56l4-9-6 6Z" fill="#e8dcb0"/><circle cx="36" cy="74" r="3.5" fill="#c23a5a"/><circle cx="62" cy="70" r="3.5" fill="#c23a5a"/></g>',
          '<g><ellipse cx="50" cy="80" rx="30" ry="10" fill="#5a3a22" stroke="#2a1a0a" stroke-width="2"/><path d="M50 78V54" stroke="#4aa83a" stroke-width="4" stroke-linecap="round"/><path d="M52 58c6-8 16-6 18-4-4 6-12 8-18 4Z" fill="#7ad85a"/><circle cx="72" cy="30" r="4" fill="#9adcff"/><circle cx="64" cy="22" r="3" fill="#9adcff"/></g>'
        ],
        wind: [
          '<g><rect x="46" y="40" width="8" height="52" fill="#d8d4ea" stroke="#3a3350" stroke-width="2"/><g transform="translate(50 36)"><path d="M0 0C-6-18 0-30 8-30S6-12 0 0ZM0 0C18-6 30 0 30 8S12 6 0 0ZM0 0C6 18 0 30-8 30S-6 12 0 0ZM0 0C-18 6-30 0-30-8S-12-6 0 0Z" fill="#f5f0ff" stroke="#3a3350" stroke-width="2"/><circle r="4" fill="#3a3350"/></g></g>',
          '<g fill="none" stroke="#cfeeff" stroke-width="5" stroke-linecap="round"><path d="M10 40h50c10 0 14-14 4-16"/><path d="M10 56h66c10 0 14 14 4 16"/><path d="M20 72h30"/></g>',
          '<g><path d="M10 86c10-26 30-40 40-40s30 14 40 40Z" fill="#6fbf6a" stroke="#2a5a28" stroke-width="3"/><path d="M50 46V20" stroke="#2a5a28" stroke-width="3"/><path d="M50 22l18 6-18 6" fill="#ff5a6a"/></g>',
          '<g><ellipse cx="40" cy="40" rx="22" ry="12" fill="#f5f0ff"/><ellipse cx="58" cy="36" rx="18" ry="14" fill="#f5f0ff"/><ellipse cx="54" cy="62" rx="26" ry="12" fill="#e8f4ff"/></g>'
        ],
        mine: [
          '<g><path d="M22 30h22v40H22a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10Z" fill="#ff5a6a" stroke="#4a1a20" stroke-width="3"/><path d="M78 30H56v40h22a10 10 0 0 0 10-10V40a10 10 0 0 0-10-10Z" fill="#2bb6ff" stroke="#0a2a4a" stroke-width="3"/><rect x="44" y="30" width="12" height="40" fill="#d8d4ea" stroke="#3a3350" stroke-width="3"/></g>',
          '<g><path d="M20 84 36 40h28l16 44Z" fill="#3e3026" stroke="#1a120c" stroke-width="3"/><path d="M36 40c0-14 28-14 28 0" fill="none" stroke="#c98a4a" stroke-width="6"/><circle cx="50" cy="70" r="8" fill="#ffd34d"/></g>',
          '<g><rect x="18" y="54" width="64" height="24" rx="4" fill="#6c7896" stroke="#1d2233" stroke-width="3"/><circle cx="30" cy="82" r="7" fill="#2a3044" stroke="#9aa4bf" stroke-width="2"/><circle cx="70" cy="82" r="7" fill="#2a3044" stroke="#9aa4bf" stroke-width="2"/><path d="M26 54l8-14h12l-4 14M50 54l6-16h12l2 16" fill="#c98a4a" stroke="#5a3a10" stroke-width="2"/></g>',
          '<g><path d="M30 80 50 20l20 60Z" fill="#9aa4bf" stroke="#2a3044" stroke-width="3"/><path d="M40 50h20M36 64h28" stroke="#2a3044" stroke-width="3"/><circle cx="50" cy="16" r="6" fill="#ffd34d"/></g>'
        ],
        clock: [
          '<g><circle cx="50" cy="50" r="36" fill="#f5e6c8" stroke="#6a4e34" stroke-width="6"/><g stroke="#6a4e34" stroke-width="4" stroke-linecap="round"><path d="M50 20v6M50 74v6M20 50h6M74 50h6"/></g><path d="M50 50V30M50 50l14 8" stroke="#2a1d14" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#ff5a6a"/></g>',
          '<g><rect x="34" y="20" width="32" height="70" rx="4" fill="#8a6a48" stroke="#4a3524" stroke-width="3"/><path d="M30 22 50 6 70 22Z" fill="#6a4e34" stroke="#4a3524" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="40" r="11" fill="#f5e6c8" stroke="#4a3524" stroke-width="3"/><path d="M50 40v-7M50 40l5 3" stroke="#2a1d14" stroke-width="2.4" stroke-linecap="round"/><rect x="44" y="64" width="12" height="26" rx="6" fill="#4a3524"/></g>',
          '<g><path d="M30 14h40M30 86h40" stroke="#6a4e34" stroke-width="6" stroke-linecap="round"/><path d="M34 16c0 22 30 22 30 34S34 62 34 84M66 16c0 22-30 22-30 34s30 12 30 34" fill="#f5e6c8" stroke="#6a4e34" stroke-width="3"/><path d="M42 74h16l-8-10Z" fill="#ffd34d"/></g>',
          '<g><circle cx="38" cy="58" r="22" fill="#c8a04a" stroke="#5a3a10" stroke-width="3"/><circle cx="38" cy="58" r="7" fill="#5a3a10"/><circle cx="70" cy="34" r="14" fill="#b08a3a" stroke="#5a3a10" stroke-width="3"/><circle cx="70" cy="34" r="5" fill="#5a3a10"/></g>'
        ],
        factory: [
          '<g><ellipse cx="50" cy="50" rx="30" ry="36" fill="#1a1440" stroke="#2bb6ff" stroke-width="5"/><ellipse cx="50" cy="50" rx="18" ry="24" fill="#2bb6ff" opacity=".5"/><path d="M50 22c14 0 22 12 18 24s-16 16-24 10-6-18 4-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>',
          '<g><ellipse cx="50" cy="50" rx="30" ry="36" fill="#1a1440" stroke="#ff8a2a" stroke-width="5"/><ellipse cx="50" cy="50" rx="18" ry="24" fill="#ff8a2a" opacity=".5"/><path d="M50 22c14 0 22 12 18 24s-16 16-24 10-6-18 4-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>',
          '<g><rect x="14" y="40" width="72" height="50" rx="4" fill="#4a4458" stroke="#20202c" stroke-width="3"/><path d="M14 40l18-16v16l18-16v16l18-16v16" fill="#5a5470" stroke="#20202c" stroke-width="3" stroke-linejoin="round"/><rect x="70" y="10" width="10" height="30" fill="#5a5470" stroke="#20202c" stroke-width="3"/><circle cx="76" cy="6" r="5" fill="#cfc8e8" opacity=".6"/><rect x="24" y="56" width="14" height="12" fill="#ffd34d"/><rect x="46" y="56" width="14" height="12" fill="#ffd34d"/></g>',
          '<g><rect x="20" y="20" width="60" height="60" rx="8" fill="#20202c" stroke="#f5c542" stroke-width="4"/><path d="M34 66V40h16l-8 10h16l-14 16" fill="none" stroke="#f5c542" stroke-width="5" stroke-linejoin="round"/></g>'
        ],
        glacier: [
          '<g><path d="M10 90 34 30 48 56 62 22 90 90Z" fill="#cfefff" stroke="#3c6f99" stroke-width="3" stroke-linejoin="round"/><path d="M34 30 40 44 30 50ZM62 22 70 40 58 44Z" fill="#fff"/></g>',
          '<g><rect x="36" y="14" width="28" height="18" rx="3" fill="#9fd6f2" stroke="#2a6f9a" stroke-width="3"/><path d="M40 32 30 82a8 8 0 0 0 8 8h24a8 8 0 0 0 8-8L60 32Z" fill="#dff5ff" stroke="#2a6f9a" stroke-width="3"/><path d="M33 66h34l3 14a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z" fill="#7fd8ff"/><circle cx="44" cy="74" r="3" fill="#fff"/><circle cx="55" cy="70" r="2" fill="#fff"/></g>',
          '<g stroke="#e8f8ff" stroke-width="5" stroke-linecap="round"><path d="M50 12v76M17 31l66 38M17 69l66-38"/><path d="M50 12l-8 8M50 12l8 8M50 88l-8-8M50 88l8-8" stroke-width="4"/></g>',
          '<g><rect x="22" y="30" width="56" height="54" rx="6" fill="#bfeaff" stroke="#2a6f9a" stroke-width="3"/><rect x="22" y="30" width="56" height="14" rx="5" fill="#e8f8ff"/><path d="M32 56l12 12M58 50l12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>'
        ],
        mirror: [
          '<g><ellipse cx="50" cy="52" rx="26" ry="36" fill="#2f2766" stroke="#c9b6ff" stroke-width="4"/><ellipse cx="50" cy="52" rx="19" ry="29" fill="#7fd8ff" opacity=".35"/><path d="M38 32l10-6M36 44l18-12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="40" y="86" width="20" height="8" rx="3" fill="#c9b6ff"/></g>',
          '<g><path d="M50 10 70 40 50 90 30 40Z" fill="#b8a6ff" stroke="#2f2766" stroke-width="3"/><path d="M50 10v80M30 40h40" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M8 56h22M70 40l24-10M70 46l24 6M70 52l22 18" stroke="#ff6a6a" stroke-width="3" opacity=".8"/><path d="M70 46l24 6" stroke="#ffd34d" stroke-width="3"/><path d="M70 52l22 18" stroke="#7fd8ff" stroke-width="3"/></g>',
          '<g><rect x="22" y="20" width="56" height="70" rx="28" fill="#4c3f91" stroke="#ffd34d" stroke-width="4"/><rect x="30" y="28" width="40" height="56" rx="20" fill="#9ad8ff" opacity=".45"/><circle cx="50" cy="14" r="8" fill="#ffd34d"/><path d="M36 40l14-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>',
          '<g><circle cx="50" cy="50" r="12" fill="#fff3a0"/><path d="M50 18v14M50 68v14M18 50h14M68 50h14M28 28l10 10M62 62l10 10M72 28 62 38M38 62 28 72" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/></g>'
        ],
        workshop: [
          '<g><circle cx="50" cy="50" r="30" fill="#5a6278" stroke="#2a2f40" stroke-width="3"/><g fill="#5a6278" stroke="#2a2f40" stroke-width="3"><rect x="44" y="8" width="12" height="16" rx="2"/><rect x="44" y="76" width="12" height="16" rx="2"/><rect x="8" y="44" width="16" height="12" rx="2"/><rect x="76" y="44" width="16" height="12" rx="2"/></g><circle cx="50" cy="50" r="11" fill="#22263a" stroke="#8d9ab8" stroke-width="3"/><path d="M33 36a24 24 0 0 1 14-10" stroke="#aeb8d4" stroke-width="3" fill="none" stroke-linecap="round"/></g>',
          '<g><rect x="18" y="34" width="64" height="52" rx="4" fill="#c8893e" stroke="#4a2a0a" stroke-width="3"/><path d="M18 51h64M18 68h64M38 34v52M62 34v52" stroke="#8a5420" stroke-width="3"/><path d="M22 38l56 44M78 38 22 82" stroke="#a86a2a" stroke-width="2" opacity=".55"/><rect x="30" y="16" width="40" height="20" rx="3" fill="#6c7896" stroke="#1d2233" stroke-width="3"/></g>',
          '<g><path d="M28 78 62 44" stroke="#8d9ab8" stroke-width="10" stroke-linecap="round"/><path d="M62 44c-6-10 0-24 12-26l-6 10 4 8 9 2 8-8c0 13-14 22-27 14Z" fill="#aeb8d4" stroke="#2a2f40" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="76" r="4" fill="#2a2f40"/></g>',
          '<g><circle cx="36" cy="58" r="20" fill="#d4a24a" stroke="#5a3a10" stroke-width="3"/><circle cx="36" cy="58" r="7" fill="#5a3a10"/><circle cx="68" cy="36" r="14" fill="#c08a34" stroke="#5a3a10" stroke-width="3"/><circle cx="68" cy="36" r="5" fill="#5a3a10"/><path d="M36 34v-6M36 88v-6M12 58h6M54 58h6M68 18v-4M68 58v-4M50 36h-4M90 36h-4" stroke="#5a3a10" stroke-width="5" stroke-linecap="round"/></g>',
          '<g><rect x="14" y="64" width="72" height="16" rx="8" fill="#33384f" stroke="#14172a" stroke-width="3"/><circle cx="24" cy="72" r="5" fill="#7fd8ff"/><circle cx="76" cy="72" r="5" fill="#7fd8ff"/><path d="M34 72h32" stroke="#7fd8ff" stroke-width="3" stroke-dasharray="6 5"/><rect x="38" y="40" width="24" height="24" rx="3" fill="#c8893e" stroke="#4a2a0a" stroke-width="3"/><path d="M38 52h24M50 40v24" stroke="#8a5420" stroke-width="2.4"/></g>'
        ],
        temple: [
          '<rect x="45" y="44" width="10" height="52" rx="3" fill="#6b4a2e"/><path d="M28 40h44l-7 10H35z" fill="#8a6a3e"/><path d="M50 2c8 12 18 16 18 28a18 18 0 0 1-36 0c0-8 6-12 9-20 2 6 4 8 6 8 0-6 1-10 3-16z" fill="#ff7a2a"/><path d="M50 16c4 7 9 9 9 16a9 9 0 0 1-18 0c0-5 4-7 5-11 1 3 2 4 4 4z" fill="#ffd34d"/>',
          '<rect x="18" y="22" width="22" height="74" fill="#5a4a6a"/><rect x="13" y="15" width="32" height="9" rx="2" fill="#7a6a8e"/><rect x="60" y="52" width="22" height="44" fill="#5a4a6a"/><rect x="55" y="45" width="32" height="9" rx="2" fill="#7a6a8e"/><path d="M24 30v62M31 30v62M66 60v32M73 60v32" stroke="#463a56" stroke-width="2.5"/>',
          '<ellipse cx="50" cy="90" rx="42" ry="8" fill="#1f4f8a"/><path d="M50 18c10 16 22 26 22 42a22 22 0 0 1-44 0c0-16 12-26 22-42z" fill="#2bb6ff"/><path d="M41 52a10 10 0 0 0 6 14" stroke="#bff0ff" stroke-width="4" fill="none" stroke-linecap="round"/>',
          '<path d="M4 96l14-30 20 10 15-26 20 20 22-6v32z" fill="#3a2430"/><path d="M28 96c5-11 16-11 21 0zM62 96c4-9 13-9 17 0z" fill="#ff5a2a"/><circle cx="40" cy="74" r="2.5" fill="#ffd34d"/><circle cx="70" cy="66" r="2" fill="#ffd34d"/>'
        ],
        crystal: [
          '<path d="M28 96l8-50 10 50z" fill="#8a6ad8"/><path d="M44 96l13-78 12 78z" fill="#b48cff"/><path d="M57 18l12 78H57z" fill="#7a54c8"/><path d="M68 96l8-42 8 42z" fill="#5ab4ff"/><path d="M16 96l7-32 7 32z" fill="#5ab4ff"/>',
          '<path d="M50 8l32 26-32 58-32-58z" fill="#7fd8ff"/><path d="M50 8l11 26H39z" fill="#d8f6ff"/><path d="M18 34h64L50 92z" fill="#3a9ad8" opacity=".55"/>',
          '<path d="M0 0h100v8L88 46 80 8 68 62 58 8 46 34 36 8 22 54 12 8 0 30z" fill="#3a2f6a"/><path d="M68 62l-3-14h6z" fill="#b48cff"/>',
          '<circle cx="30" cy="30" r="5" fill="#c8f0ff"/><circle cx="70" cy="22" r="3" fill="#c8f0ff"/><circle cx="58" cy="64" r="4" fill="#b48cff"/><circle cx="22" cy="74" r="3" fill="#7fd8ff"/><path d="M80 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/>'
        ],
        duo: [
          '<path d="M36 82C20 70 5 60 5 43 5 32 12 25 21 25c6 0 11 3 15 8 4-5 9-8 15-8 9 0 16 7 16 18 0 17-15 27-31 39z" fill="#ff5f9e"/><path d="M70 62C59 54 49 47 49 36c0-7 5-12 11-12 4 0 8 2 10 5 2-3 6-5 10-5 6 0 11 5 11 12 0 11-10 18-21 26z" fill="#ff9cc4"/>',
          '<circle cx="50" cy="50" r="40" fill="#2bb6ff"/><path d="M50 10a40 40 0 0 1 0 80 20 20 0 0 1 0-40 20 20 0 0 0 0-40z" fill="#ff6a2b"/><circle cx="50" cy="30" r="6" fill="#2bb6ff"/><circle cx="50" cy="70" r="6" fill="#ff6a2b"/>',
          '<rect x="12" y="28" width="76" height="50" rx="6" fill="#ffe9f2"/><path d="M12 32l38 26 38-26" stroke="#ff9cc4" stroke-width="5" fill="none"/><path d="M50 70c-5-4-12-8-12-14 0-4 3-6 6-6 3 0 5 2 6 4 1-2 3-4 6-4 3 0 6 2 6 6 0 6-7 10-12 14z" fill="#ff5f9e"/>',
          '<path d="M20 90c0-30 20-40 30-60 10 20 30 30 30 60z" fill="#ff6a2b" opacity=".85"/><path d="M50 40c6 12 16 18 16 34a16 16 0 0 1-32 0c0-16 10-22 16-34z" fill="#2bb6ff"/>'
        ],
        rock: [
          '<path d="M64 6l10 4-22 48-8-4z" fill="#6b3f22"/><path d="M62 4l14 6-3 7-14-6z" fill="#222"/><path d="M38 52c-10-6-25 0-27 14-2 12 8 23 21 23 12 0 18-8 16-17 7-2 11-8 9-14-2-6-13-10-19-6z" fill="#d8263a"/><circle cx="34" cy="70" r="6" fill="#141018"/><path d="M26 76l16-12" stroke="#ffd34d" stroke-width="2"/>',
          '<rect x="15" y="14" width="70" height="82" rx="6" fill="#26232e"/><circle cx="50" cy="62" r="23" fill="#45414f"/><circle cx="50" cy="62" r="10" fill="#141018"/><circle cx="50" cy="29" r="8" fill="#45414f"/><rect x="22" y="18" width="10" height="4" rx="2" fill="#ffd34d"/>',
          '<path d="M50 14L16 100h68z" fill="#ffd34d" opacity=".22"/><rect x="38" y="0" width="24" height="16" rx="4" fill="#5a5a6a"/><circle cx="50" cy="14" r="6" fill="#fff3c0"/>',
          '<path d="M32 18v50a10 8 0 1 1-6-7V26l44-11v46a10 8 0 1 1-6-7V27z" fill="#ff8fbf"/>'
        ],
        ankara: [
          // Atakule
          '<rect x="44" y="38" width="12" height="60" fill="#c0c6e0"/><rect x="44" y="38" width="4" height="60" fill="#e0e4f6"/><ellipse cx="50" cy="33" rx="19" ry="10" fill="#e8ecff"/><rect x="31" y="30" width="38" height="6" fill="#7fb6ff"/><rect x="48" y="4" width="4" height="18" fill="#c0c6e0"/><ellipse cx="50" cy="24" rx="11" ry="5" fill="#d4d8f0"/><rect x="30" y="94" width="40" height="4" fill="#8a90b0"/>',
          // Anıtkabir
          '<rect x="4" y="88" width="92" height="8" fill="#bfb398"/><rect x="10" y="80" width="80" height="8" fill="#d0c4a6"/><rect x="14" y="42" width="72" height="38" fill="#e6dcc0"/><rect x="10" y="34" width="80" height="9" fill="#d8ccb0"/>' + [18, 26, 34, 42, 50, 58, 66, 74, 82].map(function (x) { return '<rect x="' + (x - 1.5) + '" y="44" width="3" height="36" fill="#bfb398"/>'; }).join("") + '<rect x="30" y="28" width="40" height="6" fill="#cfc2a4"/>',
          // Ankara Kalesi + bayrak
          '<path d="M4 96V52h10v-8h8v8h10v-8h8v8h10V42h8v-8h8v8h10v18h8v36z" fill="#8a7a6a"/><path d="M4 96V60h92v36z" fill="#76685a"/><rect x="44" y="70" width="12" height="26" rx="6" fill="#3a2f28"/>' + ANK_FLAG,
          // Simit
          '<path fill-rule="evenodd" d="M50 22a32 30 0 1 1 0 60 32 30 0 1 1 0-60zm0 19a13 11 0 1 0 0 22 13 11 0 1 0 0-22z" fill="#c8843a"/><path fill-rule="evenodd" d="M50 26a28 26 0 1 1 0 52 28 26 0 1 1 0-52zm0 15a13 11 0 1 0 0 22 13 11 0 1 0 0-22z" fill="#b5702a" opacity=".5"/>' + [[34, 36], [58, 30], [70, 50], [30, 60], [52, 76], [66, 68], [40, 48]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2" ry="1.2" fill="#fff3d6"/>'; }).join(""),
          // Sokak kedisi
          '<path d="M28 96c0-22 6-36 20-42l-4-16 11 10h10l11-10-4 16c10 6 12 20 12 32v10z" fill="#f2efe8"/><circle cx="56" cy="52" r="2.6" fill="#2f9e5b"/><circle cx="68" cy="52" r="2.6" fill="#2f9e5b"/><path d="M60 58h4l-2 2z" fill="#ff8fbf"/><path d="M28 90c-14 0-18-14-10-18" stroke="#f2efe8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M42 70c4 0 6 4 10 4" stroke="#d8a26a" stroke-width="4" fill="none"/>',
          // Kuğulu Park kuğusu
          '<ellipse cx="50" cy="88" rx="44" ry="8" fill="#2b5c8a"/><path d="M30 82c0-12 10-18 26-18 10 0 18 4 18 14 0 4-4 6-10 6H34c-2 0-4-1-4-2z" fill="#fff"/><path d="M56 66c-2-14 0-28 8-30 6-2 10 4 8 8" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M72 44l8 3-8 2z" fill="#ff8a2a"/>'
        ],
        ice: [
          '<g stroke="#e8f6ff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M50 8v84M14 29l72 42M14 71l72-42"/><path d="M41 16l9 9 9-9M41 84l9-9 9 9"/></g>',
          '<path d="M8 96V52l8-14 8 14v-8h10V30l10-18 10 18v14h10v8l8-14 8 14v44z" fill="#bfe6ff"/><path d="M8 96V70h84v26z" fill="#9ad4f6"/><path d="M44 96V74a6 6 0 0 1 12 0v22z" fill="#3a8ad8"/>',
          '<ellipse cx="50" cy="60" rx="22" ry="32" fill="#1b1b24"/><ellipse cx="50" cy="66" rx="14" ry="22" fill="#fff"/><circle cx="44" cy="40" r="3" fill="#fff"/><circle cx="56" cy="40" r="3" fill="#fff"/><path d="M45 47h10l-5 6z" fill="#ff8a2a"/><path d="M40 92h8M52 92h8" stroke="#ff8a2a" stroke-width="5" stroke-linecap="round"/>',
          '<path d="M50 6L24 46h12L18 72h18L12 96h76L64 72h18L64 46h12z" fill="#2f6a5a"/><path d="M50 6L38 24h24zM36 46l6-8 6 8zM58 46l6-8 6 8z" fill="#fff"/><path d="M28 72l6-6 6 6zM60 72l6-6 6 6z" fill="#fff"/>'
        ],
        forest: [
          '<path d="M50 4L20 44h14L14 72h20L8 96h84L66 72h20L66 44h14z" fill="#1f5a3a"/><path d="M50 4L35 24h30z" fill="#2f7a4a"/><rect x="45" y="88" width="10" height="10" fill="#4a2c1a"/>',
          '<path d="M14 52a36 30 0 0 1 72 0z" fill="#d8263a"/><rect x="38" y="52" width="24" height="40" rx="7" fill="#f3e6d0"/><circle cx="33" cy="40" r="5" fill="#fff"/><circle cx="57" cy="30" r="6" fill="#fff"/><circle cx="70" cy="45" r="4" fill="#fff"/>',
          '<ellipse cx="50" cy="60" rx="26" ry="32" fill="#6b4a2e"/><circle cx="40" cy="48" r="10" fill="#fff3c0"/><circle cx="60" cy="48" r="10" fill="#fff3c0"/><circle cx="40" cy="48" r="4" fill="#141018"/><circle cx="60" cy="48" r="4" fill="#141018"/><path d="M46 58h8l-4 7z" fill="#ffd34d"/><path d="M28 30l9 9M72 30l-9 9" stroke="#6b4a2e" stroke-width="6" stroke-linecap="round"/><rect x="18" y="90" width="64" height="6" rx="3" fill="#4a2c1a"/>',
          '<circle cx="24" cy="30" r="4" fill="#ffe680"/><circle cx="62" cy="20" r="3" fill="#ffe680"/><circle cx="78" cy="58" r="4" fill="#ffe680"/><circle cx="40" cy="70" r="3" fill="#ffe680"/><circle cx="24" cy="30" r="10" fill="#ffe680" opacity=".25"/><circle cx="78" cy="58" r="10" fill="#ffe680" opacity=".25"/>'
        ],
        portal: [
          '<ellipse cx="50" cy="50" rx="40" ry="45" fill="#4a1a8a"/><ellipse cx="50" cy="50" rx="30" ry="35" fill="#7a3cff"/><ellipse cx="50" cy="50" rx="18" ry="23" fill="#c08bff"/><ellipse cx="50" cy="50" rx="8" ry="11" fill="#fff"/>',
          '<rect x="34" y="26" width="32" height="72" fill="#3a2f6a"/><path d="M28 26h44L50 0z" fill="#7a3cff"/><rect x="44" y="40" width="12" height="15" rx="6" fill="#ffd34d"/><rect x="44" y="66" width="12" height="15" rx="6" fill="#ffd34d"/>',
          '<path d="M50 8l6 18 19 1-15 11 6 18-16-11-16 11 6-18-15-11 19-1z" fill="#ffd34d"/><path d="M80 66l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#c08bff"/><path d="M18 70l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>',
          '<path d="M50 50m-36 0a36 36 0 1 0 72 0a28 28 0 1 0-56 0a20 20 0 1 0 40 0a12 12 0 1 0-24 0" stroke="#c08bff" stroke-width="6" fill="none" stroke-linecap="round"/>'
        ],
        chaos: [
          '<path d="M60 2L22 56h22L34 98l46-62H56z" fill="#ffd34d"/><path d="M60 2L40 40h10z" fill="#fff3c0"/>',
          '<path d="M24 66a18 18 0 0 1 4-35 24 24 0 0 1 45-4 18 18 0 0 1 4 39z" fill="#4a4a66"/><path d="M38 72l-6 16M54 72l-6 16M70 72l-6 16" stroke="#7fd8ff" stroke-width="4" stroke-linecap="round"/>',
          '<ellipse cx="50" cy="16" rx="40" ry="9" fill="#5a5a78"/><ellipse cx="48" cy="34" rx="30" ry="8" fill="#5a5a78"/><ellipse cx="50" cy="52" rx="21" ry="7" fill="#5a5a78"/><ellipse cx="46" cy="68" rx="13" ry="6" fill="#5a5a78"/><ellipse cx="50" cy="83" rx="7" ry="5" fill="#5a5a78"/>',
          '<path d="M10 40c20-20 40 20 60 0s30 10 30 10" stroke="#9ab0d8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M4 66c20-20 40 20 60 0s30 10 30 10" stroke="#9ab0d8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>'
        ],
        heart: [
          '<rect x="14" y="60" width="72" height="34" rx="6" fill="#ff9cc4"/><rect x="24" y="38" width="52" height="25" rx="6" fill="#fff3f8"/><path d="M14 66c8 6 12-4 18 0s10-4 18 0 12-4 18 0 10-4 18 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="35" y="22" width="4" height="16" fill="#7fd8ff"/><rect x="48" y="20" width="4" height="18" fill="#ffd34d"/><rect x="61" y="22" width="4" height="16" fill="#8fe08a"/><path d="M37 12c3 4 3 7 0 9-3-2-3-5 0-9zM50 10c3 4 3 7 0 9-3-2-3-5 0-9zM63 12c3 4 3 7 0 9-3-2-3-5 0-9z" fill="#ff8a2a"/>',
          '<ellipse cx="34" cy="30" rx="16" ry="20" fill="#ff5f9e"/><ellipse cx="64" cy="24" rx="15" ry="19" fill="#7fd8ff"/><ellipse cx="54" cy="50" rx="13" ry="16" fill="#ffd34d"/><path d="M34 50c0 16 10 26 14 44M64 43c0 16-8 30-14 51M54 66c0 10-2 18-4 28" stroke="#fff" stroke-width="1.5" fill="none"/>',
          '<rect x="18" y="42" width="64" height="52" rx="4" fill="#7a3cff"/><rect x="14" y="32" width="72" height="14" rx="3" fill="#9a6aff"/><rect x="46" y="32" width="8" height="62" fill="#ffd34d"/><path d="M50 32c-10-14-26-10-18 0zM50 32c10-14 26-10 18 0z" fill="#ffd34d"/>',
          '<path d="M50 90C28 74 6 60 6 38 6 24 16 14 29 14c9 0 16 5 21 12 5-7 12-12 21-12 13 0 23 10 23 24 0 22-22 36-44 52z" fill="#ff4f8b"/><path d="M26 32c2-6 7-9 12-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'
        ]
      };
      function mapRand(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
