(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();let Wf="light";try{const r=localStorage.getItem("pf_theme");(r==="dark"||r==="light")&&(Wf=r)}catch{}const k={lang:"uk",theme:Wf,units:"mm",standard:"EN",submenu:null,activeTool:null,dbCallback:null,curDbTab:"long",dbMatFilter:"all",thStd:"M",showCallouts:!1,camProj:"ortho",xray:!1,fullscreen3d:!1,optDrawerOpen:!1,ctxMode:"result",ctxField:null,ctxSlide:0,lastFocusedInputId:null},ja=["screen-home"],z={mode:0,obsShape:"box",route:0,inIdx:0,inDir:"px",numPipes:1,dir:"py",rootGap:0,showElbowCard:!1,mixR:!1,b2bMode:!0,tee3dMode:0,cube90Mode:!1,miterWelds:4},Fd=[],io={toolId:null,D:108,R1:142.5,R2:142.5,angle1:60,angle2:60,isSingleElbow:!1,isBending:!1,rows:[],steps:[],saddle2d:null,lraCfg:null},M={scene:null,camera:null,perspCam:null,orthoCam:null,renderer:null,rootGroup:null,modelGroup:null,xrayGroup:null,matPipe:null,matStub:null,matElbow2D:null,matElbow3D:null,matPipeInner:null,matPipe2:null,matWeld:null,matObs:null,studioEnvRT:null,brushedMetalTex:null,dummies:[],dimLabels:[],camZoom:1,baseCamDist:600,modelRadius:200,curMatIdx:0,is2DTool:!1,matList:[{id:"carbon",name:"СТАЛЬ (+1.5°)",color:15265525,metal:.72,rough:.19,emissive:329482,env:1.25,bump:.2,sb:1.5},{id:"stainless",name:"НЕРЖ INOX (+2.5°)",color:15857145,metal:.86,rough:.15,emissive:395792,env:1.35,bump:.1,sb:2.5},{id:"cunifer",name:"МІДЬ/CUNI (+1.0°)",color:14255182,metal:.8,rough:.22,emissive:1050113,env:1.15,bump:.18,sb:1}]},lt={showScreen:null,pushScreen:null,popScreen:null,runToolMath:null,setPipeErrorVisual:null,open3DTool:null,updateTriDisplay:null,renderThreads:null,renderContextCard:null};function He(r,e,t){var n=t||"url(#mSteelD)";return`<path d="${r}" stroke="#1e293b" stroke-width="${e+2.2}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${r}" stroke="${n}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${r}" stroke="rgba(255,255,255,0.62)" stroke-width="${(e*.24).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(-1.0,-1.2)"/>`}function je(r,e,t,n,i){var a=i?` transform="rotate(${i} ${r} ${e})"`:"";return`<ellipse cx="${r}" cy="${e}" rx="${t}" ry="${n}" fill="url(#mBore)" stroke="#cbd5e1" stroke-width="1.2"${a}/>`}const Fh={"m-1":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M12 54 H28",13,"url(#mSteelV)")}
        ${He("M29 54 H38 Q48 54 53 45",13,"url(#mBlueD)")}
        ${He("M54 44 L66 28",13,"url(#mSteelD)")}
        ${He("M67 27 Q72 18 82 18 H91",13,"url(#mBlueD)")}
        ${He("M92 18 H106",13,"url(#mSteelV)")}
        <line x1="28.5" y1="46" x2="28.5" y2="62" stroke="#ffffff" stroke-width="1.6"/>
        <line x1="49" y1="40" x2="58" y2="48" stroke="#ffffff" stroke-width="1.6"/>
        <line x1="62" y1="24" x2="71" y2="32" stroke="#ffffff" stroke-width="1.6"/>
        <line x1="91.5" y1="10" x2="91.5" y2="26" stroke="#ffffff" stroke-width="1.6"/>
        ${je(12,54,3,6,0)}${je(106,18,3,6,0)}
    </svg>`,"m-2":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M14 54 H38 Q50 54 56 42 L66 24 Q72 15 84 15 H104",11,"url(#mSteelD)")}
        ${He("M22 63 H44 Q54 63 59 53 L69 35 Q75 26 86 26 H104",8.5,"url(#mAmberD)")}
        <circle cx="38" cy="54" r="2.6" fill="#16a34a" stroke="#ffffff" stroke-width="1"/>
        <circle cx="84" cy="15" r="2.6" fill="#2563eb" stroke="#ffffff" stroke-width="1"/>
        ${je(14,54,2.7,5.2,0)}${je(104,15,2.7,5.2,0)}
    </svg>`,"m-3":`<svg viewBox="0 0 120 72" fill="none">
        <circle cx="58" cy="37" r="22" fill="url(#mSteelD)" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="58" cy="37" r="14.5" fill="url(#mBore)" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="27" y1="15" x2="27" y2="59" stroke="#dc2626" stroke-width="1.5"/>
        <line x1="23" y1="15" x2="58" y2="15" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
        <line x1="23" y1="59" x2="58" y2="59" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
        <text x="15" y="40" fill="#dc2626" font-size="10" font-weight="900" font-family="JetBrains Mono,monospace">Ø</text>
        <line x1="58" y1="37" x2="78" y2="27" stroke="#2563eb" stroke-width="1.8"/>
        <text x="84" y="30" fill="#2563eb" font-size="9.5" font-weight="900" font-family="JetBrains Mono,monospace">DN</text>
    </svg>`,"m-4":`<svg viewBox="0 0 120 72" fill="none">
        <polygon points="24,58 92,58 92,16" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
        <line x1="24" y1="58" x2="92" y2="16" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="92" y1="58" x2="92" y2="16" stroke="#16a34a" stroke-width="2.4"/>
        <rect x="83" y="49" width="9" height="9" stroke="#f59e0b" stroke-width="1.5"/>
        <path d="M40 58 A16 16 0 0 0 36 50" stroke="#f59e0b" stroke-width="2"/>
        <text x="48" y="30" fill="#dc2626" font-size="9.5" font-weight="900" font-family="JetBrains Mono,monospace">C</text>
        <text x="97" y="40" fill="#16a34a" font-size="9.5" font-weight="900" font-family="JetBrains Mono,monospace">A</text>
        <text x="55" y="68" fill="#2563eb" font-size="9.5" font-weight="900" font-family="JetBrains Mono,monospace">B</text>
    </svg>`,"m-5":`<svg viewBox="0 0 120 72" fill="none">
        <rect x="44" y="10" width="32" height="52" rx="3" fill="url(#mSteelH)" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M42 18 L78 23 M42 26 L78 31 M42 34 L78 39 M42 42 L78 47 M42 50 L78 55" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M42 16.5 L78 21.5 M42 24.5 L78 29.5 M42 32.5 L78 37.5 M42 40.5 L78 45.5 M42 48.5 L78 53.5" stroke="#ffffff" stroke-width="1.1" opacity="0.72"/>
        <line x1="86" y1="22" x2="86" y2="30" stroke="#dc2626" stroke-width="1.8"/>
        <text x="90" y="29" fill="#dc2626" font-size="9.5" font-weight="900" font-family="JetBrains Mono,monospace">P</text>
    </svg>`,"m-6":`<svg viewBox="0 0 120 72" fill="none">
        <circle cx="60" cy="36" r="18" fill="url(#mSteelD)" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="60" cy="36" r="8" fill="url(#mBore)" stroke="#cbd5e1" stroke-width="1.3"/>
        <path d="M60 11 V17 M60 55 V61 M35 36 H41 M79 36 H85 M42.5 18.5 L47 23 M73 49 L77.5 53.5 M77.5 18.5 L73 23 M47 49 L42.5 53.5" stroke="#2589e6" stroke-width="4.2" stroke-linecap="round"/>
    </svg>`,"w-stype":`<svg viewBox="0 0 120 72" fill="none">
        <line x1="28" y1="65" x2="90" y2="65" stroke="#dc2626" stroke-width="1.2"/>
        <line x1="110" y1="17" x2="110" y2="54" stroke="#dc2626" stroke-width="1.2"/>
        ${He("M12 54 H27",12.5,"url(#mSteelV)")}
        ${He("M28 54 H37 Q47 54 53 44",12.5,"url(#mBlueD)")}
        ${He("M54 43 L66 28",12.5,"url(#mSteelD)")}
        ${He("M67 27 Q73 17 84 17 H90",12.5,"url(#mBlueD)")}
        ${He("M91 17 H104",12.5,"url(#mSteelV)")}
        <line x1="27.5" y1="46" x2="27.5" y2="62" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="49" y1="40" x2="58" y2="47" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="62" y1="24" x2="71" y2="31" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="90.5" y1="9" x2="90.5" y2="25" stroke="#ffffff" stroke-width="1.5"/>
        ${je(12,54,3,6,0)}${je(104,17,3,6,0)}
    </svg>`,"w-90roll":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M32 62 V54",13.5,"url(#mSteelH)")}
        ${He("M32 53 Q32 36 47 33",13.5,"url(#mAmberD)")}
        ${He("M48 33 L77 24",13,"url(#mSteelD)")}
        ${He("M78 24 Q90 20 96 18",13,"url(#mBlueD)")}
        ${He("M97 18 H106",13,"url(#mSteelV)")}
        <line x1="24" y1="53.5" x2="40" y2="53.5" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="46" y1="25" x2="49" y2="41" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="76" y1="16" x2="79" y2="32" stroke="#ffffff" stroke-width="1.5"/>
        ${je(32,62,6.4,3,0)}${je(106,18,3,6.2,0)}
    </svg>`,"w-roll":`<svg viewBox="0 0 120 72" fill="none">
        <path d="M24 26 H76 V60 H24 Z" stroke="#2563eb" stroke-width="1.0" opacity="0.45"/>
        <path d="M44 12 H96 V46 H44 Z" stroke="#2563eb" stroke-width="1.0" opacity="0.35" stroke-dasharray="2.5,2"/>
        <path d="M24 26 L44 12 M76 26 L96 12 M76 60 L96 46 M24 60 L44 46" stroke="#2563eb" stroke-width="1.0" opacity="0.4"/>
        ${He("M14 60 H23",11.5,"url(#mSteelV)")}
        ${He("M24 60 H28 Q35 60 40 53",11.5,"url(#mAmberD)")}
        ${He("M41 52 L79 21",11.5,"url(#mSteelD)")}
        ${He("M80 20 Q86 12 95 12",11.5,"url(#mAmberD)")}
        ${He("M96 12 H106",11.5,"url(#mSteelV)")}
        ${je(14,60,2.8,5.4,0)}${je(106,12,2.8,5.4,0)}
    </svg>`,"w-tee":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M20 52 H74",14,"url(#mBlueD)")}
        ${He("M47 48 V36",13,"url(#mBlueD)")}
        ${He("M47 35 V29",13,"url(#mSteelH)")}
        ${He("M47 28 Q47 18 60 18 H88",13,"url(#mAmberD)")}
        ${He("M89 18 H102",13,"url(#mSteelV)")}
        <line x1="39" y1="35.5" x2="55" y2="35.5" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="88.5" y1="10" x2="88.5" y2="26" stroke="#ffffff" stroke-width="1.5"/>
        ${je(20,52,3.2,6.6,0)}${je(74,52,3.2,6.6,0)}${je(102,18,3,6,0)}
    </svg>`,"w-miter":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M28 60 V42 L44 26 L68 18 H94",14.5,"url(#mBlueD)")}
        <line x1="20" y1="43" x2="36" y2="41" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="38" y1="20" x2="50" y2="32" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="65" y1="10" x2="71" y2="26" stroke="#dc2626" stroke-width="2.2"/>
        ${je(28,60,6.8,3,0)}${je(94,18,3,6.8,0)}
    </svg>`,"w-obs":`<svg viewBox="0 0 120 72" fill="none">
        <rect x="46" y="42" width="28" height="20" rx="3" fill="rgba(37,99,235,0.28)" stroke="#2563eb" stroke-width="1.5"/>
        ${He("M12 56 H26 L42 22 H78 L94 56 H108",10.5,"url(#mBlueD)")}
        ${He("M46 22 H74",10.5,"url(#mSteelD)")}
        ${je(12,56,2.4,5,0)}${je(108,56,2.4,5,0)}
    </svg>`,"w-elbow":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M32 60 A44 44 0 0 1 78 16",19,"url(#mBlueD)")}
        <line x1="25" y1="36" x2="76" y2="29" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4,2.5"/>
        ${je(32,60,9.2,3.6,0)}${je(78,16,3.6,9.2,0)}
    </svg>`,"w-saddle":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M14 52 H106",17,"url(#mSteelV)")}
        ${He("M62 46 L78 14",13,"url(#mBlueD)")}
        <path d="M55 44 Q62 52 70 44" stroke="#16a34a" stroke-width="2.6" fill="none"/>
        ${je(14,52,3.5,8,0)}${je(106,52,3.5,8,0)}${je(78,14,6,2.7,25)}
    </svg>`,"w-sq90":`<svg viewBox="0 0 120 72" fill="none">
        <rect x="28" y="16" width="64" height="44" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
        ${He("M16 16 H27",12,"url(#mSteelV)")}
        ${He("M28 16 H42 Q50 16 56 23",12,"url(#mBlueD)")}
        ${He("M57 24 L81 45",12,"url(#mSteelD)")}
        ${He("M82 46 Q92 53 92 59",12,"url(#mBlueD)")}
        ${He("M92 60 V67",12,"url(#mSteelH)")}
        <line x1="27.5" y1="9" x2="27.5" y2="23" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="85" y1="59.5" x2="99" y2="59.5" stroke="#ffffff" stroke-width="1.5"/>
        ${je(16,16,2.7,5.4,0)}${je(92,67,5.4,2.4,0)}
    </svg>`,"b-box":`<svg viewBox="0 0 120 72" fill="none">
        <path d="M24 26 H76 V60 H24 Z" stroke="#2563eb" stroke-width="1.0" opacity="0.45"/>
        <path d="M44 12 H96 V46 H44 Z" stroke="#2563eb" stroke-width="1.0" opacity="0.35" stroke-dasharray="2.5,2"/>
        <path d="M24 26 L44 12 M76 26 L96 12 M76 60 L96 46 M24 60 L44 46" stroke="#2563eb" stroke-width="1.0" opacity="0.4"/>
        ${He("M14 60 H30 Q40 60 47 52 L79 26 Q88 18 88 8",10.5,"url(#mSteelD)")}
        <path d="M30 60 Q40 60 47 52" stroke="url(#mAmberD)" stroke-width="10.2" stroke-linecap="round" fill="none"/>
        <path d="M79 26 Q88 18 88 10" stroke="url(#mBlueD)" stroke-width="10.2" stroke-linecap="round" fill="none"/>
        ${je(14,60,2.4,4.8,0)}${je(88,8,4.8,2.4,0)}
    </svg>`,"b-sbend":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M12 46 H34 Q44 46 50 36 L62 18 Q68 12 78 12 H104",9.5,"url(#mSteelD)")}
        ${He("M16 59 H44 Q54 59 60 49 L72 31 Q78 25 88 25 H108",9.5,"url(#mAmberD)")}
        <circle cx="34" cy="46" r="2.2" fill="#16a34a"/><circle cx="78" cy="12" r="2.2" fill="#2563eb"/>
        ${je(12,46,2.2,4.4,0)}${je(104,12,2.2,4.4,0)}
    </svg>`,"b-90":`<svg viewBox="0 0 120 72" fill="none">
        ${He("M22 54 H72 A18 18 0 0 0 72 18 H22",12,"url(#mSteelD)")}
        <circle cx="72" cy="54" r="2.6" fill="#16a34a" stroke="#ffffff" stroke-width="1"/>
        <circle cx="72" cy="18" r="2.6" fill="#f59e0b" stroke="#ffffff" stroke-width="1"/>
        <line x1="22" y1="36" x2="90" y2="36" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2" opacity="0.6"/>
        ${je(22,54,2.7,5.4,0)}${je(22,18,2.7,5.4,0)}
    </svg>`,"b-saddle":`<svg viewBox="0 0 120 72" fill="none">
        <circle cx="60" cy="49" r="12" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.6"/>
        ${He("M10 56 H26 Q33 56 37 48 L44 26 Q48 18 56 18 H64 Q72 18 76 26 L83 48 Q87 56 94 56 H110",10,"url(#mSteelD)")}
        ${je(10,56,2.4,4.8,0)}${je(110,56,2.4,4.8,0)}
    </svg>`},Gl={main:[{id:"m-1",uk:"ЗВАРЮВАННЯ ТРУБ",subUk:"S-офсет 2D, 90°+відвід, 3D куб, трійник, лобстер",en:"PIPE WELDING",subEn:"S-offset 2D, 90°+elbow, 3D cube, tee, miter",pl:"SPAWANIE RUR",subPl:"S-offset, kolano 90°, trójnik, segmenty",de:"ROHRSCHWEISSEN",subDe:"S-Etage, 90°+Bogen, T-Stück, Segmentbogen",no:"RØRSVEISING",subNo:"S-offset, 90°+bend, T-rør, segmentbend",tag:"9 CAD",act:"sub",target:"welding"},{id:"m-2",uk:"ГНУТТЯ ТРУБ 3D",subUk:"Суцільна труба, LRA/YBC, матриці, до 10 труб",en:"3D PIPE BENDING",subEn:"Seamless tube, LRA/YBC, dies, up to 10 pipes",pl:"GIĘCIE RUR 3D",subPl:"Rura bezszwowa, LRA, giętarki, do 10 rur",de:"3D ROHRBIEGEN",subDe:"Nahtloses Rohr, LRA, Biegemaschinen",no:"3D RØRBØYING",subNo:"Sømløst rør, LRA, bøyemaskiner",tag:"4 PRO",act:"sub",target:"bending"},{id:"m-3",uk:"БАЗА ТРУБ (DN 1200)",subUk:"EN / DIN / ASME: Сталь, INOX, CuNiFer, Трійники",en:"PIPE DATABASE (DN 1200)",subEn:"EN / DIN / ASME: Carbon, INOX, CuNiFer, Tees",pl:"BAZA RUR (DN 1200)",subPl:"EN / DIN / ASME: Stal, INOX, CuNiFer, Trójniki",de:"ROHRDATENBANK (DN 1200)",subDe:"EN / DIN / ASME: Stahl, INOX, CuNiFer, T-Stücke",no:"RØRDATABASE (DN 1200)",subNo:"EN / DIN / ASME: Stål, INOX, CuNiFer, T-rør",tag:"84 ТРУБИ",act:"db",target:"long"},{id:"m-4",uk:"ТРИКУТНИКИ 3D",subUk:"Розрахунок катетів, гіпотенузи та кутів",en:"3D RIGHT TRIANGLES",subEn:"Travel, Run, Set & Angle solver",pl:"TRÓJKĄTY 3D",subPl:"Obliczanie przyprostokątnych i kątów",de:"3D DREIECKE",subDe:"Katheten, Hypotenuse & Winkel berechnen",no:"3D TREKANTER",subNo:"Kateter, hypotenus og vinkler",tag:"3D MATH",act:"tri",target:""},{id:"m-5",uk:"КАЛЬКУЛЯТОР РІЗЬБ",subUk:"Свердла під мітчики (різ/розкат) та лерки",en:"THREAD CALCULATOR & DB",subEn:"Tap drills (cut/form) & die rod calculator",pl:"KALKULATOR GWINTÓW",subPl:"Wiertła pod gwintowniki i narzynki",de:"GEWINDERECHNER",subDe:"Kernlochbohrer & Schneideisen-Stab",no:"GJENGEKALKULATOR",subNo:"Gjengetappbor og gjengesnitt",tag:"CALC+DB",act:"th",target:""},{id:"m-6",uk:"НАЛАШТУВАННЯ",subUk:"Тема Light / Dark CAD та 5 мов інтерфейсу",en:"SETTINGS",subEn:"Light / Dark CAD theme & 5 languages",pl:"USTAWIENIA",subPl:"Motyw Light / Dark CAD i 5 języków",de:"EINSTELLUNGEN",subDe:"Light / Dark CAD Thema & 5 Sprachen",no:"INNSTILLINGER",subNo:"Light / Dark CAD tema & 5 språk",tag:"CFG",act:"cfg",target:""}],welding:[{id:"w-1",uk:"S-ОФСЕТ (2D ПЛОЩИНА)",subUk:"S=0 (Впритул) за замовчуванням, незалежні X та H",en:"S-OFFSET (2D PLANE)",subEn:"Default S=0 (B2B), independent X & H, Mix R1≠R2",tag:"2D S=0",act:"tool",target:"w-stype"},{id:"w-2",uk:"90° ВІДВІД + ПІДРІЗАНИЙ",subUk:"S=0 за замовчуванням, 2 котушки у 3D-кубі (S1, S2)",en:"90° ELBOW + CUT ELBOW",subEn:"Default S=0, S1 & S2 spools in 3D cube",tag:"90° + 3D",act:"tool",target:"w-90roll"},{id:"w-3",uk:"3D КУБ УНІВЕРСАЛ",subUk:"Торці в габарит куба X-Y-Z, 2D при Z=0, Mix R",en:"3D ROLLING CUBE",subEn:"Exact cube faces X-Y-Z, 2D at Z=0, Mix R1≠R2",tag:"3D КУБ",act:"tool",target:"w-roll"},{id:"w-4",uk:"ТРІЙНИК + ВІДВІД (3D)",subUk:"2 схеми: Поворот трійника (1 відв.) або Вгору (2 відв.)",en:"TEE + ELBOW (2 MODES)",subEn:"Rolling Tee (1 elbow) or Vertical Tee (2 elbows)",tag:"2 СХЕМИ",act:"tool",target:"w-tee"},{id:"w-5",uk:"СЕКТОРНИЙ ВІДВІД",subUk:"Зварювання відводу з прямої труби (1–12 швів)",en:"MITER BEND (LOBSTER)",subEn:"Segmented elbow from straight pipe (1–12 welds)",tag:"1–12 ШВІВ",act:"tool",target:"w-miter"},{id:"w-6",uk:"ОБХІД ПЕРЕШКОДИ",subUk:"4-Bend та 3-Bend міст + форма Квадрат / Кругла",en:"OBSTACLE BYPASS",subEn:"4-Bend & 3-Bend bridge + Square/Round obstacle",tag:"4/3-BEND",act:"tool",target:"w-obs"},{id:"w-7",uk:"ПОРІЗКА ВІДВОДУ 3D",subUk:"Живий сектор 90°, дуги та висоти під рейсмас",en:"3D ELBOW CUTTING",subEn:"Live 90° sector, arcs & height gauge",tag:"3D ARC",act:"tool",target:"w-elbow"},{id:"w-8",uk:"ВРІЗКА ТРУБИ (СІДЛО)",subUk:"90° зліва, гострий носок, тупа п’ятка + 2D пила",en:"SADDLE BRANCH CUT",subEn:"90° left slider, sharp nose & blunt heel + 2D saw",tag:"2D ПИЛА",act:"tool",target:"w-saddle"},{id:"w-9",uk:"SQUARE 90° РОЗВОРОТ",subUk:"Діагональ у пласкому 2D-кубі в габарит X×Y",en:"SQUARE 90° ROUTING",subEn:"Diagonal spool in flat 2D box X×Y",tag:"2D X×Y",act:"tool",target:"w-sq90"}],bending:[{id:"b-1",uk:"3D КУБ + РОЛІНГ PRO",subUk:"3 осі Входу/Виходу, LRA β, Bend Gain, мітки M1/M2",en:"3D BOX & ROLLING PRO",subEn:"3 In/Out axes, LRA β, Bend Gain, M1/M2 marks",tag:"LRA 3D",act:"tool",target:"b-box"},{id:"b-2",uk:"S-BEND + ПАРАЛЕЛЬ",subUk:"Незалежні X-Y-Z, кут до 165° та до 10 труб",en:"SMART S-BEND 3D",subEn:"Independent X-Y-Z sliders & 1-10 pipes",tag:"1–10 ТРУБ",act:"tool",target:"b-sbend"},{id:"b-3",uk:"90° KICK & 180° КАЛАЧ",subUk:"Підйом 90°, відкид та розворот на 180° (U-Bend)",en:"90° KICK & 180° U-BEND",subEn:"90° stub-up, kick & 180° U-Bend",tag:"90°..180°",act:"tool",target:"b-90"},{id:"b-4",uk:"МОСТИ & СЕГМЕНТНИЙ 90°",subUk:"3-Bend сідло, 4-Bend міст та плавний 90°",en:"SADDLES & SEGMENTED 90°",subEn:"3-Bend, 4-Bend saddle & segmented 90° radius",tag:"3/4-BEND",act:"tool",target:"b-saddle"}]};/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hu="128",Xf=0,Nd=1,qf=2,fu=1,Yf=2,Ja=3,bo=0,Dt=1,an=2,pu=1,Ai=0,ts=1,Bd=2,zd=3,kd=4,Zf=5,Vr=100,jf=101,Jf=102,Hd=103,Gd=104,Kf=200,Qf=201,ep=202,tp=203,mu=204,gu=205,np=206,ip=207,rp=208,ap=209,sp=210,op=0,lp=1,cp=2,Ol=3,dp=4,up=5,hp=6,fp=7,Mo=0,pp=1,mp=2,qr=0,gp=1,vp=2,xp=3,vu=4,yp=5,xu=300,Zl=301,jl=302,Ul=303,Od=304,wo=306,Jl=307,as=1e3,In=1001,$l=1002,Ht=1003,Ud=1004,$d=1005,Yt=1006,bp=1007,Kl=1008,hs=1009,Mp=1010,wp=1011,ro=1012,_p=1013,Ks=1014,Ti=1015,ao=1016,Sp=1017,Ep=1018,Tp=1019,ns=1020,Ap=1021,lr=1022,wn=1023,Lp=1024,Pp=1025,Cp=wn,Yr=1026,ss=1027,Rp=1028,Ip=1029,Dp=1030,Fp=1031,Np=1032,Bp=1033,Vd=33776,Wd=33777,Xd=33778,qd=33779,Yd=35840,Zd=35841,jd=35842,Jd=35843,zp=36196,Kd=37492,Qd=37496,kp=37808,Hp=37809,Gp=37810,Op=37811,Up=37812,$p=37813,Vp=37814,Wp=37815,Xp=37816,qp=37817,Yp=37818,Zp=37819,jp=37820,Jp=37821,Kp=36492,Qp=37840,em=37841,tm=37842,nm=37843,im=37844,rm=37845,am=37846,sm=37847,om=37848,lm=37849,cm=37850,dm=37851,um=37852,hm=37853,fm=2200,pm=2201,mm=2202,so=2300,oo=2301,zl=2302,Wr=2400,Xr=2401,lo=2402,Ql=2500,yu=2501,gm=0,sn=3e3,_o=3001,ec=3007,tc=3002,vm=3003,bu=3004,Mu=3005,wu=3006,xm=3200,ym=3201,jr=0,bm=1,kl=7680,Mm=519,os=35044,co=35048,eu="300 es";class pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,e);e.target=null}}}const Wt=[];for(let r=0;r<256;r++)Wt[r]=(r<16?"0":"")+r.toString(16);const Hl=Math.PI/180,tu=180/Math.PI;function di(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toUpperCase()}function Mn(r,e,t){return Math.max(e,Math.min(t,r))}function zg(r,e){return(r%e+e)%e}function Wc(r,e,t){return(1-t)*r+t*e}function Nh(r){return(r&r-1)===0&&r!==0}function kg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Hg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}class ie{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}ie.prototype.isVector2=!0;class Gt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,a,s,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=s,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],p=n[8],v=i[0],y=i[3],g=i[6],m=i[1],S=i[4],w=i[7],T=i[2],b=i[5],R=i[8];return a[0]=s*v+o*m+l*T,a[3]=s*y+o*S+l*b,a[6]=s*g+o*w+l*R,a[1]=c*v+d*m+h*T,a[4]=c*y+d*S+h*b,a[7]=c*g+d*w+h*R,a[2]=u*v+f*m+p*T,a[5]=u*y+f*S+p*b,a[8]=u*g+f*w+p*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*s*d-t*o*c-n*a*d+n*o*l+i*a*c-i*s*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*s-o*c,u=o*l-d*a,f=c*a-s*l,p=t*h+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(i*c-d*n)*v,e[2]=(o*n-i*s)*v,e[3]=u*v,e[4]=(d*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),i=this.elements,a=i[0],s=i[3],o=i[6],l=i[1],c=i[4],d=i[7];return i[0]=t*a+n*l,i[3]=t*s+n*c,i[6]=t*o+n*d,i[1]=-n*a+t*l,i[4]=-n*s+t*c,i[7]=-n*o+t*d,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}Gt.prototype.isMatrix3=!0;let Pa;class Jr{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pa===void 0&&(Pa=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),Pa.width=e.width,Pa.height=e.height;const n=Pa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let Gg=0;class Ot extends pr{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=In,i=In,a=Yt,s=Kl,o=wn,l=hs,c=1,d=sn){super(),Object.defineProperty(this,"id",{value:Gg++}),this.uuid=di(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=d,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const i=this.image;if(i.uuid===void 0&&(i.uuid=di()),!t&&e.images[i.uuid]===void 0){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(Xc(i[s].image)):a.push(Xc(i[s]))}else a=Xc(i);e.images[i.uuid]={uuid:i.uuid,url:a}}n.image=i.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}Ot.DEFAULT_IMAGE=void 0;Ot.DEFAULT_MAPPING=xu;Ot.prototype.isTexture=!0;function Xc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jr.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class rt{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],p=l[9],v=l[2],y=l[6],g=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-y)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+y)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,w=(f+1)/2,T=(g+1)/2,b=(d+u)/4,R=(h+v)/4,D=(p+y)/4;return S>w&&S>T?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=b/n,a=R/n):w>T?w<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(w),n=b/i,a=D/i):T<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(T),n=R/a,i=D/a),this.set(n,i,a,t),this}let m=Math.sqrt((y-p)*(y-p)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(m)<.001&&(m=1),this.x=(y-p)/m,this.y=(h-v)/m,this.z=(u-d)/m,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}rt.prototype.isVector4=!0;class Li extends pr{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),n=n||{},this.texture=new Ot(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Yt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}Li.prototype.isWebGLRenderTarget=!0;class wm extends Li{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}wm.prototype.isWebGLMultisampleRenderTarget=!0;class Ct{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,a,s,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=a[s+0],f=a[s+1],p=a[s+2],v=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||l!==u||c!==f||d!==p){let y=1-o;const g=l*u+c*f+d*p+h*v,m=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const T=Math.sqrt(S),b=Math.atan2(T,g*m);y=Math.sin(y*b)/T,o=Math.sin(o*b)/T}const w=o*m;if(l=l*y+u*w,c=c*y+f*w,d=d*y+p*w,h=h*y+v*w,y===1-o){const T=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=T,c*=T,d*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,a,s){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[s],u=a[s+1],f=a[s+2],p=a[s+3];return e[t]=o*p+d*h+l*f-c*u,e[t+1]=l*p+d*u+c*h-o*f,e[t+2]=c*p+d*f+o*u-l*h,e[t+3]=d*p-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(a/2),u=l(n/2),f=l(i/2),p=l(a/2);switch(s){case"XYZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"YZX":this._x=u*d*h+c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h-u*f*p;break;case"XZY":this._x=u*d*h-c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(s-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(s-i)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+s*o+i*c-a*l,this._y=i*d+s*l+a*o-n*c,this._z=a*d+s*c+n*l-i*o,this._w=s*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,s=this._w;let o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*s+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*a+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Ct.prototype.isQuaternion=!0;class x{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=l*t+s*i-o*n,d=l*n+o*t-a*i,h=l*i+a*n-s*t,u=-a*t-s*n-o*i;return this.x=c*l+u*-a+d*-o-h*-s,this.y=d*l+u*-s+h*-a-c*-o,this.z=h*l+u*-o+c*-s-d*-a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}x.prototype.isVector3=!0;const qc=new x,Bh=new Ct;class un{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,a=-1/0,s=-1/0,o=-1/0;for(let l=0,c=e.length;l<c;l+=3){const d=e[l],h=e[l+1],u=e[l+2];d<t&&(t=d),h<n&&(n=h),u<i&&(i=u),d>a&&(a=d),h>s&&(s=h),u>o&&(o=u)}return this.min.set(t,n,i),this.max.set(a,s,o),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,a=-1/0,s=-1/0,o=-1/0;for(let l=0,c=e.count;l<c;l++){const d=e.getX(l),h=e.getY(l),u=e.getZ(l);d<t&&(t=d),h<n&&(n=h),u<i&&(i=u),d>a&&(a=d),h>s&&(s=h),u>o&&(o=u)}return this.min.set(t,n,i),this.max.set(a,s,o),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new x),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new x),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Yc.copy(t.boundingBox),Yc.applyMatrix4(e.matrixWorld),this.union(Yc));const n=e.children;for(let i=0,a=n.length;i<a;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new x),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Fs),Fs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),nl.subVectors(this.max,Ns),Ca.subVectors(e.a,Ns),Ra.subVectors(e.b,Ns),Ia.subVectors(e.c,Ns),ji.subVectors(Ra,Ca),Ji.subVectors(Ia,Ra),Hr.subVectors(Ca,Ia);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-Hr.z,Hr.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,Hr.z,0,-Hr.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-Hr.y,Hr.x,0];return!Zc(t,Ca,Ra,Ia,nl)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Ca,Ra,Ia,nl))?!1:(il.crossVectors(ji,Ji),t=[il.x,il.y,il.z],Zc(t,Ca,Ra,Ia,nl))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new x),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Fs.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Fs).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}un.prototype.isBox3=!0;const bi=[new x,new x,new x,new x,new x,new x,new x,new x],Fs=new x,Yc=new un,Ca=new x,Ra=new x,Ia=new x,ji=new x,Ji=new x,Hr=new x,Ns=new x,nl=new x,il=new x,Gr=new x;function Zc(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){Gr.fromArray(r,a);const o=i.x*Math.abs(Gr.x)+i.y*Math.abs(Gr.y)+i.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),d=n.dot(Gr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Og=new un,zh=new x,jc=new x,Jc=new x;class Kr{constructor(e=new x,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new x),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new un),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Jc.subVectors(e,this.center);const t=Jc.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(Jc.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return jc.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(zh.copy(e.center).add(jc)),this.expandByPoint(zh.copy(e.center).sub(jc)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new x,Kc=new x,rl=new x,Ki=new x,Qc=new x,al=new x,ed=new x;class Qr{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new x),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new x),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.direction).multiplyScalar(t).add(this.origin),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kc.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Kc);const a=e.distanceTo(t)*.5,s=-this.direction.dot(rl),o=Ki.dot(this.direction),l=-Ki.dot(rl),c=Ki.lengthSq(),d=Math.abs(1-s*s);let h,u,f,p;if(d>0)if(h=s*l-o,u=s*o-l,p=a*d,h>=0)if(u>=-p)if(u<=p){const v=1/d;h*=v,u*=v,f=h*(h+s*u+2*o)+u*(s*h+u+2*l)+c}else u=a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy(rl).multiplyScalar(u).add(Kc),f}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,a=e.radius*e.radius;if(i>a)return null;const s=Math.sqrt(a-i),o=n-s,l=n+s;return o<0&&l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),n>s||a>i||((a>n||n!==n)&&(n=a),(s<i||i!==i)&&(i=s),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,a){Qc.subVectors(t,e),al.subVectors(n,e),ed.crossVectors(Qc,al);let s=this.direction.dot(ed),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ki.subVectors(this.origin,e);const l=o*this.direction.dot(al.crossVectors(Ki,al));if(l<0)return null;const c=o*this.direction.dot(Qc.cross(Ki));if(c<0||l+c>s)return null;const d=-o*Ki.dot(ed);return d<0?null:this.at(d/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,a,s,o,l,c,d,h,u,f,p,v,y){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=h,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Da.setFromMatrixColumn(e,0).length(),a=1/Da.setFromMatrixColumn(e,1).length(),s=1/Da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=s*d,f=s*h,p=o*d,v=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=s*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,p=c*d,v=c*h;t[0]=u+v*o,t[4]=p*o-f,t[8]=s*c,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=s*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,p=c*d,v=c*h;t[0]=u-v*o,t[4]=-s*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=s*d,t[9]=v-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const u=s*d,f=s*h,p=o*d,v=o*h;t[0]=l*d,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const u=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*d,t[4]=v-u*h,t[8]=p*h+f,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+p,t[10]=u-v*h}else if(e.order==="XZY"){const u=s*l,f=s*c,p=o*l,v=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+v,t[5]=s*d,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,$g)}lookAt(e,t,n){const i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Qi.crossVectors(n,xn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Qi.crossVectors(n,xn)),Qi.normalize(),sl.crossVectors(xn,Qi),i[0]=Qi.x,i[4]=sl.x,i[8]=xn.x,i[1]=Qi.y,i[5]=sl.y,i[9]=xn.y,i[2]=Qi.z,i[6]=sl.z,i[10]=xn.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],p=n[2],v=n[6],y=n[10],g=n[14],m=n[3],S=n[7],w=n[11],T=n[15],b=i[0],R=i[4],D=i[8],B=i[12],H=i[1],$=i[5],G=i[9],P=i[13],I=i[2],N=i[6],C=i[10],X=i[14],j=i[3],q=i[7],Q=i[11],K=i[15];return a[0]=s*b+o*H+l*I+c*j,a[4]=s*R+o*$+l*N+c*q,a[8]=s*D+o*G+l*C+c*Q,a[12]=s*B+o*P+l*X+c*K,a[1]=d*b+h*H+u*I+f*j,a[5]=d*R+h*$+u*N+f*q,a[9]=d*D+h*G+u*C+f*Q,a[13]=d*B+h*P+u*X+f*K,a[2]=p*b+v*H+y*I+g*j,a[6]=p*R+v*$+y*N+g*q,a[10]=p*D+v*G+y*C+g*Q,a[14]=p*B+v*P+y*X+g*K,a[3]=m*b+S*H+w*I+T*j,a[7]=m*R+S*$+w*N+T*q,a[11]=m*D+S*G+w*C+T*Q,a[15]=m*B+S*P+w*X+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],p=e[3],v=e[7],y=e[11],g=e[15];return p*(+a*l*h-i*c*h-a*o*u+n*c*u+i*o*f-n*l*f)+v*(+t*l*f-t*c*u+a*s*u-i*s*f+i*c*d-a*l*d)+y*(+t*c*h-t*o*f-a*s*h+n*s*f+a*o*d-n*c*d)+g*(-i*o*d-t*l*h+t*o*u+i*s*h-n*s*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],p=e[12],v=e[13],y=e[14],g=e[15],m=h*y*c-v*u*c+v*l*f-o*y*f-h*l*g+o*u*g,S=p*u*c-d*y*c-p*l*f+s*y*f+d*l*g-s*u*g,w=d*v*c-p*h*c+p*o*f-s*v*f-d*o*g+s*h*g,T=p*h*l-d*v*l-p*o*u+s*v*u+d*o*y-s*h*y,b=t*m+n*S+i*w+a*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=m*R,e[1]=(v*u*a-h*y*a-v*i*f+n*y*f+h*i*g-n*u*g)*R,e[2]=(o*y*a-v*l*a+v*i*c-n*y*c-o*i*g+n*l*g)*R,e[3]=(h*l*a-o*u*a-h*i*c+n*u*c+o*i*f-n*l*f)*R,e[4]=S*R,e[5]=(d*y*a-p*u*a+p*i*f-t*y*f-d*i*g+t*u*g)*R,e[6]=(p*l*a-s*y*a-p*i*c+t*y*c+s*i*g-t*l*g)*R,e[7]=(s*u*a-d*l*a+d*i*c-t*u*c-s*i*f+t*l*f)*R,e[8]=w*R,e[9]=(p*h*a-d*v*a-p*n*f+t*v*f+d*n*g-t*h*g)*R,e[10]=(s*v*a-p*o*a+p*n*c-t*v*c-s*n*g+t*o*g)*R,e[11]=(d*o*a-s*h*a-d*n*c+t*h*c+s*n*f-t*o*f)*R,e[12]=T*R,e[13]=(d*v*i-p*h*i+p*n*u-t*v*u-d*n*y+t*h*y)*R,e[14]=(p*o*i-s*v*i-p*n*l+t*v*l+s*n*y-t*o*y)*R,e[15]=(s*h*i-d*o*i+d*n*l-t*h*l-s*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,d=a*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*s,0,c*l-i*o,d*l+i*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,d=s+s,h=o+o,u=a*c,f=a*d,p=a*h,v=s*d,y=s*h,g=o*h,m=l*c,S=l*d,w=l*h,T=n.x,b=n.y,R=n.z;return i[0]=(1-(v+g))*T,i[1]=(f+w)*T,i[2]=(p-S)*T,i[3]=0,i[4]=(f-w)*b,i[5]=(1-(u+g))*b,i[6]=(y+m)*b,i[7]=0,i[8]=(p+S)*R,i[9]=(y-m)*R,i[10]=(1-(u+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=Da.set(i[0],i[1],i[2]).length();const s=Da.set(i[4],i[5],i[6]).length(),o=Da.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);const c=1/a,d=1/s,h=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=d,On.elements[5]*=d,On.elements[6]*=d,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s){s===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const o=this.elements,l=2*a/(t-e),c=2*a/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),u=-(s+a)/(s-a),f=-2*s*a/(s-a);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=c,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,a,s){const o=this.elements,l=1/(t-e),c=1/(n-i),d=1/(s-a),h=(t+e)*l,u=(n+i)*c,f=(s+a)*d;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*d,o[14]=-f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}Te.prototype.isMatrix4=!0;const Da=new x,On=new Te,Ug=new x(0,0,0),$g=new x(1,1,1),Qi=new x,sl=new x,xn=new x,kh=new Te,Hh=new Ct;class ea{constructor(e=0,t=0,n=0,i=ea.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const i=e.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new x(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}ea.prototype.isEuler=!0;ea.DefaultOrder="XYZ";ea.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class _m{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Vg=0;const Gh=new x,Fa=new Ct,wi=new Te,ol=new x,Bs=new x,Wg=new x,Xg=new Ct,Oh=new x(1,0,0),Uh=new x(0,1,0),$h=new x(0,0,1),qg={type:"added"},Vh={type:"removed"};class Qe extends pr{constructor(){super(),Object.defineProperty(this,"id",{value:Vg++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DefaultUp.clone();const e=new x,t=new ea,n=new Ct,i=new x(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Gt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Qe.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new _m,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.multiply(Fa),this}rotateOnWorldAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.premultiply(Fa),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Bs,ol,this.up):wi.lookAt(ol,Bs,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),Fa.setFromRotationMatrix(wi),this.quaternion.premultiply(Fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(qg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vh)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Vh)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new x),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new Ct),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Wg),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new x),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Xg,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new x),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),d=s(e.images),h=s(e.shapes),u=s(e.skeletons),f=s(e.animations);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f)}return n.object=i,n;function s(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Qe.DefaultUp=new x(0,1,0);Qe.DefaultMatrixAutoUpdate=!0;Qe.prototype.isObject3D=!0;const td=new x,Yg=new x,Zg=new Gt;class Xn{constructor(e=new x(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=td.subVectors(n,t).cross(Yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new x),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new x);const n=e.delta(td),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(n).multiplyScalar(a).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new x),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zg.getNormalMatrix(e),i=this.coplanarPoint(td).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}Xn.prototype.isPlane=!0;const Un=new x,_i=new x,nd=new x,Si=new x,Na=new x,Ba=new x,Wh=new x,id=new x,rd=new x,ad=new x;class At{constructor(e=new x,t=new x,n=new x){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new x),i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Un.subVectors(i,t),_i.subVectors(n,t),nd.subVectors(e,t);const s=Un.dot(Un),o=Un.dot(_i),l=Un.dot(nd),c=_i.dot(_i),d=_i.dot(nd),h=s*c-o*o;if(a===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),a=new x),h===0)return a.set(-2,-1,-1);const u=1/h,f=(c*l-o*d)*u,p=(s*d-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si),Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(e,t,n,i,a,s,o,l){return this.getBarycoord(e,t,n,i,Si),l.set(0,0),l.addScaledVector(a,Si.x),l.addScaledVector(s,Si.y),l.addScaledVector(o,Si.z),l}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),_i.subVectors(e,t),Un.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Un.cross(_i).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new x),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return At.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new Xn),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return At.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,a){return At.getUV(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return At.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return At.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new x);const n=this.a,i=this.b,a=this.c;let s,o;Na.subVectors(i,n),Ba.subVectors(a,n),id.subVectors(e,n);const l=Na.dot(id),c=Ba.dot(id);if(l<=0&&c<=0)return t.copy(n);rd.subVectors(e,i);const d=Na.dot(rd),h=Ba.dot(rd);if(d>=0&&h<=d)return t.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return s=l/(l-d),t.copy(n).addScaledVector(Na,s);ad.subVectors(e,a);const f=Na.dot(ad),p=Ba.dot(ad);if(p>=0&&f<=p)return t.copy(a);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ba,o);const y=d*p-f*h;if(y<=0&&h-d>=0&&f-p>=0)return Wh.subVectors(a,i),o=(h-d)/(h-d+(f-p)),t.copy(i).addScaledVector(Wh,o);const g=1/(y+v+u);return s=v*g,o=u*g,t.copy(n).addScaledVector(Na,s).addScaledVector(Ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let jg=0;function Ft(){Object.defineProperty(this,"id",{value:jg++}),this.uuid=di(),this.name="",this.type="Material",this.fog=!0,this.blending=ts,this.side=bo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}Ft.prototype=Object.assign(Object.create(pr.prototype),{constructor:Ft,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(const e in r){const t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===pu;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(r){const e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(t.blending=this.blending),this.side!==bo&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(i){const a=[];for(const s in i){const o=i[s];delete o.metadata,a.push(o)}return a}if(e){const i=n(r.textures),a=n(r.images);i.length>0&&(t.textures=i),a.length>0&&(t.images=a)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;const e=r.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let i=0;i!==n;++i)t[i]=e[i].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(Ft.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});const Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ll={h:0,s:0,l:0};function sd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function od(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ld(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}class Le{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=zg(e,1),t=Mn(t,0,1),n=Mn(n,0,1),t===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+t):n+t-n*t,a=2*n-i;this.r=sd(a,i,e+1/3),this.g=sd(a,i,e),this.b=sd(a,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i;const a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)){const o=parseFloat(i[1])/360,l=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(o,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const i=n[1],a=i.length;if(a===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(a===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=Sm[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=od(e.r),this.g=od(e.g),this.b=od(e.b),this}copyLinearToSRGB(e){return this.r=ld(e.r),this.g=ld(e.g),this.b=ld(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,i=this.b,a=Math.max(t,n,i),s=Math.min(t,n,i);let o,l;const c=(s+a)/2;if(s===a)o=0,l=0;else{const d=a-s;switch(l=c<=.5?d/(a+s):d/(2-a-s),a){case t:o=(n-i)/d+(n<i?6:0);break;case n:o=(i-t)/d+2;break;case i:o=(t-n)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL($n),$n.h+=e,$n.s+=t,$n.l+=n,this.setHSL($n.h,$n.s,$n.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ll);const n=Wc($n.h,ll.h,t),i=Wc($n.s,ll.s,t),a=Wc($n.l,ll.l,t);return this.setHSL(n,i,a),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}Le.NAMES=Sm;Le.prototype.isColor=!0;Le.prototype.r=1;Le.prototype.g=1;Le.prototype.b=1;class hn extends Ft{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}hn.prototype.isMeshBasicMaterial=!0;const ct=new x,cl=new ie;class Et{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=os,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let i=0,a=e.length;i<a;i++){let s=e[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),s=new Le),t[n++]=s.r,t[n++]=s.g,t[n++]=s.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let i=0,a=e.length;i<a;i++){let s=e[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),s=new ie),t[n++]=s.x,t[n++]=s.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let i=0,a=e.length;i<a;i++){let s=e[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),s=new x),t[n++]=s.x,t[n++]=s.y,t[n++]=s.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let i=0,a=e.length;i<a;i++){let s=e[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),s=new rt),t[n++]=s.x,t[n++]=s.y,t[n++]=s.z,t[n++]=s.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.x=this.getX(t),ct.y=this.getY(t),ct.z=this.getZ(t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.x=this.getX(t),ct.y=this.getY(t),ct.z=this.getZ(t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.x=this.getX(t),ct.y=this.getY(t),ct.z=this.getZ(t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==os&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}Et.prototype.isBufferAttribute=!0;class _u extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Su extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Em extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}Em.prototype.isFloat16BufferAttribute=!0;class Ve extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}}function Tm(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,n=r.length;t<n;++t)r[t]>e&&(e=r[t]);return e}let Jg=0;const si=new Te,cd=new Qe,za=new x,yn=new un,zs=new un,kt=new x;class Ge extends pr{constructor(){super(),Object.defineProperty(this,"id",{value:Jg++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)>65535?Su:_u)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Gt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Ve(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];yn.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new x,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(yn.min,zs.min),yn.expandByPoint(kt),kt.addVectors(yn.max,zs.max),yn.expandByPoint(kt)):(yn.expandByPoint(zs.min),yn.expandByPoint(zs.max))}yn.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)kt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)kt.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(e,c),kt.add(za)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,a=t.normal.array,s=t.uv.array,o=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new Et(new Float32Array(4*o),4));const l=t.tangent.array,c=[],d=[];for(let H=0;H<o;H++)c[H]=new x,d[H]=new x;const h=new x,u=new x,f=new x,p=new ie,v=new ie,y=new ie,g=new x,m=new x;function S(H,$,G){h.fromArray(i,H*3),u.fromArray(i,$*3),f.fromArray(i,G*3),p.fromArray(s,H*2),v.fromArray(s,$*2),y.fromArray(s,G*2),u.sub(h),f.sub(h),v.sub(p),y.sub(p);const P=1/(v.x*y.y-y.x*v.y);isFinite(P)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(P),m.copy(f).multiplyScalar(v.x).addScaledVector(u,-y.x).multiplyScalar(P),c[H].add(g),c[$].add(g),c[G].add(g),d[H].add(m),d[$].add(m),d[G].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let H=0,$=w.length;H<$;++H){const G=w[H],P=G.start,I=G.count;for(let N=P,C=P+I;N<C;N+=3)S(n[N+0],n[N+1],n[N+2])}const T=new x,b=new x,R=new x,D=new x;function B(H){R.fromArray(a,H*3),D.copy(R);const $=c[H];T.copy($),T.sub(R.multiplyScalar(R.dot($))).normalize(),b.crossVectors(D,$);const P=b.dot(d[H])<0?-1:1;l[H*4]=T.x,l[H*4+1]=T.y,l[H*4+2]=T.z,l[H*4+3]=P}for(let H=0,$=w.length;H<$;++H){const G=w[H],P=G.start,I=G.count;for(let N=P,C=P+I;N<C;N+=3)B(n[N+0]),B(n[N+1]),B(n[N+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new x,a=new x,s=new x,o=new x,l=new x,c=new x,d=new x,h=new x;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),y=e.getX(u+2);i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),d.subVectors(s,a),h.subVectors(i,a),d.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(e.attributes[i]===void 0)continue;const s=n[i].array,o=e.attributes[i],l=o.array,c=o.itemSize*t,d=Math.min(l.length,s.length-c);for(let h=0,u=c;h<d;h++,u++)s[u]=l[h]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,p=0;for(let v=0,y=l.length;v<y;v++){f=l[v]*d;for(let g=0;g<d;g++)u[p++]=c[f++]}return new Et(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new Ge().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,d=s.length;c<d;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}Ge.prototype.isBufferGeometry=!0;const Xh=new Te,ka=new Qr,dd=new Kr,er=new x,tr=new x,nr=new x,ud=new x,hd=new x,fd=new x,dl=new x,ul=new x,hl=new x,fl=new ie,pl=new ie,ml=new ie,pd=new x,gl=new x;class Re extends Qe{constructor(e=new Ge,t=new hn){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),dd.copy(n.boundingSphere),dd.applyMatrix4(a),e.ray.intersectsSphere(dd)===!1)||(Xh.copy(a).invert(),ka.copy(e.ray).applyMatrix4(Xh),n.boundingBox!==null&&ka.intersectsBox(n.boundingBox)===!1))return;let s;if(n.isBufferGeometry){const o=n.index,l=n.attributes.position,c=n.morphAttributes.position,d=n.morphTargetsRelative,h=n.attributes.uv,u=n.attributes.uv2,f=n.groups,p=n.drawRange;if(o!==null)if(Array.isArray(i))for(let v=0,y=f.length;v<y;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(g.start+g.count,p.start+p.count);for(let T=S,b=w;T<b;T+=3){const R=o.getX(T),D=o.getX(T+1),B=o.getX(T+2);s=vl(this,m,e,ka,l,c,d,h,u,R,D,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){const S=o.getX(g),w=o.getX(g+1),T=o.getX(g+2);s=vl(this,i,e,ka,l,c,d,h,u,S,w,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(i))for(let v=0,y=f.length;v<y;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(g.start+g.count,p.start+p.count);for(let T=S,b=w;T<b;T+=3){const R=T,D=T+1,B=T+2;s=vl(this,m,e,ka,l,c,d,h,u,R,D,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){const S=g,w=g+1,T=g+2;s=vl(this,i,e,ka,l,c,d,h,u,S,w,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Re.prototype.isMesh=!0;function Kg(r,e,t,n,i,a,s,o){let l;if(e.side===Dt?l=n.intersectTriangle(s,a,i,!0,o):l=n.intersectTriangle(i,a,s,e.side!==an,o),l===null)return null;gl.copy(o),gl.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(gl);return c<t.near||c>t.far?null:{distance:c,point:gl.clone(),object:r}}function vl(r,e,t,n,i,a,s,o,l,c,d,h){er.fromBufferAttribute(i,c),tr.fromBufferAttribute(i,d),nr.fromBufferAttribute(i,h);const u=r.morphTargetInfluences;if(e.morphTargets&&a&&u){dl.set(0,0,0),ul.set(0,0,0),hl.set(0,0,0);for(let p=0,v=a.length;p<v;p++){const y=u[p],g=a[p];y!==0&&(ud.fromBufferAttribute(g,c),hd.fromBufferAttribute(g,d),fd.fromBufferAttribute(g,h),s?(dl.addScaledVector(ud,y),ul.addScaledVector(hd,y),hl.addScaledVector(fd,y)):(dl.addScaledVector(ud.sub(er),y),ul.addScaledVector(hd.sub(tr),y),hl.addScaledVector(fd.sub(nr),y)))}er.add(dl),tr.add(ul),nr.add(hl)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(c,er),r.boneTransform(d,tr),r.boneTransform(h,nr));const f=Kg(r,e,t,n,er,tr,nr,pd);if(f){o&&(fl.fromBufferAttribute(o,c),pl.fromBufferAttribute(o,d),ml.fromBufferAttribute(o,h),f.uv=At.getUV(pd,er,tr,nr,fl,pl,ml,new ie)),l&&(fl.fromBufferAttribute(l,c),pl.fromBufferAttribute(l,d),ml.fromBufferAttribute(l,h),f.uv2=At.getUV(pd,er,tr,nr,fl,pl,ml,new ie));const p={a:c,b:d,c:h,normal:new x,materialIndex:0};At.getNormal(er,tr,nr,p.normal),f.face=p}return f}class Ci extends Ge{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};const o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,s,a,0),p("z","y","x",1,-1,n,t,-e,s,a,1),p("x","z","y",1,1,e,n,t,i,s,2),p("x","z","y",1,-1,e,n,-t,i,s,3),p("x","y","z",1,-1,e,t,n,i,a,4),p("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(h,2));function p(v,y,g,m,S,w,T,b,R,D,B){const H=w/R,$=T/D,G=w/2,P=T/2,I=b/2,N=R+1,C=D+1;let X=0,j=0;const q=new x;for(let Q=0;Q<C;Q++){const K=Q*$-P;for(let de=0;de<N;de++){const fe=de*H-G;q[v]=fe*m,q[y]=K*S,q[g]=I,c.push(q.x,q.y,q.z),q[v]=0,q[y]=0,q[g]=b>0?1:-1,d.push(q.x,q.y,q.z),h.push(de/R),h.push(1-Q/D),X+=1}}for(let Q=0;Q<D;Q++)for(let K=0;K<R;K++){const de=u+K+N*Q,fe=u+K+N*(Q+1),W=u+(K+1)+N*(Q+1),ue=u+(K+1)+N*Q;l.push(de,fe,ue),l.push(fe,W,ue),j+=6}o.addGroup(f,j,B),f+=j,u+=X}}}function ls(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(r){const e={};for(let t=0;t<r.length;t++){const n=ls(r[t]);for(const i in n)e[i]=n[i]}return e}const Am={clone:ls,merge:en};var Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hr extends Ft{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Qg,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}hr.prototype.isShaderMaterial=!0;class nc extends Qe{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new x),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}nc.prototype.isCamera=!0;class qt extends nc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tu*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}qt.prototype.isPerspectiveCamera=!0;const Ha=90,Ga=1;class ic extends Qe{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const i=new qt(Ha,Ga,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new x(1,0,0)),this.add(i);const a=new qt(Ha,Ga,e,t);a.layers=this.layers,a.up.set(0,-1,0),a.lookAt(new x(-1,0,0)),this.add(a);const s=new qt(Ha,Ga,e,t);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(new x(0,1,0)),this.add(s);const o=new qt(Ha,Ga,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(new x(0,-1,0)),this.add(o);const l=new qt(Ha,Ga,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new x(0,0,1)),this.add(l);const c=new qt(Ha,Ga,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new x(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,a,s,o,l,c]=this.children,d=e.xr.enabled,h=e.getRenderTarget();e.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,a),e.setRenderTarget(n,2),e.render(t,s),e.setRenderTarget(n,3),e.render(t,o),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=u,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(h),e.xr.enabled=d}}class So extends Ot{constructor(e,t,n,i,a,s,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Zl,o=o!==void 0?o:lr,super(e,t,n,i,a,s,o,l,c,d),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}So.prototype.isCubeTexture=!0;class Eu extends Li{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new So(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=wn,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ci(5,5,5),a=new hr({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Ai});a.uniforms.tEquirect.value=t;const s=new Re(i,a),o=t.minFilter;return t.minFilter===Kl&&(t.minFilter=Yt),new ic(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}}Eu.prototype.isWebGLCubeRenderTarget=!0;class Tu extends Ot{constructor(e,t,n,i,a,s,o,l,c,d,h,u){super(null,s,o,l,c,d,i,a,h,u),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=c!==void 0?c:Ht,this.minFilter=d!==void 0?d:Ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Tu.prototype.isDataTexture=!0;const Oa=new Kr,xl=new x;class Eo{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,a=new Xn,s=new Xn){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],a=n[1],s=n[2],o=n[3],l=n[4],c=n[5],d=n[6],h=n[7],u=n[8],f=n[9],p=n[10],v=n[11],y=n[12],g=n[13],m=n[14],S=n[15];return t[0].setComponents(o-i,h-l,v-u,S-y).normalize(),t[1].setComponents(o+i,h+l,v+u,S+y).normalize(),t[2].setComponents(o+a,h+c,v+f,S+g).normalize(),t[3].setComponents(o-a,h-c,v-f,S-g).normalize(),t[4].setComponents(o-s,h-d,v-p,S-m).normalize(),t[5].setComponents(o+s,h+d,v+p,S+m).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Oa)}intersectsSprite(e){return Oa.center.set(0,0,0),Oa.radius=.7071067811865476,Oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oa)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(xl.x=i.normal.x>0?e.max.x:e.min.x,xl.y=i.normal.y>0?e.max.y:e.min.y,xl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lm(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function tv(r,e){const t=e.isWebGL2,n=new WeakMap;function i(c,d){const h=c.array,u=c.usage,f=r.createBuffer();r.bindBuffer(d,f),r.bufferData(d,h,u),c.onUploadCallback();let p=5126;return h instanceof Float32Array?p=5126:h instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):h instanceof Uint16Array?c.isFloat16BufferAttribute?t?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:h instanceof Int16Array?p=5122:h instanceof Uint32Array?p=5125:h instanceof Int32Array?p=5124:h instanceof Int8Array?p=5120:h instanceof Uint8Array&&(p=5121),{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function a(c,d,h){const u=d.array,f=d.updateRange;r.bindBuffer(h,c),f.count===-1?r.bufferSubData(h,0,u):(t?r.bufferSubData(h,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):r.bufferSubData(h,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1)}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d&&(r.deleteBuffer(d.buffer),n.delete(c))}function l(c,d){if(c.isGLBufferAttribute){const u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h===void 0?n.set(c,i(c,d)):h.version<c.version&&(a(h.buffer,c,d),h.version=c.version)}return{get:s,remove:o,update:l}}class uo extends Ge{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=e/o,u=t/l,f=[],p=[],v=[],y=[];for(let g=0;g<d;g++){const m=g*u-s;for(let S=0;S<c;S++){const w=S*h-a;p.push(w,-m,0),v.push(0,0,1),y.push(S/o),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let m=0;m<o;m++){const S=m+c*g,w=m+c*(g+1),T=m+1+c*(g+1),b=m+1+c*g;f.push(S,w,b),f.push(w,T,b)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(y,2))}}var nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,av=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov="vec3 transformed = vec3( position );",lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`,dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,yv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,bv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mv=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,Lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dv=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,kv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`,Ov=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`,Uv=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vv=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,Wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,qv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`,Yv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zv=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,nx=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,cx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,hx=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,px=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ex=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tx=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
#endif`,Ax=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,zx=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,kx=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Hx=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Gx=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Ox=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Ux=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,$x=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,jx=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s1=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`,g1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,v1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,b1=`#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,w1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;const $e={alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:rv,aomap_fragment:av,aomap_pars_fragment:sv,begin_vertex:ov,beginnormal_vertex:lv,bsdfs:cv,bumpmap_pars_fragment:dv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:xv,common:yv,cube_uv_reflection_fragment:bv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:wv,displacementmap_vertex:_v,emissivemap_fragment:Sv,emissivemap_pars_fragment:Ev,encodings_fragment:Tv,encodings_pars_fragment:Av,envmap_fragment:Lv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Cv,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:Uv,envmap_vertex:Iv,fog_vertex:Dv,fog_pars_vertex:Fv,fog_fragment:Nv,fog_pars_fragment:Bv,gradientmap_pars_fragment:zv,lightmap_fragment:kv,lightmap_pars_fragment:Hv,lights_lambert_vertex:Gv,lights_pars_begin:Ov,lights_toon_fragment:$v,lights_toon_pars_fragment:Vv,lights_phong_fragment:Wv,lights_phong_pars_fragment:Xv,lights_physical_fragment:qv,lights_physical_pars_fragment:Yv,lights_fragment_begin:Zv,lights_fragment_maps:jv,lights_fragment_end:Jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:sx,metalnessmap_pars_fragment:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:dx,normal_fragment_begin:ux,normal_fragment_maps:hx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,packing:vx,premultiplied_alpha_fragment:xx,project_vertex:yx,dithering_fragment:bx,dithering_pars_fragment:Mx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Lx,skinning_pars_vertex:Px,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Ix,specularmap_pars_fragment:Dx,tonemapping_fragment:Fx,tonemapping_pars_fragment:Nx,transmissionmap_fragment:Bx,transmissionmap_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Hx,uv_vertex:Gx,uv2_pars_fragment:Ox,uv2_pars_vertex:Ux,uv2_vertex:$x,worldpos_vertex:Vx,background_frag:Wx,background_vert:Xx,cube_frag:qx,cube_vert:Yx,depth_frag:Zx,depth_vert:jx,distanceRGBA_frag:Jx,distanceRGBA_vert:Kx,equirect_frag:Qx,equirect_vert:e1,linedashed_frag:t1,linedashed_vert:n1,meshbasic_frag:i1,meshbasic_vert:r1,meshlambert_frag:a1,meshlambert_vert:s1,meshmatcap_frag:o1,meshmatcap_vert:l1,meshtoon_frag:c1,meshtoon_vert:d1,meshphong_frag:u1,meshphong_vert:h1,meshphysical_frag:f1,meshphysical_vert:p1,normal_frag:m1,normal_vert:g1,points_frag:v1,points_vert:x1,shadow_frag:y1,shadow_vert:b1,sprite_frag:M1,sprite_vert:w1},ce={common:{diffuse:{value:new Le(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new Gt},uv2Transform:{value:new Gt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Le(15658734)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Gt}}},qn={basic:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:en([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:en([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:en([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:en([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:en([ce.points,ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:en([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:en([ce.common,ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:en([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.normal_vert,fragmentShader:$e.normal_frag},sprite:{uniforms:en([ce.sprite,ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},cube:{uniforms:en([ce.envmap,{opacity:{value:1}}]),vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:en([ce.common,ce.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:en([ce.lights,ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};qn.physical={uniforms:en([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ie(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new Le(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};function _1(r,e,t,n,i){const a=new Le(0);let s=0,o,l,c=null,d=0,h=null;function u(p,v,y,g){let m=v.isScene===!0?v.background:null;m&&m.isTexture&&(m=e.get(m));const S=r.xr,w=S.getSession&&S.getSession();w&&w.environmentBlendMode==="additive"&&(m=null),m===null?f(a,s):m&&m.isColor&&(f(m,1),g=!0),(r.autoClear||g)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),m&&(m.isCubeTexture||m.mapping===wo)?(l===void 0&&(l=new Re(new Ci(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:ls(qn.cube.uniforms),vertexShader:qn.cube.vertexShader,fragmentShader:qn.cube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m._needsFlipEnvMap?-1:1,(c!==m||d!==m.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,c=m,d=m.version,h=r.toneMapping),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Re(new uo(2,2),new hr({name:"BackgroundMaterial",uniforms:ls(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:bo,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||h!==r.toneMapping)&&(o.material.needsUpdate=!0,c=m,d=m.version,h=r.toneMapping),p.unshift(o,o.geometry,o.material,0,0,null))}function f(p,v){t.buffers.color.setClear(p.r,p.g,p.b,v,i)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),s=v,f(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(p){s=p,f(a,s)},render:u}}function S1(r,e,t,n){const i=r.getParameter(34921),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||a!==null,o={},l=v(null);let c=l;function d(P,I,N,C,X){let j=!1;if(s){const q=p(C,N,I);c!==q&&(c=q,u(c.object)),j=y(C,X),j&&g(C,X)}else{const q=I.wireframe===!0;(c.geometry!==C.id||c.program!==N.id||c.wireframe!==q)&&(c.geometry=C.id,c.program=N.id,c.wireframe=q,j=!0)}P.isInstancedMesh===!0&&(j=!0),X!==null&&t.update(X,34963),j&&(R(P,I,N,C),X!==null&&r.bindBuffer(34963,t.get(X).buffer))}function h(){return n.isWebGL2?r.createVertexArray():a.createVertexArrayOES()}function u(P){return n.isWebGL2?r.bindVertexArray(P):a.bindVertexArrayOES(P)}function f(P){return n.isWebGL2?r.deleteVertexArray(P):a.deleteVertexArrayOES(P)}function p(P,I,N){const C=N.wireframe===!0;let X=o[P.id];X===void 0&&(X={},o[P.id]=X);let j=X[I.id];j===void 0&&(j={},X[I.id]=j);let q=j[C];return q===void 0&&(q=v(h()),j[C]=q),q}function v(P){const I=[],N=[],C=[];for(let X=0;X<i;X++)I[X]=0,N[X]=0,C[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:C,object:P,attributes:{},index:null}}function y(P,I){const N=c.attributes,C=P.attributes;let X=0;for(const j in C){const q=N[j],Q=C[j];if(q===void 0||q.attribute!==Q||q.data!==Q.data)return!0;X++}return c.attributesNum!==X||c.index!==I}function g(P,I){const N={},C=P.attributes;let X=0;for(const j in C){const q=C[j],Q={};Q.attribute=q,q.data&&(Q.data=q.data),N[j]=Q,X++}c.attributes=N,c.attributesNum=X,c.index=I}function m(){const P=c.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function S(P){w(P,0)}function w(P,I){const N=c.newAttributes,C=c.enabledAttributes,X=c.attributeDivisors;N[P]=1,C[P]===0&&(r.enableVertexAttribArray(P),C[P]=1),X[P]!==I&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),X[P]=I)}function T(){const P=c.newAttributes,I=c.enabledAttributes;for(let N=0,C=I.length;N<C;N++)I[N]!==P[N]&&(r.disableVertexAttribArray(N),I[N]=0)}function b(P,I,N,C,X,j){n.isWebGL2===!0&&(N===5124||N===5125)?r.vertexAttribIPointer(P,I,N,X,j):r.vertexAttribPointer(P,I,N,C,X,j)}function R(P,I,N,C){if(n.isWebGL2===!1&&(P.isInstancedMesh||C.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const X=C.attributes,j=N.getAttributes(),q=I.defaultAttributeValues;for(const Q in j){const K=j[Q];if(K>=0){const de=X[Q];if(de!==void 0){const fe=de.normalized,W=de.itemSize,ue=t.get(de);if(ue===void 0)continue;const pe=ue.buffer,ye=ue.type,ge=ue.bytesPerElement;if(de.isInterleavedBufferAttribute){const ke=de.data,Ie=ke.stride,Fe=de.offset;ke&&ke.isInstancedInterleavedBuffer?(w(K,ke.meshPerAttribute),C._maxInstanceCount===void 0&&(C._maxInstanceCount=ke.meshPerAttribute*ke.count)):S(K),r.bindBuffer(34962,pe),b(K,W,ye,fe,Ie*ge,Fe*ge)}else de.isInstancedBufferAttribute?(w(K,de.meshPerAttribute),C._maxInstanceCount===void 0&&(C._maxInstanceCount=de.meshPerAttribute*de.count)):S(K),r.bindBuffer(34962,pe),b(K,W,ye,fe,0,0)}else if(Q==="instanceMatrix"){const fe=t.get(P.instanceMatrix);if(fe===void 0)continue;const W=fe.buffer,ue=fe.type;w(K+0,1),w(K+1,1),w(K+2,1),w(K+3,1),r.bindBuffer(34962,W),r.vertexAttribPointer(K+0,4,ue,!1,64,0),r.vertexAttribPointer(K+1,4,ue,!1,64,16),r.vertexAttribPointer(K+2,4,ue,!1,64,32),r.vertexAttribPointer(K+3,4,ue,!1,64,48)}else if(Q==="instanceColor"){const fe=t.get(P.instanceColor);if(fe===void 0)continue;const W=fe.buffer,ue=fe.type;w(K,1),r.bindBuffer(34962,W),r.vertexAttribPointer(K,3,ue,!1,12,0)}else if(q!==void 0){const fe=q[Q];if(fe!==void 0)switch(fe.length){case 2:r.vertexAttrib2fv(K,fe);break;case 3:r.vertexAttrib3fv(K,fe);break;case 4:r.vertexAttrib4fv(K,fe);break;default:r.vertexAttrib1fv(K,fe)}}}}T()}function D(){$();for(const P in o){const I=o[P];for(const N in I){const C=I[N];for(const X in C)f(C[X].object),delete C[X];delete I[N]}delete o[P]}}function B(P){if(o[P.id]===void 0)return;const I=o[P.id];for(const N in I){const C=I[N];for(const X in C)f(C[X].object),delete C[X];delete I[N]}delete o[P.id]}function H(P){for(const I in o){const N=o[I];if(N[P.id]===void 0)continue;const C=N[P.id];for(const X in C)f(C[X].object),delete C[X];delete N[P.id]}}function $(){G(),c!==l&&(c=l,u(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:$,resetDefaultState:G,dispose:D,releaseStatesOfGeometry:B,releaseStatesOfProgram:H,initAttributes:m,enableAttribute:S,disableUnusedAttributes:T}}function E1(r,e,t,n){const i=n.isWebGL2;let a;function s(c){a=c}function o(c,d){r.drawArrays(a,c,d),t.update(d,a,1)}function l(c,d,h){if(h===0)return;let u,f;if(i)u=r,f="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](a,c,d,h),t.update(d,a,h)}this.setMode=s,this.render=o,this.renderInstances=l}function T1(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){if(b==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&r instanceof WebGL2ComputeRenderingContext;let o=t.precision!==void 0?t.precision:"highp";const l=a(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=t.logarithmicDepthBuffer===!0,d=r.getParameter(34930),h=r.getParameter(35660),u=r.getParameter(3379),f=r.getParameter(34076),p=r.getParameter(34921),v=r.getParameter(36347),y=r.getParameter(36348),g=r.getParameter(36349),m=h>0,S=s||e.has("OES_texture_float"),w=m&&S,T=s?r.getParameter(36183):0;return{isWebGL2:s,getMaxAnisotropy:i,getMaxPrecision:a,precision:o,logarithmicDepthBuffer:c,maxTextures:d,maxVertexTextures:h,maxTextureSize:u,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:m,floatFragmentTextures:S,floatVertexTextures:w,maxSamples:T}}function A1(r){const e=this;let t=null,n=0,i=!1,a=!1;const s=new Xn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u,f){const p=h.length!==0||u||n!==0||i;return i=u,t=d(h,f,0),n=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1,c()},this.setState=function(h,u,f){const p=h.clippingPlanes,v=h.clipIntersection,y=h.clipShadows,g=r.get(h);if(!i||p===null||p.length===0||a&&!y)a?d(null):c();else{const m=a?0:n,S=m*4;let w=g.clippingState||null;l.value=w,w=d(p,u,S,f);for(let T=0;T!==S;++T)w[T]=t[T];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,p){const v=h!==null?h.length:0;let y=null;if(v!==0){if(y=l.value,p!==!0||y===null){const g=f+v*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<g)&&(y=new Float32Array(g));for(let S=0,w=f;S!==v;++S,w+=4)s.copy(h[S]).applyMatrix4(m,o),s.normal.toArray(y,w),y[w+3]=s.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,y}}function L1(r){let e=new WeakMap;function t(s,o){return o===Ul?s.mapping=Zl:o===Od&&(s.mapping=jl),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===Ul||o===Od)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=r.getRenderTarget(),d=new Eu(l.height/2);return d.fromEquirectangularTexture(r,s),e.set(s,d),r.setRenderTarget(c),s.addEventListener("dispose",i),t(d.texture,s.mapping)}else return null}}return s}function i(s){const o=s.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}function P1(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function C1(r,e,t,n){const i={},a=new WeakMap;function s(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",s),delete i[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",s),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)e.update(u[p],34962);const f=h.morphAttributes;for(const p in f){const v=f[p];for(let y=0,g=v.length;y<g;y++)e.update(v[y],34962)}}function c(h){const u=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const m=f.array;v=f.version;for(let S=0,w=m.length;S<w;S+=3){const T=m[S+0],b=m[S+1],R=m[S+2];u.push(T,b,b,R,R,T)}}else{const m=p.array;v=p.version;for(let S=0,w=m.length/3-1;S<w;S+=3){const T=S+0,b=S+1,R=S+2;u.push(T,b,b,R,R,T)}}const y=new(Tm(u)>65535?Su:_u)(u,1);y.version=v;const g=a.get(h);g&&e.remove(g),a.set(h,y)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function R1(r,e,t,n){const i=n.isWebGL2;let a;function s(u){a=u}let o,l;function c(u){o=u.type,l=u.bytesPerElement}function d(u,f){r.drawElements(a,f,o,u*l),t.update(f,a,1)}function h(u,f,p){if(p===0)return;let v,y;if(i)v=r,y="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[y](a,f,o,u*l,p),t.update(f,a,p)}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=h}function I1(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case 4:t.triangles+=o*(a/3);break;case 1:t.lines+=o*(a/2);break;case 3:t.lines+=o*(a-1);break;case 2:t.lines+=o*a;break;case 0:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function D1(r,e){return r[0]-e[0]}function F1(r,e){return Math.abs(e[1])-Math.abs(r[1])}function N1(r){const e={},t=new Float32Array(8),n=[];for(let a=0;a<8;a++)n[a]=[a,0];function i(a,s,o,l){const c=a.morphTargetInfluences,d=c===void 0?0:c.length;let h=e[s.id];if(h===void 0){h=[];for(let y=0;y<d;y++)h[y]=[y,0];e[s.id]=h}for(let y=0;y<d;y++){const g=h[y];g[0]=y,g[1]=c[y]}h.sort(F1);for(let y=0;y<8;y++)y<d&&h[y][1]?(n[y][0]=h[y][0],n[y][1]=h[y][1]):(n[y][0]=Number.MAX_SAFE_INTEGER,n[y][1]=0);n.sort(D1);const u=o.morphTargets&&s.morphAttributes.position,f=o.morphNormals&&s.morphAttributes.normal;let p=0;for(let y=0;y<8;y++){const g=n[y],m=g[0],S=g[1];m!==Number.MAX_SAFE_INTEGER&&S?(u&&s.getAttribute("morphTarget"+y)!==u[m]&&s.setAttribute("morphTarget"+y,u[m]),f&&s.getAttribute("morphNormal"+y)!==f[m]&&s.setAttribute("morphNormal"+y,f[m]),t[y]=S,p+=S):(u&&s.hasAttribute("morphTarget"+y)===!0&&s.deleteAttribute("morphTarget"+y),f&&s.hasAttribute("morphNormal"+y)===!0&&s.deleteAttribute("morphNormal"+y),t[y]=0)}const v=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:i}}function B1(r,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);return i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),h}function s(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}class Au extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Au.prototype.isDataTexture2DArray=!0;class Lu extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Lu.prototype.isDataTexture3D=!0;const Pm=new Ot,z1=new Au,k1=new Lu,Cm=new So,qh=[],Yh=[],Zh=new Float32Array(16),jh=new Float32Array(9),Jh=new Float32Array(4);function fs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let a=qh[i];if(a===void 0&&(a=new Float32Array(i),qh[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function on(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function tn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Rm(r,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function H1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function G1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2fv(this.addr,e),tn(t,e)}}function O1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;r.uniform3fv(this.addr,e),tn(t,e)}}function U1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4fv(this.addr,e),tn(t,e)}}function $1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(on(t,n))return;Jh.set(n),r.uniformMatrix2fv(this.addr,!1,Jh),tn(t,n)}}function V1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(on(t,n))return;jh.set(n),r.uniformMatrix3fv(this.addr,!1,jh),tn(t,n)}}function W1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(on(t,n))return;Zh.set(n),r.uniformMatrix4fv(this.addr,!1,Zh),tn(t,n)}}function X1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function q1(r,e){const t=this.cache;on(t,e)||(r.uniform2iv(this.addr,e),tn(t,e))}function Y1(r,e){const t=this.cache;on(t,e)||(r.uniform3iv(this.addr,e),tn(t,e))}function Z1(r,e){const t=this.cache;on(t,e)||(r.uniform4iv(this.addr,e),tn(t,e))}function j1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function J1(r,e){const t=this.cache;on(t,e)||(r.uniform2uiv(this.addr,e),tn(t,e))}function K1(r,e){const t=this.cache;on(t,e)||(r.uniform3uiv(this.addr,e),tn(t,e))}function Q1(r,e){const t=this.cache;on(t,e)||(r.uniform4uiv(this.addr,e),tn(t,e))}function ey(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||Pm,i)}function ty(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||k1,i)}function ny(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||Cm,i)}function iy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||z1,i)}function ry(r){switch(r){case 5126:return H1;case 35664:return G1;case 35665:return O1;case 35666:return U1;case 35674:return $1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return j1;case 36294:return J1;case 36295:return K1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ay(r,e){r.uniform1fv(this.addr,e)}function sy(r,e){const t=fs(e,this.size,2);r.uniform2fv(this.addr,t)}function oy(r,e){const t=fs(e,this.size,3);r.uniform3fv(this.addr,t)}function ly(r,e){const t=fs(e,this.size,4);r.uniform4fv(this.addr,t)}function cy(r,e){const t=fs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function dy(r,e){const t=fs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function uy(r,e){const t=fs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function hy(r,e){r.uniform1iv(this.addr,e)}function fy(r,e){r.uniform2iv(this.addr,e)}function py(r,e){r.uniform3iv(this.addr,e)}function my(r,e){r.uniform4iv(this.addr,e)}function gy(r,e){r.uniform1uiv(this.addr,e)}function vy(r,e){r.uniform2uiv(this.addr,e)}function xy(r,e){r.uniform3uiv(this.addr,e)}function yy(r,e){r.uniform4uiv(this.addr,e)}function by(r,e,t){const n=e.length,i=Rm(t,n);r.uniform1iv(this.addr,i);for(let a=0;a!==n;++a)t.safeSetTexture2D(e[a]||Pm,i[a])}function My(r,e,t){const n=e.length,i=Rm(t,n);r.uniform1iv(this.addr,i);for(let a=0;a!==n;++a)t.safeSetTextureCube(e[a]||Cm,i[a])}function wy(r){switch(r){case 5126:return ay;case 35664:return sy;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return dy;case 35676:return uy;case 5124:case 35670:return hy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return vy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35680:case 36300:case 36308:case 36293:return My}}function _y(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=ry(e.type)}function Im(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=wy(e.type)}Im.prototype.updateCache=function(r){const e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),tn(e,r)};function Dm(r){this.id=r,this.seq=[],this.map={}}Dm.prototype.setValue=function(r,e,t){const n=this.seq;for(let i=0,a=n.length;i!==a;++i){const s=n[i];s.setValue(r,e[s.id],t)}};const md=/(\w+)(\])?(\[|\.)?/g;function Kh(r,e){r.seq.push(e),r.map[e.id]=e}function Sy(r,e,t){const n=r.name,i=n.length;for(md.lastIndex=0;;){const a=md.exec(n),s=md.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===i){Kh(t,c===void 0?new _y(o,r,e):new Im(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new Dm(o),Kh(t,h)),t=h}}}function cr(r,e){this.seq=[],this.map={};const t=r.getProgramParameter(e,35718);for(let n=0;n<t;++n){const i=r.getActiveUniform(e,n),a=r.getUniformLocation(e,i.name);Sy(i,a,this)}}cr.prototype.setValue=function(r,e,t,n){const i=this.map[e];i!==void 0&&i.setValue(r,t,n)};cr.prototype.setOptional=function(r,e,t){const n=e[t];n!==void 0&&this.setValue(r,t,n)};cr.upload=function(r,e,t,n){for(let i=0,a=e.length;i!==a;++i){const s=e[i],o=t[s.id];o.needsUpdate!==!1&&s.setValue(r,o.value,n)}};cr.seqWithValue=function(r,e){const t=[];for(let n=0,i=r.length;n!==i;++n){const a=r[n];a.id in e&&t.push(a)}return t};function Qh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}let Ey=0;function Ty(r){const e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Fm(r){switch(r){case sn:return["Linear","( value )"];case _o:return["sRGB","( value )"];case tc:return["RGBE","( value )"];case bu:return["RGBM","( value, 7.0 )"];case Mu:return["RGBM","( value, 16.0 )"];case wu:return["RGBD","( value, 256.0 )"];case ec:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case vm:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function ef(r,e,t){const n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const a=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+i+Ty(a)}function ks(r,e){const t=Fm(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function Ay(r,e){const t=Fm(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Ly(r,e){let t;switch(e){case gp:t="Linear";break;case vp:t="Reinhard";break;case xp:t="OptimizedCineon";break;case vu:t="ACESFilmic";break;case yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Py(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(js).join(`
`)}function Cy(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ry(r,e){const t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i).name;t[s]=r.getAttribLocation(e,s)}return t}function js(r){return r!==""}function tf(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(r){return r.replace(Iy,Dy)}function Dy(r,e){const t=$e[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return nu(t)}const Fy=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(r){return r.replace(Ny,Nm).replace(Fy,By)}function By(r,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Nm(r,e,t,n)}function Nm(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function af(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ja&&(e="SHADOWMAP_TYPE_VSM"),e}function ky(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Zl:case jl:e="ENVMAP_TYPE_CUBE";break;case wo:case Jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case jl:case Jl:e="ENVMAP_MODE_REFRACTION";break}return e}function Gy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Mo:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function Oy(r,e,t,n){const i=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=zy(t),c=ky(t),d=Hy(t),h=Gy(t),u=r.gammaFactor>0?r.gammaFactor:1,f=t.isWebGL2?"":Py(t),p=Cy(a),v=i.createProgram();let y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=[p].filter(js).join(`
`),y.length>0&&(y+=`
`),g=[f,p].filter(js).join(`
`),g.length>0&&(g+=`
`)):(y=[af(t),"#define SHADER_NAME "+t.shaderName,p,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+u,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[f,af(t),"#define SHADER_NAME "+t.shaderName,p,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?$e.tonemapping_pars_fragment:"",t.toneMapping!==qr?Ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",$e.encodings_pars_fragment,t.map?ks("mapTexelToLinear",t.mapEncoding):"",t.matcap?ks("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?ks("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?ks("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?ks("lightMapTexelToLinear",t.lightMapEncoding):"",Ay("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),s=nu(s),s=tf(s,t),s=nf(s,t),o=nu(o),o=tf(o,t),o=nf(o,t),s=rf(s),o=rf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===eu?"":"out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+y+s,w=m+g+o,T=Qh(i,35633,S),b=Qh(i,35632,w);if(i.attachShader(v,T),i.attachShader(v,b),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),r.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),H=i.getShaderInfoLog(T).trim(),$=i.getShaderInfoLog(b).trim();let G=!0,P=!0;if(i.getProgramParameter(v,35714)===!1){G=!1;const I=ef(i,T,"vertex"),N=ef(i,b,"fragment");console.error("THREE.WebGLProgram: shader error: ",i.getError(),"35715",i.getProgramParameter(v,35715),"gl.getProgramInfoLog",B,I,N)}else B!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",B):(H===""||$==="")&&(P=!1);P&&(this.diagnostics={runnable:G,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:g}})}i.deleteShader(T),i.deleteShader(b);let R;this.getUniforms=function(){return R===void 0&&(R=new cr(i,v)),R};let D;return this.getAttributes=function(){return D===void 0&&(D=Ry(i,v)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=Ey++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}function Uy(r,e,t,n,i,a){const s=[],o=n.isWebGL2,l=n.logarithmicDepthBuffer,c=n.floatVertexTextures,d=n.maxVertexUniforms,h=n.vertexTextures;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},p=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(b){const D=b.skeleton.bones;if(c)return 1024;{const H=Math.floor((d-20)/4),$=Math.min(H,D.length);return $<D.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+D.length+" bones. This GPU supports "+$+"."),0):$}}function y(b){let R;return b&&b.isTexture?R=b.encoding:b&&b.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),R=b.texture.encoding):R=sn,R}function g(b,R,D,B,H){const $=B.fog,G=b.isMeshStandardMaterial?B.environment:null,P=e.get(b.envMap||G),I=f[b.type],N=H.isSkinnedMesh?v(H):0;b.precision!==null&&(u=n.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let C,X;if(I){const Q=qn[I];C=Q.vertexShader,X=Q.fragmentShader}else C=b.vertexShader,X=b.fragmentShader;const j=r.getRenderTarget();return{isWebGL2:o,shaderID:I,shaderName:b.type,vertexShader:C,fragmentShader:X,defines:b.defines,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,instancing:H.isInstancedMesh===!0,instancingColor:H.isInstancedMesh===!0&&H.instanceColor!==null,supportsVertexTextures:h,outputEncoding:j!==null?y(j.texture):r.outputEncoding,map:!!b.map,mapEncoding:y(b.map),matcap:!!b.matcap,matcapEncoding:y(b.matcap),envMap:!!P,envMapMode:P&&P.mapping,envMapEncoding:y(P),envMapCubeUV:!!P&&(P.mapping===wo||P.mapping===Jl),lightMap:!!b.lightMap,lightMapEncoding:y(b.lightMap),aoMap:!!b.aoMap,emissiveMap:!!b.emissiveMap,emissiveMapEncoding:y(b.emissiveMap),bumpMap:!!b.bumpMap,normalMap:!!b.normalMap,objectSpaceNormalMap:b.normalMapType===bm,tangentSpaceNormalMap:b.normalMapType===jr,clearcoatMap:!!b.clearcoatMap,clearcoatRoughnessMap:!!b.clearcoatRoughnessMap,clearcoatNormalMap:!!b.clearcoatNormalMap,displacementMap:!!b.displacementMap,roughnessMap:!!b.roughnessMap,metalnessMap:!!b.metalnessMap,specularMap:!!b.specularMap,alphaMap:!!b.alphaMap,gradientMap:!!b.gradientMap,sheen:!!b.sheen,transmissionMap:!!b.transmissionMap,combine:b.combine,vertexTangents:b.normalMap&&b.vertexTangents,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&H.geometry&&H.geometry.attributes.color&&H.geometry.attributes.color.itemSize===4,vertexUvs:!!b.map||!!b.bumpMap||!!b.normalMap||!!b.specularMap||!!b.alphaMap||!!b.emissiveMap||!!b.roughnessMap||!!b.metalnessMap||!!b.clearcoatMap||!!b.clearcoatRoughnessMap||!!b.clearcoatNormalMap||!!b.displacementMap||!!b.transmissionMap,uvsVertexOnly:!(b.map||b.bumpMap||b.normalMap||b.specularMap||b.alphaMap||b.emissiveMap||b.roughnessMap||b.metalnessMap||b.clearcoatNormalMap||b.transmissionMap)&&!!b.displacementMap,fog:!!$,useFog:b.fog,fogExp2:$&&$.isFogExp2,flatShading:!!b.flatShading,sizeAttenuation:b.sizeAttenuation,logarithmicDepthBuffer:l,skinning:b.skinning&&N>0,maxBones:N,useVertexTexture:c,morphTargets:b.morphTargets,morphNormals:b.morphNormals,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:b.toneMapped?r.toneMapping:qr,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:b.premultipliedAlpha,alphaTest:b.alphaTest,doubleSided:b.side===an,flipSided:b.side===Dt,depthPacking:b.depthPacking!==void 0?b.depthPacking:!1,index0AttributeName:b.index0AttributeName,extensionDerivatives:b.extensions&&b.extensions.derivatives,extensionFragDepth:b.extensions&&b.extensions.fragDepth,extensionDrawBuffers:b.extensions&&b.extensions.drawBuffers,extensionShaderTextureLOD:b.extensions&&b.extensions.shaderTextureLOD,rendererExtensionFragDepth:o||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:o||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:o||t.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.fragmentShader),R.push(b.vertexShader)),b.defines!==void 0)for(const D in b.defines)R.push(D),R.push(b.defines[D]);if(b.isRawShaderMaterial===!1){for(let D=0;D<p.length;D++)R.push(b[p[D]]);R.push(r.outputEncoding),R.push(r.gammaFactor)}return R.push(b.customProgramCacheKey),R.join()}function S(b){const R=f[b.type];let D;if(R){const B=qn[R];D=Am.clone(B.uniforms)}else D=b.uniforms;return D}function w(b,R){let D;for(let B=0,H=s.length;B<H;B++){const $=s[B];if($.cacheKey===R){D=$,++D.usedTimes;break}}return D===void 0&&(D=new Oy(r,R,b,i),s.push(D)),D}function T(b){if(--b.usedTimes===0){const R=s.indexOf(b);s[R]=s[s.length-1],s.pop(),b.destroy()}}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:w,releaseProgram:T,programs:s}}function $y(){let r=new WeakMap;function e(a){let s=r.get(a);return s===void 0&&(s={},r.set(a,s)),s}function t(a){r.delete(a)}function n(a,s,o){r.get(a)[s]=o}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Vy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function sf(r){const e=[];let t=0;const n=[],i=[],a={id:-1};function s(){t=0,n.length=0,i.length=0}function o(u,f,p,v,y,g){let m=e[t];const S=r.get(p);return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,program:S.program||a,groupOrder:v,renderOrder:u.renderOrder,z:y,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.program=S.program||a,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function l(u,f,p,v,y,g){const m=o(u,f,p,v,y,g);(p.transparent===!0?i:n).push(m)}function c(u,f,p,v,y,g){const m=o(u,f,p,v,y,g);(p.transparent===!0?i:n).unshift(m)}function d(u,f){n.length>1&&n.sort(u||Vy),i.length>1&&i.sort(f||Wy)}function h(){for(let u=t,f=e.length;u<f;u++){const p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.program=null,p.group=null}}return{opaque:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:d}}function Xy(r){let e=new WeakMap;function t(i,a){let s;return e.has(i)===!1?(s=new sf(r),e.set(i,[s])):a>=e.get(i).length?(s=new sf(r),e.get(i).push(s)):s=e.get(i)[a],s}function n(){e=new WeakMap}return{get:t,dispose:n}}function qy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new Le};break;case"SpotLight":t={position:new x,direction:new x,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new x,halfWidth:new x,halfHeight:new x};break}return r[e.id]=t,t}}}function Yy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Zy=0;function jy(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function Jy(r,e){const t=new qy,n=Yy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let d=0;d<9;d++)i.probe.push(new x);const a=new x,s=new Te,o=new Te;function l(d){let h=0,u=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,v=0,y=0,g=0,m=0,S=0,w=0,T=0;d.sort(jy);for(let R=0,D=d.length;R<D;R++){const B=d[R],H=B.color,$=B.intensity,G=B.distance,P=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=H.r*$,u+=H.g*$,f+=H.b*$;else if(B.isLightProbe)for(let I=0;I<9;I++)i.probe[I].addScaledVector(B.sh.coefficients[I],$);else if(B.isDirectionalLight){const I=t.get(B);if(I.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const N=B.shadow,C=n.get(B);C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=B.shadow.matrix,S++}i.directional[p]=I,p++}else if(B.isSpotLight){const I=t.get(B);if(I.position.setFromMatrixPosition(B.matrixWorld),I.color.copy(H).multiplyScalar($),I.distance=G,I.coneCos=Math.cos(B.angle),I.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),I.decay=B.decay,B.castShadow){const N=B.shadow,C=n.get(B);C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,i.spotShadow[y]=C,i.spotShadowMap[y]=P,i.spotShadowMatrix[y]=B.shadow.matrix,T++}i.spot[y]=I,y++}else if(B.isRectAreaLight){const I=t.get(B);I.color.copy(H).multiplyScalar($),I.halfWidth.set(B.width*.5,0,0),I.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=I,g++}else if(B.isPointLight){const I=t.get(B);if(I.color.copy(B.color).multiplyScalar(B.intensity),I.distance=B.distance,I.decay=B.decay,B.castShadow){const N=B.shadow,C=n.get(B);C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,C.shadowCameraNear=N.camera.near,C.shadowCameraFar=N.camera.far,i.pointShadow[v]=C,i.pointShadowMap[v]=P,i.pointShadowMatrix[v]=B.shadow.matrix,w++}i.point[v]=I,v++}else if(B.isHemisphereLight){const I=t.get(B);I.skyColor.copy(B.color).multiplyScalar($),I.groundColor.copy(B.groundColor).multiplyScalar($),i.hemi[m]=I,m++}}g>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const b=i.hash;(b.directionalLength!==p||b.pointLength!==v||b.spotLength!==y||b.rectAreaLength!==g||b.hemiLength!==m||b.numDirectionalShadows!==S||b.numPointShadows!==w||b.numSpotShadows!==T)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotShadowMatrix.length=T,b.directionalLength=p,b.pointLength=v,b.spotLength=y,b.rectAreaLength=g,b.hemiLength=m,b.numDirectionalShadows=S,b.numPointShadows=w,b.numSpotShadows=T,i.version=Zy++)}function c(d,h){let u=0,f=0,p=0,v=0,y=0;const g=h.matrixWorldInverse;for(let m=0,S=d.length;m<S;m++){const w=d[m];if(w.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),u++}else if(w.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),p++}else if(w.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const T=i.hemi[y];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),T.direction.normalize(),y++}}}return{setup:l,setupView:c,state:i}}function of(r,e){const t=new Jy(r,e),n=[],i=[];function a(){n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function l(){t.setup(n)}function c(h){t.setupView(n,h)}return{init:a,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function Ky(r,e){let t=new WeakMap;function n(a,s=0){let o;return t.has(a)===!1?(o=new of(r,e),t.set(a,[o])):s>=t.get(a).length?(o=new of(r,e),t.get(a).push(o)):o=t.get(a)[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}class Pu extends Ft{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=xm,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Pu.prototype.isMeshDepthMaterial=!0;class Cu extends Ft{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new x,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}Cu.prototype.isMeshDistanceMaterial=!0;var Qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function Bm(r,e,t){let n=new Eo;const i=new ie,a=new ie,s=new rt,o=[],l=[],c={},d=t.maxTextureSize,h={0:Dt,1:bo,2:an},u=new hr({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:eb,fragmentShader:Qy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ge;p.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(p,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu,this.render=function(b,R,D){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||b.length===0)return;const B=r.getRenderTarget(),H=r.getActiveCubeFace(),$=r.getActiveMipmapLevel(),G=r.state;G.setBlending(Ai),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);for(let P=0,I=b.length;P<I;P++){const N=b[P],C=N.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);const X=C.getFrameExtents();if(i.multiply(X),a.copy(C.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/X.x),i.x=a.x*X.x,C.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/X.y),i.y=a.y*X.y,C.mapSize.y=a.y)),C.map===null&&!C.isPointLightShadow&&this.type===Ja){const q={minFilter:Yt,magFilter:Yt,format:wn};C.map=new Li(i.x,i.y,q),C.map.texture.name=N.name+".shadowMap",C.mapPass=new Li(i.x,i.y,q),C.camera.updateProjectionMatrix()}if(C.map===null){const q={minFilter:Ht,magFilter:Ht,format:wn};C.map=new Li(i.x,i.y,q),C.map.texture.name=N.name+".shadowMap",C.camera.updateProjectionMatrix()}r.setRenderTarget(C.map),r.clear();const j=C.getViewportCount();for(let q=0;q<j;q++){const Q=C.getViewport(q);s.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),G.viewport(s),C.updateMatrices(N,q),n=C.getFrustum(),T(R,D,C.camera,N,this.type)}!C.isPointLightShadow&&this.type===Ja&&g(C,D),C.needsUpdate=!1}y.needsUpdate=!1,r.setRenderTarget(B,H,$)};function g(b,R){const D=e.update(v);u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,D,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,D,f,v,null)}function m(b,R,D){const B=b<<0|R<<1|D<<2;let H=o[B];return H===void 0&&(H=new Pu({depthPacking:ym,morphTargets:b,skinning:R}),o[B]=H),H}function S(b,R,D){const B=b<<0|R<<1|D<<2;let H=l[B];return H===void 0&&(H=new Cu({morphTargets:b,skinning:R}),l[B]=H),H}function w(b,R,D,B,H,$,G){let P=null,I=m,N=b.customDepthMaterial;if(B.isPointLight===!0&&(I=S,N=b.customDistanceMaterial),N===void 0){let C=!1;D.morphTargets===!0&&(C=R.morphAttributes&&R.morphAttributes.position&&R.morphAttributes.position.length>0);let X=!1;b.isSkinnedMesh===!0&&(D.skinning===!0?X=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",b));const j=b.isInstancedMesh===!0;P=I(C,X,j)}else P=N;if(r.localClippingEnabled&&D.clipShadows===!0&&D.clippingPlanes.length!==0){const C=P.uuid,X=D.uuid;let j=c[C];j===void 0&&(j={},c[C]=j);let q=j[X];q===void 0&&(q=P.clone(),j[X]=q),P=q}return P.visible=D.visible,P.wireframe=D.wireframe,G===Ja?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:h[D.side],P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,B.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(P.referencePosition.setFromMatrixPosition(B.matrixWorld),P.nearDistance=H,P.farDistance=$),P}function T(b,R,D,B,H){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&H===Ja)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const P=e.update(b),I=b.material;if(Array.isArray(I)){const N=P.groups;for(let C=0,X=N.length;C<X;C++){const j=N[C],q=I[j.materialIndex];if(q&&q.visible){const Q=w(b,P,q,B,D.near,D.far,H);r.renderBufferDirect(D,null,P,Q,b,j)}}}else if(I.visible){const N=w(b,P,I,B,D.near,D.far,H);r.renderBufferDirect(D,null,P,N,b,null)}}const G=b.children;for(let P=0,I=G.length;P<I;P++)T(G[P],R,D,B,H)}}function tb(r,e,t){const n=t.isWebGL2;function i(){let F=!1;const ne=new rt;let re=null;const ve=new rt(0,0,0,0);return{setMask:function(J){re!==J&&!F&&(r.colorMask(J,J,J,J),re=J)},setLocked:function(J){F=J},setClear:function(J,Ae,We,et,pt){pt===!0&&(J*=et,Ae*=et,We*=et),ne.set(J,Ae,We,et),ve.equals(ne)===!1&&(r.clearColor(J,Ae,We,et),ve.copy(ne))},reset:function(){F=!1,re=null,ve.set(-1,0,0,0)}}}function a(){let F=!1,ne=null,re=null,ve=null;return{setTest:function(J){J?de(2929):fe(2929)},setMask:function(J){ne!==J&&!F&&(r.depthMask(J),ne=J)},setFunc:function(J){if(re!==J){if(J)switch(J){case op:r.depthFunc(512);break;case lp:r.depthFunc(519);break;case cp:r.depthFunc(513);break;case Ol:r.depthFunc(515);break;case dp:r.depthFunc(514);break;case up:r.depthFunc(518);break;case hp:r.depthFunc(516);break;case fp:r.depthFunc(517);break;default:r.depthFunc(515)}else r.depthFunc(515);re=J}},setLocked:function(J){F=J},setClear:function(J){ve!==J&&(r.clearDepth(J),ve=J)},reset:function(){F=!1,ne=null,re=null,ve=null}}}function s(){let F=!1,ne=null,re=null,ve=null,J=null,Ae=null,We=null,et=null,pt=null;return{setTest:function(nt){F||(nt?de(2960):fe(2960))},setMask:function(nt){ne!==nt&&!F&&(r.stencilMask(nt),ne=nt)},setFunc:function(nt,bt,mt){(re!==nt||ve!==bt||J!==mt)&&(r.stencilFunc(nt,bt,mt),re=nt,ve=bt,J=mt)},setOp:function(nt,bt,mt){(Ae!==nt||We!==bt||et!==mt)&&(r.stencilOp(nt,bt,mt),Ae=nt,We=bt,et=mt)},setLocked:function(nt){F=nt},setClear:function(nt){pt!==nt&&(r.clearStencil(nt),pt=nt)},reset:function(){F=!1,ne=null,re=null,ve=null,J=null,Ae=null,We=null,et=null,pt=null}}}const o=new i,l=new a,c=new s;let d={},h=null,u={},f=null,p=!1,v=null,y=null,g=null,m=null,S=null,w=null,T=null,b=!1,R=null,D=null,B=null,H=null,$=null;const G=r.getParameter(35661);let P=!1,I=0;const N=r.getParameter(7938);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=I>=2);let C=null,X={};const j=new rt(0,0,r.canvas.width,r.canvas.height),q=new rt(0,0,r.canvas.width,r.canvas.height);function Q(F,ne,re){const ve=new Uint8Array(4),J=r.createTexture();r.bindTexture(F,J),r.texParameteri(F,10241,9728),r.texParameteri(F,10240,9728);for(let Ae=0;Ae<re;Ae++)r.texImage2D(ne+Ae,0,6408,1,1,0,6408,5121,ve);return J}const K={};K[3553]=Q(3553,3553,1),K[34067]=Q(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),de(2929),l.setFunc(Ol),Fe(!1),ee(Nd),de(2884),ke(Ai);function de(F){d[F]!==!0&&(r.enable(F),d[F]=!0)}function fe(F){d[F]!==!1&&(r.disable(F),d[F]=!1)}function W(F){F!==h&&(r.bindFramebuffer(36160,F),h=F)}function ue(F,ne){ne===null&&h!==null&&(ne=h),u[F]!==ne&&(r.bindFramebuffer(F,ne),u[F]=ne,n&&(F===36009&&(u[36160]=ne),F===36160&&(u[36009]=ne)))}function pe(F){return f!==F?(r.useProgram(F),f=F,!0):!1}const ye={[Vr]:32774,[jf]:32778,[Jf]:32779};if(n)ye[Hd]=32775,ye[Gd]=32776;else{const F=e.get("EXT_blend_minmax");F!==null&&(ye[Hd]=F.MIN_EXT,ye[Gd]=F.MAX_EXT)}const ge={[Kf]:0,[Qf]:1,[ep]:768,[mu]:770,[sp]:776,[rp]:774,[np]:772,[tp]:769,[gu]:771,[ap]:775,[ip]:773};function ke(F,ne,re,ve,J,Ae,We,et){if(F===Ai){p===!0&&(fe(3042),p=!1);return}if(p===!1&&(de(3042),p=!0),F!==Zf){if(F!==v||et!==b){if((y!==Vr||S!==Vr)&&(r.blendEquation(32774),y=Vr,S=Vr),et)switch(F){case ts:r.blendFuncSeparate(1,771,1,771);break;case Bd:r.blendFunc(1,1);break;case zd:r.blendFuncSeparate(0,0,769,771);break;case kd:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:r.blendFuncSeparate(770,771,1,771);break;case Bd:r.blendFunc(770,1);break;case zd:r.blendFunc(0,769);break;case kd:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}g=null,m=null,w=null,T=null,v=F,b=et}return}J=J||ne,Ae=Ae||re,We=We||ve,(ne!==y||J!==S)&&(r.blendEquationSeparate(ye[ne],ye[J]),y=ne,S=J),(re!==g||ve!==m||Ae!==w||We!==T)&&(r.blendFuncSeparate(ge[re],ge[ve],ge[Ae],ge[We]),g=re,m=ve,w=Ae,T=We),v=F,b=null}function Ie(F,ne){F.side===an?fe(2884):de(2884);let re=F.side===Dt;ne&&(re=!re),Fe(re),F.blending===ts&&F.transparent===!1?ke(Ai):ke(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),o.setMask(F.colorWrite);const ve=F.stencilWrite;c.setTest(ve),ve&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(32926):fe(32926)}function Fe(F){R!==F&&(F?r.frontFace(2304):r.frontFace(2305),R=F)}function ee(F){F!==Xf?(de(2884),F!==D&&(F===Nd?r.cullFace(1029):F===qf?r.cullFace(1028):r.cullFace(1032))):fe(2884),D=F}function te(F){F!==B&&(P&&r.lineWidth(F),B=F)}function ae(F,ne,re){F?(de(32823),(H!==ne||$!==re)&&(r.polygonOffset(ne,re),H=ne,$=re)):fe(32823)}function he(F){F?de(3089):fe(3089)}function le(F){F===void 0&&(F=33984+G-1),C!==F&&(r.activeTexture(F),C=F)}function A(F,ne){C===null&&le();let re=X[C];re===void 0&&(re={type:void 0,texture:void 0},X[C]=re),(re.type!==F||re.texture!==ne)&&(r.bindTexture(F,ne||K[F]),re.type=F,re.texture=ne)}function E(){const F=X[C];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(F){j.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Be(F){q.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function _e(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},C=null,X={},h=null,u={},f=null,p=!1,v=null,y=null,g=null,m=null,S=null,w=null,T=null,b=!1,R=null,D=null,B=null,H=null,$=null,j.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:de,disable:fe,bindFramebuffer:ue,bindXRFramebuffer:W,useProgram:pe,setBlending:ke,setMaterial:Ie,setFlipSided:Fe,setCullFace:ee,setLineWidth:te,setPolygonOffset:ae,setScissorTest:he,activeTexture:le,bindTexture:A,unbindTexture:E,compressedTexImage2D:Y,texImage2D:Z,texImage3D:se,scissor:me,viewport:Be,reset:_e}}function nb(r,e,t,n,i,a,s){const o=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,d=i.maxTextureSize,h=i.maxSamples,u=new WeakMap;let f,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,E){return p?new OffscreenCanvas(A,E):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function y(A,E,Y,Z){let se=1;if((A.width>Z||A.height>Z)&&(se=Z/Math.max(A.width,A.height)),se<1||E===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const me=E?Hg:Math.floor,Be=me(se*A.width),_e=me(se*A.height);f===void 0&&(f=v(Be,_e));const F=Y?v(Be,_e):f;return F.width=Be,F.height=_e,F.getContext("2d").drawImage(A,0,0,Be,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Be+"x"+_e+")."),F}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return Nh(A.width)&&Nh(A.height)}function m(A){return o?!1:A.wrapS!==In||A.wrapT!==In||A.minFilter!==Ht&&A.minFilter!==Yt}function S(A,E){return A.generateMipmaps&&E&&A.minFilter!==Ht&&A.minFilter!==Yt}function w(A,E,Y,Z){r.generateMipmap(A);const se=n.get(E);se.__maxMipLevel=Math.log2(Math.max(Y,Z))}function T(A,E,Y){if(o===!1)return E;if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=E;return E===6403&&(Y===5126&&(Z=33326),Y===5131&&(Z=33325),Y===5121&&(Z=33321)),E===6407&&(Y===5126&&(Z=34837),Y===5131&&(Z=34843),Y===5121&&(Z=32849)),E===6408&&(Y===5126&&(Z=34836),Y===5131&&(Z=34842),Y===5121&&(Z=32856)),(Z===33325||Z===33326||Z===34842||Z===34836)&&e.get("EXT_color_buffer_float"),Z}function b(A){return A===Ht||A===Ud||A===$d?9728:9729}function R(A){const E=A.target;E.removeEventListener("dispose",R),B(E),E.isVideoTexture&&u.delete(E),s.memory.textures--}function D(A){const E=A.target;E.removeEventListener("dispose",D),H(E),s.memory.textures--}function B(A){const E=n.get(A);E.__webglInit!==void 0&&(r.deleteTexture(E.__webglTexture),n.remove(A))}function H(A){const E=A.texture,Y=n.get(A),Z=n.get(E);if(A){if(Z.__webglTexture!==void 0&&r.deleteTexture(Z.__webglTexture),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++)r.deleteFramebuffer(Y.__webglFramebuffer[se]),Y.__webglDepthbuffer&&r.deleteRenderbuffer(Y.__webglDepthbuffer[se]);else r.deleteFramebuffer(Y.__webglFramebuffer),Y.__webglDepthbuffer&&r.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer&&r.deleteRenderbuffer(Y.__webglColorRenderbuffer),Y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(Y.__webglDepthRenderbuffer);n.remove(E),n.remove(A)}}let $=0;function G(){$=0}function P(){const A=$;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),$+=1,A}function I(A,E){const Y=n.get(A);if(A.isVideoTexture&&ee(A),A.version>0&&Y.__version!==A.version){const Z=A.image;if(Z===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(Y,A,E);return}}t.activeTexture(33984+E),t.bindTexture(3553,Y.__webglTexture)}function N(A,E){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){de(Y,A,E);return}t.activeTexture(33984+E),t.bindTexture(35866,Y.__webglTexture)}function C(A,E){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){de(Y,A,E);return}t.activeTexture(33984+E),t.bindTexture(32879,Y.__webglTexture)}function X(A,E){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){fe(Y,A,E);return}t.activeTexture(33984+E),t.bindTexture(34067,Y.__webglTexture)}const j={[as]:10497,[In]:33071,[$l]:33648},q={[Ht]:9728,[Ud]:9984,[$d]:9986,[Yt]:9729,[bp]:9985,[Kl]:9987};function Q(A,E,Y){if(Y?(r.texParameteri(A,10242,j[E.wrapS]),r.texParameteri(A,10243,j[E.wrapT]),(A===32879||A===35866)&&r.texParameteri(A,32882,j[E.wrapR]),r.texParameteri(A,10240,q[E.magFilter]),r.texParameteri(A,10241,q[E.minFilter])):(r.texParameteri(A,10242,33071),r.texParameteri(A,10243,33071),(A===32879||A===35866)&&r.texParameteri(A,32882,33071),(E.wrapS!==In||E.wrapT!==In)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(A,10240,b(E.magFilter)),r.texParameteri(A,10241,b(E.minFilter)),E.minFilter!==Ht&&E.minFilter!==Yt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const Z=e.get("EXT_texture_filter_anisotropic");if(E.type===Ti&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===ao&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(r.texParameterf(A,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function K(A,E){A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",R),A.__webglTexture=r.createTexture(),s.memory.textures++)}function de(A,E,Y){let Z=3553;E.isDataTexture2DArray&&(Z=35866),E.isDataTexture3D&&(Z=32879),K(A,E),t.activeTexture(33984+Y),t.bindTexture(Z,A.__webglTexture),r.pixelStorei(37440,E.flipY),r.pixelStorei(37441,E.premultiplyAlpha),r.pixelStorei(3317,E.unpackAlignment),r.pixelStorei(37443,0);const se=m(E)&&g(E.image)===!1,me=y(E.image,se,!1,d),Be=g(me)||o,_e=a.convert(E.format);let F=a.convert(E.type),ne=T(E.internalFormat,_e,F);Q(Z,E,Be);let re;const ve=E.mipmaps;if(E.isDepthTexture)ne=6402,o?E.type===Ti?ne=36012:E.type===Ks?ne=33190:E.type===ns?ne=35056:ne=33189:E.type===Ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Yr&&ne===6402&&E.type!==ro&&E.type!==Ks&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ro,F=a.convert(E.type)),E.format===ss&&ne===6402&&(ne=34041,E.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ns,F=a.convert(E.type))),t.texImage2D(3553,0,ne,me.width,me.height,0,_e,F,null);else if(E.isDataTexture)if(ve.length>0&&Be){for(let J=0,Ae=ve.length;J<Ae;J++)re=ve[J],t.texImage2D(3553,J,ne,re.width,re.height,0,_e,F,re.data);E.generateMipmaps=!1,A.__maxMipLevel=ve.length-1}else t.texImage2D(3553,0,ne,me.width,me.height,0,_e,F,me.data),A.__maxMipLevel=0;else if(E.isCompressedTexture){for(let J=0,Ae=ve.length;J<Ae;J++)re=ve[J],E.format!==wn&&E.format!==lr?_e!==null?t.compressedTexImage2D(3553,J,ne,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,J,ne,re.width,re.height,0,_e,F,re.data);A.__maxMipLevel=ve.length-1}else if(E.isDataTexture2DArray)t.texImage3D(35866,0,ne,me.width,me.height,me.depth,0,_e,F,me.data),A.__maxMipLevel=0;else if(E.isDataTexture3D)t.texImage3D(32879,0,ne,me.width,me.height,me.depth,0,_e,F,me.data),A.__maxMipLevel=0;else if(ve.length>0&&Be){for(let J=0,Ae=ve.length;J<Ae;J++)re=ve[J],t.texImage2D(3553,J,ne,_e,F,re);E.generateMipmaps=!1,A.__maxMipLevel=ve.length-1}else t.texImage2D(3553,0,ne,_e,F,me),A.__maxMipLevel=0;S(E,Be)&&w(Z,E,me.width,me.height),A.__version=E.version,E.onUpdate&&E.onUpdate(E)}function fe(A,E,Y){if(E.image.length!==6)return;K(A,E),t.activeTexture(33984+Y),t.bindTexture(34067,A.__webglTexture),r.pixelStorei(37440,E.flipY),r.pixelStorei(37441,E.premultiplyAlpha),r.pixelStorei(3317,E.unpackAlignment),r.pixelStorei(37443,0);const Z=E&&(E.isCompressedTexture||E.image[0].isCompressedTexture),se=E.image[0]&&E.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Z&&!se?me[J]=y(E.image[J],!1,!0,c):me[J]=se?E.image[J].image:E.image[J];const Be=me[0],_e=g(Be)||o,F=a.convert(E.format),ne=a.convert(E.type),re=T(E.internalFormat,F,ne);Q(34067,E,_e);let ve;if(Z){for(let J=0;J<6;J++){ve=me[J].mipmaps;for(let Ae=0;Ae<ve.length;Ae++){const We=ve[Ae];E.format!==wn&&E.format!==lr?F!==null?t.compressedTexImage2D(34069+J,Ae,re,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+J,Ae,re,We.width,We.height,0,F,ne,We.data)}}A.__maxMipLevel=ve.length-1}else{ve=E.mipmaps;for(let J=0;J<6;J++)if(se){t.texImage2D(34069+J,0,re,me[J].width,me[J].height,0,F,ne,me[J].data);for(let Ae=0;Ae<ve.length;Ae++){const et=ve[Ae].image[J].image;t.texImage2D(34069+J,Ae+1,re,et.width,et.height,0,F,ne,et.data)}}else{t.texImage2D(34069+J,0,re,F,ne,me[J]);for(let Ae=0;Ae<ve.length;Ae++){const We=ve[Ae];t.texImage2D(34069+J,Ae+1,re,F,ne,We.image[J])}}A.__maxMipLevel=ve.length}S(E,_e)&&w(34067,E,Be.width,Be.height),A.__version=E.version,E.onUpdate&&E.onUpdate(E)}function W(A,E,Y,Z){const se=E.texture,me=a.convert(se.format),Be=a.convert(se.type),_e=T(se.internalFormat,me,Be);Z===32879||Z===35866?t.texImage3D(Z,0,_e,E.width,E.height,E.depth,0,me,Be,null):t.texImage2D(Z,0,_e,E.width,E.height,0,me,Be,null),t.bindFramebuffer(36160,A),r.framebufferTexture2D(36160,Y,Z,n.get(se).__webglTexture,0),t.bindFramebuffer(36160,null)}function ue(A,E,Y){if(r.bindRenderbuffer(36161,A),E.depthBuffer&&!E.stencilBuffer){let Z=33189;if(Y){const se=E.depthTexture;se&&se.isDepthTexture&&(se.type===Ti?Z=36012:se.type===Ks&&(Z=33190));const me=Fe(E);r.renderbufferStorageMultisample(36161,me,Z,E.width,E.height)}else r.renderbufferStorage(36161,Z,E.width,E.height);r.framebufferRenderbuffer(36160,36096,36161,A)}else if(E.depthBuffer&&E.stencilBuffer){if(Y){const Z=Fe(E);r.renderbufferStorageMultisample(36161,Z,35056,E.width,E.height)}else r.renderbufferStorage(36161,34041,E.width,E.height);r.framebufferRenderbuffer(36160,33306,36161,A)}else{const Z=E.texture,se=a.convert(Z.format),me=a.convert(Z.type),Be=T(Z.internalFormat,se,me);if(Y){const _e=Fe(E);r.renderbufferStorageMultisample(36161,_e,Be,E.width,E.height)}else r.renderbufferStorage(36161,Be,E.width,E.height)}r.bindRenderbuffer(36161,null)}function pe(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);const Z=n.get(E.depthTexture).__webglTexture;if(E.depthTexture.format===Yr)r.framebufferTexture2D(36160,36096,3553,Z,0);else if(E.depthTexture.format===ss)r.framebufferTexture2D(36160,33306,3553,Z,0);else throw new Error("Unknown depthTexture format")}function ye(A){const E=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");pe(E.__webglFramebuffer,A)}else if(Y){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)t.bindFramebuffer(36160,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]=r.createRenderbuffer(),ue(E.__webglDepthbuffer[Z],A,!1)}else t.bindFramebuffer(36160,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),ue(E.__webglDepthbuffer,A,!1);t.bindFramebuffer(36160,null)}function ge(A){const E=A.texture,Y=n.get(A),Z=n.get(E);A.addEventListener("dispose",D),Z.__webglTexture=r.createTexture(),Z.__version=E.version,s.memory.textures++;const se=A.isWebGLCubeRenderTarget===!0,me=A.isWebGLMultisampleRenderTarget===!0,Be=E.isDataTexture3D||E.isDataTexture2DArray,_e=g(A)||o;if(o&&E.format===lr&&(E.type===Ti||E.type===ao)&&(E.format=wn,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),se){Y.__webglFramebuffer=[];for(let F=0;F<6;F++)Y.__webglFramebuffer[F]=r.createFramebuffer()}else if(Y.__webglFramebuffer=r.createFramebuffer(),me)if(o){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(36161,Y.__webglColorRenderbuffer);const F=a.convert(E.format),ne=a.convert(E.type),re=T(E.internalFormat,F,ne),ve=Fe(A);r.renderbufferStorageMultisample(36161,ve,re,A.width,A.height),t.bindFramebuffer(36160,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064,36161,Y.__webglColorRenderbuffer),r.bindRenderbuffer(36161,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),ue(Y.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(se){t.bindTexture(34067,Z.__webglTexture),Q(34067,E,_e);for(let F=0;F<6;F++)W(Y.__webglFramebuffer[F],A,36064,34069+F);S(E,_e)&&w(34067,E,A.width,A.height),t.bindTexture(34067,null)}else{let F=3553;Be&&(o?F=E.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(F,Z.__webglTexture),Q(F,E,_e),W(Y.__webglFramebuffer,A,36064,F),S(E,_e)&&w(3553,E,A.width,A.height),t.bindTexture(3553,null)}A.depthBuffer&&ye(A)}function ke(A){const E=A.texture,Y=g(A)||o;if(S(E,Y)){const Z=A.isWebGLCubeRenderTarget?34067:3553,se=n.get(E).__webglTexture;t.bindTexture(Z,se),w(Z,E,A.width,A.height),t.bindTexture(Z,null)}}function Ie(A){if(A.isWebGLMultisampleRenderTarget)if(o){const E=A.width,Y=A.height;let Z=16384;A.depthBuffer&&(Z|=256),A.stencilBuffer&&(Z|=1024);const se=n.get(A);t.bindFramebuffer(36008,se.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,se.__webglFramebuffer),r.blitFramebuffer(0,0,E,Y,0,0,E,Y,Z,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,se.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Fe(A){return o&&A.isWebGLMultisampleRenderTarget?Math.min(h,A.samples):0}function ee(A){const E=s.render.frame;u.get(A)!==E&&(u.set(A,E),A.update())}let te=!1,ae=!1;function he(A,E){A&&A.isWebGLRenderTarget&&(te===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),te=!0),A=A.texture),I(A,E)}function le(A,E){A&&A.isWebGLCubeRenderTarget&&(ae===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),ae=!0),A=A.texture),X(A,E)}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=C,this.setTextureCube=X,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Ie,this.safeSetTexture2D=he,this.safeSetTextureCube=le}function zm(r,e,t){const n=t.isWebGL2;function i(a){let s;if(a===hs)return 5121;if(a===Sp)return 32819;if(a===Ep)return 32820;if(a===Tp)return 33635;if(a===Mp)return 5120;if(a===wp)return 5122;if(a===ro)return 5123;if(a===_p)return 5124;if(a===Ks)return 5125;if(a===Ti)return 5126;if(a===ao)return n?5131:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(a===Ap)return 6406;if(a===lr)return 6407;if(a===wn)return 6408;if(a===Lp)return 6409;if(a===Pp)return 6410;if(a===Yr)return 6402;if(a===ss)return 34041;if(a===Rp)return 6403;if(a===Ip)return 36244;if(a===Dp)return 33319;if(a===Fp)return 33320;if(a===Np)return 36248;if(a===Bp)return 36249;if(a===Vd||a===Wd||a===Xd||a===qd)if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===Vd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Wd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Xd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===qd)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Yd||a===Zd||a===jd||a===Jd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===Yd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Zd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Jd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===zp)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if((a===Kd||a===Qd)&&(s=e.get("WEBGL_compressed_texture_etc"),s!==null)){if(a===Kd)return s.COMPRESSED_RGB8_ETC2;if(a===Qd)return s.COMPRESSED_RGBA8_ETC2_EAC}if(a===kp||a===Hp||a===Gp||a===Op||a===Up||a===$p||a===Vp||a===Wp||a===Xp||a===qp||a===Yp||a===Zp||a===jp||a===Jp||a===Qp||a===em||a===tm||a===nm||a===im||a===rm||a===am||a===sm||a===om||a===lm||a===cm||a===dm||a===um||a===hm)return s=e.get("WEBGL_compressed_texture_astc"),s!==null?a:null;if(a===Kp)return s=e.get("EXT_texture_compression_bptc"),s!==null?a:null;if(a===ns)return n?34042:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}class Ru extends qt{constructor(e=[]){super(),this.cameras=e}}Ru.prototype.isArrayCamera=!0;class Yn extends Qe{constructor(){super(),this.type="Group"}}Yn.prototype.isGroup=!0;const ib={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(o!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ib))),c&&e.hand){s=!0;for(const v of e.hand.values()){const y=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const m=new Yn;m.matrixAutoUpdate=!1,m.visible=!1,c.joints[v.jointName]=m,c.add(m)}const g=c.joints[v.jointName];y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=y.radius),g.visible=y!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}}class rb extends pr{constructor(e,t){super();const n=this,i=e.state;let a=null,s=1,o=null,l="local-floor",c=null;const d=[],h=new Map,u=new qt;u.layers.enable(1),u.viewport=new rt;const f=new qt;f.layers.enable(2),f.viewport=new rt;const p=[u,f],v=new Ru;v.layers.enable(1),v.layers.enable(2);let y=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let P=d[G];return P===void 0&&(P=new gd,d[G]=P),P.getTargetRaySpace()},this.getControllerGrip=function(G){let P=d[G];return P===void 0&&(P=new gd,d[G]=P),P.getGripSpace()},this.getHand=function(G){let P=d[G];return P===void 0&&(P=new gd,d[G]=P),P.getHandSpace()};function m(G){const P=h.get(G.inputSource);P&&P.dispatchEvent({type:G.type,data:G.inputSource})}function S(){h.forEach(function(G,P){G.disconnect(P)}),h.clear(),y=null,g=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),$.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){a.addEventListener("select",m),a.addEventListener("selectstart",m),a.addEventListener("selectend",m),a.addEventListener("squeeze",m),a.addEventListener("squeezestart",m),a.addEventListener("squeezeend",m),a.addEventListener("end",S),a.addEventListener("inputsourceschange",w);const P=t.getContextAttributes();P.xrCompatible!==!0&&await t.makeXRCompatible();const I={antialias:P.antialias,alpha:P.alpha,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s},N=new XRWebGLLayer(a,t,I);a.updateRenderState({baseLayer:N}),o=await a.requestReferenceSpace(l),$.setContext(a),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function w(G){const P=a.inputSources;for(let I=0;I<d.length;I++)h.set(P[I],d[I]);for(let I=0;I<G.removed.length;I++){const N=G.removed[I],C=h.get(N);C&&(C.dispatchEvent({type:"disconnected",data:N}),h.delete(N))}for(let I=0;I<G.added.length;I++){const N=G.added[I],C=h.get(N);C&&C.dispatchEvent({type:"connected",data:N})}}const T=new x,b=new x;function R(G,P,I){T.setFromMatrixPosition(P.matrixWorld),b.setFromMatrixPosition(I.matrixWorld);const N=T.distanceTo(b),C=P.projectionMatrix.elements,X=I.projectionMatrix.elements,j=C[14]/(C[10]-1),q=C[14]/(C[10]+1),Q=(C[9]+1)/C[5],K=(C[9]-1)/C[5],de=(C[8]-1)/C[0],fe=(X[8]+1)/X[0],W=j*de,ue=j*fe,pe=N/(-de+fe),ye=pe*-de;P.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ye),G.translateZ(pe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();const ge=j+pe,ke=q+pe,Ie=W-ye,Fe=ue+(N-ye),ee=Q*q/ke*ge,te=K*q/ke*ge;G.projectionMatrix.makePerspective(Ie,Fe,ee,te,ge,ke)}function D(G,P){P===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(P.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.getCamera=function(G){v.near=f.near=u.near=G.near,v.far=f.far=u.far=G.far,(y!==v.near||g!==v.far)&&(a.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,g=v.far);const P=G.parent,I=v.cameras;D(v,P);for(let C=0;C<I.length;C++)D(I[C],P);G.matrixWorld.copy(v.matrixWorld),G.matrix.copy(v.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);const N=G.children;for(let C=0,X=N.length;C<X;C++)N[C].updateMatrixWorld(!0);return I.length===2?R(v,u,f):v.projectionMatrix.copy(u.projectionMatrix),v};let B=null;function H(G,P){if(c=P.getViewerPose(o),c!==null){const N=c.views,C=a.renderState.baseLayer;i.bindXRFramebuffer(C.framebuffer);let X=!1;N.length!==v.cameras.length&&(v.cameras.length=0,X=!0);for(let j=0;j<N.length;j++){const q=N[j],Q=C.getViewport(q),K=p[j];K.matrix.fromArray(q.transform.matrix),K.projectionMatrix.fromArray(q.projectionMatrix),K.viewport.set(Q.x,Q.y,Q.width,Q.height),j===0&&v.matrix.copy(K.matrix),X===!0&&v.cameras.push(K)}}const I=a.inputSources;for(let N=0;N<d.length;N++){const C=d[N],X=I[N];C.update(X,P,o)}B&&B(G,P)}const $=new Lm;$.setAnimationLoop(H),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}}function ab(r){function e(g,m){g.fogColor.value.copy(m.color),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function t(g,m,S,w){m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),l(g,m)):m.isMeshToonMaterial?(n(g,m),d(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),m.isMeshPhysicalMaterial?u(g,m):h(g,m)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?(n(g,m),p(g,m)):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?(n(g,m),y(g,m)):m.isLineBasicMaterial?(i(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?s(g,m,S,w):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.specularMap&&(g.specularMap.value=m.specularMap);const S=r.get(m).envMap;if(S){g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S._needsFlipEnvMap?-1:1,g.reflectivity.value=m.reflectivity,g.refractionRatio.value=m.refractionRatio;const b=r.get(S).__maxMipLevel;b!==void 0&&(g.maxMipLevel.value=b)}m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity);let w;m.map?w=m.map:m.specularMap?w=m.specularMap:m.displacementMap?w=m.displacementMap:m.normalMap?w=m.normalMap:m.bumpMap?w=m.bumpMap:m.roughnessMap?w=m.roughnessMap:m.metalnessMap?w=m.metalnessMap:m.alphaMap?w=m.alphaMap:m.emissiveMap?w=m.emissiveMap:m.clearcoatMap?w=m.clearcoatMap:m.clearcoatNormalMap?w=m.clearcoatNormalMap:m.clearcoatRoughnessMap&&(w=m.clearcoatRoughnessMap),w!==void 0&&(w.isWebGLRenderTarget&&(w=w.texture),w.matrixAutoUpdate===!0&&w.updateMatrix(),g.uvTransform.value.copy(w.matrix));let T;m.aoMap?T=m.aoMap:m.lightMap&&(T=m.lightMap),T!==void 0&&(T.isWebGLRenderTarget&&(T=T.texture),T.matrixAutoUpdate===!0&&T.updateMatrix(),g.uv2Transform.value.copy(T.matrix))}function i(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function s(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let T;m.map?T=m.map:m.alphaMap&&(T=m.alphaMap),T!==void 0&&(T.matrixAutoUpdate===!0&&T.updateMatrix(),g.uvTransform.value.copy(T.matrix))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let S;m.map?S=m.map:m.alphaMap&&(S=m.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function l(g,m){m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function h(g,m){g.roughness.value=m.roughness,g.metalness.value=m.metalness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),r.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m){h(g,m),g.reflectivity.value=m.reflectivity,g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.sheen&&g.sheen.value.copy(m.sheen),m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),g.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Dt&&g.clearcoatNormalScale.value.negate()),g.transmission.value=m.transmission,m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap)}function f(g,m){m.matcap&&(g.matcap.value=m.matcap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function p(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function v(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),g.referencePosition.value.copy(m.referencePosition),g.nearDistance.value=m.nearDistance,g.farDistance.value=m.farDistance}function y(g,m){m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function sb(){const r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function tt(r){r=r||{};const e=r.canvas!==void 0?r.canvas:sb(),t=r.context!==void 0?r.context:null,n=r.alpha!==void 0?r.alpha:!1,i=r.depth!==void 0?r.depth:!0,a=r.stencil!==void 0?r.stencil:!0,s=r.antialias!==void 0?r.antialias:!1,o=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,l=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,c=r.powerPreference!==void 0?r.powerPreference:"default",d=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1;let h=null,u=null;const f=[],p=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=sn,this.physicallyCorrectLights=!1,this.toneMapping=qr,this.toneMappingExposure=1;const v=this;let y=!1,g=0,m=0,S=null,w=-1,T=null;const b=new rt,R=new rt;let D=null,B=e.width,H=e.height,$=1,G=null,P=null;const I=new rt(0,0,B,H),N=new rt(0,0,B,H);let C=!1;const X=new Eo;let j=!1,q=!1;const Q=new Te,K=new x,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function fe(){return S===null?$:1}let W=t;function ue(_,V){for(let O=0;O<_.length;O++){const U=_[O],oe=e.getContext(U,V);if(oe!==null)return oe}return null}try{const _={alpha:n,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if(e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",We,!1),W===null){const V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),W=ue(V,_),W===null)throw ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let pe,ye,ge,ke,Ie,Fe,ee,te,ae,he,le,A,E,Y,Z,se,me,Be,_e,F,ne,re;function ve(){pe=new P1(W),ye=new T1(W,pe,r),pe.init(ye),ne=new zm(W,pe,ye),ge=new tb(W,pe,ye),ke=new I1,Ie=new $y,Fe=new nb(W,pe,ge,Ie,ye,ne,ke),ee=new L1(v),te=new tv(W,ye),re=new S1(W,pe,te,ye),ae=new C1(W,te,ke,re),he=new B1(W,ae,te,ke),Be=new N1(W),Z=new A1(Ie),le=new Uy(v,ee,pe,ye,re,Z),A=new ab(Ie),E=new Xy(Ie),Y=new Ky(pe,ye),me=new _1(v,ee,ge,he,o),se=new Bm(v,he,ye),_e=new E1(W,pe,ke,ye),F=new R1(W,pe,ke,ye),ke.programs=le.programs,v.capabilities=ye,v.extensions=pe,v.properties=Ie,v.renderLists=E,v.shadowMap=se,v.state=ge,v.info=ke}ve();const J=new rb(v,W);this.xr=J,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const _=pe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=pe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(_){_!==void 0&&($=_,this.setSize(B,H,!1))},this.getSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),_=new ie),_.set(B,H)},this.setSize=function(_,V,O){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=_,H=V,e.width=Math.floor(_*$),e.height=Math.floor(V*$),O!==!1&&(e.style.width=_+"px",e.style.height=V+"px"),this.setViewport(0,0,_,V)},this.getDrawingBufferSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),_=new ie),_.set(B*$,H*$).floor()},this.setDrawingBufferSize=function(_,V,O){B=_,H=V,$=O,e.width=Math.floor(_*O),e.height=Math.floor(V*O),this.setViewport(0,0,_,V)},this.getCurrentViewport=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),_=new rt),_.copy(b)},this.getViewport=function(_){return _.copy(I)},this.setViewport=function(_,V,O,U){_.isVector4?I.set(_.x,_.y,_.z,_.w):I.set(_,V,O,U),ge.viewport(b.copy(I).multiplyScalar($).floor())},this.getScissor=function(_){return _.copy(N)},this.setScissor=function(_,V,O,U){_.isVector4?N.set(_.x,_.y,_.z,_.w):N.set(_,V,O,U),ge.scissor(R.copy(N).multiplyScalar($).floor())},this.getScissorTest=function(){return C},this.setScissorTest=function(_){ge.setScissorTest(C=_)},this.setOpaqueSort=function(_){G=_},this.setTransparentSort=function(_){P=_},this.getClearColor=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),_=new Le),_.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(_,V,O){let U=0;(_===void 0||_)&&(U|=16384),(V===void 0||V)&&(U|=256),(O===void 0||O)&&(U|=1024),W.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",We,!1),E.dispose(),Y.dispose(),Ie.dispose(),ee.dispose(),he.dispose(),re.dispose(),J.dispose(),J.removeEventListener("sessionstart",Nt),J.removeEventListener("sessionend",Mt),Ut.stop()};function Ae(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const _=ke.autoReset,V=se.enabled,O=se.autoUpdate,U=se.needsUpdate,oe=se.type;ve(),ke.autoReset=_,se.enabled=V,se.autoUpdate=O,se.needsUpdate=U,se.type=oe}function et(_){const V=_.target;V.removeEventListener("dispose",et),pt(V)}function pt(_){nt(_),Ie.remove(_)}function nt(_){const V=Ie.get(_).programs;V!==void 0&&V.forEach(function(O){le.releaseProgram(O)})}function bt(_,V){_.render(function(O){v.renderBufferImmediate(O,V)})}this.renderBufferImmediate=function(_,V){re.initAttributes();const O=Ie.get(_);_.hasPositions&&!O.position&&(O.position=W.createBuffer()),_.hasNormals&&!O.normal&&(O.normal=W.createBuffer()),_.hasUvs&&!O.uv&&(O.uv=W.createBuffer()),_.hasColors&&!O.color&&(O.color=W.createBuffer());const U=V.getAttributes();_.hasPositions&&(W.bindBuffer(34962,O.position),W.bufferData(34962,_.positionArray,35048),re.enableAttribute(U.position),W.vertexAttribPointer(U.position,3,5126,!1,0,0)),_.hasNormals&&(W.bindBuffer(34962,O.normal),W.bufferData(34962,_.normalArray,35048),re.enableAttribute(U.normal),W.vertexAttribPointer(U.normal,3,5126,!1,0,0)),_.hasUvs&&(W.bindBuffer(34962,O.uv),W.bufferData(34962,_.uvArray,35048),re.enableAttribute(U.uv),W.vertexAttribPointer(U.uv,2,5126,!1,0,0)),_.hasColors&&(W.bindBuffer(34962,O.color),W.bufferData(34962,_.colorArray,35048),re.enableAttribute(U.color),W.vertexAttribPointer(U.color,3,5126,!1,0,0)),re.disableUnusedAttributes(),W.drawArrays(4,0,_.count),_.count=0},this.renderBufferDirect=function(_,V,O,U,oe,be){V===null&&(V=de);const we=oe.isMesh&&oe.matrixWorld.determinant()<0,xe=wt(_,V,U,oe);ge.setMaterial(U,we);let Oe=O.index;const Se=O.attributes.position;if(Oe===null){if(Se===void 0||Se.count===0)return}else if(Oe.count===0)return;let De=1;U.wireframe===!0&&(Oe=ae.getWireframeAttribute(O),De=2),(U.morphTargets||U.morphNormals)&&Be.update(oe,O,U,xe),re.setup(oe,U,xe,O,Oe);let Me,Ye=_e;Oe!==null&&(Me=te.get(Oe),Ye=F,Ye.setIndex(Me));const Zt=Oe!==null?Oe.count:Se.count,Lt=O.drawRange.start*De,En=O.drawRange.count*De,Ze=be!==null?be.start*De:0,Vt=be!==null?be.count*De:1/0,dt=Math.max(Lt,Ze),br=Math.min(Zt,Lt+En,Ze+Vt)-1,_t=Math.max(0,br-dt+1);if(_t!==0){if(oe.isMesh)U.wireframe===!0?(ge.setLineWidth(U.wireframeLinewidth*fe()),Ye.setMode(1)):Ye.setMode(4);else if(oe.isLine){let St=U.linewidth;St===void 0&&(St=1),ge.setLineWidth(St*fe()),oe.isLineSegments?Ye.setMode(1):oe.isLineLoop?Ye.setMode(2):Ye.setMode(3)}else oe.isPoints?Ye.setMode(0):oe.isSprite&&Ye.setMode(4);if(oe.isInstancedMesh)Ye.renderInstances(dt,_t,oe.count);else if(O.isInstancedBufferGeometry){const St=Math.min(O.instanceCount,O._maxInstanceCount);Ye.renderInstances(dt,_t,St)}else Ye.render(dt,_t)}},this.compile=function(_,V){u=Y.get(_),u.init(),_.traverseVisible(function(O){O.isLight&&O.layers.test(V.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights(),_.traverse(function(O){const U=O.material;if(U)if(Array.isArray(U))for(let oe=0;oe<U.length;oe++){const be=U[oe];Kn(be,_,O)}else Kn(U,_,O)})};let mt=null;function fn(_){mt&&mt(_)}function Nt(){Ut.stop()}function Mt(){Ut.start()}const Ut=new Lm;Ut.setAnimationLoop(fn),typeof window<"u"&&Ut.setContext(window),this.setAnimationLoop=function(_){mt=_,J.setAnimationLoop(_),_===null?Ut.stop():Ut.start()},J.addEventListener("sessionstart",Nt),J.addEventListener("sessionend",Mt),this.render=function(_,V){let O,U;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),O=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),U=arguments[3]),V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;_.autoUpdate===!0&&_.updateMatrixWorld(),V.parent===null&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(V=J.getCamera(V)),_.isScene===!0&&_.onBeforeRender(v,_,V,O||S),u=Y.get(_,p.length),u.init(),p.push(u),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(Q),q=this.localClippingEnabled,j=Z.init(this.clippingPlanes,q,V),h=E.get(_,f.length),h.init(),f.push(h),Bi(_,V,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(G,P),j===!0&&Z.beginShadows();const oe=u.state.shadowsArray;se.render(oe,_,V),u.setupLights(),u.setupLightsView(V),j===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset(),O!==void 0&&this.setRenderTarget(O),me.render(h,_,V,U);const be=h.opaque,we=h.transparent;be.length>0&&pn(be,_,V),we.length>0&&pn(we,_,V),S!==null&&(Fe.updateRenderTargetMipmap(S),Fe.updateMultisampleRenderTarget(S)),_.isScene===!0&&_.onAfterRender(v,_,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1),re.resetDefaultState(),w=-1,T=null,p.pop(),p.length>0?u=p[p.length-1]:u=null,f.pop(),f.length>0?h=f[f.length-1]:h=null};function Bi(_,V,O,U){if(_.visible===!1)return;if(_.layers.test(V.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(V);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){U&&K.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Q);const we=he.update(_),xe=_.material;xe.visible&&h.push(_,we,xe,O,K.z,null)}}else if(_.isImmediateRenderObject)U&&K.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Q),h.push(_,null,_.material,O,K.z,null);else if((_.isMesh||_.isLine||_.isPoints)&&(_.isSkinnedMesh&&_.skeleton.frame!==ke.render.frame&&(_.skeleton.update(),_.skeleton.frame=ke.render.frame),!_.frustumCulled||X.intersectsObject(_))){U&&K.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Q);const we=he.update(_),xe=_.material;if(Array.isArray(xe)){const Oe=we.groups;for(let Se=0,De=Oe.length;Se<De;Se++){const Me=Oe[Se],Ye=xe[Me.materialIndex];Ye&&Ye.visible&&h.push(_,we,Ye,O,K.z,Me)}}else xe.visible&&h.push(_,we,xe,O,K.z,null)}}const be=_.children;for(let we=0,xe=be.length;we<xe;we++)Bi(be[we],V,O,U)}function pn(_,V,O){const U=V.isScene===!0?V.overrideMaterial:null;for(let oe=0,be=_.length;oe<be;oe++){const we=_[oe],xe=we.object,Oe=we.geometry,Se=U===null?we.material:U,De=we.group;if(O.isArrayCamera){const Me=O.cameras;for(let Ye=0,Zt=Me.length;Ye<Zt;Ye++){const Lt=Me[Ye];xe.layers.test(Lt.layers)&&(ge.viewport(b.copy(Lt.viewport)),u.setupLightsView(Lt),yr(xe,V,Lt,Oe,Se,De))}}else yr(xe,V,O,Oe,Se,De)}}function yr(_,V,O,U,oe,be){if(_.onBeforeRender(v,V,O,U,oe,be),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),_.isImmediateRenderObject){const we=wt(O,V,oe,_);ge.setMaterial(oe),re.reset(),bt(_,we)}else v.renderBufferDirect(O,V,U,oe,_,be);_.onAfterRender(v,V,O,U,oe,be)}function Kn(_,V,O){V.isScene!==!0&&(V=de);const U=Ie.get(_),oe=u.state.lights,be=u.state.shadowsArray,we=oe.state.version,xe=le.getParameters(_,oe.state,be,V,O),Oe=le.getProgramCacheKey(xe);let Se=U.programs;U.environment=_.isMeshStandardMaterial?V.environment:null,U.fog=V.fog,U.envMap=ee.get(_.envMap||U.environment),Se===void 0&&(_.addEventListener("dispose",et),Se=new Map,U.programs=Se);let De=Se.get(Oe);if(De!==void 0){if(U.currentProgram===De&&U.lightsStateVersion===we)return Bt(_,xe),De}else xe.uniforms=le.getUniforms(_),_.onBuild(xe,v),_.onBeforeCompile(xe,v),De=le.acquireProgram(xe,Oe),Se.set(Oe,De),U.uniforms=xe.uniforms;const Me=U.uniforms;(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Me.clippingPlanes=Z.uniform),Bt(_,xe),U.needsLights=$t(_),U.lightsStateVersion=we,U.needsLights&&(Me.ambientLightColor.value=oe.state.ambient,Me.lightProbe.value=oe.state.probe,Me.directionalLights.value=oe.state.directional,Me.directionalLightShadows.value=oe.state.directionalShadow,Me.spotLights.value=oe.state.spot,Me.spotLightShadows.value=oe.state.spotShadow,Me.rectAreaLights.value=oe.state.rectArea,Me.ltc_1.value=oe.state.rectAreaLTC1,Me.ltc_2.value=oe.state.rectAreaLTC2,Me.pointLights.value=oe.state.point,Me.pointLightShadows.value=oe.state.pointShadow,Me.hemisphereLights.value=oe.state.hemi,Me.directionalShadowMap.value=oe.state.directionalShadowMap,Me.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Me.spotShadowMap.value=oe.state.spotShadowMap,Me.spotShadowMatrix.value=oe.state.spotShadowMatrix,Me.pointShadowMap.value=oe.state.pointShadowMap,Me.pointShadowMatrix.value=oe.state.pointShadowMatrix);const Ye=De.getUniforms(),Zt=cr.seqWithValue(Ye.seq,Me);return U.currentProgram=De,U.uniformsList=Zt,De}function Bt(_,V){const O=Ie.get(_);O.outputEncoding=V.outputEncoding,O.instancing=V.instancing,O.numClippingPlanes=V.numClippingPlanes,O.numIntersection=V.numClipIntersection,O.vertexAlphas=V.vertexAlphas}function wt(_,V,O,U){V.isScene!==!0&&(V=de),Fe.resetTextureUnits();const oe=V.fog,be=O.isMeshStandardMaterial?V.environment:null,we=S===null?v.outputEncoding:S.texture.encoding,xe=ee.get(O.envMap||be),Oe=O.vertexColors===!0&&U.geometry&&U.geometry.attributes.color&&U.geometry.attributes.color.itemSize===4,Se=Ie.get(O),De=u.state.lights;if(j===!0&&(q===!0||_!==T)){const dt=_===T&&O.id===w;Z.setState(O,_,dt)}let Me=!1;O.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==De.state.version||Se.outputEncoding!==we||U.isInstancedMesh&&Se.instancing===!1||!U.isInstancedMesh&&Se.instancing===!0||Se.envMap!==xe||O.fog&&Se.fog!==oe||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Z.numPlanes||Se.numIntersection!==Z.numIntersection)||Se.vertexAlphas!==Oe)&&(Me=!0):(Me=!0,Se.__version=O.version);let Ye=Se.currentProgram;Me===!0&&(Ye=Kn(O,V,U));let Zt=!1,Lt=!1,En=!1;const Ze=Ye.getUniforms(),Vt=Se.uniforms;if(ge.useProgram(Ye.program)&&(Zt=!0,Lt=!0,En=!0),O.id!==w&&(w=O.id,Lt=!0),Zt||T!==_){if(Ze.setValue(W,"projectionMatrix",_.projectionMatrix),ye.logarithmicDepthBuffer&&Ze.setValue(W,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),T!==_&&(T=_,Lt=!0,En=!0),O.isShaderMaterial||O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshStandardMaterial||O.envMap){const dt=Ze.map.cameraPosition;dt!==void 0&&dt.setValue(W,K.setFromMatrixPosition(_.matrixWorld))}(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ze.setValue(W,"isOrthographic",_.isOrthographicCamera===!0),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial||O.isShadowMaterial||O.skinning)&&Ze.setValue(W,"viewMatrix",_.matrixWorldInverse)}if(O.skinning){Ze.setOptional(W,U,"bindMatrix"),Ze.setOptional(W,U,"bindMatrixInverse");const dt=U.skeleton;if(dt){const br=dt.bones;if(ye.floatVertexTextures){if(dt.boneTexture===null){let _t=Math.sqrt(br.length*4);_t=kg(_t),_t=Math.max(_t,4);const St=new Float32Array(_t*_t*4);St.set(dt.boneMatrices);const Qn=new Tu(St,_t,_t,wn,Ti);dt.boneMatrices=St,dt.boneTexture=Qn,dt.boneTextureSize=_t}Ze.setValue(W,"boneTexture",dt.boneTexture,Fe),Ze.setValue(W,"boneTextureSize",dt.boneTextureSize)}else Ze.setOptional(W,dt,"boneMatrices")}}return(Lt||Se.receiveShadow!==U.receiveShadow)&&(Se.receiveShadow=U.receiveShadow,Ze.setValue(W,"receiveShadow",U.receiveShadow)),Lt&&(Ze.setValue(W,"toneMappingExposure",v.toneMappingExposure),Se.needsLights&&Rt(Vt,En),oe&&O.fog&&A.refreshFogUniforms(Vt,oe),A.refreshMaterialUniforms(Vt,O,$,H),cr.upload(W,Se.uniformsList,Vt,Fe)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(cr.upload(W,Se.uniformsList,Vt,Fe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ze.setValue(W,"center",U.center),Ze.setValue(W,"modelViewMatrix",U.modelViewMatrix),Ze.setValue(W,"normalMatrix",U.normalMatrix),Ze.setValue(W,"modelMatrix",U.matrixWorld),Ye}function Rt(_,V){_.ambientLightColor.needsUpdate=V,_.lightProbe.needsUpdate=V,_.directionalLights.needsUpdate=V,_.directionalLightShadows.needsUpdate=V,_.pointLights.needsUpdate=V,_.pointLightShadows.needsUpdate=V,_.spotLights.needsUpdate=V,_.spotLightShadows.needsUpdate=V,_.rectAreaLights.needsUpdate=V,_.hemisphereLights.needsUpdate=V}function $t(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTarget=function(_,V=0,O=0){S=_,g=V,m=O,_&&Ie.get(_).__webglFramebuffer===void 0&&Fe.setupRenderTarget(_);let U=null,oe=!1,be=!1;if(_){const we=_.texture;(we.isDataTexture3D||we.isDataTexture2DArray)&&(be=!0);const xe=Ie.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(U=xe[V],oe=!0):_.isWebGLMultisampleRenderTarget?U=Ie.get(_).__webglMultisampledFramebuffer:U=xe,b.copy(_.viewport),R.copy(_.scissor),D=_.scissorTest}else b.copy(I).multiplyScalar($).floor(),R.copy(N).multiplyScalar($).floor(),D=C;if(ge.bindFramebuffer(36160,U),ge.viewport(b),ge.scissor(R),ge.setScissorTest(D),oe){const we=Ie.get(_.texture);W.framebufferTexture2D(36160,36064,34069+V,we.__webglTexture,O)}else if(be){const we=Ie.get(_.texture),xe=V||0;W.framebufferTextureLayer(36160,36064,we.__webglTexture,O||0,xe)}},this.readRenderTargetPixels=function(_,V,O,U,oe,be,we){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&we!==void 0&&(xe=xe[we]),xe){ge.bindFramebuffer(36160,xe);try{const Oe=_.texture,Se=Oe.format,De=Oe.type;if(Se!==wn&&ne.convert(Se)!==W.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Me=De===ao&&(pe.has("EXT_color_buffer_half_float")||ye.isWebGL2&&pe.has("EXT_color_buffer_float"));if(De!==hs&&ne.convert(De)!==W.getParameter(35738)&&!(De===Ti&&(ye.isWebGL2||pe.has("OES_texture_float")||pe.has("WEBGL_color_buffer_float")))&&!Me){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W.checkFramebufferStatus(36160)===36053?V>=0&&V<=_.width-U&&O>=0&&O<=_.height-oe&&W.readPixels(V,O,U,oe,ne.convert(Se),ne.convert(De),be):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Oe=S!==null?Ie.get(S).__webglFramebuffer:null;ge.bindFramebuffer(36160,Oe)}}},this.copyFramebufferToTexture=function(_,V,O=0){const U=Math.pow(2,-O),oe=Math.floor(V.image.width*U),be=Math.floor(V.image.height*U),we=ne.convert(V.format);Fe.setTexture2D(V,0),W.copyTexImage2D(3553,O,we,_.x,_.y,oe,be,0),ge.unbindTexture()},this.copyTextureToTexture=function(_,V,O,U=0){const oe=V.image.width,be=V.image.height,we=ne.convert(O.format),xe=ne.convert(O.type);Fe.setTexture2D(O,0),W.pixelStorei(37440,O.flipY),W.pixelStorei(37441,O.premultiplyAlpha),W.pixelStorei(3317,O.unpackAlignment),V.isDataTexture?W.texSubImage2D(3553,U,_.x,_.y,oe,be,we,xe,V.image.data):V.isCompressedTexture?W.compressedTexSubImage2D(3553,U,_.x,_.y,V.mipmaps[0].width,V.mipmaps[0].height,we,V.mipmaps[0].data):W.texSubImage2D(3553,U,_.x,_.y,we,xe,V.image),U===0&&O.generateMipmaps&&W.generateMipmap(3553),ge.unbindTexture()},this.copyTextureToTexture3D=function(_,V,O,U,oe=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:be,height:we,data:xe}=O.image,Oe=ne.convert(U.format),Se=ne.convert(U.type);let De;if(U.isDataTexture3D)Fe.setTexture3D(U,0),De=32879;else if(U.isDataTexture2DArray)Fe.setTexture2DArray(U,0),De=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(37440,U.flipY),W.pixelStorei(37441,U.premultiplyAlpha),W.pixelStorei(3317,U.unpackAlignment);const Me=W.getParameter(3314),Ye=W.getParameter(32878),Zt=W.getParameter(3316),Lt=W.getParameter(3315),En=W.getParameter(32877);W.pixelStorei(3314,be),W.pixelStorei(32878,we),W.pixelStorei(3316,_.min.x),W.pixelStorei(3315,_.min.y),W.pixelStorei(32877,_.min.z),W.texSubImage3D(De,oe,V.x,V.y,V.z,_.max.x-_.min.x+1,_.max.y-_.min.y+1,_.max.z-_.min.z+1,Oe,Se,xe),W.pixelStorei(3314,Me),W.pixelStorei(32878,Ye),W.pixelStorei(3316,Zt),W.pixelStorei(3315,Lt),W.pixelStorei(32877,En),oe===0&&U.generateMipmaps&&W.generateMipmap(De),ge.unbindTexture()},this.initTexture=function(_){Fe.setTexture2D(_,0),ge.unbindTexture()},this.resetState=function(){g=0,m=0,S=null,ge.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class km extends tt{}km.prototype.isWebGL1Renderer=!0;class To extends Qe{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}To.prototype.isScene=!0;class mr{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=os,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=di(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new mr(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}mr.prototype.isInterleavedBuffer=!0;const Tt=new x;class cs{constructor(e,t,n,i){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tt.x=this.getX(t),Tt.y=this.getY(t),Tt.z=this.getZ(t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.x=this.getX(t),Tt.y=this.getY(t),Tt.z=this.getZ(t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.x=this.getX(t),Tt.y=this.getY(t),Tt.z=this.getZ(t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}cs.prototype.isInterleavedBufferAttribute=!0;class Iu extends Ft{constructor(e){super(),this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}Iu.prototype.isSpriteMaterial=!0;let Ua;const Hs=new x,$a=new x,Va=new x,Wa=new ie,Gs=new ie,Hm=new Te,yl=new x,Os=new x,bl=new x,lf=new ie,vd=new ie,cf=new ie;class Gm extends Qe{constructor(e){if(super(),this.type="Sprite",Ua===void 0){Ua=new Ge;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mr(t,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new cs(n,3,0,!1)),Ua.setAttribute("uv",new cs(n,2,3,!1))}this.geometry=Ua,this.material=e!==void 0?e:new Iu,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$a.setFromMatrixScale(this.matrixWorld),Hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$a.multiplyScalar(-Va.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const s=this.center;Ml(yl.set(-.5,-.5,0),Va,s,$a,i,a),Ml(Os.set(.5,-.5,0),Va,s,$a,i,a),Ml(bl.set(.5,.5,0),Va,s,$a,i,a),lf.set(0,0),vd.set(1,0),cf.set(1,1);let o=e.ray.intersectTriangle(yl,Os,bl,!1,Hs);if(o===null&&(Ml(Os.set(-.5,.5,0),Va,s,$a,i,a),vd.set(0,1),o=e.ray.intersectTriangle(yl,bl,Os,!1,Hs),o===null))return;const l=e.ray.origin.distanceTo(Hs);l<e.near||l>e.far||t.push({distance:l,point:Hs.clone(),uv:At.getUV(Hs,yl,Os,bl,lf,vd,cf,new ie),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}Gm.prototype.isSprite=!0;function Ml(r,e,t,n,i,a){Wa.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Gs.x=a*Wa.x-i*Wa.y,Gs.y=i*Wa.x+a*Wa.y):Gs.copy(Wa),r.copy(e),r.x+=Gs.x,r.y+=Gs.y,r.applyMatrix4(Hm)}const df=new x,uf=new rt,hf=new rt,ob=new x,ff=new Te;class Du extends Re{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Te,this.bindMatrixInverse=new Te}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,i=this.geometry;uf.fromBufferAttribute(i.attributes.skinIndex,e),hf.fromBufferAttribute(i.attributes.skinWeight,e),df.fromBufferAttribute(i.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const s=hf.getComponent(a);if(s!==0){const o=uf.getComponent(a);ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ob.copy(df).applyMatrix4(ff),s)}}return t.applyMatrix4(this.bindMatrixInverse)}}Du.prototype.isSkinnedMesh=!0;class Om extends Qe{constructor(){super(),this.type="Bone"}}Om.prototype.isBone=!0;const pf=new Te,mf=new Te,wl=[],Us=new Re;class Um extends Re{constructor(e,t,n){super(e,t),this.instanceMatrix=new Et(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0)for(let a=0;a<i;a++){this.getMatrixAt(a,pf),mf.multiplyMatrices(n,pf),Us.matrixWorld=mf,Us.raycast(e,wl);for(let s=0,o=wl.length;s<o;s++){const l=wl[s];l.instanceId=a,l.object=this,t.push(l)}wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Et(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}Um.prototype.isInstancedMesh=!0;class jn extends Ft{constructor(e){super(),this.type="LineBasicMaterial",this.color=new Le(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}jn.prototype.isLineBasicMaterial=!0;const gf=new x,vf=new x,xf=new Te,xd=new Qr,_l=new Kr;class Ri extends Qe{constructor(e=new Ge,t=new jn){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)gf.fromBufferAttribute(t,i-1),vf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gf.distanceTo(vf);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(i),_l.radius+=a,e.ray.intersectsSphere(_l)===!1)return;xf.copy(i).invert(),xd.copy(e.ray).applyMatrix4(xf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new x,d=new x,h=new x,u=new x,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const p=n.index,y=n.attributes.position;if(p!==null){const g=Math.max(0,s.start),m=Math.min(p.count,s.start+s.count);for(let S=g,w=m-1;S<w;S+=f){const T=p.getX(S),b=p.getX(S+1);if(c.fromBufferAttribute(y,T),d.fromBufferAttribute(y,b),xd.distanceSqToSegment(c,d,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const D=e.ray.origin.distanceTo(u);D<e.near||D>e.far||t.push({distance:D,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,s.start),m=Math.min(y.count,s.start+s.count);for(let S=g,w=m-1;S<w;S+=f){if(c.fromBufferAttribute(y,S),d.fromBufferAttribute(y,S+1),xd.distanceSqToSegment(c,d,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(u);b<e.near||b>e.far||t.push({distance:b,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Ri.prototype.isLine=!0;const yf=new x,bf=new x;class Ao extends Ri{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)yf.fromBufferAttribute(t,i),bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yf.distanceTo(bf);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}Ao.prototype.isLineSegments=!0;class $m extends Ri{constructor(e,t){super(e,t),this.type="LineLoop"}}$m.prototype.isLineLoop=!0;class Fu extends Ft{constructor(e){super(),this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}Fu.prototype.isPointsMaterial=!0;const Mf=new Te,iu=new Qr,Sl=new Kr,El=new x;class Vm extends Qe{constructor(e=new Ge,t=new Fu){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(i),Sl.radius+=a,e.ray.intersectsSphere(Sl)===!1)return;Mf.copy(i).invert(),iu.copy(e.ray).applyMatrix4(Mf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o;if(n.isBufferGeometry){const c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let p=u,v=f;p<v;p++){const y=c.getX(p);El.fromBufferAttribute(h,y),wf(El,y,l,i,e,t,this)}}else{const u=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let p=u,v=f;p<v;p++)El.fromBufferAttribute(h,p),wf(El,p,l,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Vm.prototype.isPoints=!0;function wf(r,e,t,n,i,a,s){const o=iu.distanceSqToPoint(r);if(o<t){const l=new x;iu.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}class Wm extends Ot{constructor(e,t,n,i,a,s,o,l,c){super(e,t,n,i,a,s,o,l,c),this.format=o!==void 0?o:lr,this.minFilter=s!==void 0?s:Yt,this.magFilter=a!==void 0?a:Yt,this.generateMipmaps=!1;const d=this;function h(){d.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}Wm.prototype.isVideoTexture=!0;class Xm extends Ot{constructor(e,t,n,i,a,s,o,l,c,d,h,u){super(null,s,o,l,c,d,i,a,h,u),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}Xm.prototype.isCompressedTexture=!0;class ps extends Ot{constructor(e,t,n,i,a,s,o,l,c){super(e,t,n,i,a,s,o,l,c),this.needsUpdate=!0}}ps.prototype.isCanvasTexture=!0;class qm extends Ot{constructor(e,t,n,i,a,s,o,l,c,d){if(d=d!==void 0?d:Yr,d!==Yr&&d!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Yr&&(n=ro),n===void 0&&d===ss&&(n=ns),super(null,i,a,s,o,l,d,n,c),this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1}}qm.prototype.isDepthTexture=!0;class _n extends Ge{constructor(e=1,t=1,n=1,i=8,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],u=[],f=[];let p=0;const v=[],y=n/2;let g=0;m(),s===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function m(){const w=new x,T=new x;let b=0;const R=(t-e)/n;for(let D=0;D<=a;D++){const B=[],H=D/a,$=H*(t-e)+e;for(let G=0;G<=i;G++){const P=G/i,I=P*l+o,N=Math.sin(I),C=Math.cos(I);T.x=$*N,T.y=-H*n+y,T.z=$*C,h.push(T.x,T.y,T.z),w.set(N,R,C).normalize(),u.push(w.x,w.y,w.z),f.push(P,1-H),B.push(p++)}v.push(B)}for(let D=0;D<i;D++)for(let B=0;B<a;B++){const H=v[B][D],$=v[B+1][D],G=v[B+1][D+1],P=v[B][D+1];d.push(H,$,P),d.push($,G,P),b+=6}c.addGroup(g,b,0),g+=b}function S(w){const T=p,b=new ie,R=new x;let D=0;const B=w===!0?e:t,H=w===!0?1:-1;for(let G=1;G<=i;G++)h.push(0,y*H,0),u.push(0,H,0),f.push(.5,.5),p++;const $=p;for(let G=0;G<=i;G++){const I=G/i*l+o,N=Math.cos(I),C=Math.sin(I);R.x=B*C,R.y=y*H,R.z=B*N,h.push(R.x,R.y,R.z),u.push(0,H,0),b.x=N*.5+.5,b.y=C*.5*H+.5,f.push(b.x,b.y),p++}for(let G=0;G<i;G++){const P=T+G,I=$+G;w===!0?d.push(I,I+1,P):d.push(I+1,I,P),D+=3}c.addGroup(g,D,w===!0?1:2),g+=D}}}class Vl extends _n{constructor(e=1,t=1,n=8,i=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}}const Tl=new x,Al=new x,yd=new x,Ll=new At;class Ym extends Ge{constructor(e,t){if(super(),this.type="EdgesGeometry",this.parameters={thresholdAngle:t},t=t!==void 0?t:1,e.isGeometry===!0){console.error("THREE.EdgesGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return}const i=Math.pow(10,4),a=Math.cos(Hl*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),u={},f=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:v,b:y,c:g}=Ll;if(v.fromBufferAttribute(o,c[0]),y.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ll.getNormal(yd),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){const S=(m+1)%3,w=h[m],T=h[S],b=Ll[d[m]],R=Ll[d[S]],D=`${w}_${T}`,B=`${T}_${w}`;B in u&&u[B]?(yd.dot(u[B].normal)<=a&&(f.push(b.x,b.y,b.z),f.push(R.x,R.y,R.z)),u[B]=null):D in u||(u[D]={index0:c[m],index1:c[S],normal:yd.clone()})}}for(const p in u)if(u[p]){const{index0:v,index1:y}=u[p];Tl.fromBufferAttribute(o,v),Al.fromBufferAttribute(o,y),f.push(Tl.x,Tl.y,Tl.z),f.push(Al.x,Al.y,Al.z)}this.setAttribute("position",new Ve(f,3))}}const lb={triangulate:function(r,e,t){t=t||2;const n=e&&e.length,i=n?e[0]*t:r.length;let a=Zm(r,0,i,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c,d,h,u,f;if(n&&(a=fb(r,e,a,t)),r.length>80*t){o=c=r[0],l=d=r[1];for(let p=t;p<i;p+=t)h=r[p],u=r[p+1],h<o&&(o=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);f=Math.max(c-o,d-l),f=f!==0?1/f:0}return ho(a,s,t,o,l,f),s}};function Zm(r,e,t,n,i){let a,s;if(i===Sb(r,e,t,n)>0)for(a=e;a<t;a+=n)s=_f(a,r[a],r[a+1],s);else for(a=t-n;a>=e;a-=n)s=_f(a,r[a],r[a+1],s);return s&&rc(s,s.next)&&(po(s),s=s.next),s}function fr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(rc(t,t.next)||yt(t.prev,t,t.next)===0)){if(po(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(r,e,t,n,i,a,s){if(!r)return;!s&&a&&xb(r,n,i,a);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,a?db(r,n,i,a):cb(r)){e.push(l.i/t),e.push(r.i/t),e.push(c.i/t),po(r),r=c.next,o=c.next;continue}if(r=c,r===o){s?s===1?(r=ub(fr(r),e,t),ho(r,e,t,n,i,a,2)):s===2&&hb(r,e,t,n,i,a):ho(fr(r),e,t,n,i,a,1);break}}}function cb(r){const e=r.prev,t=r,n=r.next;if(yt(e,t,n)>=0)return!1;let i=r.next.next;for(;i!==r.prev;){if(Ka(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&yt(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function db(r,e,t,n){const i=r.prev,a=r,s=r.next;if(yt(i,a,s)>=0)return!1;const o=i.x<a.x?i.x<s.x?i.x:s.x:a.x<s.x?a.x:s.x,l=i.y<a.y?i.y<s.y?i.y:s.y:a.y<s.y?a.y:s.y,c=i.x>a.x?i.x>s.x?i.x:s.x:a.x>s.x?a.x:s.x,d=i.y>a.y?i.y>s.y?i.y:s.y:a.y>s.y?a.y:s.y,h=ru(o,l,e,t,n),u=ru(c,d,e,t,n);let f=r.prevZ,p=r.nextZ;for(;f&&f.z>=h&&p&&p.z<=u;){if(f!==r.prev&&f!==r.next&&Ka(i.x,i.y,a.x,a.y,s.x,s.y,f.x,f.y)&&yt(f.prev,f,f.next)>=0||(f=f.prevZ,p!==r.prev&&p!==r.next&&Ka(i.x,i.y,a.x,a.y,s.x,s.y,p.x,p.y)&&yt(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;f&&f.z>=h;){if(f!==r.prev&&f!==r.next&&Ka(i.x,i.y,a.x,a.y,s.x,s.y,f.x,f.y)&&yt(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;p&&p.z<=u;){if(p!==r.prev&&p!==r.next&&Ka(i.x,i.y,a.x,a.y,s.x,s.y,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function ub(r,e,t){let n=r;do{const i=n.prev,a=n.next.next;!rc(i,a)&&jm(i,n,n.next,a)&&fo(i,a)&&fo(a,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(a.i/t),po(n),po(n.next),n=r=a),n=n.next}while(n!==r);return fr(n)}function hb(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Mb(s,o)){let l=Jm(s,o);s=fr(s,s.next),l=fr(l,l.next),ho(s,e,t,n,i,a),ho(l,e,t,n,i,a);return}o=o.next}s=s.next}while(s!==r)}function fb(r,e,t,n){const i=[];let a,s,o,l,c;for(a=0,s=e.length;a<s;a++)o=e[a]*n,l=a<s-1?e[a+1]*n:r.length,c=Zm(r,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(bb(c));for(i.sort(pb),a=0;a<i.length;a++)mb(i[a],t),t=fr(t,t.next);return t}function pb(r,e){return r.x-e.x}function mb(r,e){if(e=gb(r,e),e){const t=Jm(e,r);fr(e,e.next),fr(t,t.next)}}function gb(r,e){let t=e;const n=r.x,i=r.y;let a=-1/0,s;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a){if(a=u,u===n){if(i===t.y)return t;if(i===t.next.y)return t.next}s=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!s)return null;if(n===a)return s;const o=s,l=s.x,c=s.y;let d=1/0,h;t=s;do n>=t.x&&t.x>=l&&n!==t.x&&Ka(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)&&(h=Math.abs(i-t.y)/(n-t.x),fo(t,r)&&(h<d||h===d&&(t.x>s.x||t.x===s.x&&vb(s,t)))&&(s=t,d=h)),t=t.next;while(t!==o);return s}function vb(r,e){return yt(r.prev,r,e.prev)<0&&yt(e.next,r,r.next)<0}function xb(r,e,t,n){let i=r;do i.z===null&&(i.z=ru(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,yb(i)}function yb(r){let e,t,n,i,a,s,o,l,c=1;do{for(t=r,r=null,a=null,s=0;t;){for(s++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),a?a.nextZ=i:r=i,i.prevZ=a,a=i;t=n}a.nextZ=null,c*=2}while(s>1);return r}function ru(r,e,t,n,i){return r=32767*(r-t)*i,e=32767*(e-n)*i,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function bb(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ka(r,e,t,n,i,a,s,o){return(i-s)*(e-o)-(r-s)*(a-o)>=0&&(r-s)*(n-o)-(t-s)*(e-o)>=0&&(t-s)*(a-o)-(i-s)*(n-o)>=0}function Mb(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!wb(r,e)&&(fo(r,e)&&fo(e,r)&&_b(r,e)&&(yt(r.prev,r,e.prev)||yt(r,e.prev,e))||rc(r,e)&&yt(r.prev,r,r.next)>0&&yt(e.prev,e,e.next)>0)}function yt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function rc(r,e){return r.x===e.x&&r.y===e.y}function jm(r,e,t,n){const i=Cl(yt(r,e,t)),a=Cl(yt(r,e,n)),s=Cl(yt(t,n,r)),o=Cl(yt(t,n,e));return!!(i!==a&&s!==o||i===0&&Pl(r,t,e)||a===0&&Pl(r,n,e)||s===0&&Pl(t,r,n)||o===0&&Pl(t,e,n))}function Pl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Cl(r){return r>0?1:r<0?-1:0}function wb(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&jm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function fo(r,e){return yt(r.prev,r,r.next)<0?yt(r,e,r.next)>=0&&yt(r,r.prev,e)>=0:yt(r,e,r.prev)<0||yt(r,r.next,e)<0}function _b(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Jm(r,e){const t=new au(r.i,r.x,r.y),n=new au(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function _f(r,e,t,n){const i=new au(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function po(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function au(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sb(r,e,t,n){let i=0;for(let a=e,s=t-n;a<t;a+=n)i+=(r[s]-r[a])*(r[a+1]+r[s+1]),s=a;return i}class Pi{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return Pi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];Sf(e),Ef(n,e);let s=e.length;t.forEach(Sf);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,Ef(n,t[l]);const o=lb.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Sf(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ef(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class ds extends Ge{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1;let h=t.depth!==void 0?t.depth:100,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,p=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:Eb;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),h=t.amount);let S,w=!1,T,b,R,D;g&&(S=g.getSpacedPoints(d),w=!0,u=!1,T=g.computeFrenetFrames(d,!1),b=new x,R=new x,D=new x),u||(y=0,f=0,p=0,v=0);const B=o.extractPoints(c);let H=B.shape;const $=B.holes;if(!Pi.isClockWise(H)){H=H.reverse();for(let ee=0,te=$.length;ee<te;ee++){const ae=$[ee];Pi.isClockWise(ae)&&($[ee]=ae.reverse())}}const P=Pi.triangulateShape(H,$),I=H;for(let ee=0,te=$.length;ee<te;ee++){const ae=$[ee];H=H.concat(ae)}function N(ee,te,ae){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().multiplyScalar(ae).add(ee)}const C=H.length,X=P.length;function j(ee,te,ae){let he,le,A;const E=ee.x-te.x,Y=ee.y-te.y,Z=ae.x-ee.x,se=ae.y-ee.y,me=E*E+Y*Y,Be=E*se-Y*Z;if(Math.abs(Be)>Number.EPSILON){const _e=Math.sqrt(me),F=Math.sqrt(Z*Z+se*se),ne=te.x-Y/_e,re=te.y+E/_e,ve=ae.x-se/F,J=ae.y+Z/F,Ae=((ve-ne)*se-(J-re)*Z)/(E*se-Y*Z);he=ne+E*Ae-ee.x,le=re+Y*Ae-ee.y;const We=he*he+le*le;if(We<=2)return new ie(he,le);A=Math.sqrt(We/2)}else{let _e=!1;E>Number.EPSILON?Z>Number.EPSILON&&(_e=!0):E<-Number.EPSILON?Z<-Number.EPSILON&&(_e=!0):Math.sign(Y)===Math.sign(se)&&(_e=!0),_e?(he=-Y,le=E,A=Math.sqrt(me)):(he=E,le=Y,A=Math.sqrt(me/2))}return new ie(he/A,le/A)}const q=[];for(let ee=0,te=I.length,ae=te-1,he=ee+1;ee<te;ee++,ae++,he++)ae===te&&(ae=0),he===te&&(he=0),q[ee]=j(I[ee],I[ae],I[he]);const Q=[];let K,de=q.concat();for(let ee=0,te=$.length;ee<te;ee++){const ae=$[ee];K=[];for(let he=0,le=ae.length,A=le-1,E=he+1;he<le;he++,A++,E++)A===le&&(A=0),E===le&&(E=0),K[he]=j(ae[he],ae[A],ae[E]);Q.push(K),de=de.concat(K)}for(let ee=0;ee<y;ee++){const te=ee/y,ae=f*Math.cos(te*Math.PI/2),he=p*Math.sin(te*Math.PI/2)+v;for(let le=0,A=I.length;le<A;le++){const E=N(I[le],q[le],he);ye(E.x,E.y,-ae)}for(let le=0,A=$.length;le<A;le++){const E=$[le];K=Q[le];for(let Y=0,Z=E.length;Y<Z;Y++){const se=N(E[Y],K[Y],he);ye(se.x,se.y,-ae)}}}const fe=p+v;for(let ee=0;ee<C;ee++){const te=u?N(H[ee],de[ee],fe):H[ee];w?(R.copy(T.normals[0]).multiplyScalar(te.x),b.copy(T.binormals[0]).multiplyScalar(te.y),D.copy(S[0]).add(R).add(b),ye(D.x,D.y,D.z)):ye(te.x,te.y,0)}for(let ee=1;ee<=d;ee++)for(let te=0;te<C;te++){const ae=u?N(H[te],de[te],fe):H[te];w?(R.copy(T.normals[ee]).multiplyScalar(ae.x),b.copy(T.binormals[ee]).multiplyScalar(ae.y),D.copy(S[ee]).add(R).add(b),ye(D.x,D.y,D.z)):ye(ae.x,ae.y,h/d*ee)}for(let ee=y-1;ee>=0;ee--){const te=ee/y,ae=f*Math.cos(te*Math.PI/2),he=p*Math.sin(te*Math.PI/2)+v;for(let le=0,A=I.length;le<A;le++){const E=N(I[le],q[le],he);ye(E.x,E.y,h+ae)}for(let le=0,A=$.length;le<A;le++){const E=$[le];K=Q[le];for(let Y=0,Z=E.length;Y<Z;Y++){const se=N(E[Y],K[Y],he);w?ye(se.x,se.y+S[d-1].y,S[d-1].x+ae):ye(se.x,se.y,h+ae)}}}W(),ue();function W(){const ee=i.length/3;if(u){let te=0,ae=C*te;for(let he=0;he<X;he++){const le=P[he];ge(le[2]+ae,le[1]+ae,le[0]+ae)}te=d+y*2,ae=C*te;for(let he=0;he<X;he++){const le=P[he];ge(le[0]+ae,le[1]+ae,le[2]+ae)}}else{for(let te=0;te<X;te++){const ae=P[te];ge(ae[2],ae[1],ae[0])}for(let te=0;te<X;te++){const ae=P[te];ge(ae[0]+C*d,ae[1]+C*d,ae[2]+C*d)}}n.addGroup(ee,i.length/3-ee,0)}function ue(){const ee=i.length/3;let te=0;pe(I,te),te+=I.length;for(let ae=0,he=$.length;ae<he;ae++){const le=$[ae];pe(le,te),te+=le.length}n.addGroup(ee,i.length/3-ee,1)}function pe(ee,te){let ae=ee.length;for(;--ae>=0;){const he=ae;let le=ae-1;le<0&&(le=ee.length-1);for(let A=0,E=d+y*2;A<E;A++){const Y=C*A,Z=C*(A+1),se=te+he+Y,me=te+le+Y,Be=te+le+Z,_e=te+he+Z;ke(se,me,Be,_e)}}}function ye(ee,te,ae){l.push(ee),l.push(te),l.push(ae)}function ge(ee,te,ae){Ie(ee),Ie(te),Ie(ae);const he=i.length/3,le=m.generateTopUV(n,i,he-3,he-2,he-1);Fe(le[0]),Fe(le[1]),Fe(le[2])}function ke(ee,te,ae,he){Ie(ee),Ie(te),Ie(he),Ie(te),Ie(ae),Ie(he);const le=i.length/3,A=m.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);Fe(A[0]),Fe(A[1]),Fe(A[3]),Fe(A[1]),Fe(A[2]),Fe(A[3])}function Ie(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function Fe(ee){a.push(ee.x),a.push(ee.y)}}}toJSON(){const e=Ge.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return Tb(t,n,e)}}const Eb={generateTopUV:function(r,e,t,n,i){const a=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],d=e[i*3+1];return[new ie(a,s),new ie(o,l),new ie(c,d)]},generateSideWallUV:function(r,e,t,n,i,a){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[a*3],y=e[a*3+1],g=e[a*3+2];return Math.abs(o-d)<.01?[new ie(s,1-l),new ie(c,1-h),new ie(u,1-p),new ie(v,1-g)]:[new ie(o,1-l),new ie(d,1-h),new ie(f,1-p),new ie(y,1-g)]}};function Tb(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const a=r[n];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class su extends Ge{constructor(e=.5,t=1,n=8,i=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/i,f=new x,p=new ie;for(let v=0;v<=i;v++){for(let y=0;y<=n;y++){const g=a+y/n*s;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,d.push(p.x,p.y)}h+=u}for(let v=0;v<i;v++){const y=v*(n+1);for(let g=0;g<n;g++){const m=g+y,S=m,w=m+n+1,T=m+n+2,b=m+1;o.push(S,w,b),o.push(w,T,b)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(d,2))}}class ou extends Ge{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],a=[],s=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2));function c(d){const h=i.length/3,u=d.extractPoints(t);let f=u.shape;const p=u.holes;Pi.isClockWise(f)===!1&&(f=f.reverse());for(let y=0,g=p.length;y<g;y++){const m=p[y];Pi.isClockWise(m)===!0&&(p[y]=m.reverse())}const v=Pi.triangulateShape(f,p);for(let y=0,g=p.length;y<g;y++){const m=p[y];f=f.concat(m)}for(let y=0,g=f.length;y<g;y++){const m=f[y];i.push(m.x,m.y,0),a.push(0,0,1),s.push(m.x,m.y)}for(let y=0,g=v.length;y<g;y++){const m=v[y],S=m[0]+h,w=m[1]+h,T=m[2]+h;n.push(S,w,T),l+=3}}}toJSON(){const e=Ge.prototype.toJSON.call(this),t=this.parameters.shapes;return Ab(t,e)}}function Ab(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class Wl extends Ge{constructor(e=1,t=8,n=6,i=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const d=[],h=new x,u=new x,f=[],p=[],v=[],y=[];for(let g=0;g<=n;g++){const m=[],S=g/n;let w=0;g==0&&s==0?w=.5/t:g==n&&l==Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){const b=T/t;h.x=-e*Math.cos(i+b*a)*Math.sin(s+S*o),h.y=e*Math.cos(s+S*o),h.z=e*Math.sin(i+b*a)*Math.sin(s+S*o),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),y.push(b+w,1-S),m.push(c++)}d.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const S=d[g][m+1],w=d[g][m],T=d[g+1][m],b=d[g+1][m+1];(g!==0||s>0)&&f.push(S,w,b),(g!==n-1||l<Math.PI)&&f.push(w,T,b)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(y,2))}}class dr extends Ge{constructor(e=1,t=.4,n=8,i=6,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const s=[],o=[],l=[],c=[],d=new x,h=new x,u=new x;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*a,y=f/n*Math.PI*2;h.x=(e+t*Math.cos(y))*Math.cos(v),h.y=(e+t*Math.cos(y))*Math.sin(v),h.z=t*Math.sin(y),o.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,m=(i+1)*f+p;s.push(v,y,m),s.push(y,g,m)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}}class mo extends Ge{constructor(e,t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};const s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new x,l=new x,c=new ie;let d=new x;const h=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function v(){for(let S=0;S<t;S++)y(S);y(a===!1?t:0),m(),g()}function y(S){d=e.getPointAt(S/t,d);const w=s.normals[S],T=s.binormals[S];for(let b=0;b<=i;b++){const R=b/i*Math.PI*2,D=Math.sin(R),B=-Math.cos(R);l.x=B*w.x+D*T.x,l.y=B*w.y+D*T.y,l.z=B*w.z+D*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let w=1;w<=i;w++){const T=(i+1)*(S-1)+(w-1),b=(i+1)*S+(w-1),R=(i+1)*S+w,D=(i+1)*(S-1)+w;p.push(T,b,D),p.push(b,R,D)}}function m(){for(let S=0;S<=t;S++)for(let w=0;w<=i;w++)c.x=S/t,c.y=w/i,f.push(c.x,c.y)}}toJSON(){const e=Ge.prototype.toJSON.call(this);return e.path=this.parameters.path.toJSON(),e}}class Km extends Ft{constructor(e){super(),this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}Km.prototype.isShadowMaterial=!0;class Lo extends hr{constructor(e){super(e),this.type="RawShaderMaterial"}}Lo.prototype.isRawShaderMaterial=!0;class dn extends Ft{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}dn.prototype.isMeshStandardMaterial=!0;class Qm extends dn{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Mn(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new Le).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}Qm.prototype.isMeshPhysicalMaterial=!0;class e0 extends Ft{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}e0.prototype.isMeshPhongMaterial=!0;class t0 extends Ft{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}t0.prototype.isMeshToonMaterial=!0;class n0 extends Ft{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}n0.prototype.isMeshNormalMaterial=!0;class i0 extends Ft{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}i0.prototype.isMeshLambertMaterial=!0;class r0 extends Ft{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Le(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}r0.prototype.isMeshMatcapMaterial=!0;class a0 extends jn{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}a0.prototype.isLineDashedMaterial=!0;const ft={arraySlice:function(r,e,t){return ft.isTypedArray(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)},convertArray:function(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)},isTypedArray:function(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)},getKeyframeOrder:function(r){function e(i,a){return r[i]-r[a]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(r,e,t){const n=r.length,i=new r.constructor(n);for(let a=0,s=0;s!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)i[s++]=r[o+l]}return i},flattenJSON:function(r,e,t,n){let i=1,a=r[0];for(;a!==void 0&&a[n]===void 0;)a=r[i++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=r[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[i++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=r[i++];while(a!==void 0)},subclip:function(r,e,t,n,i=30){const a=r.clone();a.name=e;const s=[];for(let l=0;l<a.tracks.length;++l){const c=a.tracks[l],d=c.getValueSize(),h=[],u=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<t||p>=n)){h.push(c.times[f]);for(let v=0;v<d;++v)u.push(c.values[f*d+v])}}h.length!==0&&(c.times=ft.convertArray(h,c.times.constructor),c.values=ft.convertArray(u,c.values.constructor),s.push(c))}a.tracks=s;let o=1/0;for(let l=0;l<a.tracks.length;++l)o>a.tracks[l].times[0]&&(o=a.tracks[l].times[0]);for(let l=0;l<a.tracks.length;++l)a.tracks[l].shift(-1*o);return a.resetDuration(),a},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);const i=t.tracks.length,a=e/n;for(let s=0;s<i;++s){const o=t.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=r.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let d=0;const h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=h/3);let u=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const p=o.times.length-1;let v;if(a<=o.times[0]){const g=d,m=h-d;v=ft.arraySlice(o.values,g,m)}else if(a>=o.times[p]){const g=p*h+d,m=g+h-d;v=ft.arraySlice(o.values,g,m)}else{const g=o.createInterpolant(),m=d,S=h-d;g.evaluate(a),v=ft.arraySlice(g.resultBuffer,m,S)}l==="quaternion"&&new Ct().fromArray(v).normalize().conjugate().toArray(v);const y=c.times.length;for(let g=0;g<y;++g){const m=g*f+u;if(l==="quaternion")Ct.multiplyQuaternionsFlat(c.values,m,v,0,c.values,m);else{const S=f-u*2;for(let w=0;w<S;++w)c.values[m+w]-=v[w]}}}return r.blendMode=yu,r}};class Ii{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,a)}if(n===o)break;if(a=i,i=t[++n],e<i)break t}s=t.length;break n}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break t}s=n,n=0;break n}break e}for(;n<s;){const o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,a,e)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}Ii.prototype.beforeStart_=Ii.prototype.copySampleValue_;Ii.prototype.afterEnd_=Ii.prototype.copySampleValue_;class s0 extends Ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wr,endingEnd:Wr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,s=e+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Xr:a=e,o=2*t-n;break;case lo:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xr:s=e,l=2*n-t;break;case lo:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,n,i){const a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,y=v*p,g=-u*y+2*u*v-u*p,m=(1+u)*y+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-f)*y+(1.5+f)*v+.5*p,w=f*y-f*v;for(let T=0;T!==o;++T)a[T]=g*s[d+T]+m*s[c+T]+S*s[l+T]+w*s[h+T];return a}}class Nu extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==o;++u)a[u]=s[c+u]*h+s[l+u]*d;return a}}class o0 extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ft.convertArray(t,this.TimeBufferType),this.values=ft.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ft.convertArray(e.times,Array),values:ft.convertArray(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);const o=this.getValueSize();this.times=ft.arraySlice(n,a,s),this.values=ft.arraySlice(this.values,a*o,s*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&ft.isTypedArray(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=ft.arraySlice(this.times),t=ft.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===zl,a=e.length-1;let s=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];const h=o*n,u=s*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=ft.arraySlice(e,0,s),this.values=ft.arraySlice(t,0,s*n)):(this.times=e,this.values=t),this}clone(){const e=ft.arraySlice(this.times,0),t=ft.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=oo;class ta extends Jn{}ta.prototype.ValueTypeName="bool";ta.prototype.ValueBufferType=Array;ta.prototype.DefaultInterpolation=so;ta.prototype.InterpolantFactoryMethodLinear=void 0;ta.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends Jn{}Bu.prototype.ValueTypeName="color";class go extends Jn{}go.prototype.ValueTypeName="number";class l0 extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let d=c+o;c!==d;c+=4)Ct.slerpFlat(a,0,s,c-o,s,c,l);return a}}class ms extends Jn{InterpolantFactoryMethodLinear(e){return new l0(this.times,this.values,this.getValueSize(),e)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.DefaultInterpolation=oo;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class na extends Jn{}na.prototype.ValueTypeName="string";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=so;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;class vo extends Jn{}vo.prototype.ValueTypeName="vector";class lu{constructor(e,t=-1,n,i=Ql){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=di(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Pb(n[s]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(Jn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const d=ft.getKeyframeOrder(l);l=ft.sortedArray(l,1,d),c=ft.sortedArray(c,1,d),!i&&l[0]===0&&(l.push(a),c.push(c[0])),s.push(new go(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(a);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(c)}}const s=[];for(const o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,p,v){if(f.length!==0){const y=[],g=[];ft.flattenJSON(f,y,g,p),y.length!==0&&v.push(new h(u,y,g))}},i=[],a=e.name||"default",s=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)f[u[p].morphTargets[v]]=-1;for(const v in f){const y=[],g=[];for(let m=0;m!==u[p].morphTargets.length;++m){const S=u[p];y.push(S.time),g.push(S.morphTarget===v?1:0)}i.push(new go(".morphTargetInfluence["+v+"]",y,g))}l=f.length*s}else{const f=".bones["+t[h].name+"]";n(vo,f+".position",u,"pos",i),n(ms,f+".quaternion",u,"rot",i),n(vo,f+".scale",u,"scl",i)}}return i.length===0?null:new this(a,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return go;case"vector":case"vector2":case"vector3":case"vector4":return vo;case"color":return Bu;case"quaternion":return ms;case"bool":case"boolean":return ta;case"string":return na}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Pb(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Lb(r.type);if(r.times===void 0){const t=[],n=[];ft.flattenJSON(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Zr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class c0{constructor(e,t,n){const i=this;let a=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&i.onStart!==void 0&&i.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null}}}const d0=new c0;class Fi{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Vn={};class u0 extends Fi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=Zr.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;if(Vn[e]!==void 0){Vn[e].push({onLoad:t,onProgress:n,onError:i});return}const o=/^data:(.*?)(;base64)?,(.*)$/,l=e.match(o);let c;if(l){const d=l[1],h=!!l[2];let u=l[3];u=decodeURIComponent(u),h&&(u=atob(u));try{let f;const p=(this.responseType||"").toLowerCase();switch(p){case"arraybuffer":case"blob":const v=new Uint8Array(u.length);for(let g=0;g<u.length;g++)v[g]=u.charCodeAt(g);p==="blob"?f=new Blob([v.buffer],{type:d}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(u,d);break;case"json":f=JSON.parse(u);break;default:f=u;break}setTimeout(function(){t&&t(f),a.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){i&&i(f),a.manager.itemError(e),a.manager.itemEnd(e)},0)}}else{Vn[e]=[],Vn[e].push({onLoad:t,onProgress:n,onError:i}),c=new XMLHttpRequest,c.open("GET",e,!0),c.addEventListener("load",function(d){const h=this.response,u=Vn[e];if(delete Vn[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),Zr.add(e,h);for(let f=0,p=u.length;f<p;f++){const v=u[f];v.onLoad&&v.onLoad(h)}a.manager.itemEnd(e)}else{for(let f=0,p=u.length;f<p;f++){const v=u[f];v.onError&&v.onError(d)}a.manager.itemError(e),a.manager.itemEnd(e)}},!1),c.addEventListener("progress",function(d){const h=Vn[e];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onProgress&&p.onProgress(d)}},!1),c.addEventListener("error",function(d){const h=Vn[e];delete Vn[e];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(d)}a.manager.itemError(e),a.manager.itemEnd(e)},!1),c.addEventListener("abort",function(d){const h=Vn[e];delete Vn[e];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(d)}a.manager.itemError(e),a.manager.itemEnd(e)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const d in this.requestHeader)c.setRequestHeader(d,this.requestHeader[d]);c.send(null)}return a.manager.itemStart(e),c}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class zu extends Fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=Zr.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;const o=document.createElementNS("http://www.w3.org/1999/xhtml","img");function l(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1),Zr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(d){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1),i&&i(d),a.manager.itemError(e),a.manager.itemEnd(e)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class h0 extends Fi{constructor(e){super(e)}load(e,t,n,i){const a=new So,s=new zu(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let o=0;function l(c){s.load(e[c],function(d){a.images[c]=d,o++,o===6&&(a.needsUpdate=!0,t&&t(a))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return a}}class f0 extends Fi{constructor(e){super(e)}load(e,t,n,i){const a=new Ot,s=new zu(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o;const l=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;a.format=l?lr:wn,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-s,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(a-1);const d=n[i],u=n[i+1]-d,f=(s-d)/u;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const s=this.getPoint(i),o=this.getPoint(a),l=t||(s.isVector2?new ie:new x);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new x,i=[],a=[],s=[],o=new x,l=new Te;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new x),i[f].normalize()}a[0]=new x,s[0]=new x;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Mn(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}s[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(Mn(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),s[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Po extends Sn{constructor(e=0,t=0,n=1,i=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){const n=t||new ie,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(s?a=0:a=i),this.aClockwise===!0&&!s&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}Po.prototype.isEllipseCurve=!0;class ku extends Po{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.type="ArcCurve"}}ku.prototype.isArcCurve=!0;function Hu(){let r=0,e=0,t=0,n=0;function i(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){i(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,d,h){let u=(s-a)/c-(o-a)/(c+d)+(o-s)/d,f=(o-s)/d-(l-s)/(d+h)+(l-o)/h;u*=d,f*=d,i(s,o,u,f)},calc:function(a){const s=a*a,o=s*a;return r+e*a+t*s+n*o}}}const Rl=new x,bd=new Hu,Md=new Hu,wd=new Hu;class gs extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new x){const n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(Rl.subVectors(i[0],i[1]).add(i[0]),c=Rl);const h=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(Rl.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=Rl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),p<1e-4&&(p=v),y<1e-4&&(y=v),bd.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,p,v,y),Md.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,p,v,y),wd.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,p,v,y)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Md.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),wd.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(bd.calc(l),Md.calc(l),wd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new x().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}gs.prototype.isCatmullRomCurve3=!0;function Tf(r,e,t,n,i){const a=(n-e)*.5,s=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*r+t}function Cb(r,e){const t=1-r;return t*t*e}function Rb(r,e){return 2*(1-r)*r*e}function Ib(r,e){return r*r*e}function Qs(r,e,t,n){return Cb(r,e)+Rb(r,t)+Ib(r,n)}function Db(r,e){const t=1-r;return t*t*t*e}function Fb(r,e){const t=1-r;return 3*t*t*r*e}function Nb(r,e){return 3*(1-r)*r*r*e}function Bb(r,e){return r*r*r*e}function eo(r,e,t,n,i){return Db(r,e)+Fb(r,t)+Nb(r,n)+Bb(r,i)}class ac extends Sn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){const n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(eo(e,i.x,a.x,s.x,o.x),eo(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}ac.prototype.isCubicBezierCurve=!0;class Gu extends Sn{constructor(e=new x,t=new x,n=new x,i=new x){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new x){const n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(eo(e,i.x,a.x,s.x,o.x),eo(e,i.y,a.y,s.y,o.y),eo(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Gu.prototype.isCubicBezierCurve3=!0;class Co extends Sn{constructor(e=new ie,t=new ie){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new ie;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Co.prototype.isLineCurve=!0;class p0 extends Sn{constructor(e=new x,t=new x){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new x){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sc extends Sn{constructor(e=new ie,t=new ie,n=new ie){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Qs(e,i.x,a.x,s.x),Qs(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}sc.prototype.isQuadraticBezierCurve=!0;class Ou extends Sn{constructor(e=new x,t=new x,n=new x){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new x){const n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Qs(e,i.x,a.x,s.x),Qs(e,i.y,a.y,s.y),Qs(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Ou.prototype.isQuadraticBezierCurve3=!0;class oc extends Sn{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,l=i[s===0?s:s-1],c=i[s],d=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Tf(o,l.x,c.x,d.x,h.x),Tf(o,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ie().fromArray(i))}return this}}oc.prototype.isSplineCurve=!0;var zb=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:gs,CubicBezierCurve:ac,CubicBezierCurve3:Gu,EllipseCurve:Po,LineCurve:Co,LineCurve3:p0,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Ou,SplineCurve:oc});class m0 extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Co(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let i=0;for(;i<n.length;){if(n[i]>=t){const a=n[i]-t,s=this.curves[i],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l)}i++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const s=a[i],o=s&&s.isEllipseCurve?e*2:s&&(s.isLineCurve||s.isLineCurve3)?1:s&&s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new zb[i.type]().fromJSON(i))}return this}}class Xl extends m0{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Co(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new sc(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){const o=new ac(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new oc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,a,s,o,l),this}absellipse(e,t,n,i,a,s,o,l){const c=new Po(e,t,n,i,a,s,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lc extends Xl{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Xl().fromJSON(i))}return this}}class Zn extends Qe{constructor(e,t=1){super(),this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}Zn.prototype.isLight=!0;class cc extends Zn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Qe.DefaultUp),this.updateMatrix(),this.groundColor=new Le(t)}copy(e){return Zn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}cc.prototype.isHemisphereLight=!0;const Af=new Te,Lf=new x,Pf=new x;class Uu{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),Af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class g0 extends Uu{constructor(){super(new qt(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=tu*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}g0.prototype.isSpotLightShadow=!0;class v0 extends Zn{constructor(e,t,n=0,i=Math.PI/3,a=0,s=1){super(e,t),this.type="SpotLight",this.position.copy(Qe.DefaultUp),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=i,this.penumbra=a,this.decay=s,this.shadow=new g0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}v0.prototype.isSpotLight=!0;const Cf=new Te,$s=new x,_d=new x;class x0 extends Uu{constructor(){super(new qt(90,1,.5,500)),this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),_d.copy(n.position),_d.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_d),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf)}}x0.prototype.isPointLightShadow=!0;class y0 extends Zn{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new x0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}y0.prototype.isPointLight=!0;class Ro extends nc{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Ro.prototype.isOrthographicCamera=!0;class b0 extends Uu{constructor(){super(new Ro(-5,5,5,-5,.5,500))}}b0.prototype.isDirectionalLightShadow=!0;class is extends Zn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Qe.DefaultUp),this.updateMatrix(),this.target=new Qe,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}is.prototype.isDirectionalLight=!0;class M0 extends Zn{constructor(e,t){super(e,t),this.type="AmbientLight"}}M0.prototype.isAmbientLight=!0;class w0 extends Zn{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}w0.prototype.isRectAreaLight=!0;class $u{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new x)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,a=e.z,s=this.coefficients;return t.copy(s[0]).multiplyScalar(.282095),t.addScaledVector(s[1],.488603*i),t.addScaledVector(s[2],.488603*a),t.addScaledVector(s[3],.488603*n),t.addScaledVector(s[4],1.092548*(n*i)),t.addScaledVector(s[5],1.092548*(i*a)),t.addScaledVector(s[6],.315392*(3*a*a-1)),t.addScaledVector(s[7],1.092548*(n*a)),t.addScaledVector(s[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,a=e.z,s=this.coefficients;return t.copy(s[0]).multiplyScalar(.886227),t.addScaledVector(s[1],2*.511664*i),t.addScaledVector(s[2],2*.511664*a),t.addScaledVector(s[3],2*.511664*n),t.addScaledVector(s[4],2*.429043*n*i),t.addScaledVector(s[5],2*.429043*i*a),t.addScaledVector(s[6],.743125*a*a-.247708),t.addScaledVector(s[7],2*.429043*n*a),t.addScaledVector(s[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,a=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*a,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*n*a,t[8]=.546274*(n*n-i*i)}}$u.prototype.isSphericalHarmonics3=!0;class dc extends Zn{constructor(e=new $u,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}dc.prototype.isLightProbe=!0;class _0{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class S0 extends Ge{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}S0.prototype.isInstancedBufferGeometry=!0;class E0 extends Et{constructor(e,t,n,i){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}E0.prototype.isInstancedBufferAttribute=!0;class T0 extends Fi{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=Zr.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){Zr.add(e,l),t&&t(l),a.manager.itemEnd(e)}).catch(function(l){i&&i(l),a.manager.itemError(e),a.manager.itemEnd(e)}),a.manager.itemStart(e)}}T0.prototype.isImageBitmapLoader=!0;let Il;const A0={getContext:function(){return Il===void 0&&(Il=new(window.AudioContext||window.webkitAudioContext)),Il},setContext:function(r){Il=r}};class L0 extends Fi{constructor(e){super(e)}load(e,t,n,i){const a=this,s=new u0(this.manager);s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){try{const l=o.slice(0);A0.getContext().decodeAudioData(l,function(d){t(d)})}catch(l){i?i(l):console.error(l),a.manager.itemError(e)}},n,i)}}class P0 extends dc{constructor(e,t,n=1){super(void 0,n);const i=new Le().set(e),a=new Le().set(t),s=new x(i.r,i.g,i.b),o=new x(a.r,a.g,a.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(s).add(o).multiplyScalar(l),this.sh.coefficients[1].copy(s).sub(o).multiplyScalar(c)}}P0.prototype.isHemisphereLightProbe=!0;class C0 extends dc{constructor(e,t=1){super(void 0,t);const n=new Le().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}C0.prototype.isAmbientLightProbe=!0;class R0 extends Qe{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class I0{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,a,s;switch(t){case"quaternion":i=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,a=e*i+i;let s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[a+o]=n[o];s=t}else{s+=t;const o=t/s;this._mixBufferRegion(n,a,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-a,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let a=n,s=i;a!==s;++a)t[a]=t[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,a){if(i>=.5)for(let s=0;s!==a;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){Ct.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,a){const s=this._workIndex*a;Ct.multiplyQuaternionsFlat(e,s,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,a){const s=1-i;for(let o=0;o!==a;++o){const l=t+o;e[l]=e[l]*s+e[n+o]*i}}_lerpAdditive(e,t,n,i,a){for(let s=0;s!==a;++s){const o=t+s;e[o]=e[o]+e[n+s]*i}}}const Vu="\\[\\]\\.:\\/",kb=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",Hb="[^"+Vu.replace("\\.","")+"]",Gb=/((?:WC+[\/:])*)/.source.replace("WC",Wu),Ob=/(WCOD+)?/.source.replace("WCOD",Hb),Ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),$b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),Vb=new RegExp("^"+Gb+Ob+Ub+$b+"$"),Wb=["material","materials","bones"];class Xb{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kb,"")}static parseTrackName(e){const t=Vb.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);Wb.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let s=0;s<a.length;s++){const o=a[s];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const s=e[i];if(s===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Xb;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qb{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const a=t.tracks,s=a.length,o=new Array(s),l={endingStart:Wr,endingEnd:Wr};for(let c=0;c!==s;++c){const d=a[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=pm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,a=e._clip.duration,s=a/i,o=i/a;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,a=i.time,s=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/s,c[1]=t/s,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const l=(e-a)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const s=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case yu:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(s),c[d].accumulateAdditive(o);break;case Ql:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(s),c[d].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,a=this._loopCount;const s=n===mm;if(e===0)return a===-1?i:s&&(a&1)===1?t-i:i;if(n===fm){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&(a&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Xr,i.endingEnd=Xr):(e?i.endingStart=this.zeroSlopeAtStart?Xr:Wr:i.endingStart=lo,t?i.endingEnd=this.zeroSlopeAtEnd?Xr:Wr:i.endingEnd=lo)}_scheduleFading(e,t,n){const i=this._mixer,a=i.time;let s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const o=s.parameterPositions,l=s.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}}class D0 extends pr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,a=i.length,s=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let h=0;h!==a;++h){const u=i[h],f=u.name;let p=d[f];if(p!==void 0)s[h]=p;else{if(p=s[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[h].binding.parsedPath;p=new I0(it.create(n,f,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),s[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,a=this._actionsByClip[i];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,a=this._actionsByClip;let s=a[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=s;else{const o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,s=this._actionsByClip,o=s[a],l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],l.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const a=t[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,a=this._bindings;let s=i[t];s===void 0&&(s={},i[t]=s),s[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,a=n.path,s=this._bindingsByRootAndName,o=s[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete s[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Nu(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,a=t[i];e.__cacheIndex=i,t[i]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){const i=t||this._root,a=i.uuid;let s=typeof e=="string"?lu.findByName(i,e):e;const o=s!==null?s.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(s!==null?n=s.blendMode:n=Ql),l!==void 0){const h=l.actionByRoot[a];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;const d=new qb(this,s,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,a),d}existingAction(e,t){const n=t||this._root,i=n.uuid,a=typeof e=="string"?lu.findByName(n,e):e,s=a?a.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,a,s);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,a=i[n];if(a!==void 0){const s=a.knownActions;for(let o=0,l=s.length;o!==l;++o){const c=s[o];this._deactivateAction(c);const d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const s in n){const o=n[s].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,a=i[t];if(a!==void 0)for(const s in a){const o=a[s];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}D0.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class F0 extends mr{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}F0.prototype.isInstancedInterleavedBuffer=!0;class N0 extends Qe{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}N0.prototype.isImmediateRenderObject=!0;const ir=new x,Dl=new Te,Sd=new Te;class B0 extends Ao{constructor(e){const t=z0(e),n=new Ge,i=[],a=[],s=new Le(0,0,1),o=new Le(0,1,0);for(let c=0;c<t.length;c++){const d=t[c];d.parent&&d.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),a.push(s.r,s.g,s.b),a.push(o.r,o.g,o.b))}n.setAttribute("position",new Ve(i,3)),n.setAttribute("color",new Ve(a,3));const l=new jn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Sd.copy(this.root.matrixWorld).invert();for(let a=0,s=0;a<t.length;a++){const o=t[a];o.parent&&o.parent.isBone&&(Dl.multiplyMatrices(Sd,o.matrixWorld),ir.setFromMatrixPosition(Dl),i.setXYZ(s,ir.x,ir.y,ir.z),Dl.multiplyMatrices(Sd,o.parent.matrixWorld),ir.setFromMatrixPosition(Dl),i.setXYZ(s+1,ir.x,ir.y,ir.z),s+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function z0(r){const e=[];r&&r.isBone&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,z0(r.children[t]));return e}class k0 extends Ao{constructor(e=10,t=10,n=4473924,i=8947848){n=new Le(n),i=new Le(i);const a=t/2,s=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=t;u++,p+=s){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);const v=u===a?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const d=new Ge;d.setAttribute("position",new Ve(l,3)),d.setAttribute("color",new Ve(c,3));const h=new jn({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}}const Yb=new Float32Array(1);new Int32Array(Yb.buffer);const rs=4,ur=8,li=Math.pow(2,ur),H0=[.125,.215,.35,.446,.526,.582],G0=ur-rs+1+H0.length,Xa=20,ci={[sn]:0,[_o]:1,[tc]:2,[bu]:3,[Mu]:4,[wu]:5,[ec]:6},Or=new hn({side:Dt,depthWrite:!1,depthTest:!1}),Zb=new Re(new Ci,Or),Ed=new Ro,{_lodPlanes:Vs,_sizeLods:Rf,_sigmas:Fl}=Jb(),If=new Le;let Td=null;const Ur=(1+Math.sqrt(5))/2,qa=1/Ur,Df=[new x(1,1,1),new x(-1,1,1),new x(1,1,-1),new x(-1,1,-1),new x(0,Ur,qa),new x(0,Ur,-qa),new x(qa,0,Ur),new x(-qa,0,Ur),new x(Ur,qa,0),new x(-Ur,qa,0)];function Ff(r){const e=Math.max(r.r,r.g,r.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return r.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class cu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=Kb(Xa),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Td=this._renderer.getRenderTarget();const a=this._allocateTargets();return this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=zf(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Bf(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<Vs.length;e++)Vs[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(Td),e.scissorTest=!1,Nl(e,0,0,e.width,e.height)}_fromTexture(e){Td=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:hs,format:Cp,encoding:jb(e)?e.encoding:tc,depthBuffer:!1},n=Nf(t);return n.depthBuffer=!e,this._pingPongRenderTarget=Nf(t),n}_compileMaterial(e){const t=new Re(Vs[0],e);this._renderer.compile(t,Ed)}_sceneToCubeUV(e,t,n,i){const o=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.outputEncoding,f=d.toneMapping;d.getClearColor(If),d.toneMapping=qr,d.outputEncoding=sn,d.autoClear=!1;let p=!1;const v=e.background;if(v){if(v.isColor){Or.color.copy(v).convertSRGBToLinear(),e.background=null;const y=Ff(Or.color);Or.opacity=y,p=!0}}else{Or.color.copy(If).convertSRGBToLinear();const y=Ff(Or.color);Or.opacity=y,p=!0}for(let y=0;y<6;y++){const g=y%3;g==0?(o.up.set(0,l[y],0),o.lookAt(c[y],0,0)):g==1?(o.up.set(0,0,l[y]),o.lookAt(0,c[y],0)):(o.up.set(0,l[y],0),o.lookAt(0,0,c[y])),Nl(i,g*li,y>2?li:0,li,li),d.setRenderTarget(i),p&&d.render(Zb,o),d.render(e,o)}d.toneMapping=f,d.outputEncoding=u,d.autoClear=h}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=zf()):this._equirectShader==null&&(this._equirectShader=Bf());const i=e.isCubeTexture?this._cubemapShader:this._equirectShader,a=new Re(Vs[0],i),s=i.uniforms;s.envMap.value=e,e.isCubeTexture||s.texelSize.value.set(1/e.image.width,1/e.image.height),s.inputEncoding.value=ci[e.encoding],s.outputEncoding.value=ci[t.texture.encoding],Nl(t,0,0,3*li,2*li),n.setRenderTarget(t),n.render(a,Ed)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<G0;i++){const a=Math.sqrt(Fl[i]*Fl[i]-Fl[i-1]*Fl[i-1]),s=Df[(i-1)%Df.length];this._blur(e,i-1,i,a,s)}t.autoClear=n}_blur(e,t,n,i,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Re(Vs[i],c),u=c.uniforms,f=Rf[n]-1,p=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Xa-1),v=a/p,y=isFinite(a)?1+Math.floor(d*v):Xa;y>Xa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xa}`);const g=[];let m=0;for(let b=0;b<Xa;++b){const R=b/v,D=Math.exp(-R*R/2);g.push(D),b==0?m+=D:b<y&&(m+=2*D)}for(let b=0;b<g.length;b++)g[b]=g[b]/m;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=g,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o),u.dTheta.value=p,u.mipInt.value=ur-n,u.inputEncoding.value=ci[e.texture.encoding],u.outputEncoding.value=ci[e.texture.encoding];const S=Rf[i],w=3*Math.max(0,li-2*S),T=(i===0?0:2*li)+2*S*(i>ur-rs?i-ur+rs:0);Nl(t,w,T,3*S,2*S),l.setRenderTarget(t),l.render(h,Ed)}}function jb(r){return r===void 0||r.type!==hs?!1:r.encoding===sn||r.encoding===_o||r.encoding===ec}function Jb(){const r=[],e=[],t=[];let n=ur;for(let i=0;i<G0;i++){const a=Math.pow(2,n);e.push(a);let s=1/a;i>ur-rs?s=H0[i-ur+rs-1]:i==0&&(s=0),t.push(s);const o=1/(a-1),l=-o/2,c=1+o/2,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,p=2,v=1,y=new Float32Array(f*u*h),g=new Float32Array(p*u*h),m=new Float32Array(v*u*h);for(let w=0;w<h;w++){const T=w%3*2/3-1,b=w>2?0:-1,R=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];y.set(R,f*u*w),g.set(d,p*u*w);const D=[w,w,w,w,w,w];m.set(D,v*u*w)}const S=new Ge;S.setAttribute("position",new Et(y,f)),S.setAttribute("uv",new Et(g,p)),S.setAttribute("faceIndex",new Et(m,v)),r.push(S),n>rs&&n--}return{_lodPlanes:r,_sizeLods:e,_sigmas:t}}function Nf(r){const e=new Li(3*li,3*li,r);return e.texture.mapping=wo,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Nl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kb(r){const e=new Float32Array(r),t=new x(0,1,0);return new Lo({name:"SphericalGaussianBlur",defines:{n:r},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:ci[sn]},outputEncoding:{value:ci[sn]}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			${qu()}

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Bf(){const r=new ie(1,1);return new Lo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:r},inputEncoding:{value:ci[sn]},outputEncoding:{value:ci[sn]}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${qu()}

			#include <common>

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				vec2 f = fract( uv / texelSize - 0.5 );
				uv -= f * texelSize;
				vec3 tl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x += texelSize.x;
				vec3 tr = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.y += texelSize.y;
				vec3 br = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x -= texelSize.x;
				vec3 bl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;

				vec3 tm = mix( tl, tr, f.x );
				vec3 bm = mix( bl, br, f.x );
				gl_FragColor.rgb = mix( tm, bm, f.y );

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function zf(){return new Lo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:ci[sn]},outputEncoding:{value:ci[sn]}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${qu()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Xu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 position;
		attribute vec2 uv;
		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qu(){return`

		uniform int inputEncoding;
		uniform int outputEncoding;

		#include <encodings_pars_fragment>

		vec4 inputTexelToLinear( vec4 value ) {

			if ( inputEncoding == 0 ) {

				return value;

			} else if ( inputEncoding == 1 ) {

				return sRGBToLinear( value );

			} else if ( inputEncoding == 2 ) {

				return RGBEToLinear( value );

			} else if ( inputEncoding == 3 ) {

				return RGBMToLinear( value, 7.0 );

			} else if ( inputEncoding == 4 ) {

				return RGBMToLinear( value, 16.0 );

			} else if ( inputEncoding == 5 ) {

				return RGBDToLinear( value, 256.0 );

			} else {

				return GammaToLinear( value, 2.2 );

			}

		}

		vec4 linearToOutputTexel( vec4 value ) {

			if ( outputEncoding == 0 ) {

				return value;

			} else if ( outputEncoding == 1 ) {

				return LinearTosRGB( value );

			} else if ( outputEncoding == 2 ) {

				return LinearToRGBE( value );

			} else if ( outputEncoding == 3 ) {

				return LinearToRGBM( value, 7.0 );

			} else if ( outputEncoding == 4 ) {

				return LinearToRGBM( value, 16.0 );

			} else if ( outputEncoding == 5 ) {

				return LinearToRGBD( value, 256.0 );

			} else {

				return LinearToGamma( value, 2.2 );

			}

		}

		vec4 envMapTexelToLinear( vec4 color ) {

			return inputTexelToLinear( color );

		}
	`}Sn.create=function(r,e){return console.log("THREE.Curve.create() has been deprecated"),r.prototype=Object.create(Sn.prototype),r.prototype.constructor=r,r.prototype.getPoint=e,r};Xl.prototype.fromPoints=function(r){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(r)};k0.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};B0.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};Fi.prototype.extractUrlBase=function(r){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),_0.extractUrlBase(r)};Fi.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};un.prototype.center=function(r){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(r)};un.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};un.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};un.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};un.prototype.size=function(r){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(r)};Kr.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Eo.prototype.setFromMatrix=function(r){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(r)};Gt.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};Gt.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};Gt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};Gt.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};Gt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};Gt.prototype.getInverse=function(r){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};Te.prototype.extractPosition=function(r){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(r)};Te.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};Te.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new x().setFromMatrixColumn(this,3)};Te.prototype.setRotationFromQuaternion=function(r){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(r)};Te.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};Te.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Te.prototype.multiplyVector4=function(r){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Te.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};Te.prototype.rotateAxis=function(r){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),r.transformDirection(this)};Te.prototype.crossVector=function(r){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Te.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};Te.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};Te.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};Te.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};Te.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};Te.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Te.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};Te.prototype.makeFrustum=function(r,e,t,n,i,a){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(r,e,n,t,i,a)};Te.prototype.getInverse=function(r){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};Xn.prototype.isIntersectionLine=function(r){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(r)};Ct.prototype.multiplyVector3=function(r){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),r.applyQuaternion(this)};Ct.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Qr.prototype.isIntersectionBox=function(r){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};Qr.prototype.isIntersectionPlane=function(r){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(r)};Qr.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};At.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};At.prototype.barycoordFromPoint=function(r,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(r,e)};At.prototype.midpoint=function(r){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(r)};At.prototypenormal=function(r){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(r)};At.prototype.plane=function(r){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(r)};At.barycoordFromPoint=function(r,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),At.getBarycoord(r,e,t,n,i)};At.normal=function(r,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),At.getNormal(r,e,t,n)};lc.prototype.extractAllPoints=function(r){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(r)};lc.prototype.extrude=function(r){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new ds(this,r)};lc.prototype.makeGeometry=function(r){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new ou(this,r)};ie.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};ie.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};ie.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};x.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};x.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};x.prototype.getPositionFromMatrix=function(r){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(r)};x.prototype.getScaleFromMatrix=function(r){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(r)};x.prototype.getColumnFromMatrix=function(r,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,r)};x.prototype.applyProjection=function(r){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(r)};x.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};x.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};x.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};rt.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};rt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Qe.prototype.getChildByName=function(r){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(r)};Qe.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Qe.prototype.translate=function(r,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,r)};Qe.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Qe.prototype.applyMatrix=function(r){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Qe.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(r){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=r}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Re.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Re.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),gm},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});Du.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};qt.prototype.setLens=function(r,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(r)};Object.defineProperties(Zn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(r){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=r}},shadowCameraLeft:{set:function(r){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=r}},shadowCameraRight:{set:function(r){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=r}},shadowCameraTop:{set:function(r){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=r}},shadowCameraBottom:{set:function(r){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=r}},shadowCameraNear:{set:function(r){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=r}},shadowCameraFar:{set:function(r){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=r}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(r){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=r}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(r){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=r}},shadowMapHeight:{set:function(r){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=r}}});Object.defineProperties(Et.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===co},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(co)}}});Et.prototype.setDynamic=function(r){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?co:os),this};Et.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},Et.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Ge.prototype.addIndex=function(r){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(r)};Ge.prototype.addAttribute=function(r,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(r,new Et(arguments[1],arguments[2]))):r==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(r,e)};Ge.prototype.addDrawCall=function(r,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(r,e)};Ge.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};Ge.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};Ge.prototype.removeAttribute=function(r){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(r)};Ge.prototype.applyMatrix=function(r){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Ge.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});mr.prototype.setDynamic=function(r){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?co:os),this};mr.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};ds.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};ds.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};ds.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};To.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(Ft.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new Le}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(r){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=r===pu}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(r){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=r}}});Object.defineProperties(hr.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(r){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=r}}});tt.prototype.clearTarget=function(r,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(r),this.clear(e,t,n)};tt.prototype.animate=function(r){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(r)};tt.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};tt.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};tt.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};tt.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};tt.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};tt.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};tt.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};tt.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};tt.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};tt.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};tt.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};tt.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};tt.prototype.enableScissorTest=function(r){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(r)};tt.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};tt.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};tt.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};tt.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};tt.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};tt.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};tt.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};tt.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};tt.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};tt.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(tt.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=r}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=r}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(r){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=r===!0?_o:sn}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Bm.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(Li.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=r}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=r}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=r}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=r}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(r){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=r}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(r){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=r}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(r){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=r}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(r){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=r}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(r){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=r}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(r){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=r}}});R0.prototype.load=function(r){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new L0().load(r,function(n){e.setBuffer(n)}),this};ic.prototype.updateCubeMap=function(r,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(r,e)};ic.prototype.clear=function(r,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(r,e,t,n)};Jr.crossOrigin=void 0;Jr.loadTexture=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const i=new f0;i.setCrossOrigin(this.crossOrigin);const a=i.load(r,t,void 0,n);return e&&(a.mapping=e),a};Jr.loadTextureCube=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const i=new h0;i.setCrossOrigin(this.crossOrigin);const a=i.load(r,t,void 0,n);return e&&(a.mapping=e),a};Jr.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};Jr.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hu);const Yu=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:vu,AddEquation:Vr,AddOperation:mp,AdditiveAnimationBlendMode:yu,AdditiveBlending:Bd,AlphaFormat:Ap,AlwaysDepth:lp,AlwaysStencilFunc:Mm,AmbientLight:M0,AmbientLightProbe:C0,AnimationClip:lu,AnimationMixer:D0,AnimationUtils:ft,ArcCurve:ku,ArrayCamera:Ru,Audio:R0,AudioContext:A0,AudioLoader:L0,BackSide:Dt,BasicDepthPacking:xm,Bone:Om,BooleanKeyframeTrack:ta,Box3:un,BoxBufferGeometry:Ci,BoxGeometry:Ci,BufferAttribute:Et,BufferGeometry:Ge,ByteType:Mp,Cache:Zr,Camera:nc,CanvasTexture:ps,CatmullRomCurve3:gs,CineonToneMapping:xp,ClampToEdgeWrapping:In,Color:Le,ColorKeyframeTrack:Bu,CompressedTexture:Xm,ConeBufferGeometry:Vl,ConeGeometry:Vl,CubeCamera:ic,CubeReflectionMapping:Zl,CubeRefractionMapping:jl,CubeTexture:So,CubeTextureLoader:h0,CubeUVReflectionMapping:wo,CubeUVRefractionMapping:Jl,CubicBezierCurve:ac,CubicBezierCurve3:Gu,CubicInterpolant:s0,CullFaceBack:Nd,CullFaceFront:qf,CullFaceNone:Xf,Curve:Sn,CurvePath:m0,CustomBlending:Zf,CustomToneMapping:yp,CylinderBufferGeometry:_n,CylinderGeometry:_n,DataTexture:Tu,DataTexture2DArray:Au,DataTexture3D:Lu,DefaultLoadingManager:d0,DepthFormat:Yr,DepthStencilFormat:ss,DepthTexture:qm,DirectionalLight:is,DiscreteInterpolant:o0,DoubleSide:an,DstAlphaFactor:np,DstColorFactor:rp,DynamicDrawUsage:co,EdgesGeometry:Ym,EllipseCurve:Po,EqualDepth:dp,EquirectangularReflectionMapping:Ul,EquirectangularRefractionMapping:Od,Euler:ea,EventDispatcher:pr,ExtrudeBufferGeometry:ds,ExtrudeGeometry:ds,FileLoader:u0,FlatShading:pu,Float16BufferAttribute:Em,Float32BufferAttribute:Ve,FloatType:Ti,FrontSide:bo,Frustum:Eo,GLSL3:eu,GammaEncoding:ec,GreaterDepth:hp,GreaterEqualDepth:up,GridHelper:k0,Group:Yn,HalfFloatType:ao,HemisphereLight:cc,HemisphereLightProbe:P0,ImageBitmapLoader:T0,ImageLoader:zu,ImageUtils:Jr,ImmediateRenderObject:N0,InstancedBufferAttribute:E0,InstancedBufferGeometry:S0,InstancedInterleavedBuffer:F0,InstancedMesh:Um,IntType:_p,InterleavedBuffer:mr,InterleavedBufferAttribute:cs,Interpolant:Ii,InterpolateDiscrete:so,InterpolateLinear:oo,InterpolateSmooth:zl,KeepStencilOp:kl,KeyframeTrack:Jn,Layers:_m,LessDepth:cp,LessEqualDepth:Ol,Light:Zn,LightProbe:dc,Line:Ri,LineBasicMaterial:jn,LineCurve:Co,LineCurve3:p0,LineDashedMaterial:a0,LineLoop:$m,LineSegments:Ao,LinearEncoding:sn,LinearFilter:Yt,LinearInterpolant:Nu,LinearMipmapLinearFilter:Kl,LinearMipmapNearestFilter:bp,LinearToneMapping:gp,Loader:Fi,LoaderUtils:_0,LoadingManager:c0,LogLuvEncoding:vm,LoopOnce:fm,LoopPingPong:mm,LoopRepeat:pm,LuminanceAlphaFormat:Pp,LuminanceFormat:Lp,Material:Ft,Matrix3:Gt,Matrix4:Te,MaxEquation:Gd,Mesh:Re,MeshBasicMaterial:hn,MeshDepthMaterial:Pu,MeshDistanceMaterial:Cu,MeshLambertMaterial:i0,MeshMatcapMaterial:r0,MeshNormalMaterial:n0,MeshPhongMaterial:e0,MeshPhysicalMaterial:Qm,MeshStandardMaterial:dn,MeshToonMaterial:t0,MinEquation:Hd,MirroredRepeatWrapping:$l,MixOperation:pp,MultiplyBlending:kd,MultiplyOperation:Mo,NearestFilter:Ht,NearestMipmapLinearFilter:$d,NearestMipmapNearestFilter:Ud,NeverDepth:op,NoBlending:Ai,NoToneMapping:qr,NormalAnimationBlendMode:Ql,NormalBlending:ts,NotEqualDepth:fp,NumberKeyframeTrack:go,Object3D:Qe,ObjectSpaceNormalMap:bm,OneFactor:Qf,OneMinusDstAlphaFactor:ip,OneMinusDstColorFactor:ap,OneMinusSrcAlphaFactor:gu,OneMinusSrcColorFactor:tp,OrthographicCamera:Ro,PCFShadowMap:fu,PCFSoftShadowMap:Yf,PMREMGenerator:cu,Path:Xl,PerspectiveCamera:qt,Plane:Xn,PlaneBufferGeometry:uo,PlaneGeometry:uo,PointLight:y0,Points:Vm,PointsMaterial:Fu,PropertyBinding:it,PropertyMixer:I0,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Ou,Quaternion:Ct,QuaternionKeyframeTrack:ms,QuaternionLinearInterpolant:l0,REVISION:hu,RGBADepthPacking:ym,RGBAFormat:wn,RGBAIntegerFormat:Bp,RGBA_ASTC_10x10_Format:Zp,RGBA_ASTC_10x5_Format:Xp,RGBA_ASTC_10x6_Format:qp,RGBA_ASTC_10x8_Format:Yp,RGBA_ASTC_12x10_Format:jp,RGBA_ASTC_12x12_Format:Jp,RGBA_ASTC_4x4_Format:kp,RGBA_ASTC_5x4_Format:Hp,RGBA_ASTC_5x5_Format:Gp,RGBA_ASTC_6x5_Format:Op,RGBA_ASTC_6x6_Format:Up,RGBA_ASTC_8x5_Format:$p,RGBA_ASTC_8x6_Format:Vp,RGBA_ASTC_8x8_Format:Wp,RGBA_BPTC_Format:Kp,RGBA_ETC2_EAC_Format:Qd,RGBA_PVRTC_2BPPV1_Format:Jd,RGBA_PVRTC_4BPPV1_Format:jd,RGBA_S3TC_DXT1_Format:Wd,RGBA_S3TC_DXT3_Format:Xd,RGBA_S3TC_DXT5_Format:qd,RGBDEncoding:wu,RGBEEncoding:tc,RGBEFormat:Cp,RGBFormat:lr,RGBIntegerFormat:Np,RGBM16Encoding:Mu,RGBM7Encoding:bu,RGB_ETC1_Format:zp,RGB_ETC2_Format:Kd,RGB_PVRTC_2BPPV1_Format:Zd,RGB_PVRTC_4BPPV1_Format:Yd,RGB_S3TC_DXT1_Format:Vd,RGFormat:Dp,RGIntegerFormat:Fp,RawShaderMaterial:Lo,Ray:Qr,RectAreaLight:w0,RedFormat:Rp,RedIntegerFormat:Ip,ReinhardToneMapping:vp,RepeatWrapping:as,ReverseSubtractEquation:Jf,RingBufferGeometry:su,RingGeometry:su,SRGB8_ALPHA8_ASTC_10x10_Format:dm,SRGB8_ALPHA8_ASTC_10x5_Format:om,SRGB8_ALPHA8_ASTC_10x6_Format:lm,SRGB8_ALPHA8_ASTC_10x8_Format:cm,SRGB8_ALPHA8_ASTC_12x10_Format:um,SRGB8_ALPHA8_ASTC_12x12_Format:hm,SRGB8_ALPHA8_ASTC_4x4_Format:Qp,SRGB8_ALPHA8_ASTC_5x4_Format:em,SRGB8_ALPHA8_ASTC_5x5_Format:tm,SRGB8_ALPHA8_ASTC_6x5_Format:nm,SRGB8_ALPHA8_ASTC_6x6_Format:im,SRGB8_ALPHA8_ASTC_8x5_Format:rm,SRGB8_ALPHA8_ASTC_8x6_Format:am,SRGB8_ALPHA8_ASTC_8x8_Format:sm,Scene:To,ShaderChunk:$e,ShaderLib:qn,ShaderMaterial:hr,ShadowMaterial:Km,Shape:lc,ShapeBufferGeometry:ou,ShapeGeometry:ou,ShapeUtils:Pi,ShortType:wp,SkeletonHelper:B0,SkinnedMesh:Du,Sphere:Kr,SphereBufferGeometry:Wl,SphereGeometry:Wl,SphericalHarmonics3:$u,SplineCurve:oc,SpotLight:v0,Sprite:Gm,SpriteMaterial:Iu,SrcAlphaFactor:mu,SrcAlphaSaturateFactor:sp,SrcColorFactor:ep,StaticDrawUsage:os,StringKeyframeTrack:na,SubtractEquation:jf,SubtractiveBlending:zd,TangentSpaceNormalMap:jr,Texture:Ot,TextureLoader:f0,TorusBufferGeometry:dr,TorusGeometry:dr,Triangle:At,TrianglesDrawMode:gm,TubeBufferGeometry:mo,TubeGeometry:mo,UVMapping:xu,Uint16BufferAttribute:_u,Uint32BufferAttribute:Su,UniformsLib:ce,UniformsUtils:Am,UnsignedByteType:hs,UnsignedInt248Type:ns,UnsignedIntType:Ks,UnsignedShort4444Type:Sp,UnsignedShort5551Type:Ep,UnsignedShort565Type:Tp,UnsignedShortType:ro,VSMShadowMap:Ja,Vector2:ie,Vector3:x,Vector4:rt,VectorKeyframeTrack:vo,VideoTexture:Wm,WebGL1Renderer:km,WebGLCubeRenderTarget:Eu,WebGLMultisampleRenderTarget:wm,WebGLRenderTarget:Li,WebGLRenderer:tt,WebGLUtils:zm,WrapAroundEnding:lo,ZeroCurvatureEnding:Wr,ZeroFactor:Kf,ZeroSlopeEnding:Xr,sRGBEncoding:_o},Symbol.toStringTag,{value:"Module"})),O0=[{dn:10,nps:"REMS Ø10",diameter:10,radius:35,material:"cunifer"},{dn:12,nps:"REMS Ø12",diameter:12,radius:45,material:"cunifer"},{dn:15,nps:"REMS Ø15",diameter:15,radius:55,material:"cunifer"},{dn:18,nps:"REMS Ø18",diameter:18,radius:70,material:"cunifer"},{dn:22,nps:"REMS Ø22",diameter:22,radius:77,material:"cunifer"},{dn:28,nps:"REMS Ø28",diameter:28,radius:112,material:"cunifer"},{dn:35,nps:"REMS Ø35",diameter:35,radius:140,material:"cunifer"},{dn:42,nps:"REMS Ø42",diameter:42,radius:175,material:"cunifer"},{dn:15,nps:'RIDGID 1/2"',diameter:21.3,radius:76.2,material:"carbon"},{dn:20,nps:'RIDGID 3/4"',diameter:26.9,radius:95.25,material:"carbon"},{dn:25,nps:'RIDGID 1"',diameter:33.7,radius:127,material:"carbon"},{dn:32,nps:'RIDGID 1¼"',diameter:42.4,radius:146,material:"stainless"},{dn:40,nps:'RIDGID 1½"',diameter:48.3,radius:152.4,material:"stainless"},{dn:50,nps:'RIDGID 2" (3D)',diameter:60.3,radius:181,material:"stainless"},{dn:65,nps:'ГІДРАВЛ. 2½"',diameter:76.1,radius:320,material:"carbon"},{dn:80,nps:'ГІДРАВЛ. 3"',diameter:88.9,radius:380,material:"carbon"}],to=[];try{const r=localStorage.getItem("pf_cust_dies");if(r){const e=JSON.parse(r);Array.isArray(e)&&to.push(...e)}}catch{}const us=[[10,"EN 1057 Мідь",12,18,12,30,18,"cunifer"],[10,"DIN 11850 R1",12,26,0,0,26,"stainless"],[10,"EN 10357-A Харч",13,26,0,0,26,"stainless"],[12,"EN 1057 Мідь",15,22.5,15,37.5,20,"cunifer"],[12,"DIN 86019 CuNi",16,25,0,0,22,"cunifer"],[10,'3/8" EN Серія 1',17.2,28,19,35,22,"carbon"],[15,"DIN 11850 R1",18,35,0,0,35,"stainless"],[15,"EN 10357-A Харч",19,35,0,0,35,"stainless"],[15,"DIN 86019 CuNi",20,28,20,0,25,"cunifer"],[15,'1/2" EN 10253',21.3,28,18.7,42.5,25,"carbon"],[15,'1/2" ASME B16.9',21.3,38.1,25.4,42.5,25.4,"carbon"],[20,"DIN 11850 R1",22,40,0,0,40,"stainless"],[20,"EN 10357-A Харч",23,40,0,0,40,"stainless"],[20,"DIN 86019 CuNi",25,38,25,0,28,"cunifer"],[20,'3/4" ASME B16.9',26.7,38.1,25.4,57.5,28.6,"carbon"],[20,'3/4" EN 10253',26.9,29,19.3,57.5,29,"carbon"],[25,"DIN 11850 R1",28,50,0,0,50,"stainless"],[25,"EN 10357-A Харч",29,50,0,0,50,"stainless"],[25,"DIN 86019 CuNi",30,38,25,0,33,"cunifer"],[25,"EN Серія 2 INOX",30,33.5,25,0,33,"stainless"],[25,'1" ASME B16.9',33.4,38.1,25.4,72.5,38.1,"carbon"],[25,'1" EN Серія 1',33.7,38.1,25.4,72.5,38,"stainless"],[32,"DIN 11850 R1",34,55,0,0,55,"stainless"],[32,"EN 10357-A Харч",35,55,0,0,55,"stainless"],[32,"EN Серія 2 / CuNi",38,45,32,82.5,43,"stainless"],[40,"DIN 11850 R1",40,60,0,0,60,"stainless"],[40,"EN 10357-A Харч",41,60,0,0,60,"stainless"],[32,'1 1/4" ASME',42.2,47.6,31.8,92.5,47.6,"carbon"],[32,'1 1/4" EN Серія 1',42.4,48,32,92.5,48,"stainless"],[32,"EN Серія 2 / CuNi",44.5,51,35,95,51,"cunifer"],[40,'1 1/2" EN / ASME',48.3,57.15,38.1,109.5,57.2,"stainless"],[40,"EN Серія 2 INOX",51,63.5,40,122.5,60,"stainless"],[50,"DIN 11850 R1",52,70,0,0,70,"stainless"],[50,"EN 10357-A Харч",53,70,0,0,70,"stainless"],[50,"EN 1057 Мідь",54,81,54,0,62,"cunifer"],[50,"EN Серія 2 / CuNi",57,72,48,130,67,"cunifer"],[50,'2" EN / ASME',60.3,76.2,50.8,137.5,63.5,"stainless"],[50,'2 1/2" SMS / EN',63.5,82.5,51,150,67,"carbon"],[65,"EN Серія 3 / Харч",70,92,60,160,73,"stainless"],[65,'2 1/2" ASME',73.03,95.25,63.5,175,76.2,"carbon"],[65,'2 1/2" EN Серія 1',76.1,95.25,63.5,175,76.2,"stainless"],[80,"Пром. INOX",84,110,75,0,85,"stainless"],[80,"EN 10357-A Харч",85,90,0,0,90,"stainless"],[80,'3" EN / ASME',88.9,114.3,76.2,207.5,85.7,"stainless"],[90,'3 1/2" EN / ASME',101.6,133.35,88.9,235,95.2,"carbon"],[100,"EN 10357-A Харч",104,100,0,0,100,"stainless"],[100,"EN Серія 2 / CuNi",108,142.5,95,252.5,100,"carbon"],[100,'4" EN / ASME',114.3,152.4,101.6,270,104.8,"stainless"],[125,"EN 10357-A Харч",129,187.5,125,0,125,"stainless"],[125,"EN Серія 2 / CuNi",133,181,120.7,311.5,121,"carbon"],[125,'5" EN Серія 1',139.7,190.5,127,330,123.8,"stainless"],[125,'5" ASME B16.9',141.3,190.5,127,330,123.8,"carbon"],[150,"EN 10357-A Харч",154,225,150,0,150,"stainless"],[150,"EN Серія 2 / CuNi",159,216,144,375,138,"carbon"],[150,'6" EN / ASME',168.3,228.6,152.4,390,142.9,"stainless"],[175,"EN Серія 2 / CuNi",193.7,270,180,455,162,"cunifer"],[200,"EN 10357-A Харч",204,300,200,0,200,"stainless"],[200,"Пром. INOX",206,300,200,0,175,"stainless"],[200,'8" EN / ASME',219.1,304.8,203.2,515,177.8,"carbon"],[225,"EN Серія 2",244.5,340,225,580,197,"carbon"],[250,"Пром. INOX",254,375,250,0,215,"stainless"],[250,"DIN 86019 CuNi",267,375,250,0,216,"cunifer"],[250,'10" EN / ASME',273,381,254,650,215.9,"carbon"],[300,"Пром. INOX",304,450,300,0,250,"stainless"],[300,'12" EN / ASME',323.9,457.2,304.8,770,254,"carbon"],[350,'14" EN / ASME',355.6,533.4,355.6,850,279.4,"carbon"],[400,'16" EN / ASME',406.4,609.6,406.4,970,304.8,"carbon"],[450,'18" EN / ASME',457,685.8,457.2,1122,342.9,"carbon"],[500,'20" EN / ASME',508,762,508,1245,381,"carbon"],[550,'22" EN / ASME',559,838.2,558.8,1370,419.1,"carbon"],[600,'24" EN / ASME',610,914.4,609.6,1524,431.8,"carbon"],[650,'26" EN / ASME',660,990.6,660.4,1650,495,"carbon"],[700,'28" EN / ASME',711,1066.8,711.2,1778,521,"carbon"],[750,'30" EN / ASME',762,1143,762,1905,559,"carbon"],[800,'32" EN / ASME',813,1219.2,812.8,2032,597,"carbon"],[850,'34" EN / ASME',864,1295.4,863.6,2160,635,"carbon"],[900,'36" EN / ASME',914,1371.6,914.4,2286,673,"carbon"],[950,'38" ASME B16.9',965,1447.8,965.2,0,711,"carbon"],[1e3,'40" EN / ASME',1016,1524,1016,2540,749,"carbon"],[1050,'42" EN / ASME',1067,1600.2,1066.8,0,762,"carbon"],[1100,'44" EN / ASME',1118,1676.4,1117.6,0,813,"carbon"],[1150,'46" EN / ASME',1168,1752.6,1168.4,0,851,"carbon"],[1200,'48" EN / ASME',1219,1828.8,1219.2,0,889,"carbon"]],or={long:[],short:[],"5d":[],tees:[],benders:to.concat(O0)};us.forEach(function(r){r[3]>0&&or.long.push({dn:r[0],nps:r[1],diameter:r[2],radius:r[3],material:r[7]}),r[4]>0&&or.short.push({dn:r[0],nps:r[1],diameter:r[2],radius:r[4],material:r[7]}),r[5]>0&&or["5d"].push({dn:r[0],nps:r[1],diameter:r[2],radius:r[5],material:r[7]}),r[6]>0&&or.tees.push({dn:r[0],nps:r[1],diameter:r[2],radius:r[6],material:r[7]})});function Io(r){var e=r/2,t=Math.min(r*.22,Math.max(2,r*.08)),n=Math.max(1,e-t);return{rOut:e,rIn:n,wall:t}}function L(r,e){var t=typeof e=="number"?e:1;return k.units==="in"?(r/25.4).toFixed(2)+'"':r.toFixed(t)}function U0(r){for(var e=null,t=999,n=0;n<us.length;n++){var i=us[n],a=Math.abs(i[2]-r);a<t&&(t=a,e=i)}return e&&t<=1.2?k.standard==="ASME"?e[1]+" (DN"+e[0]+")":"DN"+e[0]:"Ø"+Math.round(r)}function ql(r,e,t){if(M.xrayGroup){var n=t||(k.theme==="dark"?3718648:2450411),i=new Ge().setFromPoints([r.clone(),e.clone()]),a=new jn({color:n,toneMapped:!1,depthTest:!1}),s=new Ri(i,a);s.renderOrder=8,M.xrayGroup.add(s)}}function Qb(r,e,t){if(M.xrayGroup){var n=t,i=new Re(new Wl(Math.max(2.8,e||5),14,14),new hn({color:n,toneMapped:!1,depthTest:!1}));i.position.copy(r),i.renderOrder=9,M.xrayGroup.add(i)}}function Ke(r,e,t,n,i,a,s){var o=new x().crossVectors(e,t),l=e.angleTo(t);if(l<.001)return{P_start:r.clone(),P_end:r.clone()};o.lengthSq()<1e-4&&o.set(0,0,1),o.normalize();var c=n*Math.tan(l/2),d=r.clone().sub(e.clone().multiplyScalar(c)),h=r.clone().add(t.clone().multiplyScalar(c)),u=e.clone(),f=o.clone(),p=new x().crossVectors(u,f).normalize(),v=d.clone().sub(p.clone().multiplyScalar(n)),y=new Ct().setFromRotationMatrix(new Te().makeBasis(p,u,f)),g=Io(i),m=s||M.matPipe,S=new Re(new dr(n,g.rOut,28,56,l),m);S.quaternion.copy(y),S.position.copy(v),M.modelGroup.add(S);var w=new Re(new dr(n,g.rIn,16,40,l),M.matPipeInner);if(w.quaternion.copy(y),w.position.copy(v),M.modelGroup.add(w),a&&(st(d,e,i),st(h,t,i)),M.xrayGroup){ql(d,r,k.theme==="dark"?9741240:6583435),ql(r,h,k.theme==="dark"?9741240:6583435),Qb(r,Math.max(3,i*.065),14427686);for(var T=[],b=20,R=0;R<=b;R++){var D=R/b*l,B=v.clone().add(p.clone().multiplyScalar(n*Math.cos(D))).add(u.clone().multiplyScalar(n*Math.sin(D)));T.push(B)}var H=new Ge().setFromPoints(T),$=new Ri(H,new jn({color:k.theme==="dark"?3718648:2450411,toneMapped:!1,depthTest:!1}));$.renderOrder=8,M.xrayGroup.add($)}return{P_start:d,P_end:h}}function Pe(r,e,t,n){var i=r.distanceTo(e);if(!(i<.05)){var a=Io(t),s=r.clone().lerp(e,.5),o=e.clone().sub(r).normalize(),l=new Ct().setFromUnitVectors(new x(0,1,0),o),c=new Re(new _n(a.rOut,a.rOut,i,36,1,!0),n||M.matPipe);c.position.copy(s),c.quaternion.copy(l),M.modelGroup.add(c);var d=new Re(new _n(a.rIn,a.rIn,i,24,1,!0),M.matPipeInner);d.position.copy(s),d.quaternion.copy(l),M.modelGroup.add(d),M.xrayGroup&&ql(r,e)}}function eM(r,e,t,n,i,a,s){var o=e.clone().sub(r);if(!(o.length()<.1)){o.normalize();for(var l=Io(i),c=Math.abs(o.z)<.9?new x(0,0,1):new x(0,1,0),d=new x().crossVectors(o,c).normalize(),h=new x().crossVectors(o,d).normalize(),u=48,f=[],p=[],v=[],y=[],g=o.dot(t)||1,m=o.dot(n)||1,S=0;S<=u;S++){var w=S/u*Math.PI*2,T=d.clone().multiplyScalar(Math.cos(w)).add(h.clone().multiplyScalar(Math.sin(w))),b=T.clone().multiplyScalar(l.rOut),R=T.clone().multiplyScalar(l.rIn),D=-b.dot(t)/g,B=-b.dot(n)/m,H=r.clone().add(b).add(o.clone().multiplyScalar(D)),$=e.clone().add(b).add(o.clone().multiplyScalar(B));f.push(H.x,H.y,H.z,$.x,$.y,$.z);var G=-R.dot(t)/g,P=-R.dot(n)/m,I=r.clone().add(R).add(o.clone().multiplyScalar(G)),N=e.clone().add(R).add(o.clone().multiplyScalar(P));p.push(I.x,I.y,I.z,N.x,N.y,N.z),s&&y.push($)}for(var C=0;C<u;C++){var X=C*2,j=X+1,q=(C+1)*2,Q=q+1;v.push(X,j,q,j,Q,q)}var K=new Ge;K.setAttribute("position",new Ve(f,3)),K.setIndex(v),K.computeVertexNormals(),M.modelGroup.add(new Re(K,a||M.matPipe));var de=new Ge;if(de.setAttribute("position",new Ve(p,3)),de.setIndex(v),de.computeVertexNormals(),M.modelGroup.add(new Re(de,M.matPipeInner)),s&&y.length>2){var fe=new gs(y,!0),W=new Re(new mo(fe,48,Math.max(.7,i*.009),8,!0),new hn({color:14427686,toneMapped:!1}));M.modelGroup.add(W)}M.xrayGroup&&ql(r,e)}}function st(r,e,t){if(!(!e||e.lengthSq()<1e-4)){var n=Io(t),i=e.clone().normalize(),a=Math.max(1.3,t*.018),s=k.theme==="dark",o=s?14870768:16777215,l=new Re(new _n(n.rOut*1.005,n.rOut*1.005,a,36,1,!0),new hn({color:o,side:an,toneMapped:!1}));l.position.copy(r),l.quaternion.setFromUnitVectors(new x(0,1,0),i),M.modelGroup.add(l)}}function qe(r,e,t,n){if(!(!e||e.lengthSq()<1e-4)){var i=Io(t),a=new Re(new su(i.rIn,i.rOut,36),n||M.matPipe);a.position.copy(r),a.quaternion.setFromUnitVectors(new x(0,0,1),e.clone().normalize()),M.modelGroup.add(a)}}function nn(r,e,t){var n=r.distanceTo(e);if(!(n<t*.35)){var i=U0(t);i.indexOf("(")!==-1&&(i=i.split("(")[0].trim());var a=document.createElement("canvas");a.width=256,a.height=88;var s=a.getContext("2d");s.clearRect(0,0,256,88),s.font='800 44px "Inter", "JetBrains Mono", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(15, 23, 42, 0.78)",s.fillText(i,128,45);var o=new ps(a);o.minFilter=Yt,o.magFilter=Yt;var l=Math.min(n*.78,Math.max(t*.95,44)),c=l*(88/256),d=new Re(new uo(l,c),new hn({map:o,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2})),h=e.clone().sub(r).normalize(),u=r.clone().lerp(e,.5),f=new x(0,0,1);Math.abs(h.dot(f))>.92&&f.set(0,1,0);var p=new x().crossVectors(f,h).normalize(),v=new x().crossVectors(h,p).normalize();v.z<0&&(v.negate(),p.negate()),h.x<-.05&&(h.negate(),p=new x().crossVectors(v,h).normalize());var y=new Te().makeBasis(h,p,v);d.quaternion.setFromRotationMatrix(y),d.position.copy(u.clone().add(v.clone().multiplyScalar(t/2+Math.max(.8,t*.016)))),M.modelGroup.add(d)}}function $0(r,e,t){var n=document.createElement("canvas"),i=3,a=10,s=6,o=n.getContext("2d"),l='700 32px "Inter", "JetBrains Mono", sans-serif';o.font=l;var c=Math.ceil(o.measureText(r).width),d=Math.max(54,c+a*2),h=40+s*2;n.width=d*i,n.height=h*i;var u=n.getContext("2d");u.scale(i,i),u.clearRect(0,0,d,h),u.font=l,u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.miterLimit=2;var f=k.theme==="dark";u.strokeStyle=f?"rgba(15, 23, 42, 0.92)":"rgba(241, 245, 249, 0.95)",u.lineWidth=5.5,u.strokeText(r,d/2,h/2),u.fillStyle=e,u.fillText(r,d/2,h/2);var p=new ps(n);p.minFilter=Yt,p.magFilter=Yt;var v=t*(d/h),y=new hn({map:p,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:an}),g=new Re(new uo(v,t),y);return g.renderOrder=14,g}const Ad=new Ct,kf=new Ct,tM=new x,nM=new x,Ld=new x,Pd=new x,Ws=new x,Xs=new x,Hf=new x,Ya=new Te;function xo(){if(!(!M.dimLabels||!M.dimLabels.length||!M.camera||!M.modelGroup)){M.modelGroup.updateMatrixWorld(!0),M.camera.getWorldQuaternion(Ad),M.modelGroup.getWorldQuaternion(kf);for(var r=kf.clone().invert(),e=tM.set(0,0,1).applyQuaternion(Ad).applyQuaternion(r).normalize(),t=nM.set(0,1,0).applyQuaternion(Ad).applyQuaternion(r).normalize(),n=new x().crossVectors(t,e).normalize(),i=0;i<M.dimLabels.length;i++){var a=M.dimLabels[i];if(!(!a||!a.mesh)){if(a.billboard){Ya.makeBasis(n,t,e),a.mesh.quaternion.setFromRotationMatrix(Ya);continue}Ld.copy(a.q1).applyMatrix4(M.modelGroup.matrixWorld).project(M.camera),Pd.copy(a.q2).applyMatrix4(M.modelGroup.matrixWorld).project(M.camera);var s=Pd.x-Ld.x,o=Pd.y-Ld.y,l=Math.abs(s)>.018?s<0:o<0;if(l?Ws.copy(a.q1).sub(a.q2).normalize():Ws.copy(a.q2).sub(a.q1).normalize(),Xs.crossVectors(e,Ws),Xs.lengthSq()<.002){Ya.makeBasis(n,t,e),a.mesh.quaternion.setFromRotationMatrix(Ya);continue}Xs.normalize(),Hf.crossVectors(Ws,Xs).normalize(),Ya.makeBasis(Ws,Xs,Hf),a.mesh.quaternion.setFromRotationMatrix(Ya)}}}}function Ne(r,e,t,n,i,a){var s=r.distanceTo(e);if(!(s<1)){var o=k.theme==="dark",l,c;i==="aux"||i==null?(l=o?13358561:3359061,c=o?"#f1f5f9":"#0f172a"):typeof i=="string"?(c=i,l=parseInt(i.replace("#",""),16)):(l=i,c="#"+("000000"+i.toString(16)).slice(-6));var d=t?t.clone():new x(0,0,0),h=r.clone().add(d),u=e.clone().add(d),f=u.clone().sub(h).normalize(),p=Math.max(36,a||70);if(d.length()>2){var v=d.clone().normalize(),y=Math.min(d.length()*.16,Math.max(2.5,p*.06)),g=v.clone().multiplyScalar(Math.max(5,p*.1)),m=new jn({color:l,transparent:!0,opacity:o?.45:.48,toneMapped:!1}),S=r.clone().add(v.clone().multiplyScalar(y)),w=e.clone().add(v.clone().multiplyScalar(y)),T=new Ri(new Ge().setFromPoints([S,h.clone().add(g)]),m),b=new Ri(new Ge().setFromPoints([w,u.clone().add(g)]),m.clone());M.modelGroup.add(T,b)}var R=Math.max(.45,p*.0085),D=new hn({color:l,toneMapped:!1}),B=Math.min(s*.24,Math.max(7.5,p*.18)),H=Math.max(1.5,B*.21),$=Math.max(.5,s-B*1.4),G=new Re(new _n(R,R,$,8),D);G.position.copy(h.clone().lerp(u,.5)),G.quaternion.setFromUnitVectors(new x(0,1,0),f),M.modelGroup.add(G);var P=new Vl(H,B,10),I=new Re(P,D.clone());I.position.copy(h.clone().add(f.clone().multiplyScalar(B*.5))),I.quaternion.setFromUnitVectors(new x(0,1,0),f.clone().negate()),M.modelGroup.add(I);var N=new Re(P.clone(),D.clone());if(N.position.copy(u.clone().sub(f.clone().multiplyScalar(B*.5))),N.quaternion.setFromUnitVectors(new x(0,1,0),f),M.modelGroup.add(N),n){var C=Math.min(145,Math.max(p*.88,s*.16)),X=Math.max(13,C*.29),j=$0(n,c,X),q=d.length()>1?d.clone().normalize().multiplyScalar(X*.52):new x(0,X*.55,0);j.position.copy(h.clone().lerp(u,.5).add(q)),M.modelGroup.add(j),M.dimLabels.push({mesh:j,q1:h.clone(),q2:u.clone(),billboard:!1})}}}function $r(r,e,t,n,i,a){var s=e.clone().normalize(),o=t.clone().normalize(),l=s.angleTo(t.clone().normalize());if(!(l<.04||l>Math.PI-.01)){var c=k.theme==="dark",d=c?"#e2e8f0":"#1e293b",h=parseInt(d.replace("#",""),16),u=new x().crossVectors(s,o);if(!(u.lengthSq()<1e-4)){u.normalize();for(var f=[],p=24,v=0;v<=p;v++){var y=v/p*l,g=s.clone().applyAxisAngle(u,y).multiplyScalar(n).add(r);f.push(g)}var m=new gs(f),S=Math.max(.38,n*.008),w=new hn({color:h,toneMapped:!1}),T=new Re(new mo(m,24,S,6,!1),w);if(M.modelGroup.add(T),l*n>16){var b=Math.min(l*n*.28,Math.max(5.5,n*.14)),R=Math.max(1.2,b*.22),D=new Vl(R,b,8),B=new x().crossVectors(u,s).normalize(),H=new Re(D,w.clone());H.position.copy(f[0].clone().add(B.clone().multiplyScalar(b*.45))),H.quaternion.setFromUnitVectors(new x(0,1,0),B.clone().negate()),M.modelGroup.add(H);var $=s.clone().applyAxisAngle(u,l),G=new x().crossVectors(u,$).normalize(),P=new Re(D.clone(),w.clone());P.position.copy(f[f.length-1].clone().sub(G.clone().multiplyScalar(b*.45))),P.quaternion.setFromUnitVectors(new x(0,1,0),G),M.modelGroup.add(P)}if(i){var I=s.clone().applyAxisAngle(u,l*.5),N=Math.max(12,Math.min(34,n*.24)),C=$0(i,d,N);C.position.copy(r.clone().add(I.multiplyScalar(n+N*.72))),M.modelGroup.add(C),M.dimLabels.push({mesh:C,billboard:!0})}}}}function Cd(r,e,t,n){var i=r.distanceTo(e);if(!(i<.5)){var a=new Re(new _n(n,n,i,8),new hn({color:t,toneMapped:!1}));a.position.copy(r.clone().lerp(e,.5)),a.quaternion.setFromUnitVectors(new x(0,1,0),e.clone().sub(r).normalize()),M.modelGroup.add(a)}}function Qa(r,e,t,n,i,a,s){var o=Math.max(.9,(s||40)*.018),l=new x(0,0,0),c=new x(r,0,0),d=new x(r,e,0),h=new x(r,e,t);if(Math.abs(t)>=.5){var u=new Ci(Math.max(.1,Math.abs(r)),Math.max(.1,Math.abs(e)),Math.max(.1,Math.abs(t))),f=new Ao(new Ym(u),new jn({color:2450411,transparent:!0,opacity:.3,toneMapped:!1}));f.position.set(r/2,e/2,t/2),M.modelGroup.add(f),Math.abs(r)>.5&&Cd(l,c,14427686,o),Math.abs(e)>.5&&Cd(c,d,14427686,o),Math.abs(t)>.5&&Cd(d,h,2450411,o)}}function ui(){return k.units==="in"?"in":"мм"}function Bl(r,e){return r==null||isNaN(r)?"—":L(r,e)+(k.units==="in"?"":" мм")}function Rd(r,e,t,n,i){if(n<7)return"";var a=n*Math.PI/180,s=r-t,o=e,l=r-t*Math.cos(a),c=e-t*Math.sin(a),d=-Math.sin(a),h=Math.cos(a),u=-Math.cos(a),f=-Math.sin(a),p=4.2,v=2.1,y=`M ${(s-v).toFixed(1)} ${(o-p).toFixed(1)} L ${s.toFixed(1)} ${o.toFixed(1)} L ${(s+v).toFixed(1)} ${(o-p).toFixed(1)}`,g=l+d*p+u*v,m=c+h*p+f*v,S=l+d*p-u*v,w=c+h*p-f*v,T=`M ${g.toFixed(1)} ${m.toFixed(1)} L ${l.toFixed(1)} ${c.toFixed(1)} L ${S.toFixed(1)} ${w.toFixed(1)}`;return`<path d="${y} ${T}" stroke="${i}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`}function no(r,e,t,n,i){var a=Math.max(1,Math.min(90,parseFloat(r)||45)),s=a*Math.PI/180,o=e+t/2,l=e,c=Math.max(1,e-t/2),d=o*s,h=l*s,u=c*s,f=o*Math.sin(s),p=c*Math.sin(s),v=Math.max(0,90-a),y=k.units==="in"?"":" mm",g=126,m=91,S=78,w=55,T=32,b=function(te,ae){var he=ae*Math.PI/180;return[g-te*Math.cos(he),m-te*Math.sin(he)]},R=b(S,0),D=b(S,a),B=b(S,90),H=b(w,0),$=b(w,a),G=b(w,90),P=b(T,0),I=b(T,a),N=b(T,90),C=`M ${P[0].toFixed(1)} ${P[1].toFixed(1)} L ${R[0].toFixed(1)} ${R[1].toFixed(1)} A ${S} ${S} 0 0 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)} L ${N[0].toFixed(1)} ${N[1].toFixed(1)} A ${T} ${T} 0 0 0 ${P[0].toFixed(1)} ${P[1].toFixed(1)} Z`,X=`M ${P[0].toFixed(1)} ${P[1].toFixed(1)} L ${R[0].toFixed(1)} ${R[1].toFixed(1)} A ${S} ${S} 0 0 1 ${D[0].toFixed(1)} ${D[1].toFixed(1)} L ${I[0].toFixed(1)} ${I[1].toFixed(1)} A ${T} ${T} 0 0 0 ${P[0].toFixed(1)} ${P[1].toFixed(1)} Z`,j=`M ${H[0].toFixed(1)} ${H[1].toFixed(1)} A ${w} ${w} 0 0 1 ${G[0].toFixed(1)} ${G[1].toFixed(1)}`,q=`M ${R[0].toFixed(1)} ${R[1].toFixed(1)} A ${S} ${S} 0 0 1 ${D[0].toFixed(1)} ${D[1].toFixed(1)}`,Q=`M ${H[0].toFixed(1)} ${H[1].toFixed(1)} A ${w} ${w} 0 0 1 ${$[0].toFixed(1)} ${$[1].toFixed(1)}`,K=`M ${P[0].toFixed(1)} ${P[1].toFixed(1)} A ${T} ${T} 0 0 1 ${I[0].toFixed(1)} ${I[1].toFixed(1)}`,de=b(12,a),fe=b(S+5,a),W=20,ue=b(W,0),pe=b(W,a),ye=`M ${ue[0].toFixed(1)} ${ue[1].toFixed(1)} A ${W} ${W} 0 0 1 ${pe[0].toFixed(1)} ${pe[1].toFixed(1)}`,ge=k.theme==="dark",ke=ge?"rgba(148,163,184,0.52)":"rgba(100,116,139,0.55)",Ie=ge?"rgba(148,163,184,0.28)":"rgba(148,163,184,0.34)",Fe=ge?"#f1f5f9":"#0f172a",ee=`
        <svg viewBox="0 0 184 100" fill="none" aria-label="Сектор різу відводу">
            <path d="${C}" fill="rgba(148,163,184,0.06)" stroke="${ke}" stroke-width="1.15"/>
            <path d="${j}" stroke="${ke}" stroke-width="0.9" stroke-dasharray="3,2.5"/>
            <path d="${X}" fill="${Ie}"/>
            <line x1="${g}" y1="${m}" x2="${R[0].toFixed(1)}" y2="${R[1].toFixed(1)}" stroke="${ke}" stroke-width="1"/>
            <line x1="${de[0].toFixed(1)}" y1="${de[1].toFixed(1)}" x2="${fe[0].toFixed(1)}" y2="${fe[1].toFixed(1)}" stroke="${ke}" stroke-width="1.15"/>
            <path d="${ye}" stroke="${Fe}" stroke-width="1.1"/>
            <path d="${q}" stroke="#dc2626" stroke-width="2.1" stroke-linecap="round"/>
            <path d="${Q}" stroke="#16a34a" stroke-width="1.9" stroke-linecap="round"/>
            <path d="${K}" stroke="#2563eb" stroke-width="2.1" stroke-linecap="round"/>
            ${Rd(g,m,S,a,"#dc2626")}
            ${Rd(g,m,w,a,"#16a34a")}
            ${Rd(g,m,T,a,"#2563eb")}
            <circle cx="${g}" cy="${m}" r="1.8" fill="${ke}"/>
            <text x="${g+6}" y="${m-4}" fill="${Fe}" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">${a.toFixed(1)}°</text>
            ${v>6?`<text x="${g+6}" y="22" fill="#94a3b8" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace">-${v.toFixed(1)}°</text>`:""}
        </svg>`;return i?`
            <div class="ctx-svg-wrap">${ee}</div>
            <div class="ctx-arc-inline">
                <span style="color:var(--cad-red)">${L(d,1)}${y}</span>
                <span style="color:var(--cad-green)">${L(h,1)}${y}</span>
                <span style="color:var(--cad-blue)">${L(u,1)}${y}</span>
            </div>`:`
        <div class="ec-box" style="border-left:3px solid var(--cad-blue);">
            <div class="ec-title">
                <span>${n||"ВІДВІД"} — КУТ ${a.toFixed(1)}° (ЗАЛ. ${v.toFixed(1)}°)</span>
                <span style="color:var(--accent-blue)">R = ${L(e,1)} ${ui()}</span>
            </div>
            <div style="max-width:250px;margin:0 auto 4px auto;">${ee}</div>
            <div class="ec-subgrid">
                <div class="ec-pill"><span>Зовн. дуга</span><b style="color:var(--cad-red)">${L(d,1)}</b></div>
                <div class="ec-pill"><span>Осьова</span><b style="color:var(--cad-green)">${L(h,1)}</b></div>
                <div class="ec-pill"><span>Внутр. дуга</span><b style="color:var(--cad-blue)">${L(u,1)}</b></div>
            </div>
            <div class="ec-row">
                <span style="color:var(--text-muted)">Рейсмас (Зовн / Внутр хорда):</span>
                <b style="color:var(--cad-orange)">${L(f,1)} / ${L(p,1)} ${ui()}</b>
            </div>
        </div>`}const Gf={"w-stype":["H_eff = H − D","K = R · tan(α / 2)","T = H_eff / sin(α)","S = T − K₁ − K₂"],"w-90roll":["T = Y / sin(α)","K₂ = R₂ · tan(α / 2)","S₁ = T − R₁ − K₂","X = T · cos(α) + K₂"],"w-roll":["T = √(ΔX² + ΔY² + ΔZ²)","α = arccos(v_in · u_diag)","K = R · tan(α / 2)","S = T − K₁ − K₂"],"w-tee":["Ω = atan2(Z, H)","H_eff = √(H² + Z²)","K = R · tan(α / 2)","S = (H_eff − R(1−cos α))/sin α − CF"],"w-miter":["β = Θ / (2 · N_швів)","L_back = 2·(R + D/2)·tan(β)","L_belly = 2·(R − D/2)·tan(β)"],"w-obs":["T = (H + C + D/2) / sin(α)","K = R · tan(α / 2)","S = T − 2 · K","S_top = W − 2 · K"],"w-elbow":["L_out = π · (R + D/2) · α / 180°","L_mid = π · R · α / 180°","L_in  = π · (R − D/2) · α / 180°","H_ch  = (R + D/2) · sin(α)"],"w-saddle":["Носок (0 мм): θ = 180°","П’ятка (180°): коротка сторона","y(θ) = (√(R²−(r·sin θ)²) + r·cos θ·cos α)/sin α"],"w-sq90":["T = √((X − R)² + (Y − R)²)","α + β = 90°","K₁ = R·tan(α/2), K₂ = R·tan(β/2)","S = T − K₁ − K₂"],"b-box":["BA = π · R · α / 180°","T = R · tan(α / 2)","Gain = 2 · T − BA","α_mach = α + Δ_sb"],"b-sbend":["O = √(Y² + Z²)","T = O / sin(α)","BA = π · R · α / 180°","α_mach = α + Δ_sb"],"b-90":["BA = π · R · α / 180°","Deduct = 2 · R − BA","BA_180 = π · R"],"b-saddle":["α_center = 2 · α_side","Shrink = O · tan(α / 2)","Step = (π · R / 2) / N"]};function sr(r,e,t,n,i,a){var s=(r+e)/2;return`
        <line x1="${r}" y1="${n}" x2="${r}" y2="${t+3}" stroke="#dc2626" stroke-width="0.9" opacity="0.65"/>
        <line x1="${e}" y1="${i}" x2="${e}" y2="${t+3}" stroke="#dc2626" stroke-width="0.9" opacity="0.65"/>
        <line x1="${r}" y1="${t}" x2="${e}" y2="${t}" stroke="#dc2626" stroke-width="1.5"/>
        <path d="M ${r+4.5} ${t-2.2} L ${r} ${t} L ${r+4.5} ${t+2.2} M ${e-4.5} ${t-2.2} L ${e} ${t} L ${e-4.5} ${t+2.2}" stroke="#dc2626" stroke-width="1.4" fill="none"/>
        <text x="${s}" y="${t-3.5}" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${a}</text>`}function qs(r,e,t,n,i,a){var s=(e+t)/2;return`
        <line x1="${n}" y1="${e}" x2="${r+3}" y2="${e}" stroke="#dc2626" stroke-width="0.9" opacity="0.65"/>
        <line x1="${i}" y1="${t}" x2="${r+3}" y2="${t}" stroke="#dc2626" stroke-width="0.9" opacity="0.65"/>
        <line x1="${r}" y1="${e}" x2="${r}" y2="${t}" stroke="#dc2626" stroke-width="1.5"/>
        <path d="M ${r-2.2} ${e+4.5} L ${r} ${e} L ${r+2.2} ${e+4.5} M ${r-2.2} ${t-4.5} L ${r} ${t} L ${r+2.2} ${t-4.5}" stroke="#dc2626" stroke-width="1.4" fill="none"/>
        <text x="${r-4}" y="${s+3}" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${a}</text>`}function V0(r,e){var t=(e||"X").toUpperCase();if(r==="w-stype"||r==="b-sbend"){var n="";return t==="X"?n=sr(44,122,97,78,24,"X"):t==="H"||t==="Y"?n=qs(164,24,78,150,44,r==="w-stype"?"H":"Y"):t==="A"?n='<line x1="44" y1="78" x2="88" y2="78" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/><path d="M 74 78 A 22 22 0 0 0 65 60" stroke="#dc2626" stroke-width="1.8" fill="none"/><text x="80" y="71" fill="#dc2626" font-size="11" font-weight="900" font-family="JetBrains Mono,monospace">α°</text>':n=`<line x1="63" y1="62" x2="103" y2="32" stroke="#dc2626" stroke-width="2"/><text x="74" y="38" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${t}</text>`,`<svg viewBox="0 0 180 106" fill="none">
            <line x1="16" y1="78" x2="43" y2="78" stroke="url(#mSteelV)" stroke-width="12" stroke-linecap="butt"/>
            <path d="M45 78 Q58 78 66 67" stroke="url(#mBlueD)" stroke-width="12" stroke-linecap="butt"/>
            <line x1="67" y1="66" x2="99" y2="35" stroke="url(#mSteelD)" stroke-width="12" stroke-linecap="butt"/>
            <path d="M100 34 Q108 24 121 24" stroke="url(#mBlueD)" stroke-width="12" stroke-linecap="butt"/>
            <line x1="123" y1="24" x2="150" y2="24" stroke="url(#mSteelV)" stroke-width="12" stroke-linecap="butt"/>
            ${n}
        </svg>`}if(r==="w-90roll"||r==="w-sq90"){var i="";return t==="X"?i=sr(36,134,97,84,22,"X"):t==="Y"?i=qs(162,22,72,148,36,"Y"):t==="Z"?i='<line x1="18" y1="88" x2="36" y2="74" stroke="#dc2626" stroke-width="1.8"/><text x="12" y="76" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">Z</text>':i=`<path d="M 62 48 A 20 20 0 0 1 70 62" stroke="#dc2626" stroke-width="1.8"/><text x="74" y="60" fill="#dc2626" font-size="11" font-weight="900" font-family="JetBrains Mono,monospace">${t}°</text>`,`<svg viewBox="0 0 180 106" fill="none">
            <line x1="36" y1="86" x2="36" y2="66" stroke="url(#mSteelH)" stroke-width="12"/>
            <path d="M36 64 Q36 48 54 42" stroke="url(#mBlueD)" stroke-width="12"/>
            <line x1="56" y1="41" x2="112" y2="25" stroke="url(#mSteelD)" stroke-width="12"/>
            <path d="M114 25 Q124 22 134 22" stroke="url(#mBlueD)" stroke-width="12"/>
            <line x1="136" y1="22" x2="150" y2="22" stroke="url(#mSteelV)" stroke-width="12"/>
            ${i}
        </svg>`}if(r==="w-roll"||r==="b-box"){var a=t==="A"||t==="X",s=t==="B"||t==="Y",o=t==="C"||t==="Z";return`<svg viewBox="0 0 180 106" fill="none">
            <rect x="28" y="34" width="84" height="52" stroke="#2563eb" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3,2"/>
            <rect x="58" y="14" width="84" height="52" stroke="#2563eb" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3,2"/>
            <path d="M20 86 H36 Q48 86 58 76 L116 32 Q126 22 136 14 L150 14" stroke="url(#mAmberD)" stroke-width="9" stroke-linecap="round"/>
            ${a?sr(28,112,98,86,86,"A(X)"):""}
            ${s?qs(116,34,86,112,112,"B(Y)"):""}
            ${o?'<line x1="112" y1="34" x2="142" y2="14" stroke="#dc2626" stroke-width="2"/><text x="134" y="32" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">C(Z)</text>':""}
            ${!a&&!s&&!o?`<text x="72" y="54" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${t}</text>`:""}
        </svg>`}return r==="w-tee"?`<svg viewBox="0 0 180 106" fill="none">
            <line x1="24" y1="80" x2="96" y2="80" stroke="url(#mBlueD)" stroke-width="13" stroke-linecap="butt"/>
            <line x1="60" y1="80" x2="60" y2="58" stroke="url(#mBlueD)" stroke-width="13" stroke-linecap="butt"/>
            <line x1="60" y1="56" x2="60" y2="44" stroke="url(#mSteelH)" stroke-width="12"/>
            <path d="M60 42 Q60 28 78 28" stroke="url(#mAmberD)" stroke-width="12"/>
            <line x1="80" y1="28" x2="144" y2="28" stroke="url(#mSteelV)" stroke-width="12"/>
            ${t==="X"?sr(60,144,97,80,28,"X"):""}
            ${t==="H"||t==="Y"?qs(162,28,80,144,96,"H"):""}
            ${t==="CF"?sr(24,60,65,80,80,"C-F"):""}
            ${t==="Z"||t==="A"?`<text x="96" y="18" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${t==="Z"?"Z (3D)":"α°"}</text>`:""}
        </svg>`:r==="w-obs"||r==="b-saddle"?`<svg viewBox="0 0 180 106" fill="none">
            <rect x="66" y="60" width="48" height="26" rx="4" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="1.4"/>
            <path d="M12 80 H34 L58 30 H122 L146 80 H168" stroke="url(#mBlueD)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            ${t==="W"?sr(66,114,98,86,86,"W"):""}
            ${t==="H"?qs(162,30,80,122,168,"H"):""}
            ${t!=="W"&&t!=="H"?`<text x="88" y="50" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${t}</text>`:""}
        </svg>`:r==="w-saddle"?`<svg viewBox="0 0 180 106" fill="none">
            <line x1="18" y1="78" x2="162" y2="78" stroke="url(#mSteelV)" stroke-width="18" stroke-linecap="butt"/>
            <line x1="90" y1="72" x2="124" y2="18" stroke="url(#mBlueD)" stroke-width="13" stroke-linecap="butt"/>
            <text x="${t==="HD"?28:t==="D"?132:112}" y="${t==="HD"?58:t==="D"?34:62}" fill="#dc2626" font-size="10.5" font-weight="900" font-family="JetBrains Mono,monospace">${t==="HD"?"Ø D":t==="D"?"Ø d":"α°"}</text>
        </svg>`:`<svg viewBox="0 0 180 106" fill="none">
        <path d="M44 88 A56 56 0 0 1 100 32" stroke="url(#mBlueD)" stroke-width="18" stroke-linecap="butt"/>
        ${t==="R"?sr(44,100,96,88,32,"R"):`<text x="114" y="46" fill="#dc2626" font-size="11" font-weight="900" font-family="JetBrains Mono,monospace">${t==="WCNT"?"N швів":"α°"}</text>`}
    </svg>`}function iM(r,e){var t=U0(r),n=Math.max(2,r*.08);return`
        <div class="ctx-svg-wrap">
            <svg viewBox="0 0 176 104" fill="none">
                <circle cx="88" cy="54" r="33" fill="url(#mSteelD)" stroke="#334155" stroke-width="1.6"/>
                <circle cx="88" cy="54" r="23.5" fill="url(#mBore)" stroke="#cbd5e1" stroke-width="1.2"/>
                ${sr(55,121,13,54,54,"Ø "+L(r,1)+" "+ui())}
                <text x="88" y="57" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="900" font-family="JetBrains Mono,monospace">${t}</text>
                <text x="88" y="100" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700" font-family="JetBrains Mono,monospace">R = ${L(e,1)} ${ui()}  ·  t ≈ ${n.toFixed(1)} мм</text>
            </svg>
        </div>`}function rM(){var r=[],e=io,t=e.toolId||k.activeTool;if(t==="w-saddle"&&e.saddle2d){var n=e.saddle2d,i=Math.max(0,n.noseExt-n.sideExt),a=Math.max(0,n.noseExt-n.heelExt);r.push({cornerSym:"✂",title:"2D ЗАРІЗ ПИЛОЮ",badge:n.A_s.toFixed(1)+"°",html:`
                <div class="ctx-svg-wrap">
                    <svg viewBox="0 0 180 86" fill="none">
                        <polygon points="14,14 148,14 128,44 108,74 14,74" fill="rgba(37,137,230,0.14)" stroke="#475569" stroke-width="1.6"/>
                        <line x1="148" y1="14" x2="128" y2="44" stroke="#16a34a" stroke-width="2.6"/>
                        <line x1="128" y1="44" x2="108" y2="74" stroke="#dc2626" stroke-width="2.6"/>
                        <text x="20" y="28" fill="#16a34a" font-size="9" font-weight="900" font-family="JetBrains Mono,monospace">Носок 0 | ✂${n.sawNose.toFixed(1)}°</text>
                        <text x="20" y="47" fill="#2563eb" font-size="9" font-weight="900" font-family="JetBrains Mono,monospace">Боки: -${L(i,1)}</text>
                        <text x="20" y="66" fill="#dc2626" font-size="9" font-weight="900" font-family="JetBrains Mono,monospace">П'ятка: -${L(a,1)} | ✂${n.sawHeel.toFixed(1)}°</text>
                    </svg>
                </div>`})}else if(!e.isBending&&t!=="w-miter"&&e.angle1>0&&(r.push({cornerSym:"α",title:"",badge:"",html:no(e.angle1,e.R1,e.D,"ВІДВІД 1",!0)}),!e.isSingleElbow&&(Math.abs((e.angle2||e.angle1)-e.angle1)>.2||Math.abs((e.R2||e.R1)-e.R1)>.2))){var s=e.angle2||e.angle1,o=e.R2||e.R1;r.push({cornerSym:"β",title:"",badge:"",html:no(s,o,e.D,"ВІДВІД 2",!0)})}if(e.rows&&e.rows.length>0){var l=e.rows.map(function(c){return`<div class="ctx-trow"><span>${c.lbl}</span><b style="color:${c.col||"var(--text-main)"}">${c.val}</b></div>`}).join("");r.push({title:"ЗВЕДЕНА ТАБЛИЦЯ",badge:ui().toUpperCase(),html:`<div class="ctx-table">${l}</div>`})}return(e.steps||[]).forEach(function(c,d){r.push({title:d+1+". "+c.title,badge:c.val,html:`
                <div class="ctx-svg-wrap" style="max-height:84px;">${V0(t,c.highlightKey||"")}</div>
                <div class="ctx-formula-clean" style="padding:2px 0;">
                    <b style="color:${c.col||"var(--text-main)"}">${c.val}</b>
                    <span style="font-size:9px;color:var(--text-muted)">${c.formula||""}</span>
                </div>`})}),r.length===0&&r.push({title:"ФОРМУЛИ ВУЗЛА",badge:"CAD",html:W0(t)}),r}function W0(r){var e=Gf[r]||Gf["w-stype"],t=k.standard==="ASME"?"R = ASME B16.9, LR 1.5D":"R = EN 10253, model 3D";return`<div class="ctx-formula-clean">
        <div class="f-std">${t}</div>
        ${e.map(function(n){return`<div>${n}</div>`}).join("")}
    </div>`}function gr(){var r=document.getElementById("context-card");if(r){var e=k.activeTool||"w-stype",t=k.ctxMode||"result";if(t==="formulas"){r.innerHTML=`
            <div class="ctx-head">
                <span class="ctx-title">Формули</span>
                <button class="ctx-nav-btn" onclick="appState.ctxMode='result'; renderContextCard();" title="До результатів">✕</button>
            </div>
            <div class="ctx-body">${W0(e)}</div>
            <div class="ctx-nav" style="justify-content:center;">
                <button class="chip-btn" onclick="appState.ctxMode='result'; renderContextCard();">До результатів</button>
            </div>`;return}if(t==="field"){var n=k.ctxField||"X";r.innerHTML=`
            <div class="ctx-head">
                <span class="ctx-corner-sym">${n}</span>
                <span class="ctx-title">Активний параметр</span>
            </div>
            <div class="ctx-body">
                <div class="ctx-svg-wrap">${V0(e,n)}</div>
            </div>
            <div class="ctx-nav" style="justify-content:center;">
                <span style="font-size:8.5px;color:var(--text-muted);font-weight:700;">Червоним показано вибраний розмір</span>
            </div>`;return}if(t==="pipe"){r.innerHTML=`
            <div class="ctx-head">
                <span class="ctx-corner-sym">Ø</span>
                <span class="ctx-badge">${k.standard}</span>
            </div>
            <div class="ctx-body">${iM(io.D||108,io.R1||142.5)}</div>
            <div class="ctx-nav" style="justify-content:center;">
                <span style="font-size:8.5px;color:var(--text-muted);font-weight:700;">Оберіть трубу зі списку або Бази</span>
            </div>`;return}var i=rM();k.ctxSlide>=i.length&&(k.ctxSlide=0),k.ctxSlide<0&&(k.ctxSlide=i.length-1);var a=i[k.ctxSlide],s=i.map(function(c,d){return`<span class="ctx-dot ${d===k.ctxSlide?"active":""}" onclick="setContextSlide(${d})"></span>`}).join(""),o=a.cornerSym?`<span class="ctx-corner-sym">${a.cornerSym}</span>`:`<span class="ctx-title">${a.title||""}</span>`,l=a.badge?`<span class="ctx-badge">${a.badge}</span>`:"<span></span>";r.innerHTML=`
        <div class="ctx-head">${o}${l}</div>
        <div class="ctx-body">${a.html}</div>
        <div class="ctx-nav">
            <button class="ctx-nav-btn" onclick="stepContextSlide(-1)" aria-label="Попередній">‹</button>
            <div class="ctx-dots">${s}</div>
            <button class="ctx-nav-btn" onclick="stepContextSlide(1)" aria-label="Наступний">›</button>
        </div>`}}function aM(r){k.ctxMode="result",k.ctxSlide=r,gr()}function X0(r){k.ctxMode="result",k.ctxSlide=(k.ctxSlide||0)+r,gr()}function sM(r){var e=M.matList[M.curMatIdx]&&M.matList[M.curMatIdx].name?M.matList[M.curMatIdx].name:"СТАЛЬ",t=(r.bends||[]).map(function(i,a){var s=a%2===0?"var(--cad-green)":"var(--cad-blue)";return`
            <div class="ec-box" style="border-left:3px solid ${s};">
                <div class="ec-title">
                    <span>ЗГИН №${a+1} — ∠${i.angle.toFixed(1)}° (ВЕРСТАТ: ${i.machAngle.toFixed(1)}°)</span>
                    <span style="color:${s}">Дуга: ${L(i.ba,1)} ${ui()}</span>
                </div>
                <div class="ec-subgrid">
                    <div class="ec-pill"><span>Старт M${a+1}s</span><b style="color:var(--cad-green)">${L(i.start,1)}</b></div>
                    <div class="ec-pill"><span>Центр M${a+1}c</span><b style="color:var(--cad-blue)">${L(i.center,1)}</b></div>
                    <div class="ec-pill"><span>Кінець M${a+1}e</span><b style="color:var(--cad-orange)">${L(i.end,1)}</b></div>
                </div>
                <div class="ec-row">
                    <span style="color:var(--text-muted)">Витяжка (Gain) / Тангенс T:</span>
                    <b style="color:var(--text-main)">-${L(i.gain,1)} / T=${L(i.t,1)} ${ui()}</b>
                </div>
                ${i.rotLabel?`<div class="ec-row" style="margin-bottom:0;"><span style="color:var(--text-muted)">Поворот у трубогині (LRA β):</span><b style="color:var(--cad-blue)">${i.rotLabel}</b></div>`:""}
            </div>`}).join(""),n=document.getElementById("elbow-cut-content");n&&(n.innerHTML=`
            <div style="font-size:10px;font-weight:900;color:var(--text-main);margin-bottom:6px;">
                КАРТА ЗГИНІВ LRA (Ø ${L(r.D,1)} | R=${L(r.R,1)} | ${e})
            </div>
            <div class="ec-box" style="border-left:3px solid var(--cad-red);margin-bottom:6px;">
                <div class="ec-subgrid" style="margin-bottom:4px;">
                    <div class="ec-pill"><span>Заготовка L</span><b style="color:var(--cad-blue)">${L(r.cutLen,1)}</b></div>
                    <div class="ec-pill"><span>Пряма S_mid</span><b style="color:var(--cad-green)">${L(r.midStraight,1)}</b></div>
                    <div class="ec-pill"><span>Сумарн. Gain</span><b style="color:var(--cad-red)">-${L(r.totalGain,1)}</b></div>
                </div>
                <div class="ec-row" style="margin-bottom:0;">
                    <span style="color:var(--text-muted)">Прямі кінці (Вхід L1 / Вихід L3):</span>
                    <b style="color:var(--text-main)">${L(r.tailStart,0)} / ${L(r.tailEnd,0)} ${ui()}</b>
                </div>
            </div>
            <div class="ec-grid">${t}</div>`)}function rr(r,e,t,n,i,a){var s=document.getElementById("elbow-cut-content");if(s){if(a||k.activeTool==="w-elbow"){s.innerHTML=`
            <div style="font-size:10.5px;font-weight:900;color:var(--text-main);margin-bottom:6px;">КАРТА РОЗМІТКИ ВІДВОДУ + РЕЙСМАС (Ø ${L(e,1)} ${ui()})</div>
            ${no(t,r,e,"ВІДВІД №1",!1)}`;return}s.innerHTML=`
        <div style="font-size:10px;font-weight:900;color:var(--text-main);margin-bottom:6px;">КАРТА РОЗМІТКИ ОБОХ ВІДВОДІВ (Ø ${L(e,1)} ${ui()})</div>
        <div class="ec-grid">
            ${no(t,r,e,"ВІДВІД №1",!1)}
            ${no(i||t,n||r,e,"ВІДВІД №2",!1)}
        </div>`}}function Of(r,e,t,n,i,a,s,o){var l=Math.max(0,n-i),c=Math.max(0,n-a),d=Math.max(l,c,15),h=85/d,u=248,f=u-l*h,p=u-c*h,v=k.theme==="dark",y=document.getElementById("elbow-cut-content");y&&(y.innerHTML=`
        <div style="font-size:10px;font-weight:900;color:var(--text-main);margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;">
            <span>2D ЗАРІЗ ТРУБИ Ø ${L(e,1)} НА МАГІСТРАЛЬ Ø ${L(r,1)}</span>
            <span style="color:var(--cad-orange)">Врізка: ${t.toFixed(1)}°</span>
        </div>
        <svg viewBox="0 0 300 118" width="100%" height="110" style="background:${v?"#0f172a":"#f8fafc"};border:1px solid var(--card-border);border-radius:10px;margin-bottom:5px;display:block;">
            <polygon points="24,22 ${u},22 ${f.toFixed(1)},58 ${p.toFixed(1)},94 24,94" fill="rgba(37,137,230,0.16)" stroke="${v?"#cbd5e1":"#334155"}" stroke-width="1.8"/>
            <line x1="${u}" y1="16" x2="${u}" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>
            <text x="${u+4}" y="61" fill="#64748b" font-size="7.5" font-weight="bold">Торець 0</text>
            <line x1="20" y1="58" x2="${u}" y2="58" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="4,2"/>
            <line x1="${u}" y1="22" x2="${f.toFixed(1)}" y2="58" stroke="#16a34a" stroke-width="2.8"/>
            <line x1="${f.toFixed(1)}" y1="58" x2="${p.toFixed(1)}" y2="94" stroke="#dc2626" stroke-width="2.8"/>
            <circle cx="${u}" cy="22" r="3.6" fill="#16a34a"/>
            <circle cx="${f.toFixed(1)}" cy="58" r="3.6" fill="#2563eb"/>
            <circle cx="${p.toFixed(1)}" cy="94" r="3.6" fill="#dc2626"/>
            <text x="28" y="15" fill="#16a34a" font-size="8.5" font-weight="bold">ГОСТРИЙ НОСОК (Край 0 мм) — Пила: ${s.toFixed(1)}°</text>
            <text x="28" y="53" fill="#2563eb" font-size="8.5" font-weight="bold">БОКИ (90°): відступ -${L(l,1)} від торця</text>
            <text x="28" y="109" fill="#dc2626" font-size="8.5" font-weight="bold">ТУПА П'ЯТКА: відступ -${L(c,1)} (Пила: ${o.toFixed(1)}°)</text>
        </svg>

        <div class="slider-bar" style="margin-bottom:5px;padding-top:2px;border:none;">
            <span class="slider-lbl" style="color:var(--cad-orange)">90° → ${t.toFixed(1)}°</span>
            <input id="t-slider-2d" type="range" class="live-slider rtl-slider" min="25" max="90" step="0.5" value="${t}" oninput="onLiveSlider(this.value)">
        </div>

        <div class="ec-grid">
            <div class="ec-box" style="border-left:3px solid var(--cad-green);">
                <div class="ec-title"><span>1. ГОСТРИЙ НОСОК ТА БОКИ (90°)</span><span style="color:var(--cad-green)">Пила 1 = ${s.toFixed(1)}°</span></div>
                <div class="ec-row"><span style="color:var(--text-muted)">Виступ гострого носка (від п'ятки):</span><b style="color:var(--cad-green)">+${Bl(n,1)}</b></div>
                <div class="ec-row"><span style="color:var(--text-muted)">Відступ по Боках (90°) від торця:</span><b style="color:var(--cad-blue)">${Bl(l,1)}</b></div>
            </div>
            <div class="ec-box" style="border-left:3px solid var(--cad-red);">
                <div class="ec-title"><span>2. ТУПА П'ЯТКА (КОРОТКА СТОРОНА)</span><span style="color:var(--cad-red)">Пила 2 = ${o.toFixed(1)}°</span></div>
                <div class="ec-row"><span style="color:var(--text-muted)">Відступ по П'ятці від торця носка:</span><b style="color:var(--cad-red)">${Bl(c,1)}</b></div>
                <div class="ec-row"><span style="color:var(--text-muted)">Висота боків від бази п'ятки:</span><b style="color:var(--cad-orange)">${Bl(i,1)}</b></div>
            </div>
        </div>`)}function oM(r){var e=Fd[r];if(e){var t=e.lbl||"",n=e.fullTitle||t,i=e.desc||"";i||(t.indexOf("КОТУШК")!==-1||t.indexOf("ВПРИТУЛ")!==-1||t.indexOf("РІЗ S")!==-1?(n="Монтажна довжина прямої вставки (Котушки S)",i='Це чиста заготовлена довжина прямої труби між двома зварними фітингами (відводами або трійником). Якщо обрано режим "ВПРИТУЛ (S=0)", фітинги зварюються між собою без прямої вставки, а через дріб вказується відстань між центрами радіусів (C-C). Усі вильоти відводів та зазор під корінь шва вже віднято.'):t.indexOf("ГАБАРИТ")!==-1||t.indexOf("ВИСОТА")!==-1||t.indexOf("ДОВЖ")!==-1||t.indexOf("КУБ")!==-1?(n="Габаритний розмір вузла по осях / торцях",i="Це зовнішній або осьовий габарит вузла у вибраній площині (X — горизонтальна довжина, Y/H — висота підйому, Z — глибина зміщення у 3D-просторі)."):t.indexOf("КУТ")!==-1||t.indexOf("ВІДВОД")!==-1||t.indexOf("ВЕРСТАТ")!==-1?(n="Кут підрізки відводу або згину верстата",i="Точний кут, на який потрібно підрізати стандартний 90° відвід (або зігнути трубу на трубогині). Числа в дужках показують висоту розмітки штангенрейсмасом або поправку на пружиніння металу."):t.indexOf("ДУГ")!==-1||t.indexOf("РЕЙСМАС")!==-1?(n="Дуги розмітки рулеткою та висота штангенрейсмаса",i="Для порізки відводу рулеткою: відкладіть Зовнішню дугу по спині відводу, Осьову — по бічній лінії 90°, а Внутрішню — по череву."):t.indexOf("НОСОК")!==-1||t.indexOf("П'ЯТКА")!==-1||t.indexOf("БОКИ")!==-1||t.indexOf("ПИЛИ")!==-1?(n="Параметри зарізу Врізки (Сідла) на пилі",i="Гострий Носок (0°) — найдовший гострий виступ труби при нахилі (край торця 0 мм). Тупа П’ятка (180°) — коротка тильна сторона врізки. Боки (90°) — осьова лінія труби."):t.indexOf("ПОВОРОТ")!==-1||t.indexOf("НАХИЛ")!==-1||t.indexOf("Ω")!==-1?(n="Кут просторового повороту (Ролінг Ω)",i="Кут, на який потрібно провернути трійник або відвід навколо осі магістралі у 3D-просторі, щоб вийти точно на зміщення Z."):(n=t,i='Розрахунковий монтажний параметр вузла. Натисніть кнопку "РІЗ" зверху в’юпорта або перегорніть праву картку для перегляду повної карти дуг і формул.')),document.getElementById("hud-info-title").textContent=n,document.getElementById("hud-info-val").textContent=e.val,document.getElementById("hud-info-desc").textContent=i,document.getElementById("modal-hud-info").classList.remove("hidden")}}function lM(r){if(!r)return"var(--accent-blue)";var e=String(r).toLowerCase();return e==="#f43f5e"||e==="#dc2626"?"var(--cad-red)":e==="#f59e0b"||e==="#eab308"?"var(--cad-orange)":e==="#10b981"||e==="#16a34a"?"var(--cad-green)":e==="#06b6d4"||e==="#2563eb"?"var(--cad-blue)":e==="#d946ef"?"var(--accent-blue-dark)":r}function Xt(r){Fd.splice(0,Fd.length,...r);var e=document.getElementById("tool-hud");e&&(e.innerHTML=r.map(function(t,n){var i=lM(t.col);return`<div class="hud-item" onclick="explainHudCard(${n})" style="border-top-color:${i}"><span class="hud-lbl">${t.lbl}</span><span class="hud-val" style="color:${i}">${t.val}</span></div>`}).join(""))}function Je(r,e){var t=document.getElementById("err-box");if(document.querySelectorAll("#tool-controls .cad-inp.is-invalid").forEach(function(i){i.classList.remove("is-invalid")}),r){var n=document.getElementById("err-txt");n&&(n.textContent=r),t&&(t.style.display="flex"),Array.isArray(e)&&e.forEach(function(i){var a=document.getElementById(i);a&&a.classList.add("is-invalid")}),lt.setPipeErrorVisual&&lt.setPipeErrorVisual(!0)}else t&&(t.style.display="none"),lt.setPipeErrorVisual&&lt.setPipeErrorVisual(!1)}lt.renderContextCard=gr;var Uf=!1,Id=null,q0=!1;const cM=["w-stype","w-sq90","w-obs","w-elbow","w-miter"];function dM(){if(M.brushedMetalTex)return M.brushedMetalTex;var r=document.createElement("canvas");r.width=256,r.height=256;var e=r.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(var t=0;t<256;t++){var n=123+Math.floor(Math.sin(t*.45)*5+t*37%17-8);e.fillStyle="rgb("+n+","+n+","+n+")",e.fillRect(0,t,256,1)}for(var i=0;i<360;i++){var a=i*53%256,s=i*97%256,o=28+i*29%130,l=i%2===0?162:94;e.fillStyle="rgba("+l+","+l+","+l+",0.14)",e.fillRect(s,a,o,1)}return M.brushedMetalTex=new ps(r),M.brushedMetalTex.wrapS=as,M.brushedMetalTex.wrapT=as,M.brushedMetalTex.repeat.set(3,2),M.brushedMetalTex}function uM(r){if(M.studioEnvRT)return M.studioEnvRT.texture;if(!cu)return null;try{var e=document.createElement("canvas");e.width=512,e.height=256;var t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#e2e8f0"),n.addColorStop(.14,"#ffffff"),n.addColorStop(.28,"#f1f5f9"),n.addColorStop(.45,"#94a3b8"),n.addColorStop(.54,"#334155"),n.addColorStop(.68,"#475569"),n.addColorStop(.84,"#cbd5e1"),n.addColorStop(1,"#64748b"),t.fillStyle=n,t.fillRect(0,0,512,256),t.fillStyle="rgba(255,255,255,0.95)",t.fillRect(40,26,432,30),t.fillStyle="rgba(248,250,252,0.72)",t.fillRect(0,82,160,24),t.fillRect(310,74,180,26);var i=new ps(e);i.mapping=Ul;var a=new cu(r);return a.compileEquirectangularShader(),M.studioEnvRT=a.fromEquirectangular(i),i.dispose(),a.dispose(),M.studioEnvRT.texture}catch{return null}}function du(r){return cM.indexOf(r||k.activeTool)!==-1}function Do(){if(M.renderer&&M.scene&&M.camera&&M.modelGroup)return!0;if(typeof Yu>"u")return Je("3D-рушій Three.js не завантажився."),!1;var r=document.getElementById("canvas-3d"),e=document.getElementById("viewport-wrap");if(!r||!e)return!1;try{M.renderer=new tt({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{try{M.renderer=new tt({antialias:!1,alpha:!0})}catch{return Je("WebGL недоступний у цьому переглядачі."),!1}}M.renderer.toneMapping=vu,M.renderer.toneMappingExposure=1.12,M.scene=new To;var t=uM(M.renderer);t&&(M.scene.environment=t);var n=dM(),i=Math.max(e.clientWidth||300,2),a=Math.max(e.clientHeight||260,2),s=i/a;M.perspCam=new qt(38,s,.1,5e4),M.orthoCam=new Ro(-240*s,240*s,240,-240,-5e4,5e4),M.camera=k.camProj==="ortho"?M.orthoCam:M.perspCam,M.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.renderer.setSize(i,a),r.innerHTML="",r.appendChild(M.renderer.domElement),M.scene.add(new cc(16317180,3359061,.85));var o=new is(16777215,1.25);o.position.set(600,1400,1100),M.scene.add(o);var l=new is(14870768,.55);l.position.set(-900,500,-700),M.scene.add(l);var c=new is(15857145,.42);c.position.set(400,-700,600),M.scene.add(c),M.rootGroup=new Yn,M.scene.add(M.rootGroup),M.modelGroup=new Yn,M.rootGroup.add(M.modelGroup);var d=M.matList[M.curMatIdx]||M.matList[0];M.matPipe=new dn({color:d.color,metalness:d.metal,roughness:d.rough,emissive:d.emissive,envMapIntensity:d.env,bumpMap:n,bumpScale:d.bump,side:an}),M.matStub=new dn({color:9477549,metalness:.68,roughness:.28,emissive:329741,envMapIntensity:1.05,bumpMap:n,bumpScale:.14,side:an}),M.matElbow2D=new dn({color:3514332,metalness:.54,roughness:.21,emissive:200988,envMapIntensity:1.18,bumpMap:n,bumpScale:.09,side:an}),M.matElbow3D=new dn({color:16096779,metalness:.55,roughness:.23,emissive:1510144,envMapIntensity:1.16,bumpMap:n,bumpScale:.1,side:an}),M.matPipe2=new dn({color:16096779,metalness:.55,roughness:.23,emissive:1510144,envMapIntensity:1.16,bumpMap:n,bumpScale:.1,side:an}),M.matPipeInner=new dn({color:1976635,metalness:.22,roughness:.85,envMapIntensity:.22,side:an}),M.matWeld=new dn({color:4674921,metalness:.72,roughness:.36,emissive:659224,envMapIntensity:.85}),M.matObs=new dn({color:2450411,metalness:.2,roughness:.35,transparent:!0,opacity:.45});var h=!1,u={x:0,y:0},f=0,p=M.renderer.domElement;return p.addEventListener("webglcontextlost",function(v){v.preventDefault(),Je("Контекст WebGL тимчасово втрачено — відновлюємо 3D...")},!1),p.addEventListener("webglcontextrestored",function(){Je(null),Di(!1)},!1),p.addEventListener("touchstart",function(v){v.touches.length===1?(h=!0,u.x=v.touches[0].clientX,u.y=v.touches[0].clientY):v.touches.length===2&&(h=!1,f=Math.hypot(v.touches[0].clientX-v.touches[1].clientX,v.touches[0].clientY-v.touches[1].clientY))},{passive:!1}),p.addEventListener("touchmove",function(v){if(v.preventDefault(),v.touches.length===1&&h){var y=v.touches[0].clientX,g=v.touches[0].clientY;M.rootGroup.rotation.y+=(y-u.x)*.01,M.rootGroup.rotation.x+=(g-u.y)*.01,u={x:y,y:g}}else if(v.touches.length===2&&f>0){var m=Math.hypot(v.touches[0].clientX-v.touches[1].clientX,v.touches[0].clientY-v.touches[1].clientY);M.camZoom=Math.max(.42,Math.min(2.4,M.camZoom*(f/m))),f=m,yo()}},{passive:!1}),p.addEventListener("touchend",function(){h=!1,f=0}),p.addEventListener("mousedown",function(v){h=!0,u={x:v.clientX,y:v.clientY}}),p.addEventListener("mousemove",function(v){h&&(M.rootGroup.rotation.y+=(v.clientX-u.x)*.01,M.rootGroup.rotation.x+=(v.clientY-u.y)*.01,u={x:v.clientX,y:v.clientY})}),window.addEventListener("mouseup",function(){h=!1}),p.addEventListener("wheel",function(v){v.preventDefault();var y=v.deltaY>0?1.08:.92;M.camZoom=Math.max(.42,Math.min(2.4,M.camZoom*y)),yo()},{passive:!1}),typeof ResizeObserver<"u"&&!Id&&(Id=new ResizeObserver(function(){Di(!0)}),Id.observe(e)),Uf||(Uf=!0,J0()),!0}function Zu(){if(M.matPipe&&(M.xrayGroup&&(M.xrayGroup.visible=!!k.xray),!q0)){var r=M.matList[M.curMatIdx]||M.matList[0],e=!!k.xray;M.matPipe.color.setHex(r.color),M.matPipe.emissive.setHex(r.emissive),M.matPipe.envMapIntensity=e?.5:r.env||1.25,M.matPipe.transparent=e,M.matPipe.opacity=e?.26:1,M.matPipe.depthWrite=!e,M.matPipe.needsUpdate=!0,[{mat:M.matStub,col:9477549,em:329741,env:1.05},{mat:M.matElbow2D,col:3514332,em:200988,env:1.18},{mat:M.matElbow3D,col:16096779,em:1510144,env:1.16},{mat:M.matPipe2,col:16096779,em:1510144,env:1.16}].forEach(function(t){t.mat&&(t.mat.color.setHex(t.col),t.mat.emissive.setHex(t.em),t.mat.envMapIntensity=e?.5:t.env,t.mat.transparent=e,t.mat.opacity=e?.3:1,t.mat.depthWrite=!e,t.mat.needsUpdate=!0)}),M.matPipeInner&&(M.matPipeInner.transparent=e,M.matPipeInner.opacity=e?.12:1,M.matPipeInner.depthWrite=!e,M.matPipeInner.needsUpdate=!0)}}function hM(){k.xray=!k.xray;var r=document.getElementById("btn-xray");r&&r.classList.toggle("active",k.xray),Zu()}function fM(){var r=document.getElementById("btn-cam-proj");r&&(r.textContent=k.camProj==="ortho"?"ORTHO":"PRSP",r.classList.toggle("active",k.camProj==="ortho"))}function Y0(r){k.camProj=r==="ortho"?"ortho":"persp",M.orthoCam&&M.perspCam&&(M.camera=k.camProj==="ortho"?M.orthoCam:M.perspCam,yo()),fM()}function pM(){Y0(k.camProj==="ortho"?"persp":"ortho")}function mM(r){M.rootGroup&&(r==="front"?M.rootGroup.rotation.set(0,0,0):r==="top"?M.rootGroup.rotation.set(Math.PI/2,0,0):r==="right"?M.rootGroup.rotation.set(0,-Math.PI/2,0):M.rootGroup.rotation.set(.3,-.42,0),M.rootGroup.updateMatrixWorld(!0),yo(),xo())}function gM(r){q0=!!r,M.matPipe&&(r?[M.matPipe,M.matStub,M.matElbow2D,M.matElbow3D,M.matPipe2].forEach(function(e){e&&(e.color.setHex(14427686),e.emissive.setHex(8330525),e.envMapIntensity=.25,e.transparent=!0,e.opacity=.48,e.depthWrite=!1,e.needsUpdate=!0)}):Zu())}function Z0(r){var e=M.matList.findIndex(function(i){return i.id===r});M.curMatIdx=e>=0?e:(M.curMatIdx+1)%M.matList.length;var t=M.matList[M.curMatIdx];M.matPipe&&(M.matPipe.color.setHex(t.color),M.matPipe.metalness=t.metal,M.matPipe.roughness=t.rough,M.matPipe.emissive.setHex(t.emissive),M.matPipe.envMapIntensity=t.env||1.2,M.matPipe.bumpScale=t.bump||.22,M.matPipe.needsUpdate=!0);var n=document.getElementById("btn-mat-cycle");n&&(n.textContent=t.name),lt.runToolMath&&lt.runToolMath(!0)}function vM(r){if(k.showCallouts=!k.showCallouts,r&&r.classList.toggle("active",k.showCallouts),!k.showCallouts){var e=document.getElementById("callout-svg");e&&(e.innerHTML="");for(var t=0;t<5;t++){var n=document.getElementById("b"+t);n&&(n.style.display="none")}}}function xM(r){z.showElbowCard=!z.showElbowCard,r&&r.classList.toggle("active",z.showElbowCard);var e=document.getElementById("elbow-cut-overlay");e&&e.classList.toggle("hidden",!z.showElbowCard)}function Di(r){var e=document.getElementById("viewport-wrap");if(!(!e||e.clientWidth<2||e.clientHeight<2)&&Do()){var t=e.clientWidth,n=e.clientHeight,i=t/n;M.perspCam.aspect=i,M.perspCam.updateProjectionMatrix(),j0(i),M.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.renderer.setSize(t,n),k.activeTool&&(r&&M.modelGroup&&M.modelGroup.children.length>5?rn(!0):lt.runToolMath&&lt.runToolMath(!0)),xo(),M.renderer.render(M.scene,M.camera)}}window.addEventListener("resize",function(){Di(!0)});function j0(r){if(M.orthoCam){var e=r||1,t=(M.modelRadius||200)*1.18;e<1&&(t=t/Math.max(.58,e*.94)),M.orthoCam.left=-t*e,M.orthoCam.right=t*e,M.orthoCam.top=t,M.orthoCam.bottom=-t,M.orthoCam.zoom=1/(M.camZoom||1),M.orthoCam.updateProjectionMatrix()}}function $f(r,e){if(!(!r||e&&e.indexOf(r)!==-1)){for(var t=["map","alphaMap","aoMap","bumpMap","displacementMap","emissiveMap","envMap","lightMap","metalnessMap","normalMap","roughnessMap","specularMap"],n=0;n<t.length;n++){var i=r[t[n]];i&&typeof i.dispose=="function"&&i.dispose()}typeof r.dispose=="function"&&r.dispose()}}function ju(r,e){if(r){for(;r.children&&r.children.length>0;){var t=r.children[0];ju(t,e),r.remove(t)}if(r.geometry&&typeof r.geometry.dispose=="function"&&r.geometry.dispose(),r.material)if(Array.isArray(r.material))for(var n=0;n<r.material.length;n++)$f(r.material[n],e);else $f(r.material,e)}}function yM(){if(!(!M.modelGroup||typeof Yu>"u")){for(var r=[M.matPipe,M.matStub,M.matElbow2D,M.matElbow3D,M.matPipeInner,M.matPipe2,M.matWeld,M.matObs];M.modelGroup.children.length>0;){var e=M.modelGroup.children[0];ju(e,r),M.modelGroup.remove(e)}M.modelGroup.position.set(0,0,0),M.dimLabels=[],M.xrayGroup=new Yn,M.xrayGroup.visible=!!k.xray,M.modelGroup.add(M.xrayGroup),M.dummies=[];for(var t=0;t<5;t++){var n=new Qe;M.modelGroup.add(n),M.dummies.push({obj:n,text:"",show:!1,col:"#2563eb"})}}}function rn(r){if(!(!M.modelGroup||!M.camera||!M.rootGroup)){var e=M.rootGroup.rotation.x,t=M.rootGroup.rotation.y,n=M.rootGroup.rotation.z;M.rootGroup.rotation.set(0,0,0),M.modelGroup.position.set(0,0,0),M.rootGroup.updateMatrixWorld(!0),xo(),M.rootGroup.updateMatrixWorld(!0);var i=new un,a=!1;M.modelGroup.traverse(function(u){(u.isMesh||u.isLine||u.isLineSegments)&&u.visible&&(i.expandByObject(u),a=!0)}),a||i.setFromObject(M.modelGroup);var s=new x;i.getCenter(s),M.modelGroup.position.sub(s);var o=new x;i.getSize(o);var l=Math.max(o.x,o.y,o.z)||200;M.modelRadius=l*.52;var c=document.getElementById("viewport-wrap"),d=c&&c.clientHeight>0?c.clientWidth/c.clientHeight:1.3;if(M.perspCam.aspect=d,M.perspCam.updateProjectionMatrix(),M.baseCamDist=M.modelRadius*1.48/Math.sin(M.perspCam.fov*Math.PI/180/2),d<1&&(M.baseCamDist/=Math.max(.62,d*.88)),r)M.rootGroup.rotation.set(e,t,n);else{M.camZoom=1;var h=du(k.activeTool);M.is2DTool=h,h?M.rootGroup.rotation.set(0,0,0):M.rootGroup.rotation.set(.3,-.42,0)}M.rootGroup.updateMatrixWorld(!0),yo(),xo()}}function yo(){if(!(!M.perspCam||!M.orthoCam)){var r=document.getElementById("viewport-wrap"),e=r&&r.clientHeight>0?r.clientWidth/r.clientHeight:1.3;M.perspCam.position.set(0,0,M.baseCamDist*M.camZoom),M.perspCam.lookAt(0,0,0),j0(e),M.orthoCam.position.set(0,0,Math.max(2500,(M.modelRadius||200)*8)),M.orthoCam.lookAt(0,0,0)}}function ze(r,e,t,n){if(M.dummies[r]){var i=n||"#2563eb";M.dummies[r].obj.position.copy(e),M.dummies[r].text=t,M.dummies[r].show=!!t,M.dummies[r].col=i;var a=document.getElementById("b"+r);a&&(a.style.borderColor=i)}}function bM(){var r=document.getElementById("viewport-wrap"),e=document.getElementById("callout-svg");if(!r||r.clientWidth===0||!k.showCallouts||z.showElbowCard){e&&(e.innerHTML="");for(var t=0;t<5;t++){var n=document.getElementById("b"+t);n&&(n.style.display="none")}return}for(var i=r.clientWidth,a=r.clientHeight,s=[],o="",l=0;l<5;l++){var c=document.getElementById("b"+l),d=M.dummies[l];if(!c||!d||!d.show){c&&(c.style.display="none");continue}var h=new x;if(d.obj.getWorldPosition(h),h.project(M.camera),h.z>1){c.style.display="none";continue}var u=(h.x*.5+.5)*i,f=(h.y*-.5+.5)*a;c.textContent=d.text,c.style.display="block";var p=c.offsetWidth||80,v=c.offsetHeight||20;s.push({idx:l,el:c,ax:u,ay:f,w:p,h:v,col:d.col})}s.sort(function(w,T){return w.ay-T.ay});var y=48,g=74,m=a-30,S=a-56;s.forEach(function(w,T){var b,R;s.length===1?(b=i*.5,R=w.ay<a*.5?y:m):s.length===2?(R=T===0?y:m,b=w.ax<i*.5?Math.max(w.w/2+8,i*.28):Math.min(i-w.w/2-8,i*.72)):T===0?(R=y,b=w.ax<=i*.55?w.w/2+8:i-w.w/2-8):T===1?(R=g,b=w.ax>i*.45?i-w.w/2-8:w.w/2+8):T===2?(R=m,b=w.ax<=i*.55?w.w/2+8:i-w.w/2-8):(R=S,b=w.ax>i*.45?i-w.w/2-8:w.w/2+8),w.x=Math.max(w.w/2+6,Math.min(i-w.w/2-6,b)),w.y=Math.max(44,Math.min(a-24,R)),w.el.style.left=w.x+"px",w.el.style.top=w.y+"px",o+=`<line x1="${w.ax.toFixed(1)}" y1="${w.ay.toFixed(1)}" x2="${w.x.toFixed(1)}" y2="${w.y.toFixed(1)}" stroke="${w.col}" stroke-width="1.0" stroke-dasharray="2,3" opacity="0.32"/><circle cx="${w.ax.toFixed(1)}" cy="${w.ay.toFixed(1)}" r="2.5" fill="${w.col}" opacity="0.7"/>`}),e.innerHTML=o}function J0(){requestAnimationFrame(J0);var r=document.getElementById("screen-3d");M.renderer&&M.scene&&M.camera&&r&&!r.classList.contains("hidden")&&(xo(),M.renderer.render(M.scene,M.camera),bM())}lt.setPipeErrorVisual=gM;function Wn(r){Object.assign(io,{toolId:null,D:108,R1:142.5,R2:142.5,angle1:0,angle2:0,isSingleElbow:!1,isBending:!1,rows:[],steps:[],saddle2d:null,lraCfg:null},r)}function K0(r,e,t,n,i){var a=e-r,s=Math.hypot(n,i);if(a<2)return{ok:!1,reason:`Висота H (${e.toFixed(0)} мм) замала для трійника C-F=${r} мм!`,maxDY:s};function o($){var G=$*Math.PI/180,P=Math.cos(G),I=n*Math.tan(G/2);if(P<.001)return null;var N=(a-I)/P-I;if(N<.5||N>i+.05)return null;var C=Math.min(i,N),X=2*Math.atan(C/i),j=Math.cos(X),q=P,Q=1-j*j-q*q;if(Q<-1e-6)return null;var K=Math.sqrt(Math.max(0,Q)),de=I+C;return{ang1:$,ang2:X*180/Math.PI,T1:I,T2:C,u:new x(j,q,K),Z:de*K,X:de*j+C}}var l=null,c=1e9,d=0,h=1e9;if(Math.abs(a-n)<=.6)for(var u=2;u<=90;u+=.1){var f=u*Math.PI/180,p=i*Math.tan(f/2),v=n+p,y=v*Math.sin(f),g=v*Math.cos(f)+p;y>d&&(d=y),y<h&&(h=y);var m=Math.abs(y-t);m<c&&(c=m,l={ang1:90,ang2:u,T1:n,T2:p,u:new x(Math.cos(f),0,Math.sin(f)),Z:y,X:g})}for(var S=1;S<=89.9;S+=.1){var w=o(S);if(w){w.Z>d&&(d=w.Z),w.Z<h&&(h=w.Z);var T=Math.abs(w.Z-t);T<c&&(c=T,l=w)}}if(l&&l.ang1<89.95)for(var b=Math.max(.5,l.ang1-.15),R=Math.min(89.95,l.ang1+.15),D=b;D<=R;D+=.005){var B=o(D);if(B){var H=Math.abs(B.Z-t);H<c&&(c=H,l=B)}}return l?c>1.5?{ok:!1,best:l,reason:`Для H=${e.toFixed(0)} мм при S=0 досяжний діапазон Z: ${h.toFixed(0)}..${d.toFixed(0)} мм (задано Z=${t.toFixed(0)}). Перейдіть на «З КОТУШКОЮ» або змініть H/Z.`,maxZ:d,minZ:h}:(l.ok=!0,l):{ok:!1,reason:`Висота H (${e.toFixed(0)} мм) завелика для 2 відводів ВПРИТУЛ (S=0)! Макс. H: ${(r+s).toFixed(0)} мм.`,maxDY:s}}function MM(r,e){var{D:t,R1:n,R2:i,gapDeduction:a,keepRot:s,vVal:o,setInputSafe:l}=e;if(r==="w-stype"){var c=o("t-h",250),d=Math.max(t*1.25,o("t-p",150)),h=Math.max(10,c-t),u=Math.min(90,Math.max(5,o("t-a",60)));if(z.b2bMode){var f=1-h/(n+i);f<0?(Je(`Габарит H (${c.toFixed(0)} мм) завеликий для S=0 при R1=${n}, R2=${i}! Макс H: ${(n+i+t).toFixed(0)} мм.`,["t-h"]),u=90):u=Math.acos(Math.min(.995,Math.max(0,f)))*180/Math.PI,l("t-a",u.toFixed(1))}var p=u*Math.PI/180,v=n*Math.tan(p/2),y=i*Math.tan(p/2),g=(v+y)*Math.sin(p),m=z.b2bMode?0:(h-g)/Math.sin(p);!z.b2bMode&&m<-.5&&Je(`Відводи перетинаються на ${Math.abs(m).toFixed(1)} мм для R=${n}! Збільште габарит X або натисніть "S=0".`,["t-x","t-h"]);var S=Math.max(0,m),w=z.b2bMode?0:Math.max(0,S-a),T=v+S+y,b=T*Math.cos(p),R=T*Math.sin(p),D=v+b+y;if(!z.b2bMode){var B=o("t-x",D);B<D-2&&Je(`Довжина X (${B.toFixed(0)} мм) замала для H=${c.toFixed(0)} та R=${n}! Мін. X (при S=0): ${D.toFixed(0)} мм.`,["t-x","t-h"])}for(var H=new x(v,0,0),$=new x(v+b,R,0),G=new x(1,0,0),P=$.clone().sub(H).normalize(),I=new x(1,0,0),N=d*Math.tan(p/2),C=null,X=null,j=Math.max(t*1.05,68),q=0;q<z.numPipes;q++){var Q=new x(q*N,0,q*d),K=q%2===1?M.matElbow3D:M.matElbow2D,de=z.mixR?M.matElbow3D:K,fe=q%2===1?M.matPipe2:M.matPipe,W=M.matStub||M.matPipe,ue=Ke(H.clone().add(Q),G,P,n,t,!1,K),pe=Ke($.clone().add(Q),P,I,i,t,!1,de);q===0&&(C=ue,X=pe);var ye=ue.P_start.clone().sub(G.clone().multiplyScalar(j)),ge=pe.P_end.clone().add(I.clone().multiplyScalar(j));Pe(ye,ue.P_start,t,W),st(ue.P_start,G,t),qe(ye,G.clone().negate(),t,W),q===0&&nn(ye,ue.P_start,t),st(ue.P_end,P,t),S>.5&&(Pe(ue.P_end,pe.P_start,t,fe),st(pe.P_start,P,t)),st(pe.P_end,I,t),Pe(pe.P_end,ge,t,W),qe(ge,I,t,W)}var ke=Math.max(t*.85,48);Ne(new x(0,-t/2,0),new x(D,-t/2,0),new x(0,-ke,0),`X = ${L(D,1)}`,"#dc2626",t),Ne(new x(D+j,-t/2,0),new x(D+j,R+t/2,0),new x(Math.max(t*.65,38),0,0),`H = ${L(c,1)}`,"#dc2626",t);var Ie=new x(-P.y,P.x,0).normalize(),Fe=Ie.clone().multiplyScalar(Math.max(t*.92,46)),ee=Ie.clone().multiplyScalar(Math.max(t*1.56,78));C&&X&&(v>t*.36&&Ne(H,C.P_end,Fe,`${L(v,1)}`,"aux",t),S>1&&Ne(C.P_end,X.P_start,Fe,`S = ${L(w,1)}`,"#f59e0b",t),y>t*.36&&Ne(X.P_start,$,Fe,`${L(y,1)}`,"aux",t)),Ne(H,$,ee,`T = ${L(T,1)}`,"aux",t),$r(H,G,P,Math.max(t*.95,v*.78),`${u.toFixed(1)}°`),rr(n,t,u,i,u,!1),ze(0,H.clone().lerp($,.5),z.b2bMode?`ВПРИТУЛ S=0 (Осі C-C: ${T.toFixed(1)})`:`Котушка S = ${w.toFixed(1)}`,"#dc2626"),ze(1,H,z.mixR?`Відводи: ${u.toFixed(1)}° (R1=${n}/R2=${i})`:`Відводи: ${u.toFixed(1)}°`,"#f59e0b");var te=(n+t/2)*Math.sin(p),ae=(i+t/2)*Math.sin(p);return Wn({toolId:r,D:t,R1:n,R2:i,angle1:u,angle2:u,isSingleElbow:!1,rows:[{lbl:"Котушка S (Різ)",val:z.b2bMode?"0 (S=0)":L(w,1),col:"var(--cad-orange)"},{lbl:"Осьова T (C-C)",val:L(T,1),col:"var(--text-main)"},{lbl:"Виліт K1 / K2",val:`${L(v,1)} / ${L(y,1)}`,col:"var(--cad-blue)"},{lbl:"Габарит X / H",val:`${L(D,0)} × ${L(c,0)}`,col:"var(--cad-red)"},{lbl:"Кут α",val:`${u.toFixed(1)}°`,col:"var(--cad-orange)"},{lbl:"Рейсмас Зовн",val:`${L(te,1)}`,col:"var(--cad-green)"}],steps:[{title:"Котушка S",val:z.b2bMode?"0 мм":L(w,1),formula:`S = T(${L(T,1)}) − K1 − K2 − ${a}`,highlightKey:"S",col:"var(--cad-orange)"},{title:"Осьова T",val:L(T,1),formula:`T = (H − D) / sin(${u.toFixed(1)}°)`,highlightKey:"T",col:"var(--cad-blue)"},{title:"Габарит X",val:L(D,0),formula:"X = K1 + T·cos(α) + K2",highlightKey:"X",col:"var(--cad-red)"}]}),Xt([{lbl:z.b2bMode?"ВПРИТУЛ S=0 (ОСІ C-C)":"КОТУШКА S (РІЗ)",val:z.b2bMode?`0 / ${L(T,1)}`:`${L(w,1)} мм`,col:"#f59e0b"},{lbl:"ГАБАРИТ ДОВЖ. X",val:`${L(D,0)} мм`,col:"#dc2626"},{lbl:"ГАБАРИТ ВИСОТА H",val:`${L(c,0)} мм`,col:"#dc2626"},{lbl:"КУТ / РЕЙСМАС З",val:`${u.toFixed(1)}° (${L(te,0)}/${L(ae,0)})`,col:"#2563eb"}]),rn(s),!0}if(r==="w-90roll"){Math.max(10,o("t-x",123));var he=Math.max(10,o("t-y",140)),le=Math.max(0,o("t-z",0)),A=Math.min(90,Math.max(5,o("t-a",65)));z.b2bMode&&he>n+i+.5&&(Je(`Висота Y (${he.toFixed(0)} мм) завелика для S1=0! Макс. Y: ${(n+i).toFixed(0)} мм (R1+R2).`,["t-y"]),A=90,l("t-a","90.0"));var E=A*Math.PI/180,Y=i*Math.tan(E/2),Z=he/Math.sin(E),se=z.b2bMode?0:Z-n-Y;!z.b2bMode&&se<-.5&&Je(`Котушка S1 від'ємна (${se.toFixed(1)} мм)! Збільште Y або натисніть "S=0".`,["t-x","t-y"]);var me=Math.max(0,se),Be=z.b2bMode?0:Math.max(0,me-a),_e=n+me+Y,F=Math.max(0,le-n),ne=F>.5?Math.max(0,F-z.rootGap):0,re=(i+t/2)*Math.sin(E),ve=(i-t/2)*Math.sin(E),J=(i+t/2)*E,Ae=(i-t/2)*E,We=new x(0,0,0),et=new x(0,0,-1),pt=new x(Math.cos(E),Math.sin(E),0).normalize(),nt=new x(1,0,0),bt=pt.clone().multiplyScalar(_e),mt=Math.max(t*1,58),fn=M.matStub||M.matPipe,Nt=Ke(We,et,pt,n,t,!1,M.matElbow3D),Mt=Ke(bt,pt,nt,i,t,!1,M.matElbow2D);if(st(Nt.P_end,pt,t),me>.5&&(Pe(Nt.P_end,Mt.P_start,t,M.matPipe),st(Mt.P_start,pt,t)),F>.5){var Ut=new x(0,0,le);st(Nt.P_start,et,t),Pe(Ut,Nt.P_start,t,M.matPipe),qe(Ut,et.clone().negate(),t,M.matPipe),F>t*.6&&nn(Ut,Nt.P_start,t),ze(3,Ut.clone().lerp(Nt.P_start,.5),`Котушка №2 (Z): S2 = ${ne.toFixed(1)}`,"#2563eb")}else{var Bi=Nt.P_start.clone().sub(et.clone().multiplyScalar(mt));st(Nt.P_start,et,t),Pe(Bi,Nt.P_start,t,fn),qe(Bi,et.clone().negate(),t,fn)}var pn=Mt.P_end.clone().add(nt.clone().multiplyScalar(mt));st(Mt.P_end,nt,t),Pe(Mt.P_end,pn,t,fn),nn(Mt.P_end,pn,t),qe(pn,nt,t,fn),Qa(Mt.P_end.x,Mt.P_end.y,le,14427686,14427686,2450411,t);var yr=Math.max(t*.88,48);Ne(new x(0,0,0),new x(Mt.P_end.x,0,0),new x(0,-yr,0),`X = ${L(Mt.P_end.x,1)}`,"#dc2626",t),Ne(new x(Mt.P_end.x+mt,0,0),new x(Mt.P_end.x+mt,Mt.P_end.y,0),new x(Math.max(t*.65,36),0,0),`Y = ${L(Mt.P_end.y,1)}`,"#dc2626",t);var Kn=new x(-pt.y,pt.x,0).normalize(),Bt=Kn.clone().multiplyScalar(Math.max(t*.9,44)),wt=Kn.clone().multiplyScalar(Math.max(t*1.52,74));return me>1&&Ne(Nt.P_end,Mt.P_start,Bt,`S1 = ${L(Be,1)}`,"#f59e0b",t),Ne(We,bt,me>1?wt:Bt,`T = ${L(_e,1)}`,"aux",t),$r(bt,pt.clone().negate(),nt,Math.max(t*.85,Y*.85),`${A.toFixed(1)}°`),rr(n,t,90,i,A,!1),ze(0,Nt.P_end.clone().lerp(Mt.P_start,.5),z.b2bMode?`ВПРИТУЛ S1=0 (Осі ${_e.toFixed(1)})`:`Котушка №1: S1 = ${Be.toFixed(1)}`,"#f59e0b"),ze(1,We,`Відвід №1: 90° (Поворот ${A.toFixed(1)}°)`,"#f59e0b"),ze(2,bt,`Відвід №2 ${A.toFixed(1)}° | Дуги: ${J.toFixed(1)}/${Ae.toFixed(1)}`,"#2563eb"),Wn({toolId:r,D:t,R1:i,R2:n,angle1:A,angle2:90,isSingleElbow:!0,rows:[{lbl:"Котушка S1",val:L(Be,1),col:"var(--cad-orange)"},{lbl:"Котушка S2 (Z)",val:F>.5?L(ne,1):"—",col:"var(--cad-blue)"},{lbl:"Кут відводу 2",val:`${A.toFixed(1)}°`,col:"var(--cad-orange)"},{lbl:"Залишок (90°−α)",val:`${(90-A).toFixed(1)}°`,col:"var(--text-muted)"},{lbl:"Осі C-C",val:L(_e,1),col:"var(--text-main)"},{lbl:"Рейсмас З/В",val:`${L(re,1)} / ${L(ve,1)}`,col:"var(--cad-green)"}],steps:[{title:"Котушка S1",val:L(Be,1),formula:"S1 = Y/sin(α) − R1 − K2",highlightKey:"Y",col:"var(--cad-orange)"},{title:"Кут підрізки α",val:`${A.toFixed(1)}°`,formula:`K2 = R2 · tan(α/2) = ${L(Y,1)}`,highlightKey:"A",col:"var(--cad-blue)"}]}),Xt([{lbl:F>.5?"КОТУШКИ S1 / S2(Z)":"КОТУШКА S1 (РІЗ)",val:F>.5?`${L(Be,1)} / ${L(ne,1)}`:`${L(Be,1)} мм`,col:"#f59e0b"},{lbl:"КУТ 2 (ЗАЛИШОК)",val:`${A.toFixed(1)}° (${(90-A).toFixed(1)}°)`,col:"#dc2626"},{lbl:"ДУГИ 2 (ЗОВН/ВНУТР)",val:`${L(J,1)} / ${L(Ae,1)}`,col:"#2563eb"},{lbl:"РЕЙСМАС (ЗОВН/ВНУТР)",val:`${L(re,1)} / ${L(ve,1)}`,col:"#16a34a"}]),rn(s),!0}if(r==="w-roll"){var Rt=o("t-a",700),$t=o("t-b",500),_=o("t-c",0),V=Math.max(t*1.25,o("t-p",150)),O=z.inDir||"px",U=O==="py"?new x(0,1,0):O==="pz"?new x(0,0,1):new x(1,0,0),oe=z.dir||"py",be=oe==="py"?new x(0,1,0):oe==="pz"?new x(0,0,1):new x(1,0,0),we=new x(Rt,$t,_);if(we.length()<1)return Je("Введіть габарити куба!",["t-a","t-b"]),!0;for(var xe=we.clone(),Oe=0,Se=0,De=0,Me=0,Ye=0;Ye<30&&!(xe.length()<1);Ye++){var Zt=xe.clone().normalize(),Lt=U.angleTo(Zt),En=Zt.angleTo(be);Oe=n*Math.tan(Math.min(Math.PI*.48,Lt/2)),Se=i*Math.tan(Math.min(Math.PI*.48,En/2)),xe=we.clone().sub(U.clone().multiplyScalar(Oe)).sub(be.clone().multiplyScalar(Se))}var Ze=xe.clone().normalize();De=U.angleTo(Ze)*180/Math.PI,Me=Ze.angleTo(be)*180/Math.PI;var Vt=90.5;De>Vt||Me>Vt?Je(`Кут відводу (${De.toFixed(0)}° / ${Me.toFixed(0)}°) > 90°! Змініть ВХІД або ВИХІД в Опціях.`):(De<.5||Me<.5)&&Je("Напрямок ВХОДУ або ВИХОДУ збігається з лінією труби! Змініть ВХІД або ВИХІД.");var dt=Math.min(Vt,Math.max(2,De))*Math.PI/180,br=Math.min(Vt,Math.max(2,Me))*Math.PI/180;Oe=n*Math.tan(dt/2),Se=i*Math.tan(br/2);var _t=xe.length()-Oe-Se;_t<-.5&&Je(`Коліна перетинаються для R=${n}! Збільште габарити куба (+${Math.abs(_t).toFixed(0)} мм).`,["t-a","t-b","t-c"]);for(var St=Math.max(0,_t),Qn=Math.max(0,St-a),ia=_<.5?0:Math.atan2(Math.abs(xe.z),Math.abs(xe.y))*180/Math.PI,ei=U.clone().multiplyScalar(Oe),ra=ei.clone().add(Ze.clone().multiplyScalar(Oe+St+Se)),gc=oe==="pz"||O==="pz"?new x(0,1,0):new x(0,0,1),zi=null,aa=null,sa=Math.max(t*.95,62),Tn=M.matStub||M.matPipe,An=0;An<z.numPipes;An++){var oa=gc.clone().multiplyScalar(An*V),xs=_>.5?M.matElbow3D:M.matElbow2D,la=z.mixR?M.matElbow2D:xs,Mr=An%2===1?M.matPipe2:M.matPipe,ue=Ke(ei.clone().add(oa),U,Ze,n,t,!1,xs),pe=Ke(ra.clone().add(oa),Ze,be,i,t,!1,la);An===0&&(zi=ue,aa=pe);var ca=ue.P_start.clone().sub(U.clone().multiplyScalar(sa)),da=pe.P_end.clone().add(be.clone().multiplyScalar(sa));Pe(ca,ue.P_start,t,Tn),st(ue.P_start,U,t),qe(ca,U.clone().negate(),t,Tn),An===0&&nn(ca,ue.P_start,t),st(ue.P_end,Ze,t),St>.5&&(Pe(ue.P_end,pe.P_start,t,Mr),st(pe.P_start,Ze,t)),st(pe.P_end,be,t),Pe(pe.P_end,da,t,Tn),qe(da,be,t,Tn)}Qa(Rt,$t,_,14427686,14427686,2450411,t);var Dn=Math.max(t*.9,55);Rt>5&&Ne(new x(0,0,0),new x(Rt,0,0),new x(0,-Dn,0),`A = ${L(Rt,0)}`,"#dc2626",t),$t>5&&Ne(new x(Rt,0,0),new x(Rt,$t,0),new x(Dn,0,0),`B = ${L($t,0)}`,"#dc2626",t),_>5&&Ne(new x(Rt,$t,0),new x(Rt,$t,_),new x(Dn*.6,Dn*.6,0),`C = ${L(_,0)}`,"#2563eb",t);var ki=new x(0,1,0);Math.abs(Ze.dot(ki))>.9&&ki.set(1,0,0);var wr=new x().crossVectors(Ze,ki).normalize();return wr.y<0&&wr.negate(),St>1&&zi&&aa&&Ne(zi.P_end,aa.P_start,wr.clone().multiplyScalar(t*.95),`S = ${L(Qn,1)}`,"#f59e0b",t),Ne(ei,ra,wr.clone().multiplyScalar(t*1.62),`T = ${L(xe.length(),1)}`,"aux",t),rr(n,t,De,i,Me,!1),ze(0,ei.clone().lerp(ra,.5),`Котушка L = ${Qn.toFixed(1)} (Осі C-C: ${xe.length().toFixed(1)})`,"#f59e0b"),ze(1,ei,`1:${De.toFixed(1)}° 2:${Me.toFixed(1)}°`,"#dc2626"),Wn({toolId:r,D:t,R1:n,R2:i,angle1:De,angle2:Me,isSingleElbow:!1,rows:[{lbl:"Котушка L (Різ)",val:L(Qn,1),col:"var(--cad-orange)"},{lbl:"Осьова T (C-C)",val:L(xe.length(),1),col:"var(--text-main)"},{lbl:"Відвід 1 / 2",val:`${De.toFixed(1)}° / ${Me.toFixed(1)}°`,col:"var(--cad-orange)"},{lbl:"Виліт K1 / K2",val:`${L(Oe,1)} / ${L(Se,1)}`,col:"var(--cad-blue)"},{lbl:"Ролінг Ω",val:_<.5?"0.0° (2D)":`${ia.toFixed(1)}°`,col:"var(--cad-blue)"}],steps:[{title:"Котушка L",val:L(Qn,1),formula:`L = T(${L(xe.length(),1)}) − K1 − K2 − ${a}`,highlightKey:"A",col:"var(--cad-orange)"},{title:"Вильоти K1 / K2",val:`${L(Oe,0)} / ${L(Se,0)}`,formula:"K = R · tan(α / 2)",highlightKey:"B",col:"var(--cad-blue)"}]}),Xt([{lbl:"КОТУШКА L (В ГАБАР.)",val:`${L(Qn,1)} мм`,col:"#f59e0b"},{lbl:"ВІДВОДИ 1 / 2",val:`${De.toFixed(1)}° / ${Me.toFixed(1)}°`,col:"#dc2626"},{lbl:"ВИЛІТ K1 / K2",val:`${L(Oe,0)} / ${L(Se,0)} мм`,col:"#2563eb"},{lbl:_<.5?"РЕЖИМ: 2D ПЛОЩИНА":"КУТ ПОВОРОТУ Ω",val:_<.5?"0.0° (2D)":`${ia.toFixed(1)}°`,col:"#16a34a"}]),rn(s),!0}if(r==="w-miter"){var _r=Math.min(180,Math.max(15,o("t-a",90))),vt=Math.max(1,Math.min(12,Math.round(o("t-wcnt",z.miterWelds||4))));z.miterWelds=vt;var Fn=_r/(2*vt),Nn=Fn*Math.PI/180;n<t*.52&&Je(`Радіус R (${n}) замалий для Ø ${t}! Мінімум: ${(t*.55).toFixed(0)} мм.`,["t-r"]);for(var Hi=2*n*Math.tan(Nn),ua=2*(n+t/2)*Math.tan(Nn),ha=2*(n-t/2)*Math.tan(Nn),Sr=n*Math.tan(Nn),Gi=(n+t/2)*Math.tan(Nn),Er=(n-t/2)*Math.tan(Nn),mn=[],gn=[],Bn=[],Tr=new x(0,0,0),Ar=0;Ar<=vt;Ar++){var Pt=Ar*(2*Nn),zn=new x(Math.cos(Pt),Math.sin(Pt),0).normalize();gn.push(zn);var gt=Ar===0||Ar===vt?Sr:Hi,fa=Tr.clone().add(zn.clone().multiplyScalar(gt));mn.push({p1:Tr.clone(),p2:fa.clone()}),Tr=fa}Bn.push(gn[0].clone());for(var ln=1;ln<=vt;ln++){var pa=(2*ln-1)*Nn;Bn.push(new x(Math.cos(pa),Math.sin(pa),0).normalize())}Bn.push(gn[vt].clone());for(var jt=0;jt<=vt;jt++){var Fo=jt%2===1?M.matElbow2D:M.matPipe;eM(mn[jt].p1,mn[jt].p2,Bn[jt],Bn[jt+1],t,Fo,jt<vt)}qe(mn[0].p1,gn[0].clone().negate(),t,M.matPipe),qe(mn[vt].p2,gn[vt],t,vt%2===1?M.matElbow2D:M.matPipe);var No=new x(0,n,0);Ne(No,new x(0,0,0),new x(-t*.85,0,0),`R=${L(n,0)}`,"#dc2626",t);var ma=Math.min(vt,1),ys=mn[ma].p1.clone().lerp(mn[ma].p2,.5);return ze(0,mn[0].p2,`Кут пили: ${Fn.toFixed(1)}° (${vt} швів)`,"#dc2626"),vt>1&&ze(1,ys,`Середній: Зовн ${ua.toFixed(1)} | Внутр ${ha.toFixed(1)}`,"#16a34a"),ze(2,mn[0].p1.clone().lerp(mn[0].p2,.5),`Крайній: Зовн ${Gi.toFixed(1)} | Внутр ${Er.toFixed(1)}`,"#2563eb"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Fn,angle2:Fn,isSingleElbow:!0,rows:[{lbl:"Кут пили β",val:`${Fn.toFixed(1)}°`,col:"var(--cad-red)"},{lbl:"Серед. (Зовн/Вн)",val:`${L(ua,1)} / ${L(ha,1)}`,col:"var(--cad-green)"},{lbl:"Крайній (Зовн/Вн)",val:`${L(Gi,1)} / ${L(Er,1)}`,col:"var(--cad-blue)"},{lbl:"Осьова (Сер/Край)",val:`${L(Hi,1)} / ${L(Sr,1)}`,col:"var(--cad-orange)"}],steps:[{title:"Кут скосу пили β",val:`${Fn.toFixed(1)}°`,formula:`β = ${_r}° / (2 × ${vt})`,highlightKey:"A",col:"var(--cad-red)"}]}),Xt([{lbl:"КУТ РІЗУ ПИЛИ (β)",val:`${Fn.toFixed(1)}°`,col:"#dc2626"},{lbl:vt>1?"СЕРЕДНІЙ (ЗОВН / ВНУТР)":"СЕКТОР (ЗОВН / ВНУТР)",val:vt>1?`${L(ua,0)} / ${L(ha,0)}`:`${L(Gi,0)} / ${L(Er,0)}`,col:"#16a34a"},{lbl:"КРАЙНІЙ (ЗОВН / ВНУТР)",val:`${L(Gi,0)} / ${L(Er,0)}`,col:"#2563eb"},{lbl:"ОСЬОВА (СЕРЕД / КРАЙ)",val:`${L(Hi,0)} / ${L(Sr,0)}`,col:"#f59e0b"}]),rn(s),!0}if(r==="w-tee"){var ut=o("t-cf",95.2),ht=o("t-h",140),xt=o("t-z",0),Ce=Math.min(90,Math.max(5,o("t-a",58)));if(xt<.5||z.tee3dMode===0){var Oi=Math.hypot(ht,xt),Ui=xt<.5?0:Math.atan2(xt,ht)*180/Math.PI,$i=Ui*Math.PI/180;z.b2bMode&&Oi>ut+n+.5&&(Je(`Підйом ${Oi.toFixed(0)} мм завеликий для S=0! Макс: ${(ut+n).toFixed(0)} мм (C-F + R1).`,["t-h","t-z"]),Ce=90,l("t-a","90.0"));var p=Ce*Math.PI/180,Vi=n*Math.tan(p/2),m=z.b2bMode?0:(Oi-n*(1-Math.cos(p)))/Math.sin(p)-ut;!z.b2bMode&&m<-.5&&Je(`Габарит H (${ht.toFixed(0)} мм) замалий для трійника і кута ${Ce.toFixed(1)}°! Натисніть "S=0" або зменште α.`,["t-h"]);var S=Math.max(0,m),w=z.b2bMode?0:Math.max(0,S-a),It=(ut+S+Vi)*Math.cos(p)+Vi;l("t-x",Math.round(It));var hi=new x(1,0,0),Ln=new x(0,Math.cos($i),Math.sin($i)).normalize(),cn=new x(0,-Math.sin($i),Math.cos($i)).normalize(),vn=hi.clone().multiplyScalar(Math.cos(p)).add(Ln.clone().multiplyScalar(Math.sin(p))).normalize(),Lr=M.matElbow2D,bs=M.matStub||M.matPipe,ga=Math.max(t*.95,56),fi=cn.clone().multiplyScalar(-ut),Wi=cn.clone().multiplyScalar(ut);Pe(fi,Wi,t,Lr),nn(fi,Wi,t),st(fi,cn,t),st(Wi,cn,t),qe(fi,cn.clone().negate(),t,Lr),qe(Wi,cn,t,Lr);var Jt=vn.clone().multiplyScalar(ut),Kt=vn.clone().multiplyScalar(ut+S);Pe(new x(0,0,0),Jt,t,Lr),st(Jt,vn,t),S>.5&&(Pe(Jt,Kt,t,M.matPipe),st(Kt,vn,t));var pi=Kt.clone().add(vn.clone().multiplyScalar(Vi)),mi=Ke(pi,vn,hi,n,t,!1,xt>.5?M.matElbow3D:M.matElbow2D);st(mi.P_start,vn,t);var ti=mi.P_end.clone().add(hi.clone().multiplyScalar(ga));st(mi.P_end,hi,t),Pe(mi.P_end,ti,t,bs),qe(ti,hi,t,bs),Qa(It,ht,xt,14427686,14427686,2450411,t);var Bo=Math.max(t*.9,52);Ne(new x(0,0,0),new x(It,0,0),new x(0,-Bo,0),`X = ${L(It,0)}`,"#dc2626",t),Ne(new x(It+ga,0,0),new x(It+ga,ht,0),new x(Math.max(t*.65,36),0,0),`H = ${L(ht,0)}`,"#dc2626",t);var ni=new x(-vn.y,vn.x,0).normalize();S>1&&Ne(Jt,Kt,ni.clone().multiplyScalar(t*.92),`S = ${L(w,1)}`,"#f59e0b",t),Ne(new x(0,0,0),pi,ni.clone().multiplyScalar(S>1?t*1.56:t*.98),`T = ${L(ut+S+Vi,1)}`,"aux",t),$r(pi,vn.clone().negate(),hi,Math.max(t*.8,Vi*.82),`${Ce.toFixed(1)}°`),rr(n,t,Ce,n,Ce,!0),ze(0,Jt.clone().lerp(Kt,.5),z.b2bMode?"ВПРИТУЛ (S=0)":`Котушка S = ${w.toFixed(1)}`,"#f59e0b"),ze(1,mi.P_end,xt>.5?`Відвід: ${Ce.toFixed(1)}° | Ролінг Ω: ${Ui.toFixed(1)}°`:`Відвід: ${Ce.toFixed(1)}° | X=${It.toFixed(0)}`,"#2563eb"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Ce,angle2:Ce,isSingleElbow:!0,rows:[{lbl:"Котушка S",val:z.b2bMode?"0 (S=0)":L(w,1),col:"var(--cad-orange)"},{lbl:"Габарит X",val:L(It,0),col:"var(--cad-red)"},{lbl:"Висота H",val:L(ht,0),col:"var(--cad-red)"},{lbl:"Кут відводу α",val:`${Ce.toFixed(1)}°`,col:"var(--cad-orange)"},{lbl:"Трійник C-F",val:L(ut,1),col:"var(--cad-blue)"},{lbl:"Нахил Ω",val:xt>.5?`${Ui.toFixed(1)}°`:"0.0° (2D)",col:"var(--cad-blue)"}],steps:[{title:"Котушка S",val:z.b2bMode?"0 мм":L(w,1),formula:"S = (H_eff − R(1−cos α))/sin α − CF",highlightKey:"H",col:"var(--cad-orange)"}]}),Xt([{lbl:z.b2bMode?"РЕЖИМ ВПРИТУЛ":"КОТУШКА S (РІЗ)",val:z.b2bMode?"S = 0 мм":`${L(w,1)} мм`,col:"#f59e0b"},{lbl:"ГАБАРИТ X (ДОВЖ.)",val:`${L(It,0)} мм`,col:"#dc2626"},{lbl:xt>.5?"НАХИЛ ТРІЙНИКА Ω":"ВИСОТА H(Y)",val:xt>.5?`${Ui.toFixed(1)}° (Z=${L(xt,0)})`:`${L(ht,0)} мм`,col:"#16a34a"},{lbl:"КУТ ВІДВОДУ (1 ШТ)",val:`${Ce.toFixed(1)}°`,col:"#2563eb"}])}else{var gi=M.matElbow2D,va=M.matStub||M.matPipe,xa=Math.max(t*.9,54),Ms=new x(0,0,-ut),ii=new x(0,0,ut);Pe(Ms,ii,t,gi),nn(Ms,ii,t),st(Ms,new x(0,0,1),t),st(ii,new x(0,0,1),t),qe(Ms,new x(0,0,-1),t,gi),qe(ii,new x(0,0,1),t,gi);var Pr=new x(0,1,0),ri=new x(1,0,0),zo=new x(0,ut,0);Pe(new x(0,0,0),zo,t,gi),st(zo,Pr,t);var zt=Math.max(50,o("t-x",305)),Cr=0,ya=0,Pn=45,kn=45,ws=0,_s=0,Cn=new x(1,.5,.5).normalize();if(z.b2bMode){var Ss=K0(ut,ht,xt,n,i),Rr=Ss.ok?Ss:Ss.best;Ss.ok||Je(Ss.reason,["t-h","t-z"]),Rr?(Pn=Rr.ang1,kn=Rr.ang2,Cr=Rr.T1,ya=Rr.T2,Cn=Rr.u.clone().normalize(),zt=Rr.X,l("t-x",Math.round(zt)),l("t-a",Pn.toFixed(1))):(Pn=45,kn=45,Cr=n*Math.tan(Math.PI/8),ya=i*Math.tan(Math.PI/8),Cn=new x(zt,Math.max(20,ht-ut),xt).normalize()),ws=0,_s=0}else{for(var eh=new x(zt,Math.max(20,ht-ut),xt),Es=eh.clone(),th=0;th<30&&!(Es.length()<1);th++){var nh=Es.clone().normalize(),sg=Pr.angleTo(nh),og=nh.angleTo(ri);Cr=n*Math.tan(Math.min(Math.PI*.48,sg/2)),ya=i*Math.tan(Math.min(Math.PI*.48,og/2)),Es=eh.clone().sub(Pr.clone().multiplyScalar(Cr)).sub(ri.clone().multiplyScalar(ya))}Cn=Es.clone().normalize(),Pn=Pr.angleTo(Cn)*180/Math.PI,kn=Cn.angleTo(ri)*180/Math.PI,(Pn>90.5||kn>90.5)&&Je(`Кут відводу (${Pn.toFixed(0)}° або ${kn.toFixed(0)}°) > 90°! Збільште H або X.`,["t-h","t-x"]);var ih=Es.length()-Cr-ya;ih<-.5&&Je(`Відводи перетинаються для Z=${xt}, H=${ht}, X=${zt}! Збільште H/X або натисніть "S=0".`,["t-h","t-x"]),ws=Math.max(0,ih),_s=Math.max(0,ws-a)}var ko=Cr+ws+ya,vc=new x(0,ut+Cr,0),rh=vc.clone().add(Cn.clone().multiplyScalar(ko)),xc=Ke(vc,Pr,Cn,n,t,!1,M.matElbow3D),ba=Ke(rh,Cn,ri,i,t,!1,M.matElbow2D);st(xc.P_end,Cn,t),ws>.5&&(Pe(xc.P_end,ba.P_start,t,M.matPipe),st(ba.P_start,Cn,t));var ah=ba.P_end.clone().add(ri.clone().multiplyScalar(xa));st(ba.P_end,ri,t),Pe(ba.P_end,ah,t,va),qe(ah,ri,t,va),Qa(zt,ht,xt,14427686,14427686,2450411,t);var yc=Math.max(t*.9,55);Ne(new x(0,0,0),new x(zt,0,0),new x(0,-yc,0),`X = ${L(zt,0)}`,"#dc2626",t),Ne(new x(zt+xa,0,0),new x(zt+xa,ht,0),new x(Math.max(t*.65,36),0,0),`H = ${L(ht,0)}`,"#dc2626",t),Ne(new x(zt,ht,0),new x(zt,ht,xt),new x(yc*.6,yc*.6,0),`Z = ${L(xt,0)}`,"#2563eb",t),rr(n,t,Pn,i,kn,!1);var bc=Math.atan2(Cn.z,Cn.x)*180/Math.PI;ze(0,xc.P_end.clone().lerp(ba.P_start,.5),z.b2bMode?`ВПРИТУЛ S=0 (Осі C-C: ${ko.toFixed(1)})`:`Котушка S = ${_s.toFixed(1)}`,"#f59e0b"),ze(1,vc,`Нижній 1: ${Pn.toFixed(1)}° (Ролінг ${bc.toFixed(1)}°)`,"#dc2626"),ze(2,rh,`Верхній 2: ${kn.toFixed(1)}°`,"#2563eb"),Wn({toolId:r,D:t,R1:n,R2:i,angle1:Pn,angle2:kn,isSingleElbow:!1,rows:[{lbl:"Котушка S",val:z.b2bMode?`0 / ${L(ko,1)}`:L(_s,1),col:"var(--cad-orange)"},{lbl:"Відвід 1 / 2",val:`${Pn.toFixed(1)}° / ${kn.toFixed(1)}°`,col:"var(--cad-red)"},{lbl:"Куб X×H×Z",val:`${L(zt,0)}×${L(ht,0)}×${L(xt,0)}`,col:"var(--cad-blue)"},{lbl:"Ролінг Ω",val:`${bc.toFixed(1)}°`,col:"var(--cad-blue)"}],steps:[{title:"Нижній / Верхній",val:`${Pn.toFixed(1)}° / ${kn.toFixed(1)}°`,formula:"3D-солвер solveTee3DB2B",highlightKey:"Z",col:"var(--cad-orange)"}]}),Xt([{lbl:z.b2bMode?"ВПРИТУЛ S=0 (ОСІ C-C)":"КОТУШКА S (МІЖ ВІДВ.)",val:z.b2bMode?`0 / ${L(ko,1)}`:`${L(_s,1)} мм`,col:"#f59e0b"},{lbl:"ВІДВОДИ 1 / 2",val:`${Pn.toFixed(1)}° / ${kn.toFixed(1)}°`,col:"#dc2626"},{lbl:"3D КУБ X×H×Z",val:`${L(zt,0)}×${L(ht,0)}×${L(xt,0)}`,col:"#2563eb"},{lbl:"ПОВОРОТ НИЖН. Ω",val:`${bc.toFixed(1)}°`,col:"#16a34a"}])}return rn(s),!0}if(r==="w-obs"){var Hn=o("t-h",150),sh=o("t-w",250),Ma=o("t-clr",20),Ce=Math.min(90,Math.max(15,o("t-a",45))),p=Ce*Math.PI/180,Qt=n*Math.tan(p/2),U=new x(1,0,0),Xi=new x(Math.cos(p),Math.sin(p),0),Ho=new x(Math.cos(p),-Math.sin(p),0),Go=z.obsShape==="cyl",qi=M.matStub||M.matPipe;if(rr(n,t,Ce,n,z.mode===1?Ce*2:Ce,!1),z.mode===1){Ce*2>90.5&&Je(`Для 3-Bend моста кут α має бути ≤ 45° (верхній = 2×α = ${(Ce*2).toFixed(0)}°)!`,["t-a"]);var Oo=Hn/2,lg=Oo+Ma+t/2,oh=-t/2+Oo,cg=oh+lg/Math.cos(p),dg=n*(1/Math.cos(p)-1),ug=Hn+Ma+t/2+dg,lh=n*Math.tan(Math.min(Math.PI*.45,p)),hg=(Qt+lh+a+5)*Math.sin(p),ch=Math.max(cg,ug,hg),dh=ch/Math.sin(p),Ts=Math.max(0,dh-Qt-lh-a),wa=dh*Math.cos(p),uh=new x(0,0,0),hh=new x(wa,ch,0),fh=new x(wa*2,0,0),_a=Ke(uh,U,Xi,n,t,!0,M.matElbow2D),Uo=Ke(hh,Xi,Ho,n,t,!0,M.matElbow3D),Mc=Ke(fh,Ho,U,n,t,!0,M.matElbow2D);Pe(_a.P_end,Uo.P_start,t,M.matPipe),Pe(Uo.P_end,Mc.P_start,t,M.matPipe);var wc=_a.P_start.clone().sub(U.clone().multiplyScalar(t*1.4)),ph=Mc.P_end.clone().add(U.clone().multiplyScalar(t*1.4));Pe(wc,_a.P_start,t,qi),Pe(Mc.P_end,ph,t,qi),nn(wc,_a.P_start,t),qe(wc,U.clone().negate(),t,qi),qe(ph,U,t,qi);var As;Go?(As=new Re(new _n(Oo,Oo,t*2.2,36),M.matObs),As.rotation.x=Math.PI/2):As=new Re(new Ci(Hn,Hn,t*2.2),M.matObs),As.position.set(wa,oh,0),M.modelGroup.add(As);var fg=new x(-Xi.y,Xi.x,0).normalize();Ne(_a.P_end,Uo.P_start,fg.multiplyScalar(t*.88),`S1 = ${L(Ts,1)}`,"#f59e0b",t),Ne(new x(uh.x-Qt,-t/2,0),new x(fh.x+Qt,-t/2,0),new x(0,-t*1,0),`X = ${L(wa*2+2*Qt,0)}`,"#dc2626",t),ze(0,_a.P_end.clone().lerp(Uo.P_start,.5),`Бічні S1 = ${Ts.toFixed(1)}`,"#f59e0b"),ze(1,hh,`Верх ${(Ce*2).toFixed(1)}° | Бічні ${Ce.toFixed(1)}°`,"#2563eb"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Ce,angle2:Ce*2,isSingleElbow:!1,rows:[{lbl:"Бічні S1 (2 шт)",val:L(Ts,1),col:"var(--cad-orange)"},{lbl:"Верх / Бічні",val:`${(Ce*2).toFixed(0)}° / ${Ce.toFixed(0)}°`,col:"var(--cad-blue)"},{lbl:"Довжина моста",val:L(wa*2+2*Qt,0),col:"var(--cad-red)"}],steps:[{title:"Бічна котушка S1",val:L(Ts,1),formula:`S1 = T − K1 − K_top − ${a}`,highlightKey:"H",col:"var(--cad-orange)"}]}),Xt([{lbl:"БІЧНІ КОТУШКИ S1",val:`${L(Ts,1)} мм`,col:"#f59e0b"},{lbl:"ВЕРХНІЙ / БІЧНІ",val:`${(Ce*2).toFixed(0)}° / ${Ce.toFixed(0)}°`,col:"#2563eb"},{lbl:"ДОВЖИНА МОСТА X",val:`${L(wa*2+2*Qt,0)} мм`,col:"#dc2626"},{lbl:Go?"ТРУБА Ø H":"КОРОБ H×H",val:`${L(Hn,0)} мм`,col:"#16a34a"}])}else{var pg=Go?Hn:sh,_c=Math.max(Hn+Ma+t/2,(2*Qt+a+5)*Math.sin(p)),mh=_c/Math.sin(p),Ls=Math.max(0,mh-2*Qt-a),mg=(t/2+Ma)*Math.tan(p/2)*2+2*Qt,Sc=pg+mg,Ps=Math.max(0,Sc-2*Qt-a),Ec=mh*Math.cos(p),$o=new x(0,0,0),gg=new x(Ec,_c,0),vg=new x(Ec+Sc,_c,0),Sa=new x(Ec*2+Sc,0,0),Ea=Ke($o,U,Xi,n,t,!0,M.matElbow2D),Ta=Ke(gg,Xi,U,n,t,!0,M.matElbow2D),Vo=Ke(vg,U,Ho,n,t,!0,M.matElbow2D),Tc=Ke(Sa,Ho,U,n,t,!0,M.matElbow2D);Pe(Ea.P_end,Ta.P_start,t,M.matPipe),Pe(Ta.P_end,Vo.P_start,t,M.matPipe),Pe(Vo.P_end,Tc.P_start,t,M.matPipe);var Ac=Ea.P_start.clone().sub(U.clone().multiplyScalar(t*1.4)),gh=Tc.P_end.clone().add(U.clone().multiplyScalar(t*1.4));Pe(Ac,Ea.P_start,t,qi),Pe(Tc.P_end,gh,t,qi),nn(Ac,Ea.P_start,t),qe(Ac,U.clone().negate(),t,qi),qe(gh,U,t,qi);var Cs;Go?(Cs=new Re(new _n(Hn/2,Hn/2,t*2.2,36),M.matObs),Cs.rotation.x=Math.PI/2):Cs=new Re(new Ci(sh,Hn,t*2.2),M.matObs),Cs.position.set(($o.x+Sa.x)/2,-t/2+Hn/2,0),M.modelGroup.add(Cs);var xg=new x(-Xi.y,Xi.x,0).normalize();Ne(Ea.P_end,Ta.P_start,xg.multiplyScalar(t*.88),`S1 = ${L(Ls,1)}`,"#f59e0b",t),Ne(Ta.P_end,Vo.P_start,new x(0,t*.92,0),`S2 = ${L(Ps,1)}`,"#f59e0b",t),Ne(new x($o.x-Qt,-t/2,0),new x(Sa.x+Qt,-t/2,0),new x(0,-t*1,0),`X = ${L(Sa.x+2*Qt,0)}`,"#dc2626",t),ze(0,Ea.P_end.clone().lerp(Ta.P_start,.5),`Бічна S1 = ${Ls.toFixed(1)}`,"#f59e0b"),ze(1,Ta.P_end.clone().lerp(Vo.P_start,.5),`Верх S2 = ${Ps.toFixed(1)}`,"#2563eb"),ze(2,$o,`${Ce.toFixed(1)}° (4 шт)`,"#dc2626"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Ce,angle2:Ce,isSingleElbow:!0,rows:[{lbl:"Бічні S1 (2 шт)",val:L(Ls,1),col:"var(--cad-orange)"},{lbl:"Верхня S2",val:L(Ps,1),col:"var(--cad-orange)"},{lbl:"Довжина моста",val:L(Sa.x+2*Qt,0),col:"var(--cad-red)"},{lbl:"Відводи (4 шт)",val:`${Ce.toFixed(1)}°`,col:"var(--cad-blue)"},{lbl:"Зазор C",val:L(Ma,0),col:"var(--cad-green)"}],steps:[{title:"Бічна S1",val:L(Ls,1),formula:`S1 = H_eff/sin(α) − 2·K − ${a}`,highlightKey:"H",col:"var(--cad-orange)"},{title:"Верхня S2",val:L(Ps,1),formula:`S2 = W_top − 2·K − ${a}`,highlightKey:"W",col:"var(--cad-blue)"}]}),Xt([{lbl:"БІЧНІ КОТУШКИ S1",val:`${L(Ls,1)} мм`,col:"#f59e0b"},{lbl:"ВЕРХНЯ КОТУШКА S2",val:`${L(Ps,1)} мм`,col:"#2563eb"},{lbl:"ДОВЖИНА МОСТА X",val:`${L(Sa.x+2*Qt,0)} мм`,col:"#dc2626"},{lbl:"ЗАЗОР ДО ПЕРЕШК.",val:`${L(Ma,0)} мм`,col:"#16a34a"}])}return rn(s),!0}if(r==="w-elbow"){var Ce=Math.min(90,Math.max(5,o("t-a",45))),p=Ce*Math.PI/180,Wo=(n+t/2)*p,Lc=(n-t/2)*p,vh=n*p,Pc=(n+t/2)*Math.sin(p),Cc=(n-t/2)*Math.sin(p),yg=Math.min(t*.22,Math.max(2,t*.08)),bg=Math.max(1,t/2-yg);M.modelGroup.add(new Re(new dr(n,t/2,28,56,p),M.matElbow2D)),M.modelGroup.add(new Re(new dr(n,bg,16,40,p),M.matPipeInner)),qe(new x(n,0,0),new x(0,-1,0),t,M.matElbow2D);var Rc=new x(n*Math.cos(p),n*Math.sin(p),0),xh=new x(-Math.sin(p),Math.cos(p),0);if(qe(Rc,xh,t,M.matElbow2D),Ce<88.5){var Mg=(90-Ce)*Math.PI/180,wg=new dn({color:9741240,metalness:.35,roughness:.4,transparent:!0,opacity:.2,depthWrite:!1,side:an}),yh=new Re(new dr(n,t/2,20,36,Mg),wg);yh.rotation.z=p,M.modelGroup.add(yh),st(Rc,xh,t)}return Ne(new x(0,0,0),new x(n,0,0),new x(0,-t*.85,0),`R = ${L(n,1)}`,"#dc2626",t),$r(new x(0,0,0),new x(1,0,0),new x(Math.cos(p),Math.sin(p),0),Math.max(24,n-t*.72),`${Ce.toFixed(1)}°`),rr(n,t,Ce,n,Ce,!0),ze(0,new x((n+t/2)*Math.cos(p/2),(n+t/2)*Math.sin(p/2),0),`Зовн: ${Wo.toFixed(1)}`,"#dc2626"),ze(1,new x((n-t/2)*Math.cos(p/2),(n-t/2)*Math.sin(p/2),0),`Внутр: ${Lc.toFixed(1)}`,"#2563eb"),ze(2,Rc,`${Ce.toFixed(1)}° | Рейсмас: ${Pc.toFixed(1)}/${Cc.toFixed(1)}`,"#f59e0b"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Ce,angle2:Ce,isSingleElbow:!0,rows:[{lbl:"Зовнішня дуга",val:L(Wo,1),col:"var(--cad-red)"},{lbl:"Осьова дуга",val:L(vh,1),col:"var(--cad-green)"},{lbl:"Внутрішня дуга",val:L(Lc,1),col:"var(--cad-blue)"},{lbl:"Рейсмас Зовн",val:L(Pc,1),col:"var(--cad-orange)"},{lbl:"Рейсмас Внутр",val:L(Cc,1),col:"var(--cad-orange)"}],steps:[{title:"Зовнішня дуга",val:L(Wo,1),formula:"L_out = (R + D/2) · α_rad",highlightKey:"A",col:"var(--cad-red)"}]}),Xt([{lbl:"ЗОВН. ДУГА",val:L(Wo,1),col:"#dc2626"},{lbl:"ОСЬОВА ДУГА",val:L(vh,1),col:"#16a34a"},{lbl:"ВНУТР. ДУГА",val:L(Lc,1),col:"#2563eb"},{lbl:"РЕЙСМАС З/В",val:`${L(Pc,1)}/${L(Cc,1)}`,col:"#f59e0b"}]),rn(s),!0}if(r==="w-saddle"){var Xo=o("t-hd",159),Ir=t,Rs=Math.min(90,Math.max(25,o("t-a",90))),qo=Rs*Math.PI/180;Ir>Xo&&Je("Врізна труба (d) більша за магістраль (D)! Зменште Ø врізної труби.",["t-d"]);for(var vi=Math.max(Ir/2,Xo/2),ai=Ir/2,xi=function(Dh){return ai*Math.cos(Dh)/Math.tan(qo)+Math.sqrt(Math.max(0,vi*vi-Math.pow(ai*Math.sin(Dh),2)))/Math.sin(qo)},Ic=[],Dc=0;Dc<=360;Dc++)Ic.push(xi(Dc*Math.PI/180));Math.min.apply(null,Ic);var Yo=Math.max.apply(null,Ic),_g=Yo+vi*1.8,Yi=Yo-xi(Math.PI),Dr=Yo-xi(Math.PI/2),Zo=Yo-xi(0),Aa=Math.atan(Math.abs(Yi-Dr)/ai)*180/Math.PI,La=Math.atan(Math.abs(Dr-Zo)/ai)*180/Math.PI;typeof Of=="function"&&Of(Xo,Ir,Rs,Yi,Dr,Zo,Aa,La);var Sg=vi*4.5+vi/Math.tan(qo)*1.3,Eg=new dn({color:6583435,metalness:.65,roughness:.28,transparent:!0,opacity:.58,side:an}),bh=new Re(new _n(vi,vi,Sg,48,1,!1),Eg);bh.rotation.z=Math.PI/2,M.modelGroup.add(bh);var Is=new Yn,jo=-(Math.PI/2-qo);Is.rotation.z=jo,M.modelGroup.add(Is);for(var Jo=72,Mh=[],wh=[],_h=[],Fc=0;Fc<=Jo;Fc++){var Nc=Fc/Jo*Math.PI*2,Bc=ai*Math.cos(Nc),zc=ai*Math.sin(Nc),Sh=xi(Nc);Mh.push(Bc,Sh,zc,Bc,_g,zc),_h.push(new x(Bc,Sh,zc))}for(var jt=0;jt<Jo;jt++){var Eh=jt*2,Th=Eh+1,kc=(jt+1)%Jo*2,Tg=kc+1;wh.push(Eh,Th,kc,Th,Tg,kc)}var Ko=new Ge;Ko.setAttribute("position",new Ve(Mh,3)),Ko.setIndex(wh),Ko.computeVertexNormals(),Is.add(new Re(Ko,M.matElbow2D));var Ag=new gs(_h,!0);Is.add(new Re(new mo(Ag,72,Math.max(1.2,Ir*.022),12,!0),new hn({color:1483594,toneMapped:!1})));var Ah=new x(-ai,xi(Math.PI),0),Lh=new x(0,xi(Math.PI/2),ai),Lg=new x(0,xi(Math.PI/2),-ai),Hc=new x(ai,xi(0),0);Is.add(new Ri(new Ge().setFromPoints([Hc,Lh,Ah,Lg,Hc]),new jn({color:16096779,toneMapped:!1})));var Gc=Math.max(0,Yi-Dr),Oc=Math.max(0,Yi-Zo);return ze(0,Ah.clone().applyAxisAngle(new x(0,0,1),jo),`Носок (гострий): +${Yi.toFixed(1)} мм (Пила ${Aa.toFixed(1)}°)`,"#16a34a"),ze(1,Lh.clone().applyAxisAngle(new x(0,0,1),jo),`Боки (90°): ${Dr.toFixed(1)} мм (-${Gc.toFixed(1)} від носка)`,"#2563eb"),ze(2,Hc.clone().applyAxisAngle(new x(0,0,1),jo),`П'ятка (тупа): -${Oc.toFixed(1)} мм (Пила ${La.toFixed(1)}°)`,"#dc2626"),Wn({toolId:r,D:Ir,R1:vi,R2:vi,angle1:Rs,angle2:Rs,isSingleElbow:!0,saddle2d:{HD:Xo,BD:Ir,A_s:Rs,noseExt:Yi,sideExt:Dr,heelExt:Zo,sawNose:Aa,sawHeel:La},rows:[{lbl:"Носок (гострий)",val:`+${L(Yi,1)}`,col:"var(--cad-green)"},{lbl:"Боки (від носка)",val:`-${L(Gc,1)}`,col:"var(--cad-blue)"},{lbl:"П'ятка (від носка)",val:`-${L(Oc,1)}`,col:"var(--cad-red)"},{lbl:"Пила Носок/П’ятка",val:`${Aa.toFixed(1)}° / ${La.toFixed(1)}°`,col:"var(--cad-orange)"}],steps:[{title:"Кути пили",val:`${Aa.toFixed(1)}° / ${La.toFixed(1)}°`,formula:"Носок 0 мм → Боки → Тупа п’ятка",highlightKey:"A",col:"var(--cad-orange)"}]}),Xt([{lbl:"НОСОК (ГОСТРИЙ МИС)",val:`+${L(Yi,1)} мм`,col:"#16a34a"},{lbl:"БОКИ (ВІД П’ЯТКИ / НОСКА)",val:`${L(Dr,1)} / -${L(Gc,1)}`,col:"#2563eb"},{lbl:"П'ЯТКА (ЗРІЗ ВІД НОСКА)",val:`-${L(Oc,1)} мм`,col:"#dc2626"},{lbl:"КУТИ ПИЛИ (НОС/П’ЯТ)",val:`${Aa.toFixed(1)}° / ${La.toFixed(1)}°`,col:"#f59e0b"}]),rn(s),!0}if(r==="w-sq90"){var yi=o("t-x",600),Fr=o("t-y",400);(yi<=n*.8||Fr<=n*.8)&&Je("Габарит X або Y менший за радіус R!",["t-x","t-y"]);for(var Gn=Math.atan(Fr/yi)*180/Math.PI,Ph=0;Ph<25;Ph++){var Pg=Gn*Math.PI/180,Cg=(90-Gn)*Math.PI/180,Rg=n*Math.tan(Pg/2),Ig=n*Math.tan(Cg/2),Dg=Math.max(1,yi-Rg),Fg=Math.max(1,Fr-Ig);Gn=Math.atan(Fg/Dg)*180/Math.PI}var Nr=90-Gn,Br=n*Math.tan(Gn*Math.PI/360),zr=n*Math.tan(Nr*Math.PI/360),Zi=new x(Br,Fr,0),Ch=new x(yi,zr,0),Qo=Zi.distanceTo(Ch),m=Qo-Br-zr;m<-.5&&Je("Відводи перетинаються! Збільште габарити X або Y.",["t-x","t-y"]);var el=Math.max(0,m),w=Math.max(0,el-a),U=new x(1,0,0),kr=Ch.clone().sub(Zi).normalize(),be=new x(0,-1,0),Ds=Zi.clone().add(kr.clone().multiplyScalar(Br+el+zr)),Uc=Math.max(t*1.05,68),tl=M.matStub||M.matPipe,ue=Ke(Zi,U,kr,n,t,!0,M.matElbow2D),pe=Ke(Ds,kr,be,n,t,!0,M.matElbow2D);el>.5&&Pe(ue.P_end,pe.P_start,t,M.matPipe);var $c=ue.P_start.clone().sub(U.clone().multiplyScalar(Uc)),Rh=pe.P_end.clone().add(be.clone().multiplyScalar(Uc));Pe($c,ue.P_start,t,tl),nn($c,ue.P_start,t),qe($c,U.clone().negate(),t,tl),Pe(pe.P_end,Rh,t,tl),qe(Rh,be,t,tl);var Ng=Math.max(t*.85,50);Ne(new x(0,0,0),new x(yi,0,0),new x(0,-Uc-Math.max(t*.45,28),0),`X = ${L(yi,1)}`,"#dc2626",t),Ne(new x(yi,0,0),new x(yi,Fr,0),new x(Ng,0,0),`Y = ${L(Fr,1)}`,"#dc2626",t);var Ih=new x(-kr.y,kr.x,0).normalize(),Vc=Ih.clone().multiplyScalar(Math.max(t*.92,46)),Bg=Ih.clone().multiplyScalar(Math.max(t*1.56,78));return Br>t*.36&&Ne(Zi,ue.P_end,Vc,`${L(Br,1)}`,"aux",t),el>1&&Ne(ue.P_end,pe.P_start,Vc,`S = ${L(w,1)}`,"#f59e0b",t),zr>t*.36&&Ne(pe.P_start,Ds,Vc,`${L(zr,1)}`,"aux",t),Ne(Zi,Ds,Bg,`T = ${L(Qo,1)}`,"aux",t),$r(Zi,U,kr,Math.max(t*.9,Br*.8),`${Gn.toFixed(1)}°`),$r(Ds,kr,be,Math.max(t*.9,zr*.8),`${Nr.toFixed(1)}°`),rr(n,t,Gn,n,Nr,!1),ze(0,ue.P_end.clone().lerp(pe.P_start,.5),`Котушка S = ${w.toFixed(1)}`,"#f59e0b"),ze(1,Zi,`Верхній 1: ${Gn.toFixed(1)}°`,"#16a34a"),ze(2,Ds,`Нижній 2: ${Nr.toFixed(1)}°`,"#2563eb"),Wn({toolId:r,D:t,R1:n,R2:n,angle1:Gn,angle2:Nr,isSingleElbow:!1,rows:[{lbl:"Котушка S (Різ)",val:L(w,1),col:"var(--cad-orange)"},{lbl:"Осьова T (C-C)",val:L(Qo,1),col:"var(--text-main)"},{lbl:"Відвід верх α1",val:`${Gn.toFixed(1)}°`,col:"var(--cad-green)"},{lbl:"Відвід низ α2",val:`${Nr.toFixed(1)}°`,col:"var(--cad-blue)"},{lbl:"Вильоти K1 / K2",val:`${L(Br,1)} / ${L(zr,1)}`,col:"var(--cad-blue)"}],steps:[{title:"Котушка S",val:L(w,1),formula:`S = T(${L(Qo,1)}) − K1 − K2 − ${a}`,highlightKey:"X",col:"var(--cad-orange)"}]}),Xt([{lbl:z.rootGap>0?`РІЗ S (-${a}мм)`:"КОТУШКА (S)",val:`${L(w,1)} мм`,col:"#f59e0b"},{lbl:"КУТ ВЕРХ 1",val:`${Gn.toFixed(1)}°`,col:"#16a34a"},{lbl:"КУТ НИЗ 2",val:`${Nr.toFixed(1)}°`,col:"#2563eb"},{lbl:"2D КУБ X × Y",val:`${L(yi,0)}×${L(Fr,0)}`,col:"#dc2626"}]),rn(s),!0}return!1}function Za(r){Object.assign(io,{toolId:null,D:48.3,R1:152.4,R2:152.4,angle1:0,angle2:0,isSingleElbow:!0,isBending:!0,rows:[],steps:[],saddle2d:null,lraCfg:null},r)}function wM(r,e){var{D:t,R1:n,sb:i,keepRot:a,vVal:s}=e;if(r==="b-box"){let ii=function(Pr,ri,zo){var zt=new Re(new dr(t/2*1.03,Math.max(.8,t*.024),10,32),new hn({color:zo,toneMapped:!1}));zt.position.copy(Pr),ri.lengthSq()>.001&&zt.quaternion.setFromUnitVectors(new x(0,0,1),ri.clone().normalize()),M.modelGroup.add(zt)};var Ms=ii,o=Math.max(0,s("t-a",700)),l=Math.max(0,s("t-b",500)),c=Math.max(0,s("t-c",350)),d=Math.max(0,s("t-tail",100)),h=Math.max(t*1.25,s("t-p",120)),u=z.inDir||"px",f=u==="py"?new x(0,1,0):u==="pz"?new x(0,0,1):new x(1,0,0),p=z.dir||"py",v=p==="py"?new x(0,1,0):p==="pz"?new x(0,0,1):new x(1,0,0),y=new x(o,l,c);if(y.length()<1)return Je("Введіть габарити куба!",["t-a","t-b"]),!0;for(var g=y.clone().sub(f.clone().multiplyScalar(d)).sub(v.clone().multiplyScalar(d)),m=g.length()>5?g.clone():y.clone(),S=0,w=0,T=0;T<35&&!(m.length()<1);T++){var b=m.clone().normalize(),R=f.angleTo(b),D=b.angleTo(v),B=n*Math.tan(Math.min(Math.PI*.46,R/2)),H=n*Math.tan(Math.min(Math.PI*.46,D/2));S=T===0?B:S*.5+B*.5,w=T===0?H:w*.5+H*.5;var $=y.clone().sub(f.clone().multiplyScalar(d+S)).sub(v.clone().multiplyScalar(d+w));if($.length()<1)break;m=$}var G=f.clone().multiplyScalar(d+S),P=y.clone().sub(v.clone().multiplyScalar(d+w)),I=P.clone().sub(G),N=I.length(),C=N>.01?I.clone().normalize():y.clone().normalize(),X=f.angleTo(C),j=C.angleTo(v),q=X*180/Math.PI,Q=j*180/Math.PI,K=Math.min(165*Math.PI/180,Math.max(.01,X)),de=Math.min(165*Math.PI/180,Math.max(.01,j));S=n*Math.tan(K/2),w=n*Math.tan(de/2);var fe=N-S-w,W=t;q>165||Q>165?Je(`Кут згину (${q.toFixed(1)}° / ${Q.toFixed(1)}°) > 165°! Змініть ВХІД/ВИХІД або хвіст L1.`):q<.5||Q<.5?Je("Напрямок ВХОДУ або ВИХОДУ збігається з діагоналлю! Змініть ВХІД/ВИХІД."):fe<-.5?Je(`Згини перетинаються на ${Math.abs(fe).toFixed(1)} мм для R=${n}! Збільште куб або зменште L1.`,["t-a","t-b"]):fe<W&&Je(`Пряма між згинами S=${fe.toFixed(1)} мм < 1×D (${t.toFixed(1)} мм) — замало для затиску матриці!`,["t-a","t-b"]);var ue=Math.max(0,fe),pe=n*K,ye=n*de,ge=2*S-pe,ke=2*w-ye,Ie=ge+ke,Fe=q>.5?Math.max(.3,i*(q/90)):0,ee=Q>.5?Math.max(.3,i*(Q/90)):0,te=q+Fe,ae=Q+ee,he=d,le=he+pe/2,A=he+pe,E=A+ue,Y=E+ye/2,Z=E+ye,se=Z+d,me=new x().crossVectors(f,C),Be=new x().crossVectors(C,v),_e=0;if(me.lengthSq()>1e-8&&Be.lengthSq()>1e-8){me.normalize(),Be.normalize();var F=new x().crossVectors(me,Be).dot(C),ne=Math.max(-1,Math.min(1,me.dot(Be)));_e=Math.atan2(F,ne)*180/Math.PI}var re=Math.abs(_e)<.2?"0.0° (2D)":Math.abs(180-Math.abs(_e))<.2?"180.0° (S-2D)":`${Math.abs(_e).toFixed(1)}° ${_e>0?"↻CW":"↺CCW"}`,ve=f.clone().multiplyScalar(d+S),J=ve.clone().add(C.clone().multiplyScalar(S+ue+w)),Ae=new x().crossVectors(f,v);Ae.lengthSq()<.01?Ae=u==="pz"?new x(0,1,0):new x(0,0,1):Ae.normalize();for(var We=null,et=null,pt=0;pt<z.numPipes;pt++){var nt=Ae.clone().multiplyScalar(pt*h),bt=pt%2===1?M.matPipe2:M.matPipe,mt=Ke(ve.clone().add(nt),f,C,n,t,!1,bt),fn=Ke(J.clone().add(nt),C,v,n,t,!1,bt);pt===0&&(We=mt,et=fn),ue>.5&&Pe(mt.P_end,fn.P_start,t,bt);var Nt=mt.P_start.clone().sub(f.clone().multiplyScalar(d)),Mt=fn.P_end.clone().add(v.clone().multiplyScalar(d));d>.5&&(Pe(Nt,mt.P_start,t,bt),Pe(fn.P_end,Mt,t,bt),pt===0&&d>t*.65&&nn(Nt,mt.P_start,t)),qe(Nt,f.clone().negate(),t,bt),qe(Mt,v,t,bt),pt===0&&(ii(mt.P_start,f,1483594),ii(mt.P_end,C,2450411),ii(fn.P_start,C,16096779),ii(fn.P_end,v,14427686))}Qa(o,l,c,14427686,14427686,2450411,t);var Ut=Math.max(t*1.1,55);o>5&&Ne(new x(0,0,0),new x(o,0,0),new x(0,-Ut,0),`A = ${L(o,0)}`,"#dc2626",t),l>5&&Ne(new x(o,0,0),new x(o,l,0),new x(Ut,0,0),`B = ${L(l,0)}`,"#dc2626",t),c>5&&Ne(new x(o,l,0),new x(o,l,c),new x(Ut*.6,Ut*.6,0),`C = ${L(c,0)}`,"#2563eb",t),ue>1&&We&&et&&Ne(We.P_end,et.P_start,new x(0,t*1.1,0),`S = ${L(ue,1)}`,"#f59e0b",t);var Bi={D:t,R:n,cutLen:se,midStraight:ue,totalGain:Ie,tailStart:d,tailEnd:d,bends:[{angle:q,machAngle:te,ba:pe,gain:ge,t:S,start:he,center:le,end:A,rotLabel:"Базова площина (0.0°)"},{angle:Q,machAngle:ae,ba:ye,gain:ke,t:w,start:E,center:Y,end:Z,rotLabel:re}]};return sM(Bi),ze(0,ve.clone().lerp(J,.5),`S_mid=${ue.toFixed(1)} | M1=${he.toFixed(0)} | M2=${E.toFixed(0)}`,"#f59e0b"),ze(1,ve,`∠1:${q.toFixed(1)}° (Верст. ${te.toFixed(1)}°)`,"#16a34a"),ze(2,J,`∠2:${Q.toFixed(1)}° (Верст. ${ae.toFixed(1)}°) | β=${re}`,"#2563eb"),Za({toolId:r,D:t,R1:n,R2:n,angle1:q,angle2:Q,lraCfg:Bi,rows:[{lbl:"Заготовка L",val:L(se,1),col:"var(--cad-blue)"},{lbl:"Старт M1 / M2",val:`${L(he,0)} / ${L(E,0)}`,col:"var(--cad-orange)"},{lbl:"Пряма S_mid",val:L(ue,1),col:"var(--cad-green)"},{lbl:"Верстат ∠1 / ∠2",val:`${te.toFixed(1)}° / ${ae.toFixed(1)}°`,col:"var(--cad-red)"},{lbl:"Поворот LRA β",val:re,col:"var(--cad-blue)"},{lbl:"Bend Gain",val:`-${L(Ie,1)}`,col:"var(--text-muted)"}],steps:[{title:"Згин 1 (M1s)",val:`${L(he,1)} / ${te.toFixed(1)}°`,formula:`BA1=${L(pe,1)}, Gain=-${L(ge,1)}`,highlightKey:"A",col:"var(--cad-green)"},{title:"Згин 2 (M2s)",val:`${L(E,1)} / ${ae.toFixed(1)}°`,formula:`β=${re}, S_mid=${L(ue,1)}`,highlightKey:"C",col:"var(--cad-orange)"}]}),Xt([{lbl:"МІТКИ СТАРТ M1/M2",val:`${L(he,0)} / ${L(E,0)}`,col:"#f59e0b",fullTitle:"Мітки початку згинів рулеткою від торця (0 мм)",desc:`Відміряйте від лівого торця прямої заготовки:
• Згин №1: Старт M1s = ${he.toFixed(1)} мм | Центр = ${le.toFixed(1)} мм | Кінець = ${A.toFixed(1)} мм
• Пряма між згинами: S_mid = ${ue.toFixed(1)} мм
• Згин №2: Старт M2s = ${E.toFixed(1)} мм | Центр = ${Y.toFixed(1)} мм | Кінець = ${Z.toFixed(1)} мм.`},{lbl:"ВЕРСТАТ ∠1 / ∠2",val:`${te.toFixed(1)}° / ${ae.toFixed(1)}°`,col:"#dc2626",fullTitle:"Кути згину на трубогині з поправкою на пружиніння",desc:`Чисті кути креслення: ∠1 = ${q.toFixed(1)}°, ∠2 = ${Q.toFixed(1)}°.
Поправка на пружиніння (${M.matList[M.curMatIdx].name}): +${Fe.toFixed(1)}° та +${ee.toFixed(1)}°.`},{lbl:"ЗАГОТОВКА (GAIN)",val:`${L(se,0)} (-${L(Ie,0)})`,col:"#2563eb",fullTitle:"Розгортка прямої заготовки та Bend Gain",desc:`Точна довжина прямої труби до гнуття: L_cut = ${se.toFixed(1)} мм. Сумарний Bend Gain: -${Ie.toFixed(1)} мм.`},{lbl:"ПОВОРОТ LRA β",val:re,col:"#16a34a",fullTitle:"Просторовий кут розвороту труби між згинами (LRA Rotation)",desc:`Після виконання 1-го згину поверніть трубу в трубогині навколо її осі на ${re} перед 2-м згином.`}]),rn(a),!0}if(r==="b-saddle"){var pn=s("t-h",150),yr=s("t-w",250),Kn=s("t-seg",15),Bt=Math.min(60,Math.max(10,s("t-a",30))),wt=Bt*Math.PI/180,gt=new x(1,0,0);if(z.mode===2){var Rt=Math.max(2,Math.min(15,Math.round(Kn||5))),$t=Math.max(n*1.2,pn),_=90/Rt,V=_*Math.PI/180,O=Math.PI*$t/2/Rt,U=n*Math.tan(V/2),oe=Math.max(2,O-2*U),be=new x(0,0,0),we=new x(1,0,0),xe=be.clone().sub(we.clone().multiplyScalar(t*1.4));Pe(xe,be,t),nn(xe,be,t),qe(xe,we.clone().negate(),t);for(var Oe=0;Oe<Rt;Oe++){var Se=(Oe+1)*V,De=new x(Math.cos(Se),Math.sin(Se),0).normalize(),Me=be.clone().add(we.clone().multiplyScalar(U)),Ye=Ke(Me,we,De,n,t,!1);if(be=Ye.P_end.clone(),Oe<Rt-1){var Zt=be.clone().add(De.clone().multiplyScalar(oe));Pe(be,Zt,t),be=Zt}we=De}var Lt=be.clone().add(we.clone().multiplyScalar(t*1.4));Pe(be,Lt,t),qe(Lt,we,t),ze(0,new x($t*.45,$t*.45,0),`${Rt} згинів × ${_.toFixed(1)}°`,"#f59e0b"),ze(1,new x($t*.15,0,0),`Крок міток: ${O.toFixed(1)} мм`,"#16a34a"),Za({toolId:r,D:t,R1:n,R2:n,angle1:_,angle2:_,rows:[{lbl:"1 натиск (+SB)",val:`${_.toFixed(1)}° (${(_+i).toFixed(1)}°)`,col:"var(--cad-orange)"},{lbl:"Крок міток",val:L(O,1),col:"var(--cad-green)"},{lbl:"Дуга 90°",val:L(Math.PI*$t/2,1),col:"var(--cad-blue)"},{lbl:"Згинів",val:`${Rt} шт`,col:"var(--text-main)"}]}),Xt([{lbl:"КУТ 1 НАТИСКУ (+ПРУЖ)",val:`${_.toFixed(1)}° (${(_+i).toFixed(1)}°)`,col:"#f59e0b"},{lbl:"КРОК МІЖ МІТКАМИ",val:`${L(O,1)} мм`,col:"#16a34a"},{lbl:`ДУГА 90° (R=${$t.toFixed(0)})`,val:`${L(Math.PI*$t/2,1)} мм`,col:"#2563eb"},{lbl:"КІЛЬКІСТЬ ЗГИНІВ",val:`${Rt} шт`,col:"#dc2626"}])}else if(z.mode===0){var En=Math.max(5,Kn),Ze=Bt*2,Vt=pn/2,dt=-t/2+Vt,br=n*(1/Math.cos(wt)-1),_t=Math.max(dt+(Vt+En+t/2)/Math.cos(wt),pn+En+br+t/2),St=_t/Math.sin(wt),Qn=2*_t*Math.tan(wt/2),ia=St*Math.cos(wt),ei=new x(Math.cos(wt),Math.sin(wt),0),ra=new x(Math.cos(wt),-Math.sin(wt),0),Jt=new x(0,0,0),Kt=new x(ia,_t,0),gc=new x(ia*2,0,0),zi=Ke(Jt,gt,ei,n,t,!1),aa=Ke(Kt,ei,ra,n,t,!1),sa=Ke(gc,ra,gt,n,t,!1);Pe(zi.P_end,aa.P_start,t),Pe(aa.P_end,sa.P_start,t);var Tn=zi.P_start.clone().sub(gt.clone().multiplyScalar(t*1.6)),An=sa.P_end.clone().add(gt.clone().multiplyScalar(t*1.6));Pe(Tn,zi.P_start,t),Pe(sa.P_end,An,t),nn(Tn,zi.P_start,t),qe(Tn,gt.clone().negate(),t),qe(An,gt,t);var oa=new Re(new _n(Vt,Vt,t*2.2,32),M.matObs);oa.rotation.x=Math.PI/2,oa.position.set(ia,dt,0),M.modelGroup.add(oa),Ne(Jt,Kt,new x(-ei.y,ei.x,0).normalize().multiplyScalar(t*1.1),`L=${L(St,1)}`,"#f59e0b",t),ze(0,Jt.clone().lerp(Kt,.5),`Мітки від центру: ±${St.toFixed(1)}`,"#16a34a"),ze(1,Kt,`Центр ∠: ${Ze.toFixed(1)}° | Бічні: ${Bt.toFixed(1)}°`,"#f59e0b"),Za({toolId:r,D:t,R1:n,R2:n,angle1:Ze,angle2:Bt,rows:[{lbl:"Від центру ±",val:`±${L(St,1)}`,col:"var(--cad-orange)"},{lbl:"Центр / Бічні",val:`${Ze.toFixed(0)}° / ${Bt.toFixed(0)}°`,col:"var(--cad-blue)"},{lbl:"Усадка (Shrink)",val:`-${L(Qn,1)}`,col:"var(--cad-red)"},{lbl:"Загальна довж.",val:L(St*2+t*2,0),col:"var(--text-main)"}]}),Xt([{lbl:"ВІД ЦЕНТРУ ДО БІЧНИХ",val:`±${L(St,1)} мм`,col:"#f59e0b"},{lbl:"ЦЕНТР ∠ / БІЧНІ ∠",val:`${Ze.toFixed(0)}° / ${Bt.toFixed(0)}°`,col:"#2563eb"},{lbl:"УСАДКА ТРУБИ (SHRINK)",val:`-${L(Qn,1)} мм`,col:"#dc2626"},{lbl:"ЗАГАЛЬНА ДОВЖ.",val:`${L(St*2+t*2,0)} мм`,col:"#16a34a"}])}else{var xs=Math.max(5,Kn),la=pn+xs+t/2,Mr=la/Math.sin(wt),ca=2*la*Math.tan(wt/2),da=Mr*Math.cos(wt),Dn=yr+2*(n+xs+t/2)*Math.tan(wt/2),ki=new x(Math.cos(wt),Math.sin(wt),0),wr=new x(Math.cos(wt),-Math.sin(wt),0),_r=new x(0,0,0),vt=new x(da,la,0),Fn=new x(da+Dn,la,0),Nn=new x(da*2+Dn,0,0),Hi=Ke(_r,gt,ki,n,t,!1),ua=Ke(vt,ki,gt,n,t,!1),ha=Ke(Fn,gt,wr,n,t,!1),Sr=Ke(Nn,wr,gt,n,t,!1);Pe(Hi.P_end,ua.P_start,t),Pe(ua.P_end,ha.P_start,t),Pe(ha.P_end,Sr.P_start,t);var Gi=Hi.P_start.clone().sub(gt.clone().multiplyScalar(t*1.6)),Er=Sr.P_end.clone().add(gt.clone().multiplyScalar(t*1.6));Pe(Gi,Hi.P_start,t),Pe(Sr.P_end,Er,t),nn(Gi,Hi.P_start,t),qe(Gi,gt.clone().negate(),t),qe(Er,gt,t);var mn=new Re(new Ci(yr,pn,t*2.2),M.matObs);mn.position.set((_r.x+Nn.x)/2,pn/2-t/2,0),M.modelGroup.add(mn),Ne(_r,vt,new x(-ki.y,ki.x,0).normalize().multiplyScalar(t*1.1),`L1=${L(Mr,1)}`,"#f59e0b",t),Ne(vt,Fn,new x(0,t*1.1,0),`L2=${L(Dn,1)}`,"#2563eb",t),ze(0,_r.clone().lerp(vt,.5),`Бічні L1 = ${Mr.toFixed(1)}`,"#f59e0b"),ze(1,vt.clone().lerp(Fn,.5),`Верх L2 = ${Dn.toFixed(1)}`,"#2563eb"),Za({toolId:r,D:t,R1:n,R2:n,angle1:Bt,angle2:Bt,rows:[{lbl:"Бічні L1",val:L(Mr,1),col:"var(--cad-orange)"},{lbl:"Верхня L2",val:L(Dn,1),col:"var(--cad-blue)"},{lbl:"4 згини (+SB)",val:`${Bt.toFixed(1)}° (${(Bt+i).toFixed(1)}°)`,col:"var(--cad-green)"},{lbl:"Усадка (Shrink)",val:`-${L(ca,1)}`,col:"var(--cad-red)"}]}),Xt([{lbl:"БІЧНІ МІТКИ (L1)",val:`${L(Mr,1)} мм`,col:"#f59e0b"},{lbl:"ВЕРХНЯ ПОЛИЦЯ (L2)",val:`${L(Dn,1)} мм`,col:"#2563eb"},{lbl:"4 ЗГИНИ ПО (+ПРУЖ.)",val:`${Bt.toFixed(1)}° (${(Bt+i).toFixed(1)}°)`,col:"#16a34a"},{lbl:"УСАДКА (SHRINK)",val:`-${L(ca,1)} мм`,col:"#dc2626"}])}return rn(a),!0}var gn=s("t-y",350),Bn=s("t-z",0),Tr=Math.max(t*1.25,s("t-p",120)),Ar=r==="b-90"?180:165,Pt=Math.min(Ar,Math.max(5,s("t-a",45))),zn=Math.sqrt(gn*gn+Bn*Bn);if(zn<1)return Je("Введіть Висоту Y або Ширину Z!",["t-y"]),!0;var gt=new x(1,0,0);if(r==="b-90"&&Pt>95){var fa=2*n;zn<fa-.5&&Je(`Відстань між осями Y (${zn.toFixed(0)} мм) < 2×R (${fa.toFixed(0)} мм)!`,["t-y"]);for(var ln=Math.max(0,zn-fa),pa=Math.PI*n+ln,jt=pa+t*4,Fo=Pt*Math.PI/180,No=new x(0,1,0),ma=new x(Math.cos(Fo),Math.sin(Fo),0).normalize(),ys=new x(0,0,0),ut=new x(0,n*2+ln,Bn),ht=0;ht<z.numPipes;ht++){var xt=new x(0,0,ht*Tr),Ce=ht%2===1?M.matPipe2:M.matPipe,Oi=Ke(ys.clone().add(xt),gt,No,n,t,!1,Ce),Ui=Ke(ut.clone().add(xt),No,ma,n,t,!1,Ce);Pe(Oi.P_end,Ui.P_start,t,Ce);var $i=Oi.P_start.clone().sub(gt.clone().multiplyScalar(t*2.2)),Vi=Ui.P_end.clone().add(ma.clone().multiplyScalar(t*2.2));Pe($i,Oi.P_start,t,Ce),Pe(Ui.P_end,Vi,t,Ce),ht===0&&nn($i,Oi.P_start,t),qe($i,gt.clone().negate(),t,Ce),qe(Vi,ma,t,Ce)}return Ne(ys,ut,new x(n+t,0,0),`Y=${L(ut.y,0)}`,"#dc2626",t),ze(0,ys.clone().lerp(ut,.5),ln>1?`Вставка = ${ln.toFixed(1)}`:`Калач R=${n}`,"#f59e0b"),ze(1,ut,`Розворот ∠: ${(Pt+i*2).toFixed(1)}°`,"#dc2626"),Za({toolId:r,D:t,R1:n,R2:n,angle1:Pt,angle2:Pt,rows:[{lbl:ln>1?"Вставка між 90°":"Дуга 180°",val:L(ln>1?ln:pa,1),col:"var(--cad-orange)"},{lbl:"Верстат (+SB)",val:`${(Pt+i*2).toFixed(1)}°`,col:"var(--cad-red)"},{lbl:"Між осями Y",val:L(ut.y,0),col:"var(--cad-green)"},{lbl:"Заготовка",val:L(jt,0),col:"var(--cad-blue)"}]}),Xt([{lbl:ln>1?"ВСТАВКА МІЖ 90°":"ДУГА КАЛАЧА 180°",val:`${L(ln>1?ln:pa,1)} мм`,col:"#f59e0b"},{lbl:"ВЕРСТАТ ∠ (+ПРУЖ.)",val:`${(Pt+i*2).toFixed(1)}°`,col:"#dc2626"},{lbl:"МІЖ ОСЯМИ Y",val:`${L(ut.y,0)} мм`,col:"#16a34a"},{lbl:"ДОВЖИНА ЗАГОТОВКИ",val:`${L(jt,0)} мм`,col:"#2563eb"}]),rn(a),!0}var It=Pt*Math.PI/180,hi=2*n*(1-Math.cos(Math.min(Math.PI/2,It)));zn<hi&&Je(`Габарит замалий для ${Pt.toFixed(0)}°! Мінімум: ${hi.toFixed(0)} мм`,["t-y"]);for(var Ln=Math.max(2*n*Math.tan(It/2),zn/Math.sin(It)),cn=Math.abs(Pt-90)<.15?0:Math.abs(Ln*Math.cos(It)),vn=n*Math.tan(It/2),Lr=Math.max(0,Ln-2*vn),bs=Lr+2*(n*It)+t*2.2,ga=Tr*Math.tan(It/2),fi=200,Wi=fi+Ln,Jt=new x(0,0,0),Kt=new x(cn,Ln*Math.sin(It)*(gn/zn),Ln*Math.sin(It)*(Bn/zn)),pi=Kt.clone().sub(Jt).normalize(),mi=r==="b-90"?new x(0,1,0):new x(1,0,0),ti=0;ti<z.numPipes;ti++){var Bo=new x(ti*ga,0,ti*Tr),ni=ti%2===1?M.matPipe2:M.matPipe,gi=Ke(Jt.clone().add(Bo),gt,pi,n,t,!1,ni),va=Ke(Kt.clone().add(Bo),pi,mi,n,t,!1,ni);Pe(gi.P_end,va.P_start,t,ni);var Tn=gi.P_start.clone().sub(gt.clone().multiplyScalar(t*1.5+ti*ga)),An=va.P_end.clone().add(mi.clone().multiplyScalar(t*1.5));Pe(Tn,gi.P_start,t,ni),Pe(va.P_end,An,t,ni),ti===0&&nn(Tn,gi.P_start,t),qe(Tn,gt.clone().negate(),t,ni),qe(An,mi,t,ni)}Qa(cn,gn,Bn,14427686,14427686,2450411,t);var xa=Math.max(t*1.1,55);return cn>5&&Ne(new x(0,0,0),new x(cn,0,0),new x(0,-xa,0),`X = ${L(cn,0)}`,"#dc2626",t),gn>5&&Ne(new x(cn,0,0),new x(cn,gn,0),new x(xa,0,0),`Y = ${L(gn,0)}`,"#dc2626",t),Ne(Jt,Kt,new x(-pi.y,pi.x,0).normalize().multiplyScalar(t*1.15),`T = ${L(Ln,1)}`,"#f59e0b",t),$r(Jt,gt,pi,Math.max(t*1.1,vn*.72),`${Pt.toFixed(1)}°`),ze(0,Jt.clone().lerp(Kt,.5),`Travel = ${Ln.toFixed(1)}`,"#f59e0b"),ze(1,Jt,`Мітки: A=${fi} | B=${Wi.toFixed(0)}`,"#16a34a"),ze(2,Kt,`Верстат ∠: ${(Pt+i).toFixed(1)}°`,"#dc2626"),Za({toolId:r,D:t,R1:n,R2:n,angle1:Pt,angle2:Pt,rows:[{lbl:"Travel (C-C)",val:L(Ln,1),col:"var(--cad-orange)"},{lbl:"Мітки A / B",val:`${L(fi,0)} / ${L(Wi,0)}`,col:"var(--cad-green)"},{lbl:"Верстат (+SB)",val:`${(Pt+i).toFixed(1)}°`,col:"var(--cad-red)"},{lbl:"Заготовка L",val:L(bs,0),col:"var(--cad-blue)"},{lbl:"Пряма між згин.",val:L(Lr,1),col:"var(--text-main)"}],steps:[{title:"Відстань Travel",val:L(Ln,1),formula:`T = O / sin(${Pt.toFixed(1)}°)`,highlightKey:"Y",col:"var(--cad-orange)"}]}),Xt([{lbl:"ВІДСТАНЬ (TRAVEL)",val:`${L(Ln,1)} мм`,col:"#f59e0b"},{lbl:"МІТКИ РУЛЕТКИ A / B",val:`${L(fi,0)} / ${L(Wi,0)}`,col:"#16a34a"},{lbl:"ВЕРСТАТ ∠ (+ПРУЖ.)",val:`${(Pt+i).toFixed(1)}°`,col:"#dc2626"},{lbl:"ДОВЖИНА ЗАГОТОВКИ",val:`${L(bs,0)} мм`,col:"#2563eb"}]),rn(a),!0}function Q0(r){return r==="t-wcnt"?!0:r==="t-a"?k.activeTool!=="w-roll"&&k.activeTool!=="b-box":r==="t-seg"&&z.mode===2}function _M(r){return k.units!=="in"||Q0(r)?1:25.4}function Ee(r,e){var t=document.getElementById(r);if(!t)return e;var n=parseFloat(t.value);return isNaN(n)?e:n*_M(r)}function Xe(r,e){var t=document.getElementById(r);if(!(!t||document.activeElement===t)){if(e===""||e==null){t.value="";return}var n=parseFloat(e);if(isNaN(n)){t.value=e;return}k.units==="in"&&!Q0(r)?t.value=(n/25.4).toFixed(2):t.value=e}}function SM(r,e){e&&(k.lastFocusedInputId=e),k.ctxMode="field",k.ctxField=r,gr()}function EM(){k.ctxMode="pipe",gr()}function TM(){k.ctxMode=k.ctxMode==="formulas"?"result":"formulas",gr()}function AM(){k.ctxMode="result",k.ctxSlide=0;var r=k.activeTool;r==="w-stype"?vr(z.b2bMode?"B2B":"A",Ee("t-a",60)):r==="w-90roll"?xr(z.b2bMode?"B2B":"XY",0):r==="w-tee"?Ni(z.b2bMode?"B2B":"H",Ee("t-h",140)):at(!1),gr()}function LM(){var r=k.activeTool;if(r){var e=document.getElementById("view-header");uc(r,e?e.textContent:"3D CAD",!0)}}function Ju(r){k.optDrawerOpen=typeof r=="boolean"?r:!k.optDrawerOpen;var e=document.getElementById("tool-options-drawer"),t=document.getElementById("btn-opt-toggle");e&&e.classList.toggle("hidden",!k.optDrawerOpen),t&&t.classList.toggle("open",k.optDrawerOpen),requestAnimationFrame(function(){Di(!0)})}function eg(r){k.fullscreen3d=typeof r=="boolean"?r:!k.fullscreen3d;var e=document.getElementById("screen-3d"),t=document.getElementById("btn-fullscreen-3d");e&&e.classList.toggle("is-fullscreen-3d",k.fullscreen3d),t&&t.classList.toggle("active",k.fullscreen3d),requestAnimationFrame(function(){Di(!0)}),setTimeout(function(){Di(!0)},120)}function tg(r,e){var t='<option value="manual">Ввести вручну...</option>',n=e?or.benders||[]:us,i={},a="manual",s=k.units==="in";if(e)n.forEach(function(l,c){var d=`b:${c}`,h=Math.abs(l.diameter-r)<.35&&a==="manual";h&&(a=d);var u=s?(l.diameter/25.4).toFixed(2)+'"':l.diameter+" mm",f=s?(l.radius/25.4).toFixed(2)+'"':"R"+l.radius;t+=`<option value="${d}" ${h?"selected":""}>${l.nps}  Ø${u} (${f})</option>`});else{var o=k.standard||"EN";n.forEach(function(l,c){var d=l[0],h=l[1],u=l[2],f=l[3];if(!(f<=0)){var p=d+"_"+u;if(!i[p]){i[p]=!0;var v=`p:${c}`,y=Math.abs(u-r)<.35&&a==="manual";y&&(a=v);var g=s?(u/25.4).toFixed(2)+'"':String(u),m=o==="ASME"?`${h} Ø${g}`:`DN${d} Ø${g}`;t+=`<option value="${v}" ${y?"selected":""}>${m}</option>`}}})}return t}function ng(){var r=document.getElementById("t-pipe-sel");if(r){var e=k.activeTool&&k.activeTool.indexOf("b-")===0,t=Ee("t-d",e?48.3:108);r.innerHTML=tg(t,e)}}function PM(r){if(!r||r==="manual"){Ju(!0);var e=document.getElementById("t-d");e&&e.focus();return}var t=r.split(":"),n=parseInt(t[1],10),i=108,a=142.5,s=null;if(t[0]==="b"){var o=(or.benders||[])[n];if(!o)return;i=o.diameter,a=o.radius}else{var l=us[n];if(!l)return;i=l[2],a=l[3]>0?l[3]:+(i*1.5).toFixed(1),s=l[6]>0?l[6]:null}var c=document.getElementById("t-d"),d=document.getElementById("t-r"),h=document.getElementById("t-r2"),u=document.getElementById("t-cf");c&&(c.value=k.units==="in"?(i/25.4).toFixed(2):i),d&&(d.value=k.units==="in"?(a/25.4).toFixed(2):a),h&&!z.mixR&&(h.value=k.units==="in"?(a/25.4).toFixed(2):a),u&&s&&(u.value=k.units==="in"?(s/25.4).toFixed(2):s),k.ctxMode="result";var f=k.activeTool;f==="w-stype"?vr(z.b2bMode?"B2B":"A",Ee("t-a",60)):f==="w-90roll"?xr(z.b2bMode?"B2B":"XY",0):f==="w-tee"?Ni(z.b2bMode?"B2B":"H",Ee("t-h",140)):at(!0)}function CM(){var r=document.getElementById("opt-status-badges");if(r){var e=k.activeTool,t=[],n=Ee("t-d",108),i=Ee("t-r",142.5);if((e==="w-stype"||e==="w-90roll"||e==="w-tee")&&t.push(`<span class="opt-chip ${z.b2bMode?"is-active":""}">${z.b2bMode?"S=0 Впритул":"З котушкою"}</span>`),z.mixR){var a=Ee("t-r2",i);t.push(`<span class="opt-chip is-warn">R1≠R2 (${Math.round(i)}/${Math.round(a)})</span>`)}else if(e!=="w-saddle")t.push(`<span class="opt-chip">Ø${n.toFixed(1)} · R${i.toFixed(1)}</span>`);else{var s=Ee("t-hd",159);t.push(`<span class="opt-chip">D${s.toFixed(1)} / d${n.toFixed(1)}</span>`)}if(e&&e.indexOf("w-")===0&&e!=="w-elbow"&&e!=="w-saddle"&&e!=="w-miter"&&t.push(`<span class="opt-chip ${z.rootGap>0?"is-warn":""}">Зазор ${z.rootGap}мм</span>`),z.numPipes>1&&t.push(`<span class="opt-chip is-active">Труб: ${z.numPipes}</span>`),e==="w-tee"&&t.push(`<span class="opt-chip">${z.tee3dMode===0?"1 відвід":"2 відводи"}</span>`),e&&e.indexOf("b-")===0){var o=M.matList[M.curMatIdx]||M.matList[0];t.push(`<span class="opt-chip is-active">+${o.sb}° SB</span>`)}r.innerHTML=t.join("")}}function uc(r,e,t){k.activeTool=r,k.ctxMode="result",k.ctxField=null,k.ctxSlide=0,k.optDrawerOpen=!1,k.fullscreen3d=!1,k.showCallouts=!1,k.xray=!1;var n=document.getElementById("btn-xray");n&&n.classList.remove("active");var i=r==="w-stype"||r==="w-90roll"||r==="w-tee";Object.assign(z,{mode:0,obsShape:"box",route:0,inIdx:0,inDir:"px",numPipes:1,dir:"py",rootGap:0,showElbowCard:!1,mixR:!1,b2bMode:i,tee3dMode:0,cube90Mode:!1,miterWelds:4});var a=document.getElementById("view-header");a&&(a.textContent=e);var s=document.getElementById("elbow-cut-overlay");s&&s.classList.add("hidden");var o=document.getElementById("screen-3d");o&&o.classList.remove("is-fullscreen-3d");var l=document.getElementById("btn-fullscreen-3d");l&&l.classList.remove("active");var c=document.getElementById("btn-toggle-callouts");c&&c.classList.remove("active");var d=document.getElementById("btn-elbow-card");if(d){d.classList.remove("active");var h=r.indexOf("b-")===0;d.classList.toggle("hidden",h&&r!=="b-box"||r==="w-miter"),d.textContent=r==="w-saddle"?"2D ПИЛА":r==="b-box"?"LRA":"РІЗ"}VM(r),Ju(!1),!t&&lt.pushScreen&&lt.pushScreen("screen-3d"),Do(),M.camZoom=1,M.rootGroup&&(du(r)?M.rootGroup.rotation.set(0,0,0):M.rootGroup.rotation.set(.3,-.42,0)),Y0(du(r)?"ortho":"persp"),Zu(),r==="w-stype"?vr("B2B",0):r==="w-90roll"?xr("B2B",0):r==="w-tee"?Ni("B2B",0):at(!1),requestAnimationFrame(function(){Di(!1)})}function hc(){var r=k.activeTool,e=document.getElementById("bar-sl-x"),t=document.getElementById("bar-sl-a"),n=document.getElementById("auto-x-tag"),i=document.getElementById("auto-a-tag");if(r==="w-stype"||r==="w-90roll"){var a=!!z.b2bMode;e&&e.classList.toggle("is-auto",a),t&&t.classList.toggle("is-auto",a),n&&(n.classList.toggle("hidden",!a),n.textContent="АВТО S=0"),i&&(i.classList.toggle("hidden",!a),i.textContent="АВТО S=0")}else if(r==="w-tee"){var s=Ee("t-z",0),o=s>=.5&&z.tee3dMode===1,l=!!z.b2bMode,c=o||!!z.b2bMode;e&&e.classList.toggle("is-auto",l),t&&t.classList.toggle("is-auto",c),n&&(n.classList.toggle("hidden",!l),n.textContent="АВТО S=0"),i&&(i.classList.toggle("hidden",!c),i.textContent=o?"АВТО 3D":"АВТО S=0")}CM()}function ig(r){if(r===""){at(!0);return}var e=k.activeTool==="b-90"||k.activeTool==="w-miter"?180:k.activeTool&&k.activeTool.indexOf("b-")===0?165:90,t=Math.min(e,Math.max(5,parseFloat(r)||45));Xe("t-a",t);var n=document.getElementById("t-slider");n&&document.activeElement!==n&&(n.value=t);var i=document.getElementById("t-slider-2d");i&&document.activeElement!==i&&(i.value=t);var a=document.getElementById("slider-val-lbl");a&&(a.textContent="α: "+t.toFixed(1)+"°"),at(!0)}function RM(r){var e=document.getElementById("t-slider");e&&(e.value=r);var t=document.getElementById("t-a");t&&(t.value=r),ig(r)}function IM(r,e,t){var n=t&&k.units==="in"&&e!==""?parseFloat(e)*25.4:parseFloat(e);t||Xe(r,e);var i=document.getElementById("lbl-"+r);i&&(i.textContent=e===""||isNaN(n)?"0":Math.round(n));var a=document.getElementById("sl-"+r);a&&document.activeElement!==a&&e!==""&&!isNaN(n)&&(a.value=Math.round(n)),at(!0)}function DM(r){var e=Math.max(1,Math.min(12,Math.round(parseFloat(r)||4)));z.miterWelds=e,Xe("t-wcnt",e);var t=document.getElementById("lbl-t-wcnt");t&&(t.textContent=e);var n=document.getElementById("sl-t-wcnt");n&&document.activeElement!==n&&(n.value=e),at(!0)}function FM(r){var e=[0,2,3,4];z.rootGap=e[(e.indexOf(z.rootGap)+1)%e.length],r&&(r.textContent="ЗАЗОР: "+z.rootGap+"мм",r.classList.toggle("gap-on",z.rootGap>0)),at(!0)}function NM(r){z.mixR=!z.mixR,r&&(r.classList.toggle("amber",z.mixR),r.textContent=z.mixR?"R1 ≠ R2: УВІМК":"R1 = R2");var e=document.getElementById("row-mix-r2");e&&e.classList.toggle("hidden",!z.mixR),k.activeTool==="w-stype"?vr(z.b2bMode?"B2B":"A",Ee("t-a",45)):k.activeTool==="w-90roll"?xr(z.b2bMode?"B2B":"XY",0):k.activeTool==="w-tee"?Ni(z.b2bMode?"B2B":"A",Ee("t-a",45)):at(!0)}function BM(r){z.b2bMode=!z.b2bMode,r&&(r.classList.toggle("active",z.b2bMode),r.textContent=z.b2bMode?"S=0 (ВПРИТУЛ)":"З КОТУШКОЮ"),k.activeTool==="w-stype"?vr(z.b2bMode?"B2B":"A",Ee("t-a",45)):k.activeTool==="w-90roll"?xr(z.b2bMode?"B2B":"XY",0):k.activeTool==="w-tee"&&Ni(z.b2bMode?"B2B":"H",Ee("t-h",140))}function zM(r){z.tee3dMode=(z.tee3dMode+1)%2,r&&(r.classList.toggle("amber",z.tee3dMode===1),r.textContent=z.tee3dMode===0?"ТРІЙНИК ПОВОРОТ (1 ВІДВ.)":"ТРІЙНИК ВГОРУ (2 ВІДВ.)");var e=Ee("t-z",0);if(z.tee3dMode===1&&e<.5){var t=Math.max(10,Ee("t-r",133.35)),n=Math.round(t*.75);Xe("t-z",n);var i=document.getElementById("lbl-t-z");i&&(i.textContent=n);var a=document.getElementById("sl-t-z");a&&(a.value=n),e=n}Ni(z.b2bMode?"B2B":"Z",e)}function kM(r){z.cube90Mode=!z.cube90Mode,r&&(r.classList.toggle("active",z.cube90Mode),r.textContent=z.cube90Mode?"КУБ: В ГАБАРИТ":"ПО ОСЯХ X-Y");var e=Math.max(10,Ee("t-r",95.25)),t=z.cube90Mode?Math.round(e):0;Xe("t-z",t);var n=document.getElementById("lbl-t-z");n&&(n.textContent=t);var i=document.getElementById("sl-t-z");i&&(i.value=t),at(!0)}function HM(r){var e=[{id:"px",n:"ВХІД: +X"},{id:"py",n:"ВХІД: +Y"},{id:"pz",n:"ВХІД: +Z"}];z.inIdx=((z.inIdx||0)+1)%e.length,z.inDir=e[z.inIdx].id,r&&(r.textContent=e[z.inIdx].n),at(!0)}function GM(r){var e=[{id:"py",n:"ВИХІД: +Y"},{id:"px",n:"ВИХІД: +X"},{id:"pz",n:"ВИХІД: +Z"}];z.route=((z.route||0)+1)%e.length,z.dir=e[z.route].id,r&&(r.textContent=e[z.route].n),at(!0)}function OM(r){z.mode=(z.mode+1)%2,r&&(r.textContent=z.mode===0?"4-BEND МІСТ (4 ВІДВ.)":"3-BEND МІСТ (3 ВІДВ.)");var e=document.getElementById("col-obs-w"),t=document.getElementById("bar-obs-w"),n=z.mode===0&&z.obsShape==="box";e&&e.classList.toggle("hidden",!n),t&&t.classList.toggle("hidden",!n),at(!1)}function UM(r){z.obsShape=z.obsShape==="box"?"cyl":"box",r&&(r.textContent=z.obsShape==="box"?"ФОРМА: КВАДРАТ":"ФОРМА: КРУГЛА",r.classList.toggle("amber",z.obsShape==="cyl"));var e=document.getElementById("col-obs-w"),t=document.getElementById("bar-obs-w"),n=z.mode===0&&z.obsShape==="box";e&&e.classList.toggle("hidden",!n),t&&t.classList.toggle("hidden",!n),at(!1)}function Ni(r,e,t){if(e===""){at(!0);return}var n=Math.max(1,Ee("t-d",101.6)),i=Math.max(n/2+1,Ee("t-r",133.35)),a=Math.max(10,Ee("t-cf",95.2)),s=z.mixR?Math.max(n/2+1,Ee("t-r2",i)):i,o=t&&k.units==="in"&&r!=="A"&&r!=="B2B"?parseFloat(e)*25.4:e,l=r==="Z"?parseFloat(o)||0:Ee("t-z",0),c=l>=.5&&z.tee3dMode===1;r==="X"&&(z.b2bMode=!1,t||Xe("t-x",o)),r==="H"&&!t&&Xe("t-h",o),r==="Z"&&!t&&Xe("t-z",o),r==="A"&&!c&&(z.b2bMode=!1,t||Xe("t-a",o)),r==="B2B"&&(z.b2bMode=!0);var d=document.getElementById("btn-tee-b2b");d&&(d.classList.toggle("active",z.b2bMode),d.textContent=z.b2bMode?"S=0 (ВПРИТУЛ)":"З КОТУШКОЮ");var h=Ee("t-h",140),u=Ee("t-z",0),f=Ee("t-x",180),p=Ee("t-a",58),v=u<.5||z.tee3dMode===0?Math.hypot(h,u):h;if(u<.5||z.tee3dMode===0){if(z.b2bMode){var y=a+i;if(v>=y)p=90;else{for(var g=45,m=999999,S=5;S<=90;S+=.1){var w=S*Math.PI/180,T=a*Math.sin(w)+i*(1-Math.cos(w));Math.abs(T-v)<m&&(m=Math.abs(T-v),g=S)}p=g}Xe("t-a",p.toFixed(1))}else if(r==="X"){for(var b=45,R=999999,D=10;D<=90;D+=.2){var B=D*Math.PI/180,H=i*Math.tan(B/2),$=(v-i*(1-Math.cos(B)))/Math.sin(B)-a;if($>=-.5){var G=(a+Math.max(0,$)+H)*Math.cos(B)+H;Math.abs(G-f)<R&&(R=Math.abs(G-f),b=D)}}p=b,Xe("t-a",p.toFixed(1))}var P=p*Math.PI/180,I=i*Math.tan(P/2),N=z.b2bMode?0:Math.max(0,(v-i*(1-Math.cos(P)))/Math.sin(P)-a),C=(a+N+I)*Math.cos(P)+I;r!=="X"&&Xe("t-x",Math.round(C));var X=document.getElementById("lbl-t-x");X&&(X.textContent=Math.round(r==="X"?f:C));var j=document.getElementById("sl-t-x");j&&document.activeElement!==j&&r!=="X"&&(j.value=Math.round(C))}else{if(z.b2bMode){var q=K0(a,h,u,i,s),Q=q.ok?q:q.best;Q&&(f=Math.round(Q.X),p=Q.ang1,Xe("t-x",f),Xe("t-a",p.toFixed(1)))}var K=document.getElementById("lbl-t-x");K&&(K.textContent=Math.round(f));var de=document.getElementById("sl-t-x");de&&document.activeElement!==de&&(de.value=Math.round(f))}var fe=document.getElementById("lbl-t-h");fe&&(fe.textContent=Math.round(h));var W=document.getElementById("sl-t-h");W&&document.activeElement!==W&&r==="H"&&(W.value=Math.round(h));var ue=document.getElementById("lbl-t-z");ue&&(ue.textContent=Math.round(u));var pe=document.getElementById("sl-t-z");pe&&document.activeElement!==pe&&r==="Z"&&(pe.value=Math.round(u));var ye=document.getElementById("slider-val-lbl");ye&&(ye.textContent="α: "+parseFloat(p).toFixed(1)+"°");var ge=document.getElementById("t-slider");ge&&document.activeElement!==ge&&(ge.value=p),hc(),at(!0)}function vr(r,e,t){if(e===""){at(!0);return}var n=Math.max(1,Ee("t-d",108)),i=Math.max(n/2+1,Ee("t-r",142.5)),a=z.mixR?Math.max(n/2+1,Ee("t-r2",i)):i,s=t&&k.units==="in"&&r!=="A"&&r!=="B2B"?parseFloat(e)*25.4:e;r==="X"&&(z.b2bMode=!1,t||Xe("t-x",s)),r==="H"&&!t&&Xe("t-h",s),r==="A"&&(z.b2bMode=!1,t||Xe("t-a",s)),r==="B2B"&&(z.b2bMode=!0);var o=document.getElementById("btn-b2b-mode");o&&(o.classList.toggle("active",z.b2bMode),o.textContent=z.b2bMode?"S=0 (ВПРИТУЛ)":"З КОТУШКОЮ");var l=Ee("t-h",250),c=Ee("t-a",45),d=Ee("t-x",285),h=Math.max(10,l-n);if(z.b2bMode){var u=1-h/(i+a);c=u<0?90:Math.acos(Math.min(.995,Math.max(0,u)))*180/Math.PI,c=Math.min(90,Math.max(5,c)),Xe("t-a",c.toFixed(1));var f=c*Math.PI/180,p=i*Math.tan(f/2),v=a*Math.tan(f/2),y=p+(p+v)*Math.cos(f)+v;Xe("t-x",Math.round(y));var g=document.getElementById("lbl-t-x");g&&(g.textContent=Math.round(y));var m=document.getElementById("sl-t-x");m&&document.activeElement!==m&&(m.value=Math.round(y));var S=document.getElementById("lbl-t-h");S&&(S.textContent=Math.round(l));var w=document.getElementById("sl-t-h");w&&document.activeElement!==w&&(w.value=Math.round(l))}else if(r==="X"||r==="H"){for(var T=45,b=999999,R=5;R<=90;R+=.1){var D=R*Math.PI/180,B=i*Math.tan(D/2),H=a*Math.tan(D/2),$=(h-(B+H)*Math.sin(D))/Math.sin(D);if($>=-.5){var G=B+(B+Math.max(0,$)+H)*Math.cos(D)+H;Math.abs(G-d)<b&&(b=Math.abs(G-d),T=R)}}c=T,Xe("t-a",c.toFixed(1));var P=document.getElementById("lbl-t-x");P&&(P.textContent=Math.round(d));var I=document.getElementById("sl-t-x");I&&document.activeElement!==I&&(I.value=Math.round(d));var N=document.getElementById("lbl-t-h");N&&(N.textContent=Math.round(l));var C=document.getElementById("sl-t-h");C&&document.activeElement!==C&&(C.value=Math.round(l))}else{var X=c*Math.PI/180,j=i*Math.tan(X/2),q=a*Math.tan(X/2),Q=Math.max(0,(h-(j+q)*Math.sin(X))/Math.sin(X)),K=j+(j+Q+q)*Math.cos(X)+q;Xe("t-x",Math.round(K));var de=document.getElementById("lbl-t-x");de&&(de.textContent=Math.round(K));var fe=document.getElementById("sl-t-x");fe&&document.activeElement!==fe&&(fe.value=Math.round(K))}var W=document.getElementById("slider-val-lbl");W&&(W.textContent="α: "+parseFloat(c).toFixed(1)+"°");var ue=document.getElementById("t-slider");ue&&document.activeElement!==ue&&(ue.value=c),hc(),at(!0)}function xr(r,e,t){if(e===""){at(!0);return}var n=Math.max(1,Ee("t-d",73.03)),i=Math.max(n/2+1,Ee("t-r",95.25)),a=z.mixR?Math.max(n/2+1,Ee("t-r2",i)):i,s=t&&k.units==="in"&&r!=="A"&&r!=="B2B"?parseFloat(e)*25.4:e;if(r==="X"&&(z.b2bMode=!1,t||Xe("t-x",s)),r==="Y"&&!t&&Xe("t-y",s),r==="Z"){t||Xe("t-z",s);var o=parseFloat(s)||0;z.cube90Mode=o>.5;var l=document.getElementById("btn-90roll-cube");l&&(l.classList.toggle("active",z.cube90Mode),l.textContent=z.cube90Mode?"КУБ: В ГАБАРИТ":"ПО ОСЯХ X-Y")}r==="A"&&(z.b2bMode=!1,t||Xe("t-a",s)),r==="B2B"&&(z.b2bMode=!0);var c=document.getElementById("btn-90roll-b2b");c&&(c.classList.toggle("active",z.b2bMode),c.textContent=z.b2bMode?"S=0 (ВПРИТУЛ)":"З КОТУШКОЮ");var d=Ee("t-x",123),h=Ee("t-y",140),u=Ee("t-z",0),f=Ee("t-a",60);if(z.b2bMode){if(h>=i+a)f=90;else{for(var p=45,v=999999,y=5;y<=90;y+=.1){var g=y*Math.PI/180,m=a*Math.tan(g/2),S=(i+m)*Math.sin(g);Math.abs(S-h)<v&&(v=Math.abs(S-h),p=y)}f=p}var w=f*Math.PI/180,T=a*Math.tan(w/2);d=(i+T)*Math.cos(w)+T,Xe("t-a",f.toFixed(1)),Xe("t-x",d.toFixed(1))}else if(r==="A"){var b=f*Math.PI/180,R=a*Math.tan(b/2),D=h/Math.sin(b);d=D*Math.cos(b)+R,Xe("t-x",d.toFixed(1))}else if(r!=="Z"){var B=2*a-h,H=-2*d,$=h,G=.5;if(Math.abs(B)<.001)G=h/(2*d);else{var P=H*H-4*B*$;if(P>=0){var I=(-H-Math.sqrt(P))/(2*B),N=(-H+Math.sqrt(P))/(2*B);I>.02&&I<=1.05?G=I:N>.02&&N<=1.05&&(G=N)}}f=Math.min(90,Math.max(5,2*Math.atan(G)*180/Math.PI)),Xe("t-a",f.toFixed(1))}var C=document.getElementById("lbl-t-x");C&&(C.textContent=Math.round(d));var X=document.getElementById("sl-t-x");X&&document.activeElement!==X&&r!=="X"&&(X.value=Math.round(d));var j=document.getElementById("lbl-t-y");j&&(j.textContent=Math.round(h));var q=document.getElementById("sl-t-y");q&&document.activeElement!==q&&r==="Y"&&(q.value=Math.round(h));var Q=document.getElementById("lbl-t-z");Q&&(Q.textContent=Math.round(u));var K=document.getElementById("sl-t-z");K&&document.activeElement!==K&&r==="Z"&&(K.value=Math.round(u));var de=document.getElementById("slider-val-lbl");de&&(de.textContent="α: "+parseFloat(f).toFixed(1)+"°");var fe=document.getElementById("t-slider");fe&&document.activeElement!==fe&&(fe.value=f),hc(),at(!0)}function $M(r,e,t){if(e===""){at(!0);return}var n=Math.max(1,Ee("t-d",48.3)),i=Math.max(n/2+1,Ee("t-r",152.4)),a=t&&k.units==="in"&&r!=="A"?parseFloat(e)*25.4:e;r==="X"&&!t&&Xe("t-x",a),r==="Y"&&!t&&Xe("t-y",a),r==="Z"&&!t&&Xe("t-z",a),r==="A"&&!t&&Xe("t-a",a);var s=Ee("t-x",350),o=Ee("t-y",350),l=Ee("t-z",0),c=Ee("t-a",45),d=Math.sqrt(o*o+l*l),h=k.activeTool==="b-90"?180:165;if(r==="A"){if(c=Math.min(h,Math.max(5,c)),Xe("t-a",c),k.activeTool==="b-90"&&c>95)s=Math.round(i+Math.max(0,d-2*i)*.25);else{var u=c*Math.PI/180;s=Math.abs(c-90)<.2?0:Math.abs(d/Math.tan(u))}Xe("t-x",Math.round(s));var f=document.getElementById("lbl-t-x");f&&(f.textContent=Math.round(s));var p=document.getElementById("sl-t-x");p&&document.activeElement!==p&&(p.value=Math.round(s))}else k.activeTool!=="b-90"&&(r==="X"||r==="Y"||r==="Z")&&d>.5&&s>1&&(c=Math.atan2(d,s)*180/Math.PI,c=Math.min(h,Math.max(5,c)),Xe("t-a",c.toFixed(1)));if(r==="X"){var v=document.getElementById("lbl-t-x");v&&(v.textContent=Math.round(s));var y=document.getElementById("sl-t-x");y&&document.activeElement!==y&&(y.value=Math.round(s))}if(r==="Y"){var g=document.getElementById("lbl-t-y");g&&(g.textContent=Math.round(o));var m=document.getElementById("sl-t-y");m&&document.activeElement!==m&&(m.value=Math.round(o))}if(r==="Z"){var S=document.getElementById("lbl-t-z");S&&(S.textContent=Math.round(l));var w=document.getElementById("sl-t-z");w&&document.activeElement!==w&&(w.value=Math.round(l))}var T=document.getElementById("slider-val-lbl");T&&(T.textContent="α: "+parseFloat(c).toFixed(1)+"°");var b=document.getElementById("t-slider");b&&document.activeElement!==b&&(b.value=c),at(!0)}function Ue(r,e,t,n,i,a,s){var o=n==="len"?k.units==="in"?"in":"mm":n||"",l=n==="len"&&k.units==="in"?(parseFloat(t)/25.4).toFixed(2):t;return`
        <div class="cad-field ">
            <label for="${r}">${e}</label>
            <div class="cad-inp-wrap">
                <input id="${r}" type="number" class="cad-inp" value="${l}" onfocus="onFieldFocus('${i}','${r}')" oninput="${a}">
                ${o?`<span class="cad-unit" data-unit-kind="${n}">${o}</span>`:""}
            </div>
        </div>`}function oi(r,e,t){var n=tg(r,e),i=e?"Труба / Матриця":k.standard==="ASME"?"Труба NPS / Ø":"Труба DN / Ø";return`
        <div class="cad-field">
            <label for="t-pipe-sel">${i}</label>
            <div class="cad-pipe-row">
                <select id="t-pipe-sel" class="cad-select" onfocus="onPipeFocus()" onchange="onPipeSelectChange(this.value)">${n}</select>
                <button class="cad-db-mini" onclick="openDbFromTool('${t||(e?"benders":"long")}')">База</button>
            </div>
        </div>`}function VM(r){var e=document.getElementById("tool-controls"),t=document.getElementById("tool-options-drawer");if(!(!e||!t)){var n=`<button id="btn-mat-cycle" class="btn-3d" onclick="setPipeMat()">${M.matList[M.curMatIdx].name}</button>`,i='<button class="btn-3d" onclick="cycleWeldGap(this)">ЗАЗОР: 0мм</button>',a='<button class="btn-3d db" onclick="openDbFromTool()">БАЗА</button>',s=`<button class="btn-3d active" onclick="toolState.numPipes=toolState.numPipes%10+1; this.textContent='ТРУБ: '+toolState.numPipes; runToolMath(true)">ТРУБ: 1</button>`,o='<button class="btn-3d" onclick="toggleMixRadius(this)">R1 = R2</button>';if(r==="w-stype"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-x","Довжина X",285,"len","X","onWeldOffsetSlider('X', this.value, true)")}
                ${Ue("t-h","Висота H",250,"len","H","onWeldOffsetSlider('H', this.value, true)")}
            </div>
            ${Ue("t-a","Кут відводу α",60,"°","A","onWeldOffsetSlider('A', this.value, true)")}
            ${oi(108,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="108" onfocus="onPipeFocus()" oninput="onWeldOffsetSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',60))"></div>
                <div class="ctrl-col"><label>Радіус R1</label><input id="t-r" type="number" class="inp-3d" value="142.5" onfocus="onPipeFocus()" oninput="onWeldOffsetSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',60))"></div>
                <button id="btn-b2b-mode" class="btn-3d active" onclick="toggleB2BMode(this)">S=0 (ВПРИТУЛ)</button>
            </div>
            <div class="ctrl-row">
                ${o}${i}${s}
                <div class="ctrl-col" style="max-width:62px"><label>Крок P</label><input id="t-p" type="number" class="inp-3d" value="150" oninput="runToolMath(true)"></div>
            </div>
            <div id="row-mix-r2" class="ctrl-row hidden">
                <div class="ctrl-col"><label>Радіус R2 (Відвід 2)</label><input id="t-r2" type="number" class="inp-3d" value="95.0" oninput="onWeldOffsetSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',60))"></div>
                <button class="btn-3d amber" onclick="openDbFromTool('short','r2')">R2 ДЛЯ ТРУБИ</button>
            </div>
            <div class="slider-bar" id="bar-sl-a">
                <span class="slider-lbl"><span id="slider-val-lbl">α: 60.0°</span><span id="auto-a-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="t-slider" type="range" class="live-slider" min="10" max="90" step="0.5" value="60" oninput="onWeldOffsetSlider('A', this.value)">
                <button class="chip-btn" onclick="onWeldOffsetSlider('B2B', 0)">S=0</button>
                <button class="chip-btn" onclick="onWeldOffsetSlider('A', 45)">45°</button>
                <button class="chip-btn" onclick="onWeldOffsetSlider('A', 90)">90°</button>
            </div>
            <div class="slider-bar" id="bar-sl-x">
                <span class="slider-lbl">X: <b id="lbl-t-x">285</b><span id="auto-x-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="sl-t-x" type="range" class="live-slider" min="80" max="2500" step="10" value="285" oninput="onWeldOffsetSlider('X', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">H(Y): <b id="lbl-t-h">250</b></span>
                <input id="sl-t-h" type="range" class="live-slider" min="80" max="2500" step="10" value="250" oninput="onWeldOffsetSlider('H', this.value)">
            </div>`;return}if(r==="w-90roll"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-x","Довжина X",123,"len","X","on90RollSlider('X', this.value, true)")}
                ${Ue("t-y","Висота Y",140,"len","Y","on90RollSlider('Y', this.value, true)")}
            </div>
            <div class="cad-field-row">
                ${Ue("t-z","Куб Z (3D)",0,"len","Z","on90RollSlider('Z', this.value, true)")}
                ${Ue("t-a","Кут α",65,"°","A","on90RollSlider('A', this.value, true)")}
            </div>
            ${oi(73.03,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="73.03" onfocus="onPipeFocus()" oninput="on90RollSlider(toolState.b2bMode?'B2B':'XY', 0)"></div>
                <div class="ctrl-col"><label>Радіус R1 (90°)</label><input id="t-r" type="number" class="inp-3d" value="95.25" onfocus="onPipeFocus()" oninput="on90RollSlider(toolState.b2bMode?'B2B':'XY', 0)"></div>
                <button id="btn-90roll-cube" class="btn-3d" onclick="toggle90CubeMode(this)">ПО ОСЯХ X-Y</button>
            </div>
            <div class="ctrl-row">
                <button id="btn-90roll-b2b" class="btn-3d active" onclick="toggleB2BMode(this)">S=0 (ВПРИТУЛ)</button>
                ${o}${i}
            </div>
            <div id="row-mix-r2" class="ctrl-row hidden">
                <div class="ctrl-col"><label>Радіус R2 (Підрізаний)</label><input id="t-r2" type="number" class="inp-3d" value="95.25" oninput="on90RollSlider(toolState.b2bMode?'B2B':'XY', 0)"></div>
                <button class="btn-3d amber" onclick="openDbFromTool('short','r2')">R2 ДЛЯ ТРУБИ</button>
            </div>
            <div class="slider-bar" id="bar-sl-a">
                <span class="slider-lbl"><span id="slider-val-lbl">α: 65.0°</span><span id="auto-a-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="t-slider" type="range" class="live-slider" min="10" max="90" step="0.5" value="65.0" oninput="on90RollSlider('A', this.value)">
                <button class="chip-btn" onclick="on90RollSlider('B2B', 0)">S=0</button>
                <button class="chip-btn" onclick="on90RollSlider('A', 45)">45°</button>
                <button class="chip-btn" onclick="on90RollSlider('A', 90)">90°</button>
            </div>
            <div class="slider-bar" id="bar-sl-x">
                <span class="slider-lbl">X: <b id="lbl-t-x">123</b><span id="auto-x-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="sl-t-x" type="range" class="live-slider" min="30" max="2000" step="5" value="123" oninput="on90RollSlider('X', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Y: <b id="lbl-t-y">140</b></span>
                <input id="sl-t-y" type="range" class="live-slider" min="30" max="2000" step="5" value="140" oninput="on90RollSlider('Y', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Z: <b id="lbl-t-z">0</b></span>
                <input id="sl-t-z" type="range" class="live-slider" min="0" max="1500" step="5" value="0" oninput="on90RollSlider('Z', this.value)">
            </div>`;return}if(r==="w-roll"||r==="b-box"){var l=r==="w-roll";e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-a","Довж. A(X)",700,"len","A","syncDimSlider('t-a', this.value, true)")}
                ${Ue("t-b","Вис. B(Y)",500,"len","B","syncDimSlider('t-b', this.value, true)")}
            </div>
            <div class="cad-field-row">
                ${Ue("t-c","Шир. C(Z)",350,"len","C","syncDimSlider('t-c', this.value, true)")}
                ${l?Ue("t-p","Крок P",150,"len","P","runToolMath(true)"):Ue("t-tail","Хвіст L1",100,"len","A","runToolMath(true)")}
            </div>
            ${oi(l?108:48.3,!l,l?"long":"benders")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="${l?108:48.3}" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col"><label>${l?"Радіус R1":"Матриця R"}</label><input id="t-r" type="number" class="inp-3d" value="${l?142.5:152.4}" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <button id="btn-cube-in" class="btn-3d" onclick="cycleInDir(this)">ВХІД: +X</button>
                <button id="btn-cube-out" class="btn-3d" onclick="cycleExitDir(this)">ВИХІД: +Y</button>
            </div>
            <div class="ctrl-row">
                ${l?o:n}
                ${l?i:'<div class="ctrl-col" style="max-width:62px"><label>Крок P</label><input id="t-p" type="number" class="inp-3d" value="120" oninput="runToolMath(true)"></div>'}
                ${s}
            </div>
            ${l?`<div id="row-mix-r2" class="ctrl-row hidden">
                <div class="ctrl-col"><label>Радіус R2 (Відвід 2)</label><input id="t-r2" type="number" class="inp-3d" value="95.0" oninput="runToolMath(true)"></div>
                <button class="btn-3d amber" onclick="openDbFromTool('short','r2')">R2 ДЛЯ ТРУБИ</button>
            </div>`:""}
            <div class="slider-bar">
                <span class="slider-lbl">A(X): <b id="lbl-t-a">700</b></span>
                <input id="sl-t-a" type="range" class="live-slider" min="100" max="4000" step="10" value="700" oninput="syncDimSlider('t-a', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">B(Y): <b id="lbl-t-b">500</b></span>
                <input id="sl-t-b" type="range" class="live-slider" min="100" max="4000" step="10" value="500" oninput="syncDimSlider('t-b', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">C(Z): <b id="lbl-t-c">350</b></span>
                <input id="sl-t-c" type="range" class="live-slider" min="0" max="4000" step="10" value="350" oninput="syncDimSlider('t-c', this.value)">
            </div>`;return}if(r==="w-tee"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-x","Довжина X",180,"len","X","onTeeSlider('X', this.value, true)")}
                ${Ue("t-h","Висота H",140,"len","H","onTeeSlider('H', this.value, true)")}
            </div>
            <div class="cad-field-row">
                ${Ue("t-z","Зміщ. Z",0,"len","Z","onTeeSlider('Z', this.value, true)")}
                ${Ue("t-a","Кут α",58,"°","A","onTeeSlider('A', this.value, true)")}
            </div>
            ${oi(101.6,!1,"tees")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="101.6" onfocus="onPipeFocus()" oninput="onTeeSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',58))"></div>
                <div class="ctrl-col"><label>Радіус R1</label><input id="t-r" type="number" class="inp-3d" value="133.35" onfocus="onPipeFocus()" oninput="onTeeSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',58))"></div>
                <div class="ctrl-col"><label>Трійник C-F</label><input id="t-cf" type="number" class="inp-3d" value="95.2" onfocus="onFieldFocus('CF','t-cf')" oninput="onTeeSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',58))"></div>
            </div>
            <div class="ctrl-row">
                <button id="btn-tee-3dmode" class="btn-3d" onclick="toggleTee3DMode(this)">ТРІЙНИК ПОВОРОТ (1 ВІДВ.)</button>
                <button id="btn-tee-b2b" class="btn-3d active" onclick="toggleB2BMode(this)">S=0 (ВПРИТУЛ)</button>
            </div>
            <div class="ctrl-row">
                ${o}${i}
                <button class="btn-3d db" onclick="openDbFromTool('tees')">БАЗА ТРІЙНИКІВ</button>
            </div>
            <div id="row-mix-r2" class="ctrl-row hidden">
                <div class="ctrl-col"><label>Радіус R2 (Верхній)</label><input id="t-r2" type="number" class="inp-3d" value="133.35" oninput="onTeeSlider(toolState.b2bMode?'B2B':'A', vVal('t-a',58))"></div>
                <button class="btn-3d amber" onclick="openDbFromTool('short','r2')">R2 ДЛЯ ТРУБИ</button>
            </div>
            <div class="slider-bar" id="bar-sl-a">
                <span class="slider-lbl"><span id="slider-val-lbl">α: 58.0°</span><span id="auto-a-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="t-slider" type="range" class="live-slider" min="15" max="90" step="0.5" value="58" oninput="onTeeSlider('A', this.value)">
                <button class="chip-btn" onclick="onTeeSlider('B2B', 0)">S=0</button>
                <button class="chip-btn" onclick="onTeeSlider('A', 45)">45°</button>
                <button class="chip-btn" onclick="onTeeSlider('A', 90)">90°</button>
            </div>
            <div class="slider-bar" id="bar-sl-x">
                <span class="slider-lbl">X: <b id="lbl-t-x">180</b><span id="auto-x-tag" class="auto-tag hidden">АВТО S=0</span></span>
                <input id="sl-t-x" type="range" class="live-slider" min="80" max="2000" step="10" value="180" oninput="onTeeSlider('X', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">H(Y): <b id="lbl-t-h">140</b></span>
                <input id="sl-t-h" type="range" class="live-slider" min="80" max="2000" step="10" value="140" oninput="onTeeSlider('H', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Z: <b id="lbl-t-z">0</b></span>
                <input id="sl-t-z" type="range" class="live-slider" min="0" max="1500" step="10" value="0" oninput="onTeeSlider('Z', this.value)">
            </div>`;return}if(r==="w-miter"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-a","Поворот Θ",90,"°","A","onLiveSlider(this.value)")}
                ${Ue("t-wcnt","Швів (1–12)",4,"","WCNT","onMiterWeldsChange(this.value)")}
            </div>
            ${Ue("t-r","Радіус R",304.8,"len","R","syncDimSlider('t-r', this.value, true)")}
            ${oi(219.1,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="219.1" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                ${a}
            </div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: 90.0°</span>
                <input id="t-slider" type="range" class="live-slider" min="15" max="180" step="1" value="90" oninput="onLiveSlider(this.value)">
                <button class="chip-btn" onclick="setPresetAngle(45)">45°</button>
                <button class="chip-btn" onclick="setPresetAngle(90)">90°</button>
                <button class="chip-btn" onclick="setPresetAngle(180)">180°</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Швів: <b id="lbl-t-wcnt">4</b></span>
                <input id="sl-t-wcnt" type="range" class="live-slider" min="1" max="12" step="1" value="4" oninput="onMiterWeldsChange(this.value)">
                <button class="chip-btn" onclick="onMiterWeldsChange(2)">2</button>
                <button class="chip-btn" onclick="onMiterWeldsChange(4)">4</button>
                <button class="chip-btn" onclick="onMiterWeldsChange(6)">6</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">R: <b id="lbl-t-r">305</b></span>
                <input id="sl-t-r" type="range" class="live-slider" min="80" max="1500" step="5" value="305" oninput="syncDimSlider('t-r', this.value)">
            </div>`;return}if(r==="w-obs"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-h","Висота / Ø H",150,"len","H","syncDimSlider('t-h', this.value, true)")}
                <div id="col-obs-w">${Ue("t-w","Ширина W",250,"len","W","syncDimSlider('t-w', this.value, true)")}</div>
            </div>
            <div class="cad-field-row">
                ${Ue("t-clr","Зазор C",20,"len","CLR","runToolMath(true)")}
                ${Ue("t-a","Кут α",45,"°","A","onLiveSlider(this.value)")}
            </div>
            ${oi(88.9,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="88.9" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col"><label>Радіус R</label><input id="t-r" type="number" class="inp-3d" value="114.3" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                ${i}
            </div>
            <div class="ctrl-row">
                <button class="btn-3d active" onclick="toggleObsBridgeType(this)">4-BEND МІСТ (4 ВІДВ.)</button>
                <button class="btn-3d" onclick="toggleObsShape(this)">ФОРМА: КВАДРАТ</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: 45.0°</span>
                <input id="t-slider" type="range" class="live-slider" min="15" max="90" step="0.5" value="45" oninput="onLiveSlider(this.value)">
                <button class="chip-btn" onclick="setPresetAngle(30)">30°</button>
                <button class="chip-btn" onclick="setPresetAngle(45)">45°</button>
                <button class="chip-btn" onclick="setPresetAngle(60)">60°</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">H(Y): <b id="lbl-t-h">150</b></span>
                <input id="sl-t-h" type="range" class="live-slider" min="30" max="1000" step="10" value="150" oninput="syncDimSlider('t-h', this.value)">
            </div>
            <div class="slider-bar" id="bar-obs-w">
                <span class="slider-lbl">W(X): <b id="lbl-t-w">250</b></span>
                <input id="sl-t-w" type="range" class="live-slider" min="50" max="1500" step="10" value="250" oninput="syncDimSlider('t-w', this.value)">
            </div>`;return}if(r==="w-elbow"){e.innerHTML=`
            ${Ue("t-a","Кут різу α",45,"°","A","onLiveSlider(this.value)")}
            ${Ue("t-r","Радіус R",152.4,"len","R","runToolMath(true)")}
            ${oi(114.3,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="114.3" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                ${a}
            </div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: 45.0°</span>
                <input id="t-slider" type="range" class="live-slider" min="5" max="90" step="0.5" value="45" oninput="onLiveSlider(this.value)">
                <button class="chip-btn" onclick="setPresetAngle(30)">30°</button>
                <button class="chip-btn" onclick="setPresetAngle(45)">45°</button>
                <button class="chip-btn" onclick="setPresetAngle(60)">60°</button>
                <button class="chip-btn" onclick="setPresetAngle(90)">90°</button>
            </div>`;return}if(r==="w-saddle"){e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-hd","Магістр. D",159,"len","HD","runToolMath(true)")}
                ${Ue("t-d","Врізна d",108,"len","D","runToolMath(true)")}
            </div>
            ${Ue("t-a","Кут врізки α",90,"°","A","onLiveSlider(this.value)")}
            <div class="cad-pipe-row">
                <button class="cad-db-mini" style="flex:1" onclick="openDbFromTool('long','header')">База D</button>
                <button class="cad-db-mini" style="flex:1" onclick="openDbFromTool('long','branch')">База d</button>
            </div>`,t.innerHTML=`
            <div class="ctrl-row">
                <button class="btn-3d amber" onclick="toggleElbowCard(document.getElementById('btn-elbow-card'))">2D СХЕМА ПИЛИ</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: 90.0°</span>
                <input id="t-slider" type="range" class="live-slider rtl-slider" min="25" max="90" step="0.5" value="90" oninput="onLiveSlider(this.value)">
                <button class="chip-btn" onclick="setPresetAngle(90)">90°</button>
                <button class="chip-btn" onclick="setPresetAngle(60)">60°</button>
                <button class="chip-btn" onclick="setPresetAngle(45)">45°</button>
                <button class="chip-btn" onclick="setPresetAngle(30)">30°</button>
            </div>`;return}if(r==="w-sq90"){e.innerHTML=`
            ${Ue("t-x","Довжина X",600,"len","X","syncDimSlider('t-x', this.value, true)")}
            ${Ue("t-y","Висота Y",400,"len","Y","syncDimSlider('t-y', this.value, true)")}
            ${oi(108,!1,"long")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="108" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col"><label>Радіус R</label><input id="t-r" type="number" class="inp-3d" value="142.5" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                ${i}${a}
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">X: <b id="lbl-t-x">600</b></span>
                <input id="sl-t-x" type="range" class="live-slider" min="150" max="3000" step="10" value="600" oninput="syncDimSlider('t-x', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Y: <b id="lbl-t-y">400</b></span>
                <input id="sl-t-y" type="range" class="live-slider" min="150" max="3000" step="10" value="400" oninput="syncDimSlider('t-y', this.value)">
            </div>`;return}if(r==="b-sbend"||r==="b-90"){var c=r==="b-90"?90:45,d=r==="b-90"?0:350,h=r==="b-90"?180:165;e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-x","Довжина X",d,"len","X","onBendSlider('X', this.value, true)")}
                ${Ue("t-y","Висота Y",350,"len","Y","onBendSlider('Y', this.value, true)")}
            </div>
            <div class="cad-field-row">
                ${Ue("t-z","Ширина Z",0,"len","Z","onBendSlider('Z', this.value, true)")}
                ${Ue("t-a","Кут α",c,"°","A","onBendSlider('A', this.value, true)")}
            </div>
            ${oi(48.3,!0,"benders")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="48.3" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col"><label>Матриця R</label><input id="t-r" type="number" class="inp-3d" value="152.4" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col" style="max-width:62px"><label>Крок P</label><input id="t-p" type="number" class="inp-3d" value="120" oninput="runToolMath(true)"></div>
            </div>
            <div class="ctrl-row">${s}${n}${a}</div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: ${c}.0°</span>
                <input id="t-slider" type="range" class="live-slider" min="10" max="${h}" step="0.5" value="${c}" oninput="onBendSlider('A', this.value)">
                <button class="chip-btn" onclick="onBendSlider('A', 45)">45°</button>
                <button class="chip-btn" onclick="onBendSlider('A', 90)">90°</button>
                ${r==="b-90"?`<button class="chip-btn" onclick="onBendSlider('A', 180)">180°</button>`:`<button class="chip-btn" onclick="onBendSlider('A', 135)">135°</button>`}
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">X: <b id="lbl-t-x">${d}</b></span>
                <input id="sl-t-x" type="range" class="live-slider" min="0" max="3500" step="10" value="${d}" oninput="onBendSlider('X', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Y: <b id="lbl-t-y">350</b></span>
                <input id="sl-t-y" type="range" class="live-slider" min="50" max="3500" step="10" value="350" oninput="onBendSlider('Y', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">Z: <b id="lbl-t-z">0</b></span>
                <input id="sl-t-z" type="range" class="live-slider" min="0" max="3500" step="10" value="0" oninput="onBendSlider('Z', this.value)">
            </div>`;return}r==="b-saddle"&&(e.innerHTML=`
            <div class="cad-field-row">
                ${Ue("t-h","Висота H / R",150,"len","H","syncDimSlider('t-h', this.value, true)")}
                ${Ue("t-w","Ширина W",250,"len","W","syncDimSlider('t-w', this.value, true)")}
            </div>
            <div class="cad-field-row">
                ${Ue("t-seg","Зазор / Сегм",15,"len","CLR","runToolMath(true)")}
                ${Ue("t-a","Кут α",30,"°","A","onLiveSlider(this.value)")}
            </div>
            ${oi(42.4,!0,"benders")}`,t.innerHTML=`
            <div class="ctrl-row">
                <div class="ctrl-col"><label>Ø Труби D</label><input id="t-d" type="number" class="inp-3d" value="42.4" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <div class="ctrl-col"><label>Матриця R</label><input id="t-r" type="number" class="inp-3d" value="146.0" onfocus="onPipeFocus()" oninput="runToolMath(true)"></div>
                <button class="btn-3d active" onclick="toolState.mode=(toolState.mode+1)%3; var segInp=document.getElementById('t-seg'); if(segInp)segInp.value=(toolState.mode===2?5:15); this.textContent=['3-BEND СІДЛО','4-BEND МІСТ','СЕГМЕНТНИЙ 90°'][toolState.mode]; runToolMath(false)">3-BEND СІДЛО</button>
            </div>
            <div class="ctrl-row">${n}${a}</div>
            <div class="slider-bar">
                <span class="slider-lbl" id="slider-val-lbl">α: 30.0°</span>
                <input id="t-slider" type="range" class="live-slider" min="10" max="60" step="0.5" value="30" oninput="onLiveSlider(this.value)">
                <button class="chip-btn" onclick="setPresetAngle(22.5)">22.5°</button>
                <button class="chip-btn" onclick="setPresetAngle(30)">30°</button>
                <button class="chip-btn" onclick="setPresetAngle(45)">45°</button>
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">H / R: <b id="lbl-t-h">150</b></span>
                <input id="sl-t-h" type="range" class="live-slider" min="40" max="1200" step="10" value="150" oninput="syncDimSlider('t-h', this.value)">
            </div>
            <div class="slider-bar">
                <span class="slider-lbl">W(X): <b id="lbl-t-w">250</b></span>
                <input id="sl-t-w" type="range" class="live-slider" min="40" max="1500" step="10" value="250" oninput="syncDimSlider('t-w', this.value)">
            </div>`)}}function at(r){if(Do()){yM(),Je(null),hc();var e=k.activeTool,t=Math.max(1,Ee("t-d",48.3)),n=Math.max(t/2+1,Ee("t-r",152.4)),i=z.mixR?Math.max(t/2+1,Ee("t-r2",n)):n,a=z.rootGap*2,s=M.matList[M.curMatIdx]?M.matList[M.curMatIdx].sb:1.5,o={D:t,R1:n,R2:i,gapDeduction:a,sb:s,keepRot:r,vVal:Ee,setInputSafe:Xe};e&&e.indexOf("w-")===0?MM(e,o):wM(e,o),lt.renderContextCard&&lt.renderContextCard()}}lt.runToolMath=at;lt.open3DTool=uc;function WM(r){k.dbMatFilter=r,["all","carbon","stainless","cunifer"].forEach(e=>{var t=document.getElementById("flt-"+e);t&&t.classList.toggle("active",e===r)}),Ku()}function fc(r){k.curDbTab=r,["long","short","5d","tees","benders"].forEach(e=>{var t=document.getElementById("tab-"+e);t&&t.classList.toggle("active",e===r)}),document.getElementById("custom-bender-panel").classList.toggle("hidden",r!=="benders"),Ku()}function Ku(){var r=k.curDbTab||"long",e=(document.getElementById("db-search")?document.getElementById("db-search").value:"").trim().toLowerCase(),t=k.dbMatFilter||"all",n=document.getElementById("db-list-container"),i=r==="tees"?"Виліт C-F":"Радіус R";n.innerHTML=`<div class="db-table-header"><span>DN</span><span>Стандарт / Тип</span><span>Зовн. Ø</span><span>${i}</span></div>`;var a={carbon:"#f59e0b",stainless:"#6366f1",cunifer:"#10b981"};(or[r]||[]).forEach(s=>{if(!(t!=="all"&&s.material!==t)){if(e){var o=("dn"+s.dn+" dn "+s.dn+" "+s.nps+" "+s.diameter+" "+s.radius).toLowerCase();if(o.indexOf(e)===-1)return}var l=document.createElement("div");l.className="db-table-row "+s.material;var c=a[s.material]||"#f59e0b";l.innerHTML=`<span><i class="mat-dot" style="background:${c}"></i>DN ${s.dn}</span><span style="font-size:10px;color:#cbd5e1">${s.nps}</span><span>Ø ${s.diameter}</span><span class="db-val-bold">${s.radius}</span>`,l.onclick=()=>{k.dbCallback&&(k.dbCallback(s,r),lt.popScreen&&lt.popScreen())},n.appendChild(l)}})}function XM(){var r=document.getElementById("cust-name").value.trim()||"CUSTOM",e=parseFloat(document.getElementById("cust-d").value),t=parseFloat(document.getElementById("cust-r").value);if(!(isNaN(e)||isNaN(t)||e<=0||t<=0)){to.unshift({dn:Math.round(e),nps:r,diameter:e,radius:t,material:"stainless"});try{localStorage.setItem("pf_cust_dies",JSON.stringify(to))}catch{}or.benders=to.concat(O0),fc("benders")}}function qM(r){var e=document.getElementById("t-r2");e&&(e.value=r),lt.popScreen&&lt.popScreen(),k.activeTool==="w-stype"?vr(z&&z.b2bMode?"B2B":"A",Ee("t-a",45)):k.activeTool==="w-90roll"?xr(z&&z.b2bMode?"B2B":"XY",0):k.activeTool==="w-tee"?Ni(z&&z.b2bMode?"B2B":"A",Ee("t-a",45)):at(!0)}function YM(r,e){var t=document.getElementById("db-screen-title"),n=document.getElementById("r2-quick-panel"),i=document.getElementById("db-search");if(t&&(t.textContent=e==="r2"?"ПІДБІР ДРУГОГО ВІДВОДУ (R2) ПІД ВАШУ ТРУБУ":"ОБЕРІТЬ ТРУБУ ТА РАДІУС R1"),e==="r2"&&n){var a=Ee("t-d",108),s=us.find(function(h){return Math.abs(h[2]-a)<.25}),o=s?"DN "+s[0]+" ("+s[1]+")":"Ø "+a+" мм",l=s&&s[3]>0?s[3]:+(a*1.5).toFixed(1),c=s&&s[4]>0?s[4]:+(a*1).toFixed(1),d=s&&s[5]>0?s[5]:+(a*2.5).toFixed(1);n.classList.remove("hidden"),n.innerHTML=`
            <div class="r2-quick-title">
                <span>⚡ 1-КЛІК R2 ДЛЯ ТРУБИ Ø ${a} — ${o}:</span>
                <button class="chip-btn" onclick="document.getElementById('db-search').value=''; renderDbTable();">Усі DN</button>
            </div>
            <div class="r2-quick-grid">
                <button class="r2-q-btn" onclick="applyQuickR2(${c})">
                    <span style="font-size:8.5px;color:#94a3b8">2D SHORT (1.0D)</span>
                    <b style="font-size:13px;color:#06b6d4">R = ${c}</b>
                </button>
                <button class="r2-q-btn" onclick="applyQuickR2(${l})">
                    <span style="font-size:8.5px;color:#94a3b8">3D LONG (1.5D)</span>
                    <b style="font-size:13px;color:#10b981">R = ${l}</b>
                </button>
                <button class="r2-q-btn" onclick="applyQuickR2(${d})">
                    <span style="font-size:8.5px;color:#94a3b8">5D ПОЛОГИЙ (2.5D)</span>
                    <b style="font-size:13px;color:#f59e0b">R = ${d}</b>
                </button>
            </div>`,i&&(i.value=String(a))}else n&&n.classList.add("hidden"),i&&(i.value="");k.dbCallback=function(h,u){var f=document.getElementById("t-d"),p=document.getElementById("t-r"),v=document.getElementById("t-r2"),y=document.getElementById("t-cf"),g=document.getElementById("t-hd");e==="header"&&g?g.value=h.diameter:e==="r2"&&v?v.value=h.radius:u==="tees"&&y?(y.value=h.radius,f&&(f.value=h.diameter)):(f&&(f.value=h.diameter),p&&(p.value=h.radius),v&&(!z||!z.mixR)&&(v.value=h.radius)),h.material&&k.submenu==="bending"&&Z0(h.material),ng(),k.activeTool==="w-stype"?vr(z&&z.b2bMode?"B2B":"A",Ee("t-a",45)):k.activeTool==="w-90roll"?xr(z&&z.b2bMode?"B2B":"XY",0):k.activeTool==="w-tee"?Ni(z&&z.b2bMode?"B2B":"A",Ee("t-a",45)):at(!0)},fc(r||(k.submenu==="bending"?"benders":"long")),lt.pushScreen&&lt.pushScreen("screen-database")}const ZM={M:[{size:"M2",od:2,pitch:"0.40",pMm:.4,drill:1.6,roll:1.8,rod:1.92,wrench:"4 мм"},{size:"M2.5",od:2.5,pitch:"0.45",pMm:.45,drill:2.05,roll:2.3,rod:2.42,wrench:"5 мм"},{size:"M3",od:3,pitch:"0.50",pMm:.5,drill:2.5,roll:2.75,rod:2.92,wrench:"5.5 мм"},{size:"M4",od:4,pitch:"0.70",pMm:.7,drill:3.3,roll:3.7,rod:3.9,wrench:"7 мм"},{size:"M5",od:5,pitch:"0.80",pMm:.8,drill:4.2,roll:4.65,rod:4.9,wrench:"8 мм"},{size:"M6",od:6,pitch:"1.00",pMm:1,drill:5,roll:5.55,rod:5.88,wrench:"10 мм"},{size:"M7",od:7,pitch:"1.00",pMm:1,drill:6,roll:6.55,rod:6.88,wrench:"11 мм"},{size:"M8",od:8,pitch:"1.25",pMm:1.25,drill:6.8,roll:7.4,rod:7.85,wrench:"13 мм"},{size:"M10",od:10,pitch:"1.50",pMm:1.5,drill:8.5,roll:9.3,rod:9.82,wrench:"16 / 17 мм"},{size:"M12",od:12,pitch:"1.75",pMm:1.75,drill:10.2,roll:11.2,rod:11.79,wrench:"18 / 19 мм"},{size:"M14",od:14,pitch:"2.00",pMm:2,drill:12,roll:13.1,rod:13.77,wrench:"21 / 22 мм"},{size:"M16",od:16,pitch:"2.00",pMm:2,drill:14,roll:15.1,rod:15.77,wrench:"24 мм"},{size:"M18",od:18,pitch:"2.50",pMm:2.5,drill:15.5,roll:16.85,rod:17.73,wrench:"27 мм"},{size:"M20",od:20,pitch:"2.50",pMm:2.5,drill:17.5,roll:18.85,rod:19.73,wrench:"30 мм"},{size:"M22",od:22,pitch:"2.50",pMm:2.5,drill:19.5,roll:20.85,rod:21.73,wrench:"32 / 34 мм"},{size:"M24",od:24,pitch:"3.00",pMm:3,drill:21,roll:22.65,rod:23.69,wrench:"36 мм"},{size:"M27",od:27,pitch:"3.00",pMm:3,drill:24,roll:25.65,rod:26.69,wrench:"41 мм"},{size:"M30",od:30,pitch:"3.50",pMm:3.5,drill:26.5,roll:28.4,rod:29.65,wrench:"46 мм"},{size:"M33",od:33,pitch:"3.50",pMm:3.5,drill:29.5,roll:31.4,rod:32.65,wrench:"50 мм"},{size:"M36",od:36,pitch:"4.00",pMm:4,drill:32,roll:34.2,rod:35.6,wrench:"55 мм"},{size:"M39",od:39,pitch:"4.00",pMm:4,drill:35,roll:37.2,rod:38.6,wrench:"60 мм"},{size:"M42",od:42,pitch:"4.50",pMm:4.5,drill:37.5,roll:39.95,rod:41.55,wrench:"65 мм"},{size:"M45",od:45,pitch:"4.50",pMm:4.5,drill:40.5,roll:42.95,rod:44.55,wrench:"70 мм"},{size:"M48",od:48,pitch:"5.00",pMm:5,drill:43,roll:45.75,rod:47.5,wrench:"75 мм"},{size:"M52",od:52,pitch:"5.00",pMm:5,drill:47,roll:49.75,rod:51.5,wrench:"80 мм"},{size:"M56",od:56,pitch:"5.50",pMm:5.5,drill:50.5,roll:53.5,rod:55.45,wrench:"85 мм"},{size:"M60",od:60,pitch:"5.50",pMm:5.5,drill:54.5,roll:57.5,rod:59.45,wrench:"90 мм"},{size:"M64",od:64,pitch:"6.00",pMm:6,drill:58,roll:61.3,rod:63.4,wrench:"95 мм"}],MF:[{size:"M4×0.5",od:4,pitch:"0.50",pMm:.5,drill:3.5,roll:3.75,rod:3.92,wrench:"7 мм"},{size:"M5×0.5",od:5,pitch:"0.50",pMm:.5,drill:4.5,roll:4.75,rod:4.92,wrench:"8 мм"},{size:"M6×0.75",od:6,pitch:"0.75",pMm:.75,drill:5.2,roll:5.65,rod:5.9,wrench:"10 мм"},{size:"M8×0.75",od:8,pitch:"0.75",pMm:.75,drill:7.2,roll:7.65,rod:7.9,wrench:"13 мм"},{size:"M8×1.0",od:8,pitch:"1.00",pMm:1,drill:7,roll:7.55,rod:7.88,wrench:"13 мм"},{size:"M10×1.0",od:10,pitch:"1.00",pMm:1,drill:9,roll:9.55,rod:9.88,wrench:"16 / 17 мм"},{size:"M10×1.25",od:10,pitch:"1.25",pMm:1.25,drill:8.8,roll:9.4,rod:9.85,wrench:"16 / 17 мм"},{size:"M12×1.0",od:12,pitch:"1.00",pMm:1,drill:11,roll:11.55,rod:11.88,wrench:"18 / 19 мм"},{size:"M12×1.25",od:12,pitch:"1.25",pMm:1.25,drill:10.8,roll:11.4,rod:11.85,wrench:"18 / 19 мм"},{size:"M12×1.5",od:12,pitch:"1.50",pMm:1.5,drill:10.5,roll:11.3,rod:11.82,wrench:"18 / 19 мм"},{size:"M14×1.25",od:14,pitch:"1.25",pMm:1.25,drill:12.8,roll:13.4,rod:13.85,wrench:"Свічкова 16/21"},{size:"M14×1.5",od:14,pitch:"1.50",pMm:1.5,drill:12.5,roll:13.3,rod:13.82,wrench:"21 / 22 мм"},{size:"M16×1.5",od:16,pitch:"1.50",pMm:1.5,drill:14.5,roll:15.3,rod:15.82,wrench:"24 мм"},{size:"M18×1.5",od:18,pitch:"1.50",pMm:1.5,drill:16.5,roll:17.3,rod:17.82,wrench:"Лямбда 22/27"},{size:"M20×1.5",od:20,pitch:"1.50",pMm:1.5,drill:18.5,roll:19.3,rod:19.82,wrench:"30 мм"},{size:"M20×2.0",od:20,pitch:"2.00",pMm:2,drill:18,roll:19.1,rod:19.77,wrench:"30 мм"},{size:"M22×1.5",od:22,pitch:"1.50",pMm:1.5,drill:20.5,roll:21.3,rod:21.82,wrench:"32 / 34 мм"},{size:"M24×1.5",od:24,pitch:"1.50",pMm:1.5,drill:22.5,roll:23.3,rod:23.82,wrench:"36 мм"},{size:"M24×2.0",od:24,pitch:"2.00",pMm:2,drill:22,roll:23.1,rod:23.77,wrench:"36 мм"},{size:"M27×2.0",od:27,pitch:"2.00",pMm:2,drill:25,roll:26.1,rod:26.77,wrench:"41 мм"},{size:"M30×1.5",od:30,pitch:"1.50",pMm:1.5,drill:28.5,roll:29.3,rod:29.82,wrench:"46 мм"},{size:"M30×2.0",od:30,pitch:"2.00",pMm:2,drill:28,roll:29.1,rod:29.77,wrench:"46 мм"},{size:"M33×2.0",od:33,pitch:"2.00",pMm:2,drill:31,roll:32.1,rod:32.77,wrench:"50 мм"},{size:"M36×2.0",od:36,pitch:"2.00",pMm:2,drill:34,roll:35.1,rod:35.77,wrench:"55 мм"},{size:"M36×3.0",od:36,pitch:"3.00",pMm:3,drill:33,roll:34.65,rod:35.69,wrench:"55 мм"},{size:"M42×3.0",od:42,pitch:"3.00",pMm:3,drill:39,roll:40.65,rod:41.69,wrench:"65 мм"},{size:"M48×3.0",od:48,pitch:"3.00",pMm:3,drill:45,roll:46.65,rod:47.69,wrench:"75 мм"},{size:"M52×3.0",od:52,pitch:"3.00",pMm:3,drill:49,roll:50.65,rod:51.69,wrench:"80 мм"}],G:[{size:'G 1/16"',od:7.72,pitch:"28 TPI",pMm:.907,drill:6.8,roll:7.3,rod:7.62,wrench:"Трубна BSPP 55°"},{size:'G 1/8"',od:9.73,pitch:"28 TPI",pMm:.907,drill:8.8,roll:9.3,rod:9.62,wrench:"Трубна BSPP 55°"},{size:'G 1/4"',od:13.16,pitch:"19 TPI",pMm:1.337,drill:11.8,roll:12.55,rod:13.03,wrench:"Трубна BSPP 55°"},{size:'G 3/8"',od:16.66,pitch:"19 TPI",pMm:1.337,drill:15.25,roll:16.05,rod:16.52,wrench:"Трубна BSPP 55°"},{size:'G 1/2"',od:20.96,pitch:"14 TPI",pMm:1.814,drill:19,roll:20.1,rod:20.8,wrench:"Трубна BSPP 55°"},{size:'G 5/8"',od:22.91,pitch:"14 TPI",pMm:1.814,drill:21,roll:22.05,rod:22.75,wrench:"Трубна BSPP 55°"},{size:'G 3/4"',od:26.44,pitch:"14 TPI",pMm:1.814,drill:24.5,roll:25.6,rod:26.28,wrench:"Трубна BSPP 55°"},{size:'G 7/8"',od:30.2,pitch:"14 TPI",pMm:1.814,drill:28.25,roll:29.35,rod:30.04,wrench:"Трубна BSPP 55°"},{size:'G 1"',od:33.25,pitch:"11 TPI",pMm:2.309,drill:30.75,roll:32.2,rod:33.05,wrench:"Трубна BSPP 55°"},{size:'G 1 1/4"',od:41.91,pitch:"11 TPI",pMm:2.309,drill:39.5,roll:40.85,rod:41.7,wrench:"Трубна BSPP 55°"},{size:'G 1 1/2"',od:47.8,pitch:"11 TPI",pMm:2.309,drill:45.25,roll:46.75,rod:47.6,wrench:"Трубна BSPP 55°"},{size:'G 2"',od:59.61,pitch:"11 TPI",pMm:2.309,drill:57,roll:58.55,rod:59.4,wrench:"Трубна BSPP 55°"},{size:'G 2 1/2"',od:75.18,pitch:"11 TPI",pMm:2.309,drill:72.5,roll:74.1,rod:74.95,wrench:"Трубна BSPP 55°"},{size:'G 3"',od:87.88,pitch:"11 TPI",pMm:2.309,drill:85.5,roll:86.8,rod:87.65,wrench:"Трубна BSPP 55°"},{size:'G 4"',od:113.03,pitch:"11 TPI",pMm:2.309,drill:110.5,roll:111.95,rod:112.8,wrench:"Трубна BSPP 55°"}],RC:[{size:'R 1/8"',od:9.73,pitch:"28 TPI",pMm:.907,drill:8.5,roll:8.6,rod:9.73,wrench:"Конічна BSPT 1:16"},{size:'R 1/4"',od:13.16,pitch:"19 TPI",pMm:1.337,drill:11.4,roll:11.6,rod:13.16,wrench:"Конічна BSPT 1:16"},{size:'R 3/8"',od:16.66,pitch:"19 TPI",pMm:1.337,drill:14.9,roll:15.1,rod:16.66,wrench:"Конічна BSPT 1:16"},{size:'R 1/2"',od:20.96,pitch:"14 TPI",pMm:1.814,drill:18.5,roll:18.7,rod:20.96,wrench:"Конічна BSPT 1:16"},{size:'R 3/4"',od:26.44,pitch:"14 TPI",pMm:1.814,drill:24,roll:24.2,rod:26.44,wrench:"Конічна BSPT 1:16"},{size:'R 1"',od:33.25,pitch:"11 TPI",pMm:2.309,drill:30.2,roll:30.5,rod:33.25,wrench:"Конічна BSPT 1:16"},{size:'R 1 1/4"',od:41.91,pitch:"11 TPI",pMm:2.309,drill:38.9,roll:39.2,rod:41.91,wrench:"Конічна BSPT 1:16"},{size:'R 1 1/2"',od:47.8,pitch:"11 TPI",pMm:2.309,drill:44.8,roll:45,rod:47.8,wrench:"Конічна BSPT 1:16"},{size:'R 2"',od:59.61,pitch:"11 TPI",pMm:2.309,drill:56.5,roll:56.8,rod:59.61,wrench:"Конічна BSPT 1:16"},{size:'R 2 1/2"',od:75.18,pitch:"11 TPI",pMm:2.309,drill:72,roll:72.3,rod:75.18,wrench:"Конічна BSPT 1:16"},{size:'R 3"',od:87.88,pitch:"11 TPI",pMm:2.309,drill:84.8,roll:85.1,rod:87.88,wrench:"Конічна BSPT 1:16"},{size:'R 4"',od:113.03,pitch:"11 TPI",pMm:2.309,drill:109.8,roll:110.2,rod:113.03,wrench:"Конічна BSPT 1:16"}],NPT:[{size:'1/16" NPT',od:7.94,pitch:"27 TPI",pMm:.941,drill:6.3,roll:6.1,rod:7.94,wrench:"Конус ASME 1:16"},{size:'1/8" NPT',od:10.29,pitch:"27 TPI",pMm:.941,drill:8.6,roll:8.4,rod:10.29,wrench:"Конус ASME 1:16"},{size:'1/4" NPT',od:13.72,pitch:"18 TPI",pMm:1.411,drill:11.1,roll:10.9,rod:13.72,wrench:"Конус ASME 1:16"},{size:'3/8" NPT',od:17.15,pitch:"18 TPI",pMm:1.411,drill:14.7,roll:14.3,rod:17.15,wrench:"Конус ASME 1:16"},{size:'1/2" NPT',od:21.34,pitch:"14 TPI",pMm:1.814,drill:18,roll:17.6,rod:21.34,wrench:"Конус ASME 1:16"},{size:'3/4" NPT',od:26.67,pitch:"14 TPI",pMm:1.814,drill:23.4,roll:23,rod:26.67,wrench:"Конус ASME 1:16"},{size:'1" NPT',od:33.4,pitch:"11.5 TPI",pMm:2.209,drill:29.5,roll:29,rod:33.4,wrench:"Конус ASME 1:16"},{size:'1 1/4" NPT',od:42.16,pitch:"11.5 TPI",pMm:2.209,drill:38.1,roll:37.7,rod:42.16,wrench:"Конус ASME 1:16"},{size:'1 1/2" NPT',od:48.26,pitch:"11.5 TPI",pMm:2.209,drill:44,roll:43.6,rod:48.26,wrench:"Конус ASME 1:16"},{size:'2" NPT',od:60.33,pitch:"11.5 TPI",pMm:2.209,drill:56,roll:55.6,rod:60.33,wrench:"Конус ASME 1:16"},{size:'2 1/2" NPT',od:73.03,pitch:"8 TPI",pMm:3.175,drill:67,roll:66.5,rod:73.03,wrench:"Конус ASME 1:16"},{size:'3" NPT',od:88.9,pitch:"8 TPI",pMm:3.175,drill:82.5,roll:82,rod:88.9,wrench:"Конус ASME 1:16"},{size:'4" NPT',od:114.3,pitch:"8 TPI",pMm:3.175,drill:108,roll:107.5,rod:114.3,wrench:"Конус ASME 1:16"}],UNC:[{size:"#4-40 UNC",od:2.84,pitch:"40 TPI",pMm:.635,drill:2.25,roll:2.55,rod:2.78,wrench:'1/4"'},{size:"#6-32 UNC",od:3.51,pitch:"32 TPI",pMm:.794,drill:2.75,roll:3.15,rod:3.42,wrench:'5/16"'},{size:"#8-32 UNC",od:4.17,pitch:"32 TPI",pMm:.794,drill:3.4,roll:3.8,rod:4.08,wrench:'11/32"'},{size:"#10-24 UNC",od:4.83,pitch:"24 TPI",pMm:1.058,drill:3.8,roll:4.35,rod:4.72,wrench:'3/8"'},{size:'1/4"-20 UNC',od:6.35,pitch:"20 TPI",pMm:1.27,drill:5.1,roll:5.75,rod:6.22,wrench:'7/16" (11.1 мм)'},{size:'5/16"-18 UNC',od:7.94,pitch:"18 TPI",pMm:1.411,drill:6.5,roll:7.3,rod:7.8,wrench:'1/2" (12.7 мм)'},{size:'3/8"-16 UNC',od:9.53,pitch:"16 TPI",pMm:1.588,drill:8,roll:8.8,rod:9.37,wrench:'9/16" (14.3 мм)'},{size:'7/16"-14 UNC',od:11.11,pitch:"14 TPI",pMm:1.814,drill:9.4,roll:10.3,rod:10.95,wrench:'5/8" (15.9 мм)'},{size:'1/2"-13 UNC',od:12.7,pitch:"13 TPI",pMm:1.954,drill:10.8,roll:11.8,rod:12.52,wrench:'3/4" (19.0 мм)'},{size:'9/16"-12 UNC',od:14.29,pitch:"12 TPI",pMm:2.117,drill:12.2,roll:13.35,rod:14.1,wrench:'13/16" (20.6 мм)'},{size:'5/8"-11 UNC',od:15.88,pitch:"11 TPI",pMm:2.309,drill:13.5,roll:14.85,rod:15.68,wrench:'15/16" (23.8 мм)'},{size:'3/4"-10 UNC',od:19.05,pitch:"10 TPI",pMm:2.54,drill:16.5,roll:17.9,rod:18.84,wrench:'1 1/8" (28.6 мм)'},{size:'7/8"-9 UNC',od:22.23,pitch:"9 TPI",pMm:2.822,drill:19.5,roll:20.95,rod:22,wrench:'1 5/16" (33.3 мм)'},{size:'1"-8 UNC',od:25.4,pitch:"8 TPI",pMm:3.175,drill:22.25,roll:23.95,rod:25.15,wrench:'1 1/2" (38.1 мм)'},{size:'1 1/8"-7 UNC',od:28.58,pitch:"7 TPI",pMm:3.629,drill:25,roll:26.95,rod:28.3,wrench:'1 11/16" (42.9 мм)'},{size:'1 1/4"-7 UNC',od:31.75,pitch:"7 TPI",pMm:3.629,drill:28.2,roll:30.1,rod:31.48,wrench:'1 7/8" (47.6 мм)'},{size:'1 1/2"-6 UNC',od:38.1,pitch:"6 TPI",pMm:4.233,drill:34,roll:36.2,rod:37.78,wrench:'2 1/4" (57.2 мм)'},{size:'1 3/4"-5 UNC',od:44.45,pitch:"5 TPI",pMm:5.08,drill:39.5,roll:42.15,rod:44.08,wrench:'2 5/8" (66.7 мм)'},{size:'2"-4.5 UNC',od:50.8,pitch:"4.5 TPI",pMm:5.644,drill:45.25,roll:48.25,rod:50.4,wrench:'3" (76.2 мм)'}],UNF:[{size:"#4-48 UNF",od:2.84,pitch:"48 TPI",pMm:.529,drill:2.35,roll:2.6,rod:2.79,wrench:'1/4"'},{size:"#6-40 UNF",od:3.51,pitch:"40 TPI",pMm:.635,drill:2.9,roll:3.22,rod:3.44,wrench:'5/16"'},{size:"#8-36 UNF",od:4.17,pitch:"36 TPI",pMm:.706,drill:3.5,roll:3.85,rod:4.1,wrench:'11/32"'},{size:"#10-32 UNF",od:4.83,pitch:"32 TPI",pMm:.794,drill:4.05,roll:4.47,rod:4.75,wrench:'3/8"'},{size:'1/4"-28 UNF',od:6.35,pitch:"28 TPI",pMm:.907,drill:5.5,roll:5.94,rod:6.26,wrench:'7/16" (11.1 мм)'},{size:'5/16"-24 UNF',od:7.94,pitch:"24 TPI",pMm:1.058,drill:6.9,roll:7.46,rod:7.83,wrench:'1/2" (12.7 мм)'},{size:'3/8"-24 UNF',od:9.53,pitch:"24 TPI",pMm:1.058,drill:8.5,roll:9.05,rod:9.42,wrench:'9/16" (14.3 мм)'},{size:'7/16"-20 UNF',od:11.11,pitch:"20 TPI",pMm:1.27,drill:9.9,roll:10.54,rod:10.98,wrench:'5/8" (15.9 мм)'},{size:'1/2"-20 UNF',od:12.7,pitch:"20 TPI",pMm:1.27,drill:11.5,roll:12.13,rod:12.58,wrench:'3/4" (19.0 мм)'},{size:'9/16"-18 UNF',od:14.29,pitch:"18 TPI",pMm:1.411,drill:12.9,roll:13.65,rod:14.15,wrench:'13/16" (20.6 мм)'},{size:'5/8"-18 UNF',od:15.88,pitch:"18 TPI",pMm:1.411,drill:14.5,roll:15.24,rod:15.73,wrench:'15/16" (23.8 мм)'},{size:'3/4"-16 UNF',od:19.05,pitch:"16 TPI",pMm:1.588,drill:17.5,roll:18.34,rod:18.9,wrench:'1 1/8" (28.6 мм)'},{size:'7/8"-14 UNF',od:22.23,pitch:"14 TPI",pMm:1.814,drill:20.4,roll:21.41,rod:22.06,wrench:'1 5/16" (33.3 мм)'},{size:'1"-12 UNF',od:25.4,pitch:"12 TPI",pMm:2.117,drill:23.25,roll:24.45,rod:25.22,wrench:'1 1/2" (38.1 мм)'},{size:'1 1/4"-12 UNF',od:31.75,pitch:"12 TPI",pMm:2.117,drill:29.5,roll:30.8,rod:31.55,wrench:'1 7/8" (47.6 мм)'},{size:'1 1/2"-12 UNF',od:38.1,pitch:"12 TPI",pMm:2.117,drill:36,roll:37.15,rod:37.9,wrench:'2 1/4" (57.2 мм)'}]};function jM(r,e){k.thStd=r,document.querySelectorAll("#screen-threads-db .std-btn").forEach(t=>t.classList.remove("active")),e.classList.add("active"),pc()}function uu(r){document.getElementById("th-calc-d").value=r.od,document.getElementById("th-calc-p").value=r.pMm,document.getElementById("th-sel-name").textContent=r.size+" ("+r.pitch+")",document.getElementById("th-sel-wrench").textContent=r.wrench||"",document.getElementById("th-res-cut").textContent="Ø "+r.drill.toFixed(2).replace(/\.00$/,".0");var e=k.thStd==="RC"||k.thStd==="NPT"?r.drill:r.drill+.1;document.getElementById("th-res-inox").textContent="Ø "+e.toFixed(2).replace(/\.00$/,".0"),document.getElementById("th-res-roll").textContent="Ø "+r.roll.toFixed(2).replace(/\.00$/,".0"),document.getElementById("th-res-rod").textContent="Ø "+r.rod.toFixed(2)}function JM(){var r=parseFloat(document.getElementById("th-calc-d").value)||10,e=parseFloat(document.getElementById("th-calc-p").value)||1.5;if(!(r<=0||e<=0||e>=r)){var t=r-e,n=r-.9*e,i=r-.45*e,a=r-.12*e;document.getElementById("th-sel-name").textContent=`Власна: Ø ${r} × ${e} мм`,document.getElementById("th-sel-wrench").textContent=`Фаска стержня: ${(e*1.1).toFixed(1)}×45°`,document.getElementById("th-res-cut").textContent="Ø "+t.toFixed(2),document.getElementById("th-res-inox").textContent="Ø "+n.toFixed(2),document.getElementById("th-res-roll").textContent="Ø "+i.toFixed(2),document.getElementById("th-res-rod").textContent="Ø "+a.toFixed(2)}}function pc(){var r=document.getElementById("threads-list-container"),e=(document.getElementById("th-search")?document.getElementById("th-search").value:"").trim().toLowerCase();r.innerHTML='<div class="db-table-header" style="grid-template-columns:1.1fr 0.85fr 1fr 1fr"><span>Різьба</span><span>Крок</span><span>Ø Свердла</span><span>Ø Прутка</span></div>';var t=ZM[k.thStd]||[];t.length>0&&!e&&uu(t[0]),t.forEach(n=>{if(!(e&&(n.size+" "+n.pitch+" "+n.od).toLowerCase().indexOf(e)===-1)){var i=document.createElement("div");i.className="db-table-row",i.style.gridTemplateColumns="1.1fr 0.85fr 1fr 1fr",i.innerHTML=`<span style="font-weight:900;color:#fff">${n.size}</span><span style="font-size:10.5px;color:#94a3b8">${n.pitch}</span><span class="db-val-bold" style="color:#06b6d4">Ø ${n.drill}</span><span class="db-val-bold" style="color:#10b981">Ø ${n.rod}</span>`,i.onclick=function(){r.querySelectorAll(".db-table-row").forEach(a=>a.classList.remove("selected-row")),i.classList.add("selected-row"),uu(n)},r.appendChild(i)}})}var ot={a:"300",b:"400",c:"500",angA:"36.9",angB:"53.1",active:"a",rot:0},Ys,Zs,ar,Rn;function KM(r){ot.active=r,document.querySelectorAll(".tri-cell").forEach(e=>e.classList.remove("active")),document.getElementById("cell-"+r).classList.add("active")}function QM(r){var e=ot.active;if(r==="C")ot.a=ot.b=ot.c=ot.angA=ot.angB="";else if(r==="DEL")ot[e]=ot[e].slice(0,-1);else{if(r==="."&&ot[e].includes("."))return;ot[e]+=r}vs()}function e2(){ot.rot=(ot.rot+1)%4,vs()}function t2(){var r=document.getElementById("tri-visual");if(!r||typeof Yu>"u")return!1;var e=r.clientWidth||300,t=r.clientHeight||140;if(ar)e>0&&t>0&&(Zs.aspect=e/t,Zs.updateProjectionMatrix(),ar.setSize(e,t));else{let a=function(){requestAnimationFrame(a);var s=document.getElementById("screen-triangle");s&&!s.classList.contains("hidden")&&Rn&&ar&&(Rn.rotation.y+=.012,Rn.rotation.x=Math.sin(Date.now()*.0015)*.16,ar.render(Ys,Zs))};var i=a;try{ar=new tt({antialias:!0,alpha:!0})}catch{return!1}r.innerHTML="",Ys=new To,Zs=new qt(38,e/t,.1,1e3),Zs.position.set(0,0,215),ar.setSize(e,t),ar.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.appendChild(ar.domElement),Ys.add(new cc(16777215,988970,1));var n=new is(16777215,1.3);n.position.set(150,200,250),Ys.add(n),Rn=new Yn,Ys.add(Rn),a()}return!0}function vs(){["a","b","c","angA","angB"].forEach(r=>{var e=document.getElementById("val-"+r);e&&(e.textContent=ot[r])}),setTimeout(()=>{if(!t2()||!Rn)return;for(;Rn.children.length>0;){var r=Rn.children[0];ju(r,[]),Rn.remove(r)}var e=parseFloat(ot.a)||300,t=parseFloat(ot.b)||400,n=92/Math.max(e,t),i=Math.max(24,e*n),a=Math.max(24,t*n),s=new x(-a/2,-i/2,0),o=new x(-a/2,i/2,0),l=new x(a/2,-i/2,0);function c(h,u,f){var p=h.distanceTo(u),v=new dn({color:f,metalness:.72,roughness:.22}),y=new Re(new _n(4.2,4.2,p,24),v);y.position.copy(h.clone().lerp(u,.5)),y.quaternion.setFromUnitVectors(new x(0,1,0),u.clone().sub(h).normalize()),Rn.add(y);var g=new Re(new Wl(5.2,16,16),v);g.position.copy(h),Rn.add(g)}c(s,o,1096065),c(s,l,440020),c(o,l,16007006);var d=ot.rot||0;Rn.rotation.z=[0,0,Math.PI,Math.PI][d]},30)}function n2(){var r=parseFloat(ot.a)||0,e=parseFloat(ot.b)||0,t=parseFloat(ot.c)||0,n=parseFloat(ot.angA)||0,i=parseFloat(ot.angB)||0,a=Math.PI/180,s=180/Math.PI;if((r?1:0)+(e?1:0)+(t?1:0)+(n?1:0)+(i?1:0)<2){document.getElementById("tri-ai-text").textContent="⚠ Введіть мінімум 2 значення!";return}r&&e?(t=Math.sqrt(r*r+e*e),n=Math.atan(r/e)*s,i=90-n):r&&t&&t>r?(e=Math.sqrt(t*t-r*r),n=Math.asin(r/t)*s,i=90-n):e&&t&&t>e?(r=Math.sqrt(t*t-e*e),n=Math.acos(e/t)*s,i=90-n):r&&n?(t=r/Math.sin(n*a),e=r/Math.tan(n*a),i=90-n):e&&n?(r=e*Math.tan(n*a),t=e/Math.cos(n*a),i=90-n):t&&n?(r=t*Math.sin(n*a),e=t*Math.cos(n*a),i=90-n):r&&i?(n=90-i,t=r/Math.sin(n*a),e=r/Math.tan(n*a)):e&&i?(n=90-i,r=e*Math.tan(n*a),t=e/Math.cos(n*a)):t&&i&&(n=90-i,r=t*Math.sin(n*a),e=t*Math.cos(n*a)),ot.a=r.toFixed(1),ot.b=e.toFixed(1),ot.c=t.toFixed(1),ot.angA=n.toFixed(1),ot.angB=i.toFixed(1),vs(),document.getElementById("tri-ai-text").textContent=`✅ Гіпотенуза: ${t.toFixed(1)} мм | Кут A: ${n.toFixed(1)}° | Кут B: ${i.toFixed(1)}°`}function mc(r){document.querySelectorAll(".screen").forEach(function(l){l.classList.add("hidden")});var e=document.getElementById(r);e&&e.classList.remove("hidden");var t=document.getElementById("btn-back");t&&t.classList.toggle("hidden",ja.length<=1);var n=document.getElementById("btn-hdr-help");n&&n.classList.toggle("hidden",r!=="screen-3d");var i=document.getElementById("submenu-mode-switch");if(i){var a=r==="screen-submenu"&&(k.submenu==="welding"||k.submenu==="bending");if(i.classList.toggle("hidden",!a),a){var s=document.getElementById("sub-tab-welding"),o=document.getElementById("sub-tab-bending");s&&s.classList.toggle("active",k.submenu==="welding"),o&&o.classList.toggle("active",k.submenu==="bending")}}r==="screen-3d"&&(Do(),requestAnimationFrame(function(){Di(!0)}),setTimeout(function(){Di(!0)},90))}function es(r){ja.push(r),mc(r)}function rg(){ja.length>1&&(ja.pop(),mc(ja[ja.length-1]))}function i2(r){if(!(r!=="welding"&&r!=="bending")){k.submenu=r;var e={welding:{uk:"ЗВАРЮВАННЯ ТРУБ",en:"PIPE WELDING",pl:"SPAWANIE RUR",de:"ROHRSCHWEISSEN",no:"RØRSVEISING"},bending:{uk:"ГНУТТЯ ТРУБ 3D",en:"3D PIPE BENDING",pl:"GIĘCIE RUR 3D",de:"3D ROHRBIEGEN",no:"3D RØRBØYING"}},t=k.lang||"uk",n=document.getElementById("submenu-title");n&&(n.textContent=e[r][t]||e[r].uk);var i=document.getElementById("sub-tab-welding"),a=document.getElementById("sub-tab-bending");i&&i.classList.toggle("active",r==="welding"),a&&a.classList.toggle("active",r==="bending"),Yl(Gl[r],"submenu-grid")}}function ag(r){var e=r==="dark"?"dark":"light";k.theme=e,document.body.classList.remove("theme-light","theme-dark"),document.body.classList.add("theme-"+e);try{localStorage.setItem("pf_theme",e)}catch{}var t=document.getElementById("theme-btn-light"),n=document.getElementById("theme-btn-dark");t&&t.classList.toggle("active",e==="light"),n&&n.classList.toggle("active",e==="dark"),k.activeTool&&!document.getElementById("screen-3d").classList.contains("hidden")&&at(!0)}function r2(r){var e=r==="in"?"in":"mm";if(k.units!==e){var t=e==="in"?1/25.4:25.4;k.units=e;var n=document.getElementById("unit-mm"),i=document.getElementById("unit-in");n&&n.classList.toggle("active",e==="mm"),i&&i.classList.toggle("active",e==="in"),document.querySelectorAll('#tool-controls .cad-unit[data-unit-kind="len"]').forEach(function(s){s.textContent=e});var a=["t-x","t-y","t-z","t-h","t-w","t-b","t-c","t-d","t-r","t-r2","t-cf","t-hd","t-p","t-clr","t-tail"];(k.activeTool==="w-roll"||k.activeTool==="b-box")&&a.push("t-a"),a.forEach(function(s){var o=document.getElementById(s);if(!(!o||o.value==="")){var l=parseFloat(o.value);isNaN(l)||(o.value=e==="in"?(l*t).toFixed(2):Math.round(l*t*10)/10)}}),k.activeTool&&!document.getElementById("screen-3d").classList.contains("hidden")&&at(!0)}}function a2(r){var e=r==="ASME"?"ASME":"EN";k.standard=e;var t=document.getElementById("std-EN"),n=document.getElementById("std-ASME");t&&t.classList.toggle("active",e==="EN"),n&&n.classList.toggle("active",e==="ASME"),ng(),k.activeTool&&!document.getElementById("screen-3d").classList.contains("hidden")&&at(!0)}function s2(r){k.lang=r,["uk","en","pl","de","no"].forEach(function(e){var t=document.getElementById("lang-"+e);t&&t.classList.toggle("active",e===r)}),Qu()}function Qu(){Yl(Gl.main,"main-menu-grid"),k.submenu&&Yl(Gl[k.submenu],"submenu-grid")}function Yl(r,e){var t=document.getElementById(e);if(t){t.innerHTML="";var n=k.lang;r.forEach(function(i){var a=document.createElement("div");a.className="menu-card";var s=n==="uk"?i.uk:i[n]||i.en||i.uk,o="sub"+n.charAt(0).toUpperCase()+n.slice(1),l=n==="uk"?i.subUk:i[o]||i.subEn||i.subUk,c=Fh[i.target]||Fh[i.id]||"";a.innerHTML=`<div class="menu-card-top"><div class="menu-card-icon">${c}</div><span class="menu-card-tag">${i.tag}</span></div><div class="menu-card-body"><div class="menu-card-title">${s}</div><div class="menu-card-sub">${l}</div></div>`,a.onclick=function(){i.act==="sub"?(k.submenu=i.target,document.getElementById("submenu-title").textContent=s,Yl(Gl[i.target],"submenu-grid"),es("screen-submenu")):i.act==="tool"?uc(i.target,s):i.act==="db"?(k.dbCallback=null,document.getElementById("r2-quick-panel").classList.add("hidden"),document.getElementById("db-search").value="",document.getElementById("db-screen-title").textContent="ЄВРОПЕЙСЬКА ТА СВІТОВА БАЗА (DN 10 – DN 1200)",fc("long"),es("screen-database")):i.act==="tri"?(es("screen-triangle"),vs()):i.act==="th"?(pc(),es("screen-threads-db")):i.act==="cfg"&&document.getElementById("modal-settings").classList.remove("hidden")},t.appendChild(a)})}}var Ei="",bn="0";function Dd(r){var e=String(r||"").replace(/\s+/g,"");if(!e||!/^[0-9+\-*/().]+$/.test(e))return NaN;var t=e.match(/\d*\.?\d+|[+\-*/()]/g);if(!t)return NaN;var n=0;function i(){for(var l=a();n<t.length&&(t[n]==="+"||t[n]==="-");){var c=t[n++],d=a();l=c==="+"?l+d:l-d}return l}function a(){for(var l=s();n<t.length&&(t[n]==="*"||t[n]==="/");){var c=t[n++],d=s();l=c==="*"?l*d:d===0?NaN:l/d}return l}function s(){if(t[n]==="+")return n++,s();if(t[n]==="-")return n++,-s();if(t[n]==="("){n++;var l=i();return t[n]===")"&&n++,l}return parseFloat(t[n++])}var o=i();return n===t.length&&isFinite(o)?o:NaN}function Js(){var r=document.getElementById("mc-expr"),e=document.getElementById("mc-val");r&&(r.textContent=Ei),e&&(e.textContent=bn)}function o2(){var r=document.getElementById("modal-mini-calc");r&&r.classList.remove("hidden"),Js()}function l2(r){if(r==="C"){Ei="",bn="0",Js();return}if(r==="sqrt"){var e=Dd(Ei||bn);if(!isNaN(e)&&e>=0){var t=Math.round(Math.sqrt(e)*1e3)/1e3;Ei=String(t),bn=String(t)}else bn="ERR";Js();return}if(r==="="){var n=Dd(Ei);if(isNaN(n))bn="ERR";else{var i=Math.round(n*1e3)/1e3;bn=String(i),Ei=String(i)}Js();return}Ei+=r;var a=Dd(Ei);isNaN(a)?bn=Ei:bn=String(Math.round(a*1e3)/1e3),Js()}function c2(){var r=bn&&bn!=="ERR"?bn:"0";navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(r).catch(function(){})}function d2(){var r=parseFloat(bn);if(!isNaN(r)){var e=k.lastFocusedInputId||"t-x",t=document.getElementById(e)||document.querySelector('#tool-controls input[type="number"]');t&&(t.value=String(Math.round(r*100)/100),t.dispatchEvent(new Event("input",{bubbles:!0})));var n=document.getElementById("modal-mini-calc");n&&n.classList.add("hidden")}}function u2(){["vp-swipe-bar","tool-hud"].forEach(function(n){var i=document.getElementById(n);if(i){var a=0,s=0;i.addEventListener("touchstart",function(o){o.touches.length===1&&(a=o.touches[0].clientX,s=o.touches[0].clientY)},{passive:!0}),i.addEventListener("touchend",function(o){if(!(!o.changedTouches||!o.changedTouches.length)){var l=o.changedTouches[0].clientX-a,c=o.changedTouches[0].clientY-s;Math.abs(l)>48&&Math.abs(l)>Math.abs(c)*1.4&&eg()}},{passive:!0})}});var r=document.getElementById("context-card");if(r){var e=0,t=0;r.addEventListener("touchstart",function(n){n.touches.length===1&&(e=n.touches[0].clientX,t=n.touches[0].clientY)},{passive:!0}),r.addEventListener("touchend",function(n){if(!(!n.changedTouches||!n.changedTouches.length)){var i=n.changedTouches[0].clientX-e,a=n.changedTouches[0].clientY-t;Math.abs(i)>36&&Math.abs(i)>Math.abs(a)*1.3&&k.ctxMode==="result"&&X0(i<0?1:-1)}},{passive:!0})}}lt.showScreen=mc;lt.pushScreen=es;lt.popScreen=rg;lt.updateTriDisplay=vs;lt.renderThreads=pc;Object.assign(window,{appState:k,toolState:z,cad:M,showScreen:mc,pushScreen:es,popScreen:rg,switchSubmenuMode:i2,setTheme:ag,setUnits:r2,setStandard:a2,setLang:s2,renderCurrentMenu:Qu,open3DTool:uc,setDbMatFilter:WM,switchDbTab:fc,renderDbTable:Ku,addCustomBender:XM,applyQuickR2:qM,openDbFromTool:YM,setThreadStd:jM,selectThreadRow:uu,calcCustomThread:JM,renderThreads:pc,selectTriInput:KM,triKey:QM,rotateTriangle:e2,updateTriDisplay:vs,calcTri:n2,setPipeMat:Z0,toggleCallouts:vM,toggleElbowCard:xM,toggleCamProjection:pM,toggleXrayMode:hM,setCameraView:mM,autoFrameCamera:rn,explainHudCard:oM,renderContextCard:gr,setContextSlide:aM,stepContextSlide:X0,vVal:Ee,runToolMath:at,onLiveSlider:ig,setPresetAngle:RM,syncDimSlider:IM,onMiterWeldsChange:DM,cycleWeldGap:FM,toggleMixRadius:NM,toggleB2BMode:BM,toggleTee3DMode:zM,toggle90CubeMode:kM,cycleInDir:HM,cycleExitDir:GM,toggleObsBridgeType:OM,toggleObsShape:UM,onTeeSlider:Ni,onWeldOffsetSlider:vr,on90RollSlider:xr,onBendSlider:$M,onFieldFocus:SM,onPipeFocus:EM,onPipeSelectChange:PM,showContextFormulas:TM,triggerCalculateBtn:AM,resetToolInputs:LM,toggleOptionsDrawer:Ju,toggleFullscreen3D:eg,openMiniCalc:o2,mcPress:l2,copyMiniCalc:c2,insertMiniCalc:d2});function Vf(){window.__appBooted||(window.__appBooted=!0,ag(k.theme||"light"),Qu(),u2(),Do())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Vf):Vf();
