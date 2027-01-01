/* Walking_Xcom_v1 app: styles, markup and code, loaded by the thin HTML shell. */
(function(){
const css=":root{\n color-scheme:dark;\n --cyan:#86eaff;--ice:#dcf8ff;--white:#f2fcff;\n --rule:rgba(119,210,234,.45);--glass:rgba(5,31,45,.79);\n --left:max(5vw,env(safe-area-inset-left));--bottom:max(4.6vh,env(safe-area-inset-bottom));\n --width:clamp(278px,26vw,480px);--center:64.5%;\n --display:BarlowLocal,'Arial Narrow',sans-serif;\n --body:InterLocal,-apple-system,system-ui,sans-serif;\n --shot:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none;background:#05171e}\nbody{position:relative;height:100dvh;isolation:isolate;font:14px var(--body);color:var(--white);user-select:none;-webkit-user-select:none}\nbutton,a{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.6em;appearance:none;-webkit-appearance:none;font:700 18px/1.05 var(--display);text-transform:uppercase;letter-spacing:.045em;border:none;text-decoration:none;padding:0;touch-action:manipulation;background:none;color:var(--ice)}\nsvg{width:1.15em;height:1.15em;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\nbutton:focus-visible,canvas:focus-visible,a:focus-visible{outline:2px solid #fff;outline-offset:-3px}\n[hidden]{display:none!important}\n.studio,.veil,#stage,#photo,#model{position:absolute;inset:0}\n.studio{\n z-index:-2;background:#06202d 50% 50% /cover no-repeat;\n filter:saturate(.83) brightness(.91) blur(2.1px);transform:scale(1.016)\n}\n.studio:after{\n content:'';position:absolute;inset:0;\n background:linear-gradient(90deg,rgba(0,9,18,.71),rgba(1,20,28,.32) 27%,transparent 60%),\n radial-gradient(ellipse 37% 65% at 62% 40%,#69a8ad55,transparent),linear-gradient(180deg,#00101b44,transparent 40%,#00111e7a 98%)\n}\n#stage{left:calc(2 * var(--center) - 100%);overflow:hidden}\n#model{width:100%;height:100%;cursor:grab;touch-action:none;display:block}\n#model:active{cursor:grabbing}\n#photo{display:none;object-fit:contain;height:100%;width:auto;max-width:none;top:0;left:50%;transform:translateX(-50%);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent 100%);pointer-events:none}\n.veil{pointer-events:none;background:linear-gradient(0deg,rgba(1,11,19,.9),rgba(2,19,30,.47) 10%,transparent 22%),radial-gradient(ellipse 86% 98% at 58% 46%,transparent 49%,#000e1ba1 93%)}\n#console{\n position:absolute;left:var(--left);top:46%;transform:translateY(-50%);width:var(--width);\n filter:drop-shadow(0 7px 21px #0006)\n}\n.id{position:relative;display:flex;flex-direction:column;justify-content:center;padding:0 0 clamp(17px,2.3vh,31px);color:var(--white)}\n.eyebrow{\n display:flex;align-items:center;gap:12px;\n color:var(--cyan);font:700 clamp(11px,.9vw,17px)/1 var(--body);text-transform:uppercase;letter-spacing:.19em;\n text-shadow:0 0 10px #3bd9f358\n}\n.eyebrow:before{content:'';height:1.12em;width:1.75em;transform:skew(-25deg);background:linear-gradient(90deg,currentColor 24%,transparent 24% 38%,currentColor 38% 62%,transparent 62% 76%,currentColor 76%);}\n.eyebrow:after{content:'';height:1px;background:linear-gradient(90deg,#75d2eeaa,#00badd00);flex:1}\nh1{\n margin:.07em 0 .04em -.025em;font:700 clamp(56px,5.5vw,105px)/1 var(--display);\n letter-spacing:-.015em;text-transform:uppercase;text-shadow:0 0 18px #93deff3d\n}\nh1 span{color:var(--cyan)}\n.switch,.angles{\n display:flex;align-items:stretch;isolation:isolate;\n background:linear-gradient(130deg,#477c89,#609dafb8);\n gap:1px;padding:1px;clip-path:var(--shot);\n}\n.switch button,.angles button{\n position:relative;flex:1;min-height:clamp(45px,5.35vh,67px);font-size:clamp(16px,1.36vw,26px);color:#aad6e0;\n background:linear-gradient(180deg,#062431f5,#071a25f7);white-space:nowrap;\n}\n.switch button:last-child,.angles button:last-child{clip-path:var(--shot)}\n.switch button.on,.angles button.on{\n color:#031d28;background:linear-gradient(180deg,#c9f8fc 0,#86edff 47%,#60cddd);\n box-shadow:inset 0 1px 0 white, inset 0 -3px 0 #2797ad;\n}\n.switch svg,.angles svg{width:1.05em;height:1.05em;stroke-width:1.8}\n#options{\n margin-top:clamp(17px,3vh,42px);border-top:1px solid #8cdff1aa;\n background:repeating-linear-gradient(transparent 0 3px,#85c6e009 3px 4px),linear-gradient(90deg,#051f2de6,#0a3140cd 68%,#072838c4);\n position:relative;\n}\n#options:before,#options:after{\n content:'';pointer-events:none;position:absolute;width:28px;height:2px;background:var(--cyan);left:0;top:-1px;box-shadow:0 0 10px #65f6ff78\n}\n#options:after{top:auto;bottom:0;right:0;left:auto}\n#options button{\n display:flex;width:100%;justify-content:flex-start;gap:1em;position:relative;\n font-size:clamp(18px,1.58vw,32px);height:clamp(54px,7.25vh,87px);\n padding:0 6%;border-bottom:1px solid var(--rule);font-weight:700;color:#c4dae2;\n}\n#options button.on{color:var(--white)}\n#options svg{opacity:.77}\n#options button.on svg{color:var(--cyan);opacity:1;filter:drop-shadow(0 0 4px #48e7ff51)}\n.ind{display:block;flex:none;position:relative;width:.93em;height:.93em;border:1px solid #86c4ce9e;margin-left:auto}\n.on .ind{border-color:#8bf0fd}\n.on .ind:after{content:'';position:absolute;inset:20%;background:var(--cyan);box-shadow:0 0 9px #25dfffa3}\n#flight{position:absolute;bottom:var(--bottom);left:var(--center);transform:translateX(-50%);display:flex;align-items:center;flex-direction:column;gap:1.55vh}\n.angles{width:clamp(340px,29vw,560px)}\n.angles button{font-size:clamp(15px,1.2vw,23px);min-height:clamp(42px,4.75vh,60px);gap:.36em}\n#hint,.stillmsg{\n display:flex;align-items:center;gap:12px;justify-content:center;white-space:nowrap;\n color:var(--ice);font:700 clamp(10px,.8vw,16px)/1.15 var(--body);text-transform:uppercase;letter-spacing:.16em;text-shadow:0 2px 4px #00111c,0 1px 8px #00111c;\n}\n#hint svg{width:2.2em;color:#a3ebff}\n#bearing,.stillmsg{position:absolute;bottom:var(--bottom);height:clamp(42px,4.75vh,60px)}\n\n\n#bearing{right:max(4vw,env(safe-area-inset-right));display:flex;align-items:center;gap:1em;color:var(--cyan);font:700 16px/1 var(--display);letter-spacing:.08em}\n#dial{position:relative;width:34px;height:34px;border:1px solid #85d7ea97;border-radius:50%;background:radial-gradient(circle, #bbedff 1px,transparent 2px)}\n#dial:before{content:'';position:absolute;top:-4px;left:12px;border:4px solid transparent;border-top:9px solid var(--cyan)}\n#dial:after{content:'';position:absolute;left:15px;bottom:0;width:2px;height:4px;background:var(--cyan)}\n.still #photo{display:block}\n.still #model,.still #flight,.still #options,.still #bearing,.still:not(.ready) .switch,.stillmsg{display:none}\n.still .stillmsg{display:flex;left:var(--center);transform:translateX(-50%);text-align:center}\n@media(hover:hover){\n .switch button:not(.on):hover,.angles button:not(.on):hover,#options button:hover{background-color:#1c586f;color:white;box-shadow:inset 3px 0 var(--cyan),inset 0 0 60px #39c6ec33}\n \n}\n@media(min-aspect-ratio:1/1) and (max-width:1100px) {\n :root{--left:4vw;--width:28vw;--center:65.5%;--bottom:3.4vh}\n .angles{width:31vw}\n h1{font-size:6.1vw}\n .eyebrow{font-size:clamp(9px,1.15vw,12px)}\n .switch button,.angles button{font-size:clamp(12px,1.65vw,17px)}\n #options button{font-size:clamp(15px,1.95vw,21px);gap:.76em}\n #bearing{right:2vw;gap:6px;font-size:13px}\n #dial{transform-origin:50% 50%}\n}\n@media(min-aspect-ratio:1/1) and (max-height:565px){\n :root{--left:max(3.8vw,env(safe-area-inset-left));--width:26vw;--bottom:max(3.8vh,env(safe-area-inset-bottom))}\n .id{padding-bottom:4vh}\n h1{font-size:min(12.6vh,5.65vw);margin-top:4px}\n .eyebrow{font-size:clamp(8px,1.07vw,11px);letter-spacing:.13em;gap:7px}\n #console{top:45%}\n #options{margin-top:4vh}\n #options button{height:clamp(34px,10.8vh,52px);font-size:clamp(13px,3.6vh,19px)}\n .switch button,.angles button{min-height:clamp(32px,9.5vh,45px);font-size:clamp(13px,3.55vh,17px)}\n #hint{font-size:9px;height:auto}\n #bearing{height:36px;right:max(2vw,env(safe-area-inset-right))}\n #flight{gap:1.5vh}\n}\n@media(min-aspect-ratio:1/1) and (max-width:760px){\n .angles{width:37vw}#bearing,.switch svg,#hint{display:none}\n  .eyebrow{font-size:8px}\n}\n@media(max-aspect-ratio:1/1){\n :root{--center:50%;--pad:clamp(14px,4.65vw,34px);--top:calc(env(safe-area-inset-top) + 15px);--bottom:calc(env(safe-area-inset-bottom) + 14px);--row:clamp(44px,5.6vh,57px);--foot:calc(var(--row) * 2 + var(--bottom) + 8px);--head:clamp(54px,7.1vh,78px);--shot:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)}\n .studio{background-position:71% 40%;filter:saturate(.97) brightness(.94) blur(1.6px)}\n .studio:after{background:linear-gradient(180deg,rgba(0,12,19,.81) 0,rgba(0,15,23,.22) 22%,#1e888514 60%,#051723e6)}\n .veil{background:linear-gradient(0deg,#04141e,rgba(1,17,27,.92) calc(var(--foot) - 6px),transparent calc(var(--foot) + 88px))}\n #stage{inset:calc(var(--top) + var(--head)) 0 calc(var(--foot) - 28px);mask-image:linear-gradient(0deg,transparent,black 8%,black 97%,transparent)}\n #console{position:static;transform:none;filter:none;width:auto}\n header{position:absolute;top:var(--top);left:var(--pad);right:var(--pad);display:flex;gap:16px;align-items:center;justify-content:space-between;height:var(--head);border-bottom:1px solid var(--rule);padding-bottom:9px}\n h1{font-size:clamp(28px,min(8.5vw,4.02vh),52px);margin:3px 0 0}\n .id{padding:0;flex-shrink:0}\n .eyebrow{font-size:clamp(8px,min(2.25vw,1.3vh),13px);gap:7px;letter-spacing:.15em}\n .eyebrow:after{display:none}\n .switch{width:clamp(142px,42vw,248px);flex-shrink:0}\n .switch button{font-size:clamp(14px,3.55vw,20px);min-height:clamp(36px,4.8vh,48px);gap:.44em}\n .switch button:first-child{flex:.77}\n #options,#flight{position:absolute;left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);margin:0}\n #options{bottom:calc(var(--bottom) + var(--row) + 8px);display:flex;justify-content:center;align-items:stretch;background:#041d2ac9;border-color:#75cfed6b}\n #options:before,#options:after{width:15px;height:1px}\n #options button{height:var(--row);flex:1;font-size:clamp(14px,3.72vw,19px);padding:0;letter-spacing:.025em;gap:6px;min-width:0;justify-content:center;white-space:nowrap}\n #options button.on{color:var(--cyan)}\n #options button+button:before{content:'';position:absolute;left:0;height:43%;width:1px;background:#456c7a}\n #options svg{width:1.22em;height:1.22em}\n #flight{bottom:var(--bottom);height:var(--row)}\n .angles{width:100%;min-height:100%}\n .angles button{min-width:0;min-height:0;font-size:clamp(15px,4vw,21px);letter-spacing:.035em}\n #hint{position:absolute;bottom:calc(var(--row) * 2 + 20px);font-size:9px;letter-spacing:.15em;gap:9px}\n #bearing,.ind{display:none}\n .still #stage{bottom:calc(var(--bottom) + 3px)}\n .still .veil{background:linear-gradient(0deg,#03141ef0,transparent 15%)}\n .stillmsg{font-size:9px;max-width:92%;white-space:normal}\n #photo{max-width:none;mask-image:linear-gradient(0deg,transparent,#000 14%,#000 98%,transparent)}\n}\n@media(max-aspect-ratio:1/1) and (max-width:350px){\n .switch{width:127px}.switch svg{display:none}\n #options button{font-size:13px;gap:4px}\n #options svg{width:1.1em}\n}\n@media (min-aspect-ratio:1/1){\n #console:has(#near.on) ~ #flight #hint{display:none}\n}\n@media (max-aspect-ratio:1/1){\n #console:has(#near.on) ~ #flight #hint{display:flex}\n}\n\n/* The soldier has an unobstructed column from the rafters to the floor. */\n:root{--center:62%;--left:max(6vw,env(safe-area-inset-left));--width:clamp(285px,26vw,460px)}\n.studio{filter:saturate(.88) brightness(.97) blur(1.35px)}\n.studio:after{background:linear-gradient(90deg,rgba(0,8,15,.7),rgba(1,17,25,.38) 28%,transparent 56%),radial-gradient(ellipse 28% 54% at 61% 38%,#6299a149,transparent),linear-gradient(180deg,#00101b48,transparent 24%,transparent 76%,#00111e43 100%)}\n.veil{background:radial-gradient(ellipse 84% 99% at 57% 43%,transparent 47%,#000e1ba1 94%),linear-gradient(0deg,#00101a88,transparent 7%)}\n@media(min-aspect-ratio:1001/1000){\n #console{top:48%}\n #flight{position:static;transform:none;gap:2.25vh;flex-direction:column-reverse;align-items:stretch;margin-top:clamp(18px,3.4vh,40px)}\n #hint{justify-content:center;color:#c0e7f1;font-size:clamp(10px,.75vw,15px)}\n .angles{width:100%}\n .angles button{font-size:clamp(14px,1.18vw,25px)}\n #options{margin-top:clamp(14px,2.4vh,37px)}\n #options button{height:clamp(45px,6.6vh,84px)}\n .still #console{top:44%}\n #stage{left:calc(2 * var(--center) - 100%)}\n \n #bearing{bottom:max(3vh,env(safe-area-inset-bottom))}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:1100px){\n :root{--left:max(4vw,env(safe-area-inset-left));--width:30.5vw;--center:65%}\n .angles button{font-size:clamp(13px,1.6vw,18px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:600px){\n :root{--bottom:max(2.4vh,env(safe-area-inset-bottom));--width:clamp(194px,30.5vw,335px)}\n #console{top:45%} h1{font-size:min(12.1vh,6vw)}\n .id{padding-bottom:3vh}\n .switch button,.angles button{min-height:clamp(29px,8.7vh,45px);font-size:clamp(13px,3.5vh,18px)}\n #options{margin-top:3vh}\n #options button{height:clamp(33px,10vh,48px);font-size:clamp(14px,4vh,20px)}\n #flight{margin-top:3vh;gap:2.25vh}\n #hint{font-size:8px}\n #bearing{bottom:max(1.4vh,env(safe-area-inset-bottom));height:8vh}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:730px){\n #console{top:44%}\n #flight{gap:4px}\n .angles button{font-size:11px}\n #spin svg{display:none}\n}\n@media(min-aspect-ratio:1001/1000) and (min-width:2200px) and (max-height:1000px){\n .id h1{font-size:8.9vh}\n}\n@media(max-aspect-ratio:1/1){\n :root{--center:50%;--head:clamp(46px,6.8vh,78px);--top:calc(10px + env(safe-area-inset-top));--pad:clamp(12px,4vw,36px);--bottom:calc(11px + env(safe-area-inset-bottom))}\n .studio{background-position:68% 50%;filter:saturate(.92) brightness(1.03) blur(1.1px)}\n .studio:after{background:linear-gradient(180deg,rgba(0,12,19,.88) 0,rgba(0,15,23,.20) 17%,#1e888509 64%,#03101a36)}\n #stage{inset:calc(var(--top) + var(--head)) 0 calc(var(--foot) + 5px);mask-image:linear-gradient(0deg,transparent,black 3%,black 98%,transparent)}\n .veil{background:linear-gradient(0deg,#04141e,rgba(1,17,27,.91) calc(var(--foot) - 9px),transparent calc(var(--foot) + 52px)),linear-gradient(90deg,#00101c41,transparent 30%,transparent 70%,#00101c41)}\n #hint{bottom:calc(var(--row) * 2 + 13px);font-size:8px}\n #flight{gap:0}\n #options,#flight{width:min(100% - 2 * var(--pad),510px)}\n .still #stage{bottom:calc(var(--bottom) + 2px)}\n #photo{max-width:none}\n #options button.on{box-shadow:inset 0 -2px #7ae1fa75}\n}\n@media(max-aspect-ratio:1/1) and (max-height:675px){\n #hint{display:none!important}\n #stage{bottom:calc(var(--foot) - 3px)}\n}\n#standby{display:none}\n.still:not(.ready) #photo{display:none}\n.still:not(.ready) #standby{display:block;position:absolute;top:0;height:100%;width:auto;left:50%;transform:translateX(-50%);pointer-events:none}\n.still:not(.ready) .stillmsg{height:20px;bottom:1.25vh}\n@media (max-aspect-ratio:1/1) {\n .still:not(.ready) #stage{bottom:calc(var(--bottom) + 21px)}\n .still:not(.ready) .veil{background:linear-gradient(0deg,#05131c9c,transparent 4%)}\n}\n\n/* Motion controls share the camera panel, with one compact row on phones. */\n.still #playback{display:none}\n#playback{margin-top:clamp(15px,2.65vh,38px)}\n#motion{width:100%;padding:1px}\n#motion button{font-size:clamp(15px,1.28vw,24px);min-width:0;min-height:clamp(46px,5.75vh,70px);gap:.37em}\n#motion svg{width:1.23em;height:1.23em;stroke-width:1.9}\n#motion #pause{flex:0 0 15%;color:var(--cyan)}\n#motion #pause:disabled{cursor:default;color:#497482;box-shadow:none}\n#motion #pause svg{width:1em;height:1em}\n#motion #pause:not(:disabled):active{color:#031d28;background:var(--cyan)}\n#playback #options{margin-top:1.1vh}\n@media(min-aspect-ratio:1001/1000) and (max-width:1000px){\n #motion button{font-size:clamp(13px,1.63vw,16px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:790px){\n #motion button[data-clip] svg{display:none}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:600px){\n #playback{margin-top:2.75vh}\n #motion button{min-height:clamp(32px,9.3vh,48px);font-size:clamp(13px,3.42vh,17px)}\n #console{top:45%}\n #flight{margin-top:2.7vh}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:350px){\n #console{top:44%}\n #hint{display:none}\n #playback,#flight{margin-top:2vh}\n #console .id{padding-bottom:2vh}\n}\n@media(max-aspect-ratio:1/1){\n #playback{position:absolute;bottom:calc(var(--bottom) + var(--row) + 8px);height:var(--row);left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);display:flex;align-items:stretch;gap:7px;margin:0}\n #playback #options{position:relative;left:auto;bottom:auto;width:auto;flex:0 0 25%;transform:none;margin:0}\n #playback #options button{height:auto;font-size:clamp(13px,3.65vw,18px);gap:.35em}\n #motion{flex:1;min-width:0}\n #motion button{min-height:0;font-size:clamp(14px,3.9vw,20px);gap:.25em;letter-spacing:.025em}\n #motion #pause{flex:0 0 max(42px,15%)}\n #motion button[data-clip] svg{width:1.13em;height:1.13em}\n #hint{bottom:calc(var(--row) * 2 + 15px)}\n}\n@media(max-aspect-ratio:1/1) and (max-width:380px){\n #motion button[data-clip] svg{display:none}\n #playback #options svg{display:none}\n}\n/* Each item is independent. Narrow screens show one set of options at a time. */\n#kit{margin-top:clamp(10px,1.85vh,25px);padding:3px 9px;background:linear-gradient(115deg,#061f2eeb,#062733e0);border-top:1px solid #73c7de9e;border-bottom:1px solid #75c7dc75}\n#slots{display:none}\n.gearRow{height:clamp(42px,5.9vh,72px);display:grid;grid-template-columns:21.5% 1fr;align-items:center}\n.gearRow+.gearRow{border-top:1px solid #599bab4f}\n.gearRow strong{font:700 clamp(12px,1.03vw,18px) var(--display);color:#9ac7d3;text-transform:uppercase;letter-spacing:.09em;padding-left:5px}\n.picks{display:flex;gap:3px;height:calc(100% - 10px)}\n.picks button,#slots button{min-width:0;flex:1;letter-spacing:.025em;font-size:clamp(14px,1.07vw,20px);color:#c0e0e9;position:relative;white-space:nowrap}\n.picks button{border:1px solid transparent}\n.picks button.on{background:#1d6379a6;color:#beeffa;border:1px solid #76dbf1;box-shadow:inset 0 -2px #74d9ef}\n.picks button:hover:not(.on),#slots button:not(.on):hover{background:#32748555;color:white}\n.picks button[data-swatch]::before{content:\"\";display:inline-block;width:.6em;height:.6em;border:1px solid #ffffff66;border-radius:50%;background:var(--swatch)}\n.picks button[data-swatch]{gap:.38em}\n.still #kit,.still #notice{display:none}\n#notice{font:700 11px var(--body);text-transform:uppercase;letter-spacing:.1em;position:absolute;top:3.4vh;left:var(--center);transform:translateX(-50%);color:var(--ice);background:#051e2bec;border-left:2px solid var(--cyan);padding:9px 15px;box-shadow:0 4px 20px #0004;pointer-events:none;text-align:center}\n\n@media(min-aspect-ratio:1001/1000){\n :root{--width:clamp(322px,28.4vw,510px);--left:max(4.6vw,env(safe-area-inset-left));--center:63.5%}\n #playback{margin-top:clamp(10px,2vh,25px)}\n #flight{margin-top:clamp(10px,2vh,25px);gap:1.55vh}\n #playback #options button{height:clamp(38px,5.8vh,68px)}\n #console{top:46%}\n #console .id{padding-bottom:1.9vh}\n #console h1{font-size:min(8.25vh,5vw)}\n #bearing{bottom:max(1.8vh,env(safe-area-inset-bottom))}\n #kit{position:relative}\n #kit:before{position:absolute;content:'';width:20px;height:2px;background:var(--cyan);left:0;top:-1px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:1150px){\n :root{--left:max(3vw,env(safe-area-inset-left));--center:66.8%;--width:clamp(270px,33vw,344px)}\n .picks button{font-size:clamp(12px,1.4vw,15px)}\n .gearRow strong{font-size:12px;padding-left:0}\n #kit{padding:2px 5px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:700px){\n .gearRow{height:5.8vh}\n #motion button,.switch button,.angles button{min-height:6.5vh}\n #playback #options button{height:6vh}\n .picks{height:calc(100% - 6px)}\n #bearing{bottom:1vh;height:6.7vh}\n #console h1{font-size:7.9vh}\n}\n@media(max-aspect-ratio:1/1),(max-height:520px),(max-width:816px){\n #slots{display:flex;gap:1px;padding-bottom:4px}\n #slots button{color:#adcfda}\n #slots button.on{color:#8febff;box-shadow:inset 0 -2px #76dbee;background:linear-gradient(0deg,#24748b66,transparent)}\n .gearRow strong{display:none}\n .gearRow+.gearRow{border-top:0}\n .gearRow{display:none}\n .gearRow.current{display:block;height:auto}\n .picks{height:100%}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:520px), (min-aspect-ratio:1001/1000) and (max-width:816px){\n :root{--width:clamp(209px,32vw,333px)}\n #kit{padding:1px 3px 3px;margin-top:2vh}\n #slots{height:clamp(30px,8.7vh,42px)}\n #slots button{font-size:clamp(11px,1.61vw,15px);letter-spacing:.01em}\n .picks{height:clamp(28px,7.6vh,40px)}\n .picks button{font-size:clamp(12px,1.83vw,16px)}\n #flight{margin-top:2vh}\n #console h1{font-size:min(10.2vh,5vw)}\n #console{top:46.5%}\n .switch button,.angles button,#motion button{min-height:clamp(28px,8.45vh,48px)}\n #playback #options button{height:clamp(26px,8vh,38px)}\n #options button{font-size:14px}\n #hint{display:none}\n \n #dial{width:25px;height:25px}\n #dial:before{left:8px}#dial:after{left:11px}\n}\n@media(max-aspect-ratio:1/1){\n :root{--menu:clamp(84px,10.6dvh,112px)}\n #kit{position:absolute;left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);bottom:calc(var(--foot) + 8px);height:var(--menu);padding:0 4px 4px;margin:0}\n #slots{height:52%}\n .gearRow.current{height:48%}\n .picks button,#slots button{font-size:clamp(14px,3.96vw,20px)}\n #stage{bottom:calc(var(--foot) + 12px + var(--menu))}\n #hint{display:none!important}\n #notice{top:calc(var(--top) + var(--head) + 6px);padding:6px 9px;font-size:9px}\n .still #stage{bottom:calc(var(--bottom) + 2px)}\n #motion button[data-clip] svg{display:none}\n .still .stillmsg{display:none}\n .still:not(.ready) .stillmsg{display:flex}\n}\n\n/* Keep the character switch in the wardrobe, including the compact tab bar. */\n#slots button:disabled{opacity:.45;cursor:default;pointer-events:none}\n@media(max-aspect-ratio:1/1){\n #slots button{font-size:clamp(12px,3.72vw,20px);letter-spacing:.015em}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #slots button{font-size:clamp(10px,1.5vw,13px)}\n}\n#kit.man [data-name=shirt] button[data-choice=\"3\"]{order:-1}\n#kit.man [data-name=pants] button[data-choice=\"0\"]{order:-2}\n#kit.man [data-name=pants] button[data-choice=\"3\"]{order:-1}\n#kit.man [data-name=pants] button:nth-child(3){flex:1.3}\n#kit.man [data-name=shirt] button[data-choice=\"3\"]{flex:1.19}\n#kit.man [data-name=pants] button[data-swatch]{flex:1.16;gap:.29em}\n@media(min-aspect-ratio:1001/1000){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks{gap:1px}\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:clamp(11px,.99vw,17px);letter-spacing:0;gap:.25em}\n}\n@media(max-aspect-ratio:1/1) and (max-width:360px){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:13px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:clamp(10px,1.46vw,12px)}\n}\n/* Freckles are a separate toggle within the two matching head options. */\n.picks.hasDetail{gap:2px}\n.hasDetail [data-choice=\"1\"]{flex:.7}\n.hasDetail [data-choice=\"2\"]{flex:1.16}\n.picks #freckles{flex:1.42;gap:.34em;border-color:#71bdce73;border-radius:4px;margin-left:3px}\n#freckles::before{content:\"\";width:.55em;height:.55em;border:1px solid #8fbfcc;border-radius:2px}\n#freckles.on::before{background:#94eeff;border-color:#94eeff;box-shadow:inset 0 0 0 1px #145465}\n@media(min-aspect-ratio:1001/1000){\n .picks.hasDetail button{font-size:clamp(11px,.96vw,17px);letter-spacing:0}\n}\n@media(max-aspect-ratio:1/1) and (max-width:360px){\n .picks.hasDetail button{font-size:13px}\n}\n/* One pose at a time, with all ten options within reach of the playback row. */\n@media(min-aspect-ratio:1001/1000){#playback{position:relative}}\n#playback{z-index:3}\n#motion :is(#nextPose,#priorPose){flex:0 0 clamp(38px,16%,65px);color:var(--cyan)}\n#motion #posePicker{flex:1;gap:.47em;letter-spacing:.015em;line-height:1}\n#posePicker span{display:block}\n#posePicker small{display:block;color:#17546a;font:700 clamp(8px,.64vw,11px)/1.05 var(--body);letter-spacing:.15em;margin-bottom:2px}\n#motion #posePicker svg{height:.95em;width:.95em;stroke-width:2.4}\n@media(max-aspect-ratio:1/1) and (max-width:355px){\n #playback #motion #posePicker{font-size:12px;gap:.15em}\n #motion :is(#priorPose,#nextPose,#pause){flex-basis:35px}\n}\n#posePicker[aria-expanded=\"true\"] svg{transform:rotate(180deg)}\n#poseList{position:absolute;bottom:calc(100% + 6px);left:0;right:0;padding:5px;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:3px;\n background:linear-gradient(148deg,#092f40,#041b27);border:1px solid #68b6ca;box-shadow:0 10px 28px #0008,0 -4px 25px #0005;max-height:58dvh;overflow:auto;overscroll-behavior:contain}\n#poseList button{height:clamp(32px,min(5.7vh,4.2vw),58px);font-size:clamp(14px,1.15vw,20px);letter-spacing:.035em;color:#c8e8ef;background:#15405490;border:1px solid transparent}\n#poseList button:hover,#poseList button:focus-visible{background:#21566c;color:white}\n#poseList button.on{border-color:#7be2f9;background:#226b80;color:#d8f9ff;box-shadow:inset 0 -2px #79dbec}\n@media(max-aspect-ratio:1/1){\n #poseList button{height:clamp(39px,5.7dvh,52px);font-size:clamp(15px,4.1vw,20px)}\n #motion #posePicker{font-size:clamp(14px,4vw,20px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:520px){\n #posePicker small{display:none}\n #poseList{gap:2px;padding:3px;max-height:52dvh}\n #poseList button{height:clamp(26px,9.2vh,41px);font-size:clamp(12px,3.8vh,15px)}\n #motion :is(#priorPose,#nextPose,#pause){flex-basis:16.5%}\n #motion #posePicker{font-size:clamp(12px,1.7vw,14px)}\n}\n/* Longer clothing lists share the original compact row layout. */\n#kit [data-name=body] [data-choice=\"1\"]{flex:1.48}\n#kit [data-name=body] [data-choice=\"2\"]{flex:1.62}\n#kit [data-name=body] .picks button{letter-spacing:0;padding-inline:1px}\n#kit [data-name=shoes] [data-choice=\"0\"]{flex:1.44}\n#kit [data-name=pants] button[data-choice=\"2\"]{flex:1.43}\n#kit [data-name=body] .picks,#kit [data-name=pants] .picks,#kit [data-name=shoes] .picks{gap:1px}\n#kit.man [data-name=pants] .picks button{font-size:clamp(11px,.93vw,17px);gap:.19em;letter-spacing:0;padding-inline:1px}\n#kit.man [data-name=pants] button[data-swatch]{flex:1.12}\n@media(max-aspect-ratio:1/1){\n #kit.man [data-name=pants] .picks button{font-size:clamp(11px,3.47vw,16px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit [data-name=body] .picks button,#kit [data-name=shoes] .picks button{font-size:clamp(11px,1.7vw,13px)}\n #kit.man [data-name=pants] .picks button{font-size:clamp(10px,1.54vw,12px)}\n}\n#kit [data-name=jacket] .picks{gap:1px}\n#kit [data-name=jacket] button{letter-spacing:0}\n#kit [data-name=jacket] button[data-choice=\"2\"]{flex:1.22}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit [data-name=jacket] button{font-size:clamp(10px,1.62vw,12px)}\n}\n/* A dedicated glove slot is available on the two male rigs. */\n#kit.man #slots [data-slot=body],#kit.man #slots [data-slot=head]{flex:.88}\n#kit.man #slots [data-slot=jacket],#kit.man #slots [data-slot=gloves]{flex:1.14}\n@media(max-aspect-ratio:1/1){\n #kit.man #slots button{font-size:clamp(11px,3.42vw,19px);letter-spacing:0}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit.man #slots button{font-size:clamp(9px,1.46vw,12px);letter-spacing:0;padding-inline:0}\n}\n@media(min-aspect-ratio:1001/1000) and (min-width:817px) and (min-height:521px){\n #kit.man .gearRow{height:clamp(30px,5.15vh,65px)}\n}";
const markup="<div class=\"studio\"></div>\n<main id=\"stage\">\n <img draggable=\"false\" id=\"photo\" alt=\"Soldier 01 portrait\">\n <img id=\"standby\" alt=\"Soldier 01 in a strapless white top and white shorts\"><canvas id=\"model\" tabindex=\"0\" aria-label=\"Full-body 3D model of Soldier 01. Drag to turn or use arrow keys. Space pauses or resumes animation.\">View this model in a browser with WebGL enabled.</canvas>\n</main>\n<div class=\"veil\"></div>\n<section id=\"console\" aria-label=\"Soldier view\">\n<header>\n <div class=\"id\"><div class=\"eyebrow\">Civilian militia</div><h1>Soldier <span>01</span></h1></div>\n <div class=\"switch\" role=\"group\" aria-label=\"Display\">\n  <button id=\"three\" aria-pressed=\"true\" class=\"on\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 2 22 7.5v9L12 22 2 16.5v-9ZM12 22v-9L2 7.5M12 13l10-5.5\"/></svg>3D</button>\n  <button id=\"art\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"12\" cy=\"9.5\" r=\"3\"/><path d=\"M6.5 20c0-7 11-7 11 0\"/></svg>Portrait</button>\n </div>\n</header>\n<div id=\"kit\" aria-label=\"Customize soldier\"><div id=\"slots\" role=\"group\" aria-label=\"Category\"></div></div>\n<div id=\"playback\">\n <div id=\"motion\" class=\"angles\" role=\"group\" aria-label=\"Pose controls\">\n  <button id=\"priorPose\" aria-label=\"Previous pose\" title=\"Previous pose\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n  <button id=\"posePicker\" aria-expanded=\"false\" aria-controls=\"poseList\" class=\"on\" title=\"Choose pose\">\n   <span><small>Pose</small><span id=\"poseLabel\" aria-live=\"polite\">Stand</span></span>\n   <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 15l7-7 7 7\"/></svg>\n  </button>\n  <button id=\"nextPose\" aria-label=\"Next pose\" title=\"Next pose\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n  <button id=\"pause\" aria-label=\"Pause animation\" title=\"Pause animation\" disabled>\n   <svg id=\"freeze\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path stroke-width=\"4\" d=\"M8 5v14M16 5v14\"/></svg>\n   <svg hidden id=\"resume\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 4v16l13-8Z\" fill=\"currentColor\"/></svg>\n   <svg hidden id=\"replay\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 4v6h6M4 10a8.2 8.2 0 1 1 .7 6\" stroke-width=\"2.4\"/></svg>\n  </button>\n </div>\n <div id=\"poseList\" hidden role=\"group\" aria-label=\"Select pose\">\n  <button data-clip=\"\" title=\"Original standing pose\">Stand</button>\n  <button data-clip=\"idle\">Idle</button>\n  <button data-clip=\"walk\">Walk</button>\n  <button data-clip=\"run\">Run</button>\n  <button data-clip=\"crouch\">Crouch</button>\n  <button data-clip=\"crouchWalk\">Crouch Walk</button>\n  <button data-clip=\"aim\">Aim</button>\n  <button data-clip=\"shoot\">Shoot</button>\n  <button data-clip=\"reload\">Reload</button>\n  <button data-clip=\"death\">Death</button>\n </div>\n<div id=\"options\" role=\"group\" aria-label=\"Appearance\">\n <button id=\"near\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"7.5\"/><path d=\"M16 16l6 6M7 10.5h7M10.5 7v7\"/></svg>Close-up<i class=\"ind\"></i></button>\n</div>\n</div>\n<div id=\"flight\">\n <div id=\"hint\"><svg viewBox=\"0 0 31 14\"><path d=\"M30 7H2m6-6L2 7l6 6\"/></svg><span>Drag to rotate</span><svg viewBox=\"0 0 31 14\"><path d=\"M1 7h28m-6-6 6 6-6 6\"/></svg></div>\n <div class=\"angles\" role=\"group\" aria-label=\"Model angle\">\n <button data-angle=\"0\" class=\"on\" aria-pressed=\"true\">Front</button>\n <button data-angle=\"40\" aria-pressed=\"false\" aria-label=\"Three-quarter view\">\u00be view</button>\n <button data-angle=\"90\" aria-pressed=\"false\">Profile</button>\n <button id=\"spin\" aria-pressed=\"false\"><svg id=\"turn\" viewBox=\"0 0 24 24\"><path d=\"M20 8a9 9 0 1 0 0 8M15 8h6V2\"/><path d=\"m10 8 5 4-5 4Z\"/></svg><svg id=\"halt\" hidden viewBox=\"0 0 24 24\"><path stroke-width=\"4\" d=\"M8 5v14M16 5v14\"/></svg><span>Spin</span></button>\n </div>\n</div>\n</section>\n<div id=\"notice\" role=\"status\" hidden></div>\n<div id=\"bearing\" aria-hidden=\"true\"><span id=\"degree\">0\u00b0</span><div id=\"dial\"></div></div>\n<div class=\"stillmsg\" id=\"label\" role=\"status\">Open in a browser to play animations</div>\n<!-- Grab3D \u00b7 https://grab3d.com/models/characters/man-base-character/ \u00b7 CC0-1.0 -->";
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const holder=document.createElement('template');holder.innerHTML=markup;
document.body.insertBefore(holder.content,document.body.firstChild);
})();
const unpack=source=>{const b=atob(source),v=new Uint8Array(b.length);for(let i=0;i<b.length;i++)v[i]=b.charCodeAt(i);return v};
// All geometry, animation tracks and materials are embedded. Only the chosen parts are decoded.
const catalog={head:['Original','Pilot','Mechanic'],shirt:['White','Olive','Black'],jacket:['None','Flight','Leather'],pants:['Shorts','Cargo','Coveralls','Jeans'],shoes:['Barefoot','Pilot','Work','Rider']};
const materialCache=new Map(),motionCache=new Map(),partCache=new Map();
function cached(pool,id,fn){
 if(!pool.has(id))pool.set(id,Promise.resolve().then(fn).catch(err=>{pool.delete(id);throw err}));
 return pool.get(id);
}
// Assets are separate files in the xcom-2 repo, listed in manifest.json, and fetched only when first needed.
const assetBases=['https://raw.githubusercontent.com/rxguzma/xcom2/main/','https://cdn.jsdelivr.net/gh/rxguzma/xcom2@main/'];
const assetErrorMessage='Assets not reachable. The xcom2 repo must be public.';
const assetFiles=new Map(),assetLoads=new Map();
let assetManifest=null,assetDB=null;

function showAssetError(){
 const label=document.getElementById('label');
 if(label)label.textContent=assetErrorMessage;
 if(document.documentElement.classList.contains('ready')){
  const notice=document.getElementById('notice');
  if(notice){notice.textContent=assetErrorMessage;notice.hidden=false;}
 }
}
async function assetFetch(path,kind='bytes',expected){
 const suffix=path==='manifest.json'?'?t='+Date.now():'';
 for(const base of assetBases){
  try{
   const res=await fetch(base+path+suffix,path==='manifest.json'?{cache:'no-store'}:undefined);
   if(!res.ok)continue;
   if(kind==='json')return await res.json();
   const b=new Uint8Array(await res.arrayBuffer());
   if(expected!==undefined&&b.length!==expected)continue;
   return b;
  }catch{}
 }
 showAssetError();
 const err=Error(assetErrorMessage);err.assetUnreachable=true;throw err;
}
function assetDatabase(){
 if(!assetDB)assetDB=new Promise((resolve,reject)=>{
  try{
   const db=window.indexedDB;
   if(!db)return reject(Error('IndexedDB unavailable'));
   const q=db.open('xcom-2-assets',1);
   q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('assets'))q.result.createObjectStore('assets');};
   q.onsuccess=()=>resolve(q.result);
   q.onerror=()=>reject(q.error);
   q.onblocked=()=>reject(Error('IndexedDB blocked'));
  }catch(e){reject(e);}
 });
 return assetDB;
}
function assetDBOp(mode,key,value){
 return assetDatabase().then(db=>new Promise((resolve,reject)=>{
  try{
   const t=db.transaction('assets',mode),store=t.objectStore('assets');
   const q=mode==='readonly'?store.get(key):store.put(value,key);
   t.oncomplete=()=>resolve(q.result);
   t.onerror=()=>reject(t.error);
   t.onabort=()=>reject(t.error);
  }catch(e){reject(e);}
 }));
}
let assetCache=null;
async function assetStorage(){
 if(!assetCache)assetCache=(async()=>{
  try{
   if(window.caches){
    const c=await window.caches.open('xcom-2-assets');
    const key=h=>new Request('https://raw.githubusercontent.com/rxguzma/xcom-2/asset-cache/'+h);
    return {
     get:async h=>{const hit=await c.match(key(h));return hit?new Uint8Array(await hit.arrayBuffer()):null;},
     put:async(h,b)=>{await c.put(key(h),new Response(b));},
     erase:async h=>{await c.delete(key(h));}
    };
   }
  }catch{}
  try{
   await assetDatabase();
   return {
    get:async h=>{const v=await assetDBOp('readonly',h);return v?new Uint8Array(v):null;},
    put:async(h,b)=>{await assetDBOp('readwrite',h,b.slice().buffer);},
    erase:async h=>{await assetDatabase();}
   };
  }catch{}
  return {get:async()=>null,put:async()=>{},erase:async()=>{}};
 })();
 return assetCache;
}
function assetManifestLoad(){
 if(!assetManifest)assetManifest=(async()=>{
  const store=await assetStorage();
  try{
   const m=await assetFetch('manifest.json','json');
   try{await store.put('manifest',new TextEncoder().encode(JSON.stringify(m)));}catch{}
   return m;
  }catch(err){
   try{
    const saved=await store.get('manifest');
    if(saved)return JSON.parse(new TextDecoder().decode(saved));
   }catch{}
   throw err;
  }
 })().catch(err=>{assetManifest=null;throw err;});
 return assetManifest;
}
function cachedAsset(entry){
 const name=entry.path;
 if(assetFiles.has(name))return Promise.resolve(assetFiles.get(name));
 if(!assetLoads.has(name))assetLoads.set(name,(async()=>{
  let store=await assetStorage(),b=null;
  try{b=await store.get(entry.sha256);}catch{}
  if(b&&b.length===entry.bytes){assetFiles.set(name,b);return b;}
  b=await assetFetch(entry.path,'bytes',entry.bytes);
  assetFiles.set(name,b);
  try{await store.put(entry.sha256,b);}
  catch{
   try{
    await assetDatabase();
    const bytes=b.slice().buffer;
    await assetDBOp('readwrite',entry.sha256,bytes);
   }catch{}
  }
  return b;
 })().catch(err=>{assetLoads.delete(name);throw err;}));
 return assetLoads.get(name);
}
async function fileBytes(name){
 const entry=(await assetManifestLoad()).assets[name];
 if(!entry)throw Error('Unknown asset '+name);
 return cachedAsset(entry);
}
const decorativeAssets=[{"path":"assets/inter-400.woff","bytes":24292,"sha256":"651e440b51f649d24fee8cebd65047bf3eae25110c6ecb904b6d19fb7b4a4b37"},{"path":"assets/inter-700.woff","bytes":24956,"sha256":"5c08eb4dfe8b31db231af193641e1342e3b4c26a757cd4f9c149b4de7235e19e"},{"path":"assets/barlow-700.woff","bytes":24300,"sha256":"2f64021a653d08bdfb109c54c4962a0fa468ec2742ec4afed8003c15fe965373"},{"path":"assets/background.png","bytes":1992615,"sha256":"859ed53ccdc632d77bc28c3936f23a8c166278d1deaea90124c0805a9d894522"},{"path":"assets/photo.webp","bytes":42954,"sha256":"ad8ea37aa6fed7db6e196b79569865a10170835ec8b29db0e27db73a96d16ec5"},{"path":"assets/standby.webp","bytes":59882,"sha256":"6cb02ad3731c792da67dc6aa0eaf833eb14bf191311ba74f03347c5482ac56e4"}];
let originalArt='';
for(const entry of decorativeAssets){
 cachedAsset(entry).then(b=>{
  const p=entry.path;
  if(p.endsWith('.woff')){
   const font=p.includes('inter-700')?['InterLocal','700']:p.includes('inter-400')?['InterLocal','400']:['BarlowLocal','700'];
   const face=new FontFace(font[0],b.slice().buffer,{weight:font[1],display:'swap'});
   return face.load().then(f=>{document.fonts.add(f);});
  }
  const url=URL.createObjectURL(new Blob([b],{type:p.endsWith('.png')?'image/png':'image/webp'}));
  if(p==='assets/background.png'){
   const studio=document.querySelector('.studio');
   studio.style.backgroundImage="url('"+url+"')";
  }else if(p==='assets/photo.webp'){
   const photo=document.getElementById('photo');
   const untouched=!photo.getAttribute('src')||photo.getAttribute('src')===originalArt;
   originalArt=url;
   if(untouched)photo.src=url;
  }else if(p==='assets/standby.webp'){
   document.getElementById('standby').src=url;
  }
 }).catch(err=>{if(err&&err.assetUnreachable)showAssetError();else console.error(err);});
}
async function gunzip(name){
 const bytes=await fileBytes(name);
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return new Uint8Array(await new Response(stream).arrayBuffer());
}
const readJson=bytes=>JSON.parse(new TextDecoder().decode(bytes));
function motion(key){
 return cached(motionCache,key,async()=>{
  const src=await gunzip('rig'+key),n=new DataView(src.buffer).getUint32(0,true);
  const scene=readJson(src.subarray(4,4+n)),start=4+n;
  return {scene,bind:src.slice(start,start+1536),clips:src.slice(start+1536)};
 });
}
function part(key){
 return cached(partCache,key,async()=>{
  const raw=await gunzip(key);
  const [n,indexCount,solid]=new Uint32Array(raw.buffer,0,3);
  const block=new ArrayBuffer(n*52),v=new Float32Array(block),u=new Uint8Array(block);
  const idx=new Uint32Array(indexCount),colors=solid===1?new Uint8Array(n*3):null;
  if(solid===2){
   for(let j=0;j<52;j++)for(let i=0;i<n;i++)u[i*52+j]=raw[12+n*j+i];
   idx.set(new Uint32Array(raw.buffer,12+n*52,indexCount));
   return {key,v,idx,colors,n};
  }
  let cursor=12;
  function columns(out,count,width,bytes,stride,base,mult=1){
   for(let j=0;j<width;j++){
    let value=0;
    for(let i=0,p=base+j;i<count;i++,p+=stride){
     const k=cursor+i;
     if(bytes===1)value=(value+raw[k])&255;
     else if(bytes===2)value=(value+raw[k]+(raw[k+count]<<8))&65535;
     else value=(value+raw[k]+(raw[k+count]<<8)+(raw[k+count*2]<<16)+(raw[k+count*3]<<24))|0;
     out[p]=(mult<0?(value<<16>>16):value)*Math.abs(mult);
    }
    cursor+=count*bytes;
   }
  }
  columns(v,n,3,2,13,0,-1/16000);
  columns(v,n,3,2,13,3,-1/4095);
  columns(v,n,2,2,13,6,1/65535);
  columns(u,n,4,1,52,32);
  columns(v,n,4,2,13,9,1/4095);
  if(solid)columns(colors,n,3,1,3,0);
  columns(idx,indexCount/3,3,4,3,0);
  if(cursor!==raw.length)throw Error('Incomplete part '+key);
  for(let i=0;i<n*13;i+=13){
   const w=1/(v[i+9]+v[i+10]+v[i+11]+v[i+12]);
   for(let j=i+9;j<i+13;j++){v[j]*=w;if(!v[j])u[4*i+32+j-i-9]=0}
   const l=1/Math.hypot(v[i+3],v[i+4],v[i+5]);
   for(let j=i+3;j<i+6;j++)v[j]*=l;
  }
  return {key,v,idx,colors,n};
 });
}
async function imageFrom(blob){
 const img=new Image();img.src=URL.createObjectURL(blob);
 try{await img.decode();return img}finally{URL.revokeObjectURL(img.src)}
}
// The body always wears its white base layer. Every other article is a
// separate skinned mesh. A garment can only refer to its own source geometry.
const skinBase=Object.freeze([1,1,1]);
const bodyDefinition=Object.freeze({key:'base',source:0,style:0});
const options={
 head:[
  [['original',0,1]],
  [['pilot',1,2],['pilotJoin',-1,4]],
  [['mechanic',2,3],['mechanicJoin',-1,4]]
 ],
 shirt:[[],[['tankOlive','olive',6]],[['tank',2,5]]],
 jacket:[[],[['flight',1,7]]],
 pants:[[],[['cargo',1,8]],[['coveralls',2,9]]],
 shoes:[[],[['pilotBoots',1,10]],[['workBoots',2,11]]]
};
// Male fits keep the source fabric, UVs and hardware, with their own shape
// and bone weights. The gray tee and charcoal shorts are native to this mesh.
const maleOptions={
 head:[[],[['hBoxHead',7,21],['hBoxNeck',-1,22]]],
 gloves:[[],[['hWrap',7,23]]],
 shirt:[[['mwhiteTop',0,13]],[['mtankOlive','olive',6]],[['mtank',2,5]],[]],
 jacket:[[],[['mflight',1,7]]],
 pants:[[],[['mcargo',1,8]],[['mcoveralls',2,9]],[['mwhiteShorts',0,14]]],
 shoes:[[],[['mpilotBoots',1,10]],[['mworkBoots',2,11]]]
};
// Grab3D Guitarist, CC0, https://grab3d.com/models/characters/guitarist/
// The source is one connected surface. Keep the face, hair, hands and the
// original skeleton. Covered surfaces use a fitted underlayer derived from
// the Man Base. The exposed contours, leather, denim and boots were extracted
// from the Guitarist. The guitar was fused to his back, so its contact patch
// uses the unobstructed portion of this jacket. All items are rig-specific.
const thinOptions={
 head:[[],[['nBoxHead',7,21],['nBoxNeck',-1,22]]],
 gloves:[[],[['nWrap',7,23]]],
 shirt:[[['gwhiteTop',0,13]],[['gtankOlive','olive',6]],[['gtank',2,5]],[]],
 jacket:[[],[['gflight',1,7]]],
 pants:[[],[['gcargo',1,8]],[['gcoveralls',2,9]],[['gwhiteShorts',0,14]]],
 shoes:[[],[['gpilotBoots',1,10]],[['gworkBoots',2,11]]]
};
for(const [prefix,wardrobe] of [['f',options],['m',maleOptions],['g',thinOptions]]){
 wardrobe.jacket.push([[prefix+'Biker',4,17]]);
 wardrobe.pants.push([[prefix+'Denim',4,16]]);
 wardrobe.shoes.push([[prefix+'Rider',4,18]]);
}
const equippedParts=new Map();
function texture(id){
 if(id<0)return null;
 return cached(materialCache,id,async()=>{
   const blob=new Blob([await fileBytes(typeof id==='string'?id:'tex'+id)],{type:id===0?'image/png':'image/jpeg'});
   const bitmap=await imageFrom(blob);return {key:String(id),id,bitmap};
 });
}
function equip(key,id,style){
 return cached(equippedParts,key+'-'+style,async()=>{
  const [data,mat]=await Promise.all([part(key),texture(id)]);
  return Object.freeze({...data,style,mat});
 });
}
// The white base garment shares Soldier 01's surface. Use the existing
// rig and its exact weights. Remove the raised halter edging locally and
// interpolate the neighboring skin over it, independently of the head.
async function whiteBase(){
 const [original,delta]=await Promise.all([equip(bodyDefinition.key,0,0),gunzip('fBand')]);
 const {n}=original;
 if(delta.length!==n*16)throw Error('Incomplete white top');
 const v=original.v.slice(),colors=new Uint8Array(n*4);
 for(let i=0;i<n;i++){
  for(let k=0;k<6;k++){
   const j=i+2*k*n,raw=delta[j]|(delta[j+n]<<8);
   if(raw)v[i*13+k]+=(raw<<16>>16)/(k<3?1000000:16000);
  }
  for(let k=0;k<4;k++)colors[4*i+k]=delta[i+(12+k)*n];
 }
 return Object.freeze({...original,v,colors});
}
let originalRig;
function soldier01(){
 if(!originalRig)originalRig=Promise.all([motion(''),whiteBase()]).then(([rig,base])=>{
  const scene={...rig.scene,accessors:rig.scene.accessors.slice()};
  scene.accessors[0]={...scene.accessors[0],count:base.n};
  const bytes=i=>i===3?new Uint8Array(base.v.buffer):i===5?rig.bind:rig.clips;
  return Object.freeze({rig,scene,bytes,base,focus:[13.37,4250.8,-19.9]});
 });
 return originalRig;
}
// A soldier record holds slot indices and a skin tint. Geometry, texture and
// animation data are shared, even when a roster has many distinct loadouts.
// Soldier 02 is the unmodified Grab3D man-base-character-rigged (CC0).
// He uses his own mesh, original clothes, texture, skeleton and animation tracks.
async function maleSoldier(){
 const [rig,model,colors]=await Promise.all([motion('Male'),equip('male',3,12),
   cached(partCache,'maleNormals',()=>gunzip('mSleeveless'))]);
 const base={...model,colors};
 const bytes=i=>i===3?new Uint8Array(base.v.buffer):i===5?rig.bind:rig.clips;
 return {rig,scene:rig.scene,bytes,base,height:1.80,focus:[0,4555,-40]};
}
async function guitarist(){
 const [panel,rig,base,exposed,joins]=await Promise.all([texture(5),motion('Thin'),equip('gBody',3,12),equip('gHeadHands',4,15),equip('gSkin',-1,4)]);
 const scene={...rig.scene,accessors:rig.scene.accessors.slice()};
 scene.accessors[0]={...scene.accessors[0],count:base.n};
 const bytes=i=>i===3?new Uint8Array(base.v.buffer):i===5?rig.bind:rig.clips;
 return {rig,scene,bytes,base,panel,fixed:[exposed,joins],height:1.80,wide:true,focus:[-10,4588,123]};
}
// Each build has an independent wardrobe and a fixed rig.
const bodyTypes=[
 {sex:'Female',build:null,load:soldier01,items:options},
 {sex:'Male',build:'Heavy',load:maleSoldier,items:maleOptions},
 {sex:'Male',build:'Normal',load:guitarist,items:thinOptions}
];
// Boxer by Grab3D (CC0), https://grab3d.com/models/characters/boxer/
// Only the head and two fingerless wraps are used. All four fits use the
// existing soldiers' skeletons, arm lengths, hands and pose clips.
const neckRings=[null,[[66629,66549,66550,66528,66575,66576,66656,66578,66657,66658,66744,66745,66836,66940,54317,54316,54315,54314,54184,54313,54183,54182,54068,54069,53991,53992,53993,53994,54074,53996,53997,53933,53934,53890,53941,53942,54006,53943,54008,53945,53946,54011,54012,54091,54238,66291,66290,66194,66121,66057,66056,66055,66003,66054,66002,66047,66107,66108,66173,66174,66254,66396,66428,66453,66469,66468,66477,66476,66475,66463,66445,66444,66416,66414,66380,66340,102496,102371,102372,102242,102115,102116,102117,101985,101986,101869,101759,101673,101596,101534,101533,101484,101485,101483,101446,101482,101445,101422,101420,101411,101412,101414,101429,101455,101501,101554,101621,101620,101704,101793,101911,101910,102030,102029,102028,102158,102291,102413,102544,80663,80546,80435,80548,80549,80440,80348,80349,80279,80280,80281,80245,80246,80247,80301,80373,80467,80580,80700,80833,66803,66711,66628],[11203,10884,11204,10878,10879,11200,10875,11197,10876,11198,11195,10873,11193,10871,11194,10872,10874,11196,10877,11199,11201,10880,10881,11205,11206,10885,10888,11209,10887,11208,10894,11214,11213,10897,11219,10919,11241,11237,10914,10913,11234,10911,11232,10909,10907,11230,11226,11225,10900,10906,11229,10905,10904,11224,11223,11222,10903,11228,10902,10901,11227,11231,10908,10910,11233,10912,11236,11235,10918,10917,11240,11239,11238,10916,10915,10870,11192,10868,11188,11189,10865,11186,10864,11185,10863,11184,10862,11183,10861,11182,10860,10859,11178,11177,10857,11176,10856,10855,11175,10854,10858,11181,11180,11179,10867,10866,11187,10869,11191,11190,10853,11174,11172,10852,10851,11171,10849,11167,11166,10848,10847,11165,11164,10846,10845,11170,10844,10840,11163,10839,11162,11161,10838,11160,11159,11158,10843,10842,11169,10841,11168,10850,11173,10814,10815,11135,10816,11136,10812,10813,11137,10817,11156,10836,10835,11153,11154,10832,11151,11150,10830,11148,10827,11146,10825,11141,10823,10818,11138,11139,10819,10820,11140,10821,11142,11143,10822,11144,11145,10824,10826,11147,10829,11149,10828,10831,11152,11155,10833,10834,11157,10837,10898,10899,11220,11221,10895,11215,10889,10890,11216,11217,10896,11218,11210,10891,10892,10893,11211,11212,11207,10886,11202,10882,10883]],[[102815,102428,102552,102683,102813,102810,102811,102424,102423,102551,102684,102814,102429,102816,102431,102433,102689,102561,102435,102822,102781,102649,102779,102394,102385,102769,102509,102383,102648,102647,102777,102382,102767,102636,102506,102380,102765,102379,102378,102764,102763,102386,102641,102771,102623,102753,102388,102772,102389,102773,102390,102774,102391,102754,102625,102497,102494,102368,102751,102749,102367,102750,102752,102498,102372,102373,102756,102628,102758,102501,102375,102630,102502,102376,102761,102632,102762,102392,102775,102393,102776,102780,102395,102408,102533,102407,102406,102794,102793,102404,102659,102789,102524,102398,102657,102527,102401,102526,102655,102653,102783,102397,102525,102399,102784,102790,102403,102662,102536,102410,102798,102670,102541,102415,102803,102805,102677,102546,102545,102419,102809,102422,102878,102808,102421,102544,102418,102416,102804,102802,102414,102413,102537,102411,102667,102797,102666,102617,102746,102743,102873,102611,102485,102741,102740,102870,102738,102606,102605,102735,102865,102862,102603,102477,102475,102599,102473,102472,102857,102856,102470,102594,102593,102467,102851,102720,102591,102465,102849,102462,102717,102847,102459,102713,102583,102581,102712,102582,102456,102844,102458,102716,102846,102848,102589,102722,102852,102469,102855,102854,102471,102859,102600,102474,102476,102861,102604,102478,102867,102866,102481,102869,102483,102614,102613,102612,102486,102490,102745,102875,102618,102492,102452,102705,102706,102574,102448,102575,102449,102838,102703,102833,102445,102829,102830,102831,102443,102696,102826,102437,102824,102693,102695,102825,102438,102828,102442,102827,102566,102440,102702,102832,102834,102572,102446,102577,102579,102453,102580,102690,102691,102560,102434,102558,102432,102430],[11203,10884,11204,10878,10879,11200,10875,11197,10876,11198,11195,10873,11193,10871,11194,10872,10874,11196,10877,11199,11201,10880,10881,11205,11206,10885,10888,11209,10887,11208,10894,11214,11213,10897,11219,10919,11241,11237,10914,10913,11234,10911,11232,10909,10907,11230,11226,11225,10900,10906,11229,10905,10904,11224,11223,11222,10903,11228,10902,10901,11227,11231,10908,10910,11233,10912,11236,11235,10918,10917,11240,11239,11238,10916,10915,10870,11192,10868,11188,11189,10865,11186,10864,11185,10863,11184,10862,11183,10861,11182,10860,10859,11178,11177,10857,11176,10856,10855,11175,10854,10858,11181,11180,11179,10867,10866,11187,10869,11191,11190,10853,11174,11172,10852,10851,11171,10849,11167,11166,10848,10847,11165,11164,10846,10845,11170,10844,10840,11163,10839,11162,11161,10838,11160,11159,11158,10843,10842,11169,10841,11168,10850,11173,10814,10815,11135,10816,11136,10812,10813,11137,10817,11156,10836,10835,11153,11154,10832,11151,11150,10830,11148,10827,11146,10825,11141,10823,10818,11138,11139,10819,10820,11140,10821,11142,11143,10822,11144,11145,10824,10826,11147,10829,11149,10828,10831,11152,11155,10833,10834,11157,10837,10898,10899,11220,11221,10895,11215,10889,10890,11216,11217,10896,11218,11210,10891,10892,10893,11211,11212,11207,10886,11202,10882,10883]]];
const headMasks=new Map();
function withoutOriginalHead(part){
 if(headMasks.has(part.key))return headMasks.get(part.key);
 const {v,idx}=part,out=new Uint32Array(idx.length);
 const whole=part.key==='male';
 let end=0;
 for(let i=0;i<idx.length;i+=3){
  const a=13*idx[i],b=13*idx[i+1],c=13*idx[i+2];
  const y=v[a+1]+v[b+1]+v[c+1];
  // Heavy has a single mesh. Normal already separates the neck, hair and
  // wrists from the body. Keep every original hand and wrist triangle.
  if(whole?y+.223*(v[a+2]+v[b+2]+v[c+2])>4.527:y>3.75)continue;
  out[end++]=idx[i];out[end++]=idx[i+1];out[end++]=idx[i+2];
 }
 const result={...part,idx:out.slice(0,end),drawKey:part.key+'-no-head'};
 headMasks.set(part.key,result);
 return result;
}
function fitNeck(id,body,head,neck){
 // Weld both rims to the decoded vertices, including skin indices and
 // weights. This keeps the seam closed during transitions and close-ups.
 if(headMasks.has(neck.key))return headMasks.get(neck.key);
 const v=neck.v.slice(),raw=new Uint8Array(v.buffer);
 function bind(side,indices,start){
  const source=new Uint8Array(side.v.buffer);
  for(let i=0;i<indices.length;i++){
   const p=indices[i]*52;
   raw.set(source.subarray(p,p+52),(start+i)*52);
  }
 }
 const [low,high]=neckRings[id];
 bind(body,low,0);bind(head,high,neck.n-high.length);
 const result={...neck,v};headMasks.set(neck.key,result);return result;
}
async function assemble(input){
 const type=bodyTypes[input.body??0],man=type.sex==='Male',items=type.items;
 const outfit=Object.freeze(man?{body:1,shirt:3,jacket:0,pants:0,shoes:0,...input,head:input.head===1?1:0,gloves:input.gloves===1?1:0,freckles:false,build:type.build}:{...input,freckles:!!(input.head&&input.freckles)});
 const actor=await type.load();
 const slots=Object.fromEntries(await Promise.all(Object.keys(items).map(async name=>{
  const parts=await Promise.all(items[name][outfit[name]].map(def=>equip(...def)));
  return [name,parts];
 })));
 // Back gear is independent of all clothing. Its solid body moves on a
 // single spine joint. Only the strap follows the selected outer garment.
 let base=actor.base,fixed=actor.fixed||[];
 if(man&&outfit.head===1){
  const [head,neck]=slots.head;
  slots.head[1]=fitNeck(outfit.body,base,head,neck);
  if(outfit.body===1)base=withoutOriginalHead(base);
  else fixed=fixed.map(withoutOriginalHead);
 }
 return {...actor,outfit,skinTone:input.skinTone||skinBase,slots,parts:[base,...fixed,...Object.values(slots).flat()]};
}

// Native Walk and Run plus seven retargeted clips. No external downloads.
// Quaternius, Universal Animation Library, Standard (CC0 1.0).
// https://quaternius.com/packs/universalanimationlibrary.html
// Crouch_Walk uses Crouch_Fwd_Loop. Aim uses the moving Pistol_Idle_Loop.
// The clip metadata records the individual source name for each character.
// Matrices are stored column-major to match both glTF and GLSL.
function makeAnimator({scene,bytes,focus:anchor,wide=false}){
 const skin=scene.skins[0],ids=skin.joints,n=ids.length;
 const boneByNode=new Map(ids.map((node,i)=>[node,i]));
 const bone=name=>ids.findIndex(id=>scene.nodes[id].name===name);
 const parents=new Int16Array(n).fill(-1);
 for(let i=0;i<n;i++){
  for(const child of scene.nodes[ids[i]].children||[]){
   if(boneByNode.has(child))parents[boneByNode.get(child)]=i;
  }
 }
 const order=[],visit=i=>{
  order.push(i);
  for(let j=0;j<n;j++)if(parents[j]===i)visit(j);
 };
 for(let i=0;i<n;i++)if(parents[i]===-1)visit(i);
 function values(index){
  const a=scene.accessors[index],b=bytes(a.bufferView);
  const components={SCALAR:1,VEC3:3,VEC4:4,MAT4:16}[a.type];
  return new Float32Array(b.buffer,b.byteOffset+(a.byteOffset||0),a.count*components);
 }
 const inverse=values(skin.inverseBindMatrices),root=scene.nodes.find(x=>x.children?.includes(ids[order[0]]));
 const basis=new Float32Array(16);
 // The character's existing view is centered on its mesh origin. Keep the armature scale.
 for(let i=0;i<3;i++)basis[i*5]=root.scale?.[i]??1;
 basis[15]=1;
 const bind=new Float32Array(n*10);
 for(let i=0;i<n;i++){
  const node=scene.nodes[ids[i]];
  bind.set(node.translation||[0,0,0],10*i);
  bind.set(node.rotation||[0,0,0,1],10*i+3);
  bind.set(node.scale||[1,1,1],10*i+7);
 }
 function slerp(dst,d,a,l,b,r,u){
  let dot=a[l]*b[r]+a[l+1]*b[r+1]+a[l+2]*b[r+2]+a[l+3]*b[r+3];
  const sign=dot<0?-1:1;
  dot=Math.min(1,Math.abs(dot));
  let x=1-u,y=u;
  if(dot<.9995){
   const angle=Math.acos(dot),invSin=1/Math.sin(angle);
   x=Math.sin(x*angle)*invSin;y=Math.sin(y*angle)*invSin;
  }
  let norm=0;
  for(let i=0;i<4;i++){
   const q=x*a[l+i]+sign*y*b[r+i];
   dst[d+i]=q;norm+=q*q;
  }
  const scale=1/Math.sqrt(norm);
  for(let i=0;i<4;i++)dst[d+i]*=scale;
 }
 function interpolate(dst,d,arr,l,r,u,size){
  if(size===4){slerp(dst,d,arr,l,arr,r,u);return}
  for(let k=0;k<size;k++)dst[d+k]=arr[l+k]+(arr[r+k]-arr[l+k])*u;
 }
 const clips={};
 for(const anim of scene.animations){
  const tracks=anim.channels.map(({sampler,target})=>{
   const s=anim.samplers[sampler],times=values(s.input),data=values(s.output).slice();
   const size=target.path==='rotation'?4:3;
   const at=10*boneByNode.get(target.node)+({translation:0,rotation:3,scale:7})[target.path];
   // Run has two nearly matching poses at the seam. Share their midpoint.
   if(anim.name==='run'&&times.length>2){
    const end=data.length-size;
    interpolate(data,0,data,0,end,.5,size);
    data.copyWithin(end,0,size);
   }
   return {times,data,size,at,step:s.interpolation==='STEP'};
  });
  const times=tracks.reduce((a,t)=>t.times.length>a.length?t.times:a,[]);
  const duration=times[times.length-1];
  // The walk stops one sample short of its first pose. Interpolate across that step too.
  const wrap=anim.name==='walk'?times[1]-times[0]:0;
  clips[anim.name]={duration,tracks,wrap};
 }
 const pose=bind.slice(),from=bind.slice(),world=new Float32Array(16*n);
 const bones=new Float32Array(16*n),local=new Float32Array(16);
 function sample(name,phase){
  pose.set(bind);
  if(!name)return;
  const {tracks,duration,wrap}=clips[name],t=phase*(duration+wrap);
  for(const {data,times,at,size,step} of tracks){
   let j=1;
   while(j<times.length&&times[j]<=t)j++;
   const i=j-1,end=j===times.length;
   const nextTime=end?duration+wrap:times[j];
   const u=step||nextTime<=times[i]?0:(t-times[i])/(nextTime-times[i]);
   interpolate(pose,at,data,i*size,end?0:j*size,u,size);
  }
 }
 function compose(i){
  const x=pose[i+3],y=pose[i+4],z=pose[i+5],w=pose[i+6];
  const sx=pose[i+7],sy=pose[i+8],sz=pose[i+9];
  local[0]=(1-2*(y*y+z*z))*sx;local[1]=2*(x*y+w*z)*sx;local[2]=2*(x*z-w*y)*sx;
  local[4]=2*(x*y-w*z)*sy;local[5]=(1-2*(x*x+z*z))*sy;local[6]=2*(y*z+w*x)*sy;
  local[8]=2*(x*z+w*y)*sz;local[9]=2*(y*z-w*x)*sz;local[10]=(1-2*(x*x+y*y))*sz;
  local[12]=pose[i];local[13]=pose[i+1];local[14]=pose[i+2];local[15]=1;
 }
 function mul(out,d,a,l,b,r){
  for(let k=0;k<16;k+=4){
   const x=b[r+k],y=b[r+k+1],z=b[r+k+2],w=b[r+k+3];
   for(let j=0;j<4;j++){
    const p=l+j;
    out[d+k+j]=a[p]*x+a[p+4]*y+a[p+8]*z+a[p+12]*w;
   }
  }
 }
 // Find points on the sole of each foot once. Only these points need CPU skinning.
 // Their changing heights control the floor contact and the softness of each shadow.
 function findSoles(){
  const a=scene.meshes[0].primitives[0].attributes;
  const [p,j,w]=[a.POSITION,a.JOINTS_0,a.WEIGHTS_0].map(i=>scene.accessors[i]);
  const buf=bytes(p.bufferView),v=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);
  const stride=scene.bufferViews[p.bufferView].byteStride,grids=[new Map(),new Map()];
  for(let i=0;i<p.count;i++){
   const base=i*stride,off=base+(p.byteOffset||0);
   const y=v.getFloat32(off+4,true);
   if(y>.055)continue;
   const x=v.getFloat32(off,true),z=v.getFloat32(off+8,true);
   const grid=grids[Number(x>0)],key=Math.floor(x/.027)*100+Math.floor(z/.027);
   if(grid.has(key)&&grid.get(key).y<=y)continue;
   const joint=[],weight=[];
   for(let k=0;k<4;k++){
    joint.push(v.getUint8(base+j.byteOffset+k)*16);
    weight.push(v.getFloat32(base+w.byteOffset+k*4,true));
   }
   grid.set(key,{x,y,z,joint,weight});
  }
  return grids.map(g=>Array.from(g.values()));
 }
 const soles=findSoles(),feet=new Float32Array(12),unit=4780/1.68;
 function positionSole(points,start){
  let lowest=Infinity;
  feet.fill(0,start,start+6);
  let heels=0,toes=0;
  for(const {x,y,z,joint,weight} of points){
   let X=0,Y=0,Z=0;
   for(let k=0;k<4;k++){
    const j=joint[k],w=weight[k];
    X+=(x*bones[j]+y*bones[j+4]+z*bones[j+8]+bones[j+12])*w;
    Y+=(x*bones[j+1]+y*bones[j+5]+z*bones[j+9]+bones[j+13])*w;
    Z+=(x*bones[j+2]+y*bones[j+6]+z*bones[j+10]+bones[j+14])*w;
   }
   lowest=Math.min(lowest,Y);
   if(z>-.026&&z<.076)continue;
   const at=z<0?start:start+3;
   if(z<0)heels++;else toes++;
   feet[at]+=X;feet[at+1]+=Y;feet[at+2]+=Z;
  }
  for(let k=0;k<6;k++)feet[start+k]*=unit/(k<3?heels:toes);
  return lowest;
 }
 const face=bone('Head')*16,focus=new Float32Array(3);
 const once=new Set(['shoot','reload','death']);
 const contactJoints=[0,11,17,14,15,22,23,2,6],contact=new Float32Array(contactJoints.length*3);
 let active='',phase=0,transition=1,running=0,fromRunning=0;
 let duck=0,fromDuck=0,down=0,blendTime=.21,aim=0,fromAim=0;
 const armed=name=>name==='aim'||name==='reload'||name==='shoot';
 const ease=x=>x*x*(3-2*x);
 const low=name=>name==='crouch'||name==='crouchWalk';
 function choose(name,instant=false){
  if(name===active&&!once.has(name))return;
  from.set(pose);fromRunning=running;fromDuck=duck;fromAim=aim;
  blendTime=armed(active)&&armed(name) ? .095 : low(active)!==low(name) ? .34 : .21;
  if(once.has(name)||once.has(active)||low(name)!==low(active))phase=0;
  else if(!active)phase=.23;
  active=name;transition=instant?1:0;
 }
 function advance(dt){
  // Finish raising the arms before playing the recoil or the reload.
  const one=once.has(active);
  const time=one?Math.max(0,dt-(1-transition)*blendTime):dt;
  if(active){
   const next=phase+time/clips[active].duration;
   phase=one?Math.min(1,next):next%1;
  }
  transition=Math.min(1,transition+dt/blendTime);
  const t=ease(transition);
  aim=fromAim+(Number(armed(active))-fromAim)*t;
  duck=fromDuck+(Number(low(active))-fromDuck)*t;
  down=active==='death'?ease(Math.max(0,Math.min(1,(phase-.273)/.222))):0;
  sample(active,phase);
  running=fromRunning+(Number(active==='run')-fromRunning)*t;
  if(t<1)for(let i=0;i<pose.length;i+=10){
   for(let k=0;k<3;k++){
    pose[i+k]=from[i+k]+(pose[i+k]-from[i+k])*t;
    pose[i+k+7]=from[i+k+7]+(pose[i+k+7]-from[i+k+7])*t;
   }
   slerp(pose,i+3,from,i+3,pose,i+3,t);
  }
  for(const i of order){
   compose(i*10);
   const parent=parents[i];
   mul(world,i*16,parent<0?basis:world,parent<0?0:parent*16,local,0);
   mul(bones,i*16,world,i*16,inverse,i*16);
  }
  // During a fall the pelvis and back take the weight before the heels return.
  // Measure contact in rig space so the feet can lift naturally at impact.
  let minY=Math.min(positionSole(soles[0],0),positionSole(soles[1],6));
  if(down>0){
   const size=anchor[1]/4251;
   minY=Math.min(minY,world[13]-.119*size,world[11*16+13]-.113*size,
    world[14*16+13]-.048*size,world[22*16+13]-.048*size,
    world[15*16+13]-.025*size,world[23*16+13]-.025*size);
  }
  const lift=-minY+running*Math.max(0,minY-.018);
  if(down>0){
   for(let a=0;a<contactJoints.length;a++){
    const b=contactJoints[a]*16+12;
    contact[a*3]=world[b]*unit;
    contact[a*3+1]=(world[b+1]+lift)*unit;
    contact[a*3+2]=world[b+2]*unit;
   }
  }
  for(let k=13;k<bones.length;k+=16)bones[k]+=lift;
  for(let k=1;k<feet.length;k+=3)feet[k]+=lift*unit;
  for(let k=0;k<3;k++)focus[k]=bones[face+k]*anchor[0]+bones[face+4+k]*anchor[1]+bones[face+8+k]*anchor[2]+bones[face+12+k]*unit;
 }
 advance(0);
 return {wide,choose,advance,bones,feet,focus,contact,seek(p){phase=Math.min(1,Math.max(0,p))},
  get phase(){return phase},get blending(){return transition<1},get finished(){return once.has(active)&&phase>=1},
  get down(){return down},get duck(){return duck},get aim(){return aim}};
}

// The active rig supplies both pose height and fall progress, even while paused.
function framing(animator,ratio,yaw,tilt,u,viewMix,runMix){
 const side=Math.sin(yaw*Math.PI/180)**2;
 const duck=animator.duck,fall=animator.down;
 const extent=3320+side*(290*viewMix+740*runMix)+(animator.wide?604*(1-viewMix):0);
 const standing=Math.max(5650+150*viewMix-1070*duck,(extent-220*duck)*ratio);
 // Allow for the outstretched arms at oblique angles, including the initial fall.
 const a=Math.sqrt(side);
 const width=4580+2720*(1-(1-a)**3);
 const height=5840+1490*a-2960*side*side+1050*a*(1-a);
 const lying=Math.max(height,width*ratio);
 const full=standing+(lying-standing)*(1-(1-fall)**1.45);
 const aim=animator.aim;
 const portrait=Math.max(1245,1030*ratio);
 const detail=portrait+(Math.max(2200,2500*ratio)-portrait)*aim+fall*portrait*.31;
 const span=full*(1-u)+detail*u;
 const y=(2375+530*duck+2040*fall)*(1-u)+(528+485*aim)*u;
 const cameraPitch=tilt*(.32+.68*u)-fall*(40+29*u);
 const z=-12+(100*viewMix-304*runMix-126*duck-1755*fall)*(1-u)+655*aim*u;
 return [yaw,cameraPitch,span,y,12800-6850*u,z,u];
}

async function portrait(canvas,body,animator){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const pr=gl.createProgram();
 const vert=`#version 300 es
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec4 color;
 layout(location=3) in vec2 uv;
 layout(location=4) in uvec4 joints;
 layout(location=5) in vec4 weights;
 uniform highp int part;
 uniform highp ivec4 maleKit;
 uniform highp ivec4 fitFlags;
 uniform mat4 bones[${body.scene.skins[0].joints.length}];
 uniform float depthSpan;
 uniform vec3 target;
 out vec3 n,c,p,local,rest;
 out float bandWeight;
 out vec2 st;
 uniform vec2 view,angles,center;
 uniform float dist;
 void main(){
   float a=angles.x,b=angles.y;
   mat3 r=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
   r=mat3(1.,0.,0.,0.,cos(b),-sin(b),0.,sin(b),cos(b))*r;
   vec4 w=weights/max(dot(weights,vec4(1.)),.0001);
   mat4 skin=bones[joints.x]*w.x+bones[joints.y]*w.y+bones[joints.z]*w.z+bones[joints.w]*w.w;
   vec3 point=position;
   if(part==19){
    if(fitFlags.w==0)point*=.93;
    else if(fitFlags.w==1)point.y-=.020;
    point.z+=fitFlags.w==0?-.062:fitFlags.w==1?-.109:-.055;
    if(fitFlags.z==0)point.z+=.016;
   }
   local=(skin*vec4(point,1.)).xyz*(4780./1.68);
   // Preserve fabric volume at a deep knee bend. Only the two trouser meshes
   // get this correction. The existing skin matrices and the body stay fixed.
   if(part==8){
    local.z+=.0055*smoothstep(.83,.916,position.y)*(1.-smoothstep(.972,1.03,position.y))*smoothstep(.039,.089,position.z)*(4780./1.68);
   }
   if((part==8||part==9||part==16)&&position.y>.378&&position.y<.657){
    int leg=position.x>0.?1:5;
    mat3 thigh=mat3(bones[leg]),shin=mat3(bones[leg+1]);
    float bend=clamp((.2-dot(thigh[1],shin[1]))*1.3,0.,1.);
    float fold=1.-smoothstep(0.,.113,abs(position.y-(fitFlags.x==1?.541:.492)));
    float front=clamp((position.z+.044)/.068,0.,1.);
    vec3 mid=thigh[2]+shin[2];
    vec3 forward=mid/max(length(mid),.001);
    float aFront=part==8?.046:.031;
    float aBack=part==8?.046:.033;
    local+=bend*fold*(aFront*front*forward-aBack*(1.-front)*(thigh[2]+thigh[1]))*(4780./1.68);
   }
   // Fold the hidden end of the longer men's shirt inside either waistband.
   if(maleKit.y==1 && (part==5||part==6||part==13) && position.y<1.065){
    float tuck=1.-smoothstep(.989,1.065,position.y);
    local-=mat3(skin)*vec3(position.x,0.,position.z)*tuck*.065*(4780./1.68);
   }
   p=r*(local-target);
   gl_Position=vec4(2.*p.xy/view,-p.z/depthSpan,1.-p.z/dist);
   c=color.rgb;bandWeight=color.a;st=uv;rest=position;
   vec3 surface=normal;
   // Smooth out only the sewn collar and cuffs of the native tee.
   // c stores surface normals sampled from this body's own shoulders.
   if(part==12 && maleKit.x>0 && position.y>1.15 && position.y<(fitFlags.x==1?1.526:1.558) && abs(position.x)<.38 && length(c)>.1)
    surface=normalize(c*2.-1.);
   // A tiny tip of the Mechanic's fringe is fused into the skin above
   // the left brow. Blend its surface into the surrounding temple.
   if(part==3 && position.y<1.565 && position.y>1.54 && position.x<-.032){
    vec2 pixel=uv*2048.;
    if((pixel.x>852. && pixel.x<890. && pixel.y>1178. && pixel.y<1198.) ||
       (pixel.x>249. && pixel.x<276. && pixel.y>1923. && pixel.y<1936.) ||
       (pixel.x>1894. && pixel.x<1903. && pixel.y>1304. && pixel.y<1309.)){
     c.r=1.-smoothstep(1.554,1.563,position.y);
     surface=mix(surface,vec3(-.69,.12,.71),c.r);
    }
   }
   n=r*(mat3(skin)*surface);
 }`;
 const frag=`#version 300 es
 precision highp float;
 in vec3 n,c,p,local,rest;
 in float bandWeight;
 uniform vec3 skinTone;
 uniform bool freckles;
 uniform bool pantsOn;
 uniform bool tankOn;
 in vec2 st;
 uniform float dist;
 uniform highp int part;
 uniform sampler2D ink;
 uniform sampler2D shirtPanel;
 uniform highp ivec4 maleKit;
 uniform highp ivec4 fitFlags;
 out vec4 fragColor;
 float ss(float a,float b,float x){return smoothstep(a,b,x);}
 float sat(float a){return clamp(a,0.,1.);}
 float grain(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.005834))));}
 vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(vec3(0.),c),vec3(.4166667))-.055,step(vec3(.00313),c));}
 // Sample in millimetres on the unposed head so the effect follows the skin.
 float oval(vec2 q,vec2 radius,float inner){
  return 1.-ss(inner,1.,length(q/radius));
 }
 // Scatter pigment in two sizes. Keep the footprint soft when zoomed out.
 float specks(vec2 q,float width){
  vec2 cell=floor(q);
  vec3 h=fract(cell.xyx*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  h=fract((h.xxy+h.yzz)*h.zyx);
  vec2 d=fract(q)-.5-(h.xy-.5)*.58;
  float radius=.072+.097*fract(h.z*9.173);
  float aa=min(.17,.068+.48*width);
  float spot=1.-ss(radius-aa,radius+aa,length(d));
  return spot*ss(.30,.75,h.z)*(1.-ss(.17,.92,width));
 }
 void complexion(inout vec3 col,inout float skin){
  bool pilot=part==2;
  vec3 pos=rest*1000.-vec3(4.3,1500.,0.);
  vec2 q=vec2(abs(pos.x),pos.y);
  float x=q.x,y=q.y,z=pos.z;
  // Keep the hair, eyebrows, eyes, nostrils and lips of each head.
  float eye=oval(q-vec2(32.,pilot?37.:32.),vec2(29.,15.),.53);
  float brow=oval(q-vec2(33.,(pilot?51.:46.)+.24*(x-24.)-.022*pow(max(0.,x-40.),2.)),vec2(29.,10.),.57);
  float mouth=oval(q-vec2(0.,-30.),vec2(35.,16.),.62);
  float nose=oval(q-vec2(9.,pilot?-5.:-8.),vec2(13.,10.),.48);
  float features=max(max(eye,brow),max(mouth,nose));
  float front=ss(8.,53.,z)*(1.-ss(59.,75.,x));
  float warm=ss(.47,.75,col.r)*ss(.115,.231,col.r-col.g);
  float face=front*warm*(1.-features)*(1.-ss(94.,112.,y));
  // Confine corrections near the hairline to the corresponding skin UV islands.
  vec2 uv=st*2048.;
  float flecks=pilot?0.:c.r;
  if(pos.x<0. && y>37. && z>50.){
   if(pilot){
    if((uv.x>995. && uv.x<1100. && uv.y>1430. && uv.y<1590.) ||
       (uv.x>160. && uv.x<350. && uv.y>200. && uv.y<335.)){
     flecks=oval(q-vec2(41.,81.),vec2(26.,21.),.75)*ss(51.,69.,z);
    }
   }else if((uv.x>455. && uv.x<558. && uv.y<76.) ||
            (uv.x>1740. && uv.y>245. && uv.y<410.) ||
            (uv.x>1720. && uv.x<1884. && uv.y>660. && uv.y<810.)){
    float fringe=max(ss(49.,54.,y),ss(39.,50.,x)*ss(35.,42.,y));
    flecks=fringe*ss(5.,19.,x)*(1.-ss(83.,93.,y))*ss(52.,65.,z)*(1.-ss(98.,109.,z));
   }
  }
  // Rebuild the Mechanic's painted cheek using the same skin response
  // as her unmarked cheek. Ignore the underlying pigment in this patch.
  float paint=pilot?0.:oval(vec2(pos.x-47.,y+2.-.53*(pos.x-46.)),vec2(28.,29.),.81)*ss(29.,47.,z)*(1.-features);
  float cheek=oval(q-vec2(40.,6.),vec2(27.,30.),.13);
  float chin=oval(q-vec2(0.,-60.),vec2(36.,19.),.1);
  float bridge=oval(q-vec2(0.,7.),vec2(17.,26.),.12);
  // Match Soldier 01's complexion, retaining fine shading from the source.
  vec3 base=vec3(236.,182.,154.)-cheek*vec3(1.,9.,4.)-chin*vec3(2.,5.,3.)-bridge*vec3(0.,6.,4.);
  base-=vec3(12.,15.,13.)*ss(65.,106.,y);
  base-=vec3(10.,16.,14.)*(1.-ss(48.,94.,z))*ss(45.,70.,y);
  if(!pilot)base-=vec3(14.,16.,14.)*oval(pos.xy-vec2(-51.,65.),vec2(32.,26.),.05);
  base-=vec3(13.,12.,9.)*(1.-ss(33.,82.,z));
  // Blend the lower jaw into the existing neck tones.
  float side=(1.-ss(-35.,-13.,y))*(1.-ss(30.,73.,z));
  if(pilot)side*=ss(-27.,29.,z);
  base=mix(base,vec3(231.,177.,147.)+vec3(4.,4.,2.)*ss(0.,35.,z),side);
  face=max(face,side*ss(.38,.67,col.r)*ss(.10,.19,col.r-col.g));
  float strength=mix(.78*face,1.,max(paint,flecks));
  if(pilot)strength*=ss(-86.,-62.,y);
  col=mix(col,base/255.,strength);
  skin=max(skin,max(face,max(paint,flecks)));
  if(freckles){
   float zone=max(oval(q-vec2(31.,11.),vec2(29.,15.),.37),
                  oval(q-vec2(0.,13.),vec2(32.,11.),.28));
   vec2 scatter=vec2(pos.x*1.06+pos.x*x*.002,y+.08*z);
   scatter+=.55*sin(scatter.yx*vec2(.26,.38)+.22*scatter);
   if(!pilot)scatter+=32.8;
   float px=max(fwidth(pos.x),fwidth(pos.y));
   float dots=specks(scatter/6.1,px/6.1)+.77*specks((scatter+39.8)/4.,px/4.);
   col*=1.-vec3(.167,.273,.31)*dots*zone*max(face,paint);
  }
 }
 void main(){
   vec3 N=normalize(n);
   vec3 V=normalize(vec3(0.,0.,dist)-p);
   if(dot(N,V)<0.)N=-N;
   vec3 R=reflect(-V,N);
   float nv=max(.0,dot(N,V));
   vec3 key=normalize(vec3(.59,.68,.84));
   vec3 back=normalize(vec3(.87,.48,-.27));
   vec3 cool=normalize(vec3(-.8,.50,-.35));
   float kd=dot(N,key);
   float k=sat(.5+.54*kd);
   float rim=pow(1.-nv,2.);
   float hot=max(0.,dot(back,N));
   float cold=max(0.,dot(cool,N));
   float spec=max(0.,dot(R,key));
   vec3 amber=vec3(1.,.69,.36),blue=vec3(.23,.69,.84);
   vec3 col=srgb(c);
   float alpha=1.;
   vec3 l=mix(vec3(.63,.53,.55),vec3(1.08,1.08,1.1),k);
   l+=vec3(.05,.025,.02)*max(0.,-N.y);
   vec3 edge=amber*(.50*pow(hot,2.4)+.21*hot*rim)+blue*(.57*cold*cold+.34*cold*rim);
   col=part==4?c:texture(ink,st).rgb;
   // The white base shorts can come through the overalls at a deep hip bend.
   // Exclude only the covered region, leaving the actual mesh untouched.
   if(part==0 && pantsOn && rest.y>.165 && rest.y<.996 && abs(rest.x)<.225)discard;
   if(part==0 && fitFlags.y>1 && rest.y<.102)discard;
   if(fitFlags.z==2 && (part==0||part==12)){
    if(abs(rest.x)>(part==0?.228:.265) && rest.y>(part==0?.99:1.08))discard;
   }
   if(part==0 && bandWeight>0.){
    // The chest and back edges run straight across the body. The sides
    // transition below the armholes, in the same space as the lower hem.
    vec3 mm=1000.*rest;
    float d=mm.y-1218.-41.*ss(-5.,96.,mm.z);
    // At center front the source binding curls inward. Measure that
    // section from the outer face so a deep bend cannot expose a second lip.
    float fold=(1.-ss(22.,52.,abs(mm.x-3.4)))*ss(1205.,1229.,mm.y)*ss(53.,78.,mm.z);
    d=mix(d,max(d,1.22*(109.5-mm.z)),fold);
    // Keep the covered edge clear of the tanks' open armholes.
    if(tankOn)d+=34.*ss(65.,115.,abs(mm.x-3.4));
    float px=max(.42,.55*fwidth(d));
    float hem=mm.y-(1112.4+.140*mm.z+.00020*mm.z*mm.z);
    float py=max(.43,.52*fwidth(hem));
    float top=1.-(1.-ss(-px,px,d))*ss(-py,py,hem);
    vec3 skinBase=c/max(.001,bandWeight);
    vec3 cotton=vec3(232.,234.,237.)/255.;
    // Preserve the original knit and seams. Finish only the newly cut edge.
    float stitch=1.-ss(.2,1.1+px,abs(d+5.5));
    float binding=ss(-6.9-px,-5.9+px,d);
    float light=1.-ss(.6,2.8+px,abs(d+1.35));
    cotton+=.026*light-.069*stitch-.016*binding;
    float knit=ss(7.,13.,hem)*(1.-ss(-39.,-21.,d))*ss(.77,.86,col.b);
    cotton=mix(cotton,col,knit*(1.-ss(.016,.09,col.r-col.b)));
    cotton+=.026*(1.-ss(0.,2.2+py,abs(hem-1.75)));
    float occlusion=1.-ss(0.,3.2+max(px,py),max(d,-hem));
    skinBase*=1.-.088*occlusion;
    col=mix(col,mix(cotton,skinBase,top),bandWeight);
   }
   if(part<=4){
    // One tone multiplier for the base skin, neck blend, face and ears.
    // Correct only the donor complexion, leaving hair, clothing and eyes alone.
    float chroma=col.r-col.b;
    float skin=ss(.042,.18,chroma)*ss(.16,.52,col.r)*ss(.012,.095,col.r-col.g);
    if(part==2 || part==3){
     float inFace=1.-ss(1.538,1.575,rest.y);
     float atSide=1.-ss(.058,.075,abs(rest.x-.004));
     float visible=ss(-.031,.023,rest.z);
     float ear=(1.-atSide)*(1.-ss(1.506,1.533,rest.y))*ss(-.062,-.022,rest.z);
     float jaw=1.-ss(1.447,1.47,rest.y);
     float region=max(jaw,max(ear,inFace*visible*atSide));
     skin*=region;
     vec3 match=part==2?vec3(.087,.126,.16):vec3(.084,.137,.176);
     col+=skin*match*ss(.28,.71,col.r);
     complexion(col,skin);
    }
    col*=mix(vec3(1.),skinTone,skin);
   }else if(part==21){
    // Match the filtered skin to the two body atlases without recoloring
    // hair, eyebrows or eyes. All share the current soldier's skin tint.
    float facial=ss(.302,.71,col.r)*ss(.031,.212,col.r-col.b);
    col+=facial*vec3(.08627,.12549,.14510);
    col*=mix(vec3(1.),skinTone,ss(.02,.34,facial));
   }else if(part==22){
    col=c*skinTone;
   }else if(part==23){
    // Finish the three folded edges of each wrap at the cuff, knuckles
    // and thumb opening, excluding the skin from the shared texture.
    float lining=max(c.r,ss(.125,.275,col.g));
    col=mix(col,vec3(.461,.025,.102),lining);
    col*=1.-.43*c.g;
    edge*=.77;
   }else if(part==15){
    float mask=ss(.045,.16,col.r-col.b)*ss(.25,.57,col.r);
    col*=mix(vec3(1.),skinTone,mask);
   }else if(part==16){
    // Blend the narrow waistband using the surrounding denim values.
    float rise=fitFlags.x==1?1.025:(maleKit.y==1?1.04:1.004);
    float band=ss(rise-.063,rise-.04,rest.y);
    float seam=exp(-pow(abs(rest.y-rise+.032)*730.,2.));
    col=mix(col,vec3(.127,.119,.121)+.32*col+vec3(.095,.073,.059)*seam,band);
   }else if(part==19){
    if(c.r>.01)col=c;
   }else if(part==20){
    float band=min(st.x,1.-st.x);
    col*=.69+.26*ss(.01,.07,band);
    col+=vec3(.11,.085,.067)*(1.-ss(.008,.026,abs(band-.062)));
   }else if(part==17){
    if(c.r>.005)col=c;
   }else if(part==12){
    bool slim=fitFlags.x==1;
    vec3 baseRest=rest;
    if(slim){
     baseRest.x*=1.072;
     baseRest.y-=.019;
     baseRest.z-=.043;
     if(maleKit.y==1 && rest.y>.17 && rest.y<.991 && abs(rest.x)<.231)discard;
     if(maleKit.w==1 && rest.y<.123)discard;
     float fabric=(1.-ss(.138,.224,col.r-col.b))*ss(.23,.48,col.g);
     float lum=dot(col,vec3(.26,.55,.19));
     vec3 tee=lum*vec3(.776,.703,.697);
     col=mix(col*vec3(.999,.972,.952),tee,fabric*ss(.901,.957,rest.y));
     if(maleKit.x==0 && rest.z>.065 && rest.y>.92){
      // Use the original exposed knit, hem and neckline, projected in bind space.
      float a=abs(rest.x), h=rest.y-.021+1.1*a*a;
      float width=.016+.022*(1.-ss(1.,1.167,h))+.034*ss(1.273,1.43,h);
      float blend=1.-ss(.038,.136,a);
      blend*=ss(.941,.961,h)*(1.-ss(1.439,1.445,h))*ss(.064,.089,rest.z);
      float xx=rest.x*min(.84,width/.123);
      vec3 knit=texture(shirtPanel,vec2(.5+xx/.128,(1.452-h)/.512)).rgb;
      col=mix(col,knit*1.12,blend*(.76+.24*ss(1.38,1.42,h)));
     }
    }
    float x=abs(baseRest.x);
    // Inside the fitted layers, suppress only the base surfaces they cover.
    // Original shorts and feet return automatically as soon as the layer is removed.
    if(maleKit.y==1 && baseRest.y>.18 && baseRest.y<.969 && x<.236)discard;
    if(maleKit.w==1 && baseRest.y<.122)discard;
    if(maleKit.x>0 && baseRest.y>.970 && baseRest.y<(maleKit.x==2?1.24:1.191) && x<.196)discard;
    if(maleKit.x>0 && baseRest.y>1.11 && baseRest.y<1.54){
     // Continue the skin from the neck and arms under the tank openings.
     float t=.46*(x-.212)-.89*(baseRest.y-1.395);
     float shoulder=1.-ss(.143,.197,t)*ss(.13,.19,x);
     float neck=1.-ss(1.507,1.531,baseRest.y);
     float tone=ss(.0,.13,baseRest.z+.136);
     vec3 base=mix(vec3(.798,.607,.493),vec3(.865,.667,.551),tone);
     base-=vec3(.053,.045,.040)*ss(.119,.183,x)*(1.-ss(.194,.264,x))*(1.-ss(1.225,1.38,baseRest.y));
     float clavicle=baseRest.y+.15*x-1.417;
     base+=vec3(.023,.021,.016)*exp(-clavicle*clavicle/.00018)*ss(.01,.045,x)*(1.-ss(.14,.177,x))*ss(.0,.045,baseRest.z);
     col=mix(col,base,shoulder*neck);
    }
    if(maleKit.z==1 && baseRest.y>.565 && baseRest.y<.923 && x<.237)discard;
    if(slim && maleKit.x>0)col*=vec3(1.,.976,.96);
    col*=mix(vec3(1.),skinTone,ss(.04,.16,col.r-col.b)*ss(.36,.56,col.r));
   }else if(part==13||part==14){
    // White athletic fabric uses the original white top and shorts atlas.
    if(part==13 && maleKit.y==1 && rest.y<1.012)discard;
    if(part==14 && maleKit.x>0 && rest.y>.918)discard;
    float trim=max(ss(.019,.096,col.r-col.b),1.-ss(.42,.76,col.g));
    col=mix(col,vec3(.89,.90,.94),trim)*.97;
   }else if(part==5||part==6){
    if(maleKit.y==1 && rest.y<1.012)discard;
    // The source tank is stitched directly to the skin in its atlas. Retain
    // the fabric tone across texture filtering at the cut and inside the hem.
    float edgeTone=ss(.29,.58,col.r)*ss(.03,.12,col.r-col.b);
    float edging=max(ss(.03,.76,c.g),edgeTone);
    col=mix(col,vec3(.097,.09,.084),edging*.95);
    if(part==6){
     float t=dot(col,vec3(.29,.57,.14));
     col=(.20+1.57*t)*vec3(.91,.85,.51);
    }
    col*=1.-.45*ss(.0,.6,c.r);
   }else if(part==7){
    float neck=ss(1.141,1.16,rest.y);
    float inner=ss(.001,.12,c.r);
    float trim=ss(.02,.78,c.g);
    vec3 lining=vec3(.168,.126,.102)+col*.063;
    col=mix(col,lining,neck*max(inner,trim*.79));
    col*=1.-.46*inner;
   }else if(part==9){
    float atWaist=ss(.992,1.031,rest.y)*ss(.07,.58,c.g);
    col=mix(col,vec3(.49,.203,.067),atWaist*.76);
   }

   // Keep highlights off the folded inner surfaces of the lining.
   if(part==7 && c.r>0. && rest.y>1.13){
    float d=ss(1.15,1.225,rest.y)*ss(.001,.08,c.r);
    edge*=1.-d;
    spec*=1.-d;
    k=mix(k,.60,d);
   }

   col*=mix(vec3(.67,.6,.62),vec3(1.07,1.065,1.07),k);
   col+=edge*.76+vec3(.03)*pow(spec,14.);
   col *= vec3(.965,.976,.99);
   col += vec3(.018,.06,.088) * (1.-k);
   fragColor=vec4(col*alpha,alpha);
 }`;
 for(let [t,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const shader=gl.createShader(t);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(pr,shader);
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const U={};for(let k of ['angles','target','depthSpan','dist','view','part','skinTone','freckles','pantsOn','tankOn','maleKit','fitFlags','shirtPanel','bones[0]'])U[k]=gl.getUniformLocation(pr,k);
 gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const textures=new Map();
 function getTex(material){
  const key=material?.key??'joint';
  if(textures.has(key))return textures.get(key);
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  if(material)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,material.bitmap);
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  textures.set(key,tex);return tex;
 }
 const gpu=new Map();
 let meshes=[];
 function install(model,modelAnimator=animator){
  body=model;animator=modelAnimator;
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D,getTex(model.panel||null));
  gl.activeTexture(gl.TEXTURE0);
  meshes=body.parts.map(({key:id,drawKey,v,idx,colors,mat,style})=>{
   const key=drawKey||id;
   if(gpu.has(key))return {...gpu.get(key),part:style};
   const vao=gl.createVertexArray(),buffers=[];gl.bindVertexArray(vao);
   function setData(target,arr){
    const buf=gl.createBuffer();buffers.push(buf);
    gl.bindBuffer(target,buf);gl.bufferData(target,arr,gl.STATIC_DRAW);
   }
   setData(gl.ARRAY_BUFFER,v);
   for(const [loc,n,offset] of [[0,3,0],[1,3,12],[3,2,24],[4,4,32],[5,4,36]]){
    gl.enableVertexAttribArray(loc);
    if(loc===4)gl.vertexAttribIPointer(loc,4,gl.UNSIGNED_BYTE,52,offset);
    else gl.vertexAttribPointer(loc,n,gl.FLOAT,false,52,offset);
   }
   if(colors){
    setData(gl.ARRAY_BUFFER,colors);gl.enableVertexAttribArray(2);
    const size=style===0?4:3;
    gl.vertexAttribPointer(2,size,gl.UNSIGNED_BYTE,true,size,0);
   }
   setData(gl.ELEMENT_ARRAY_BUFFER,idx);
   const gpuPart={vao,buffers,count:idx.length,format:gl.UNSIGNED_INT,offset:0,tex:getTex(mat)};
   gpu.set(key,gpuPart);
   return {...gpuPart,part:style};
  });
  gl.bindVertexArray(null);
 }
 install(body);

 // Project the two moving contact shadows onto the floor in world space.
 const floor=gl.createProgram();
 const floorVertex=`#version 300 es
 out vec2 screen;
 void main(){
  screen=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(screen,.999,1.);
 }`;
 const floorPixel=`#version 300 es
 precision highp float;
 in vec2 screen;
 out vec4 shade;
 uniform vec2 view,angles,center;
 uniform float dist;
 float soft(vec2 p,vec2 scale){
  vec2 d=p/scale;
  return exp(-dot(d,d));
 }
 uniform float falling;
 uniform vec3 joints[9];
 // Soft shadows under the spine, arms and legs as they approach the floor.
 float limb(vec2 p,vec3 a,vec3 b,float radius){
  vec2 v=b.xz-a.xz;
  float t=clamp(dot(p-a.xz,v)/max(1.,dot(v,v)),0.,1.);
  vec3 h=mix(a,b,t);
  float height=max(0.,h.y-radius*.75);
  vec2 d=(p-h.xz)/(radius+height*.42);
  return .85*exp(-dot(d,d)-height/510.);
 }
 uniform vec3 sole[4];
 float foot(vec2 p,vec3 heel,vec3 toe){
  vec2 axis=toe.xz-heel.xz;
  float t=clamp(dot(p-heel.xz,axis)/max(dot(axis,axis),1.),0.,1.);
  vec3 contact=mix(heel,toe,t);
  float h=max(0.,contact.y-25.);
  vec2 delta=p-contact.xz;
  float d=dot(delta,delta);
  float nearWidth=mix(106.,135.,t)+h*.52;
  float farWidth=282.+h*.46;
  float closeShade=.78*exp(-d/(nearWidth*nearWidth)-h/148.);
  float softShade=.37*exp(-d/(farWidth*farWidth)-h/535.);
  return min(.96,softShade+closeShade);
 }
 void main(){
  vec2 q=screen*view*.5;
  float c=cos(angles.y),s=sin(angles.y);
  float eyeHeight=4780.-center.x;
  float denom=c*q.y/dist+s;
  if(denom>=-.002||(falling<=0. && eyeHeight<1350.))discard;
  float z=(c*q.y+eyeHeight)/denom;
  float f=1.-z/dist;
  vec2 uv=vec2(q.x*f,s*q.y*f+c*z);
  vec2 p=mat2(cos(angles.x),sin(angles.x),-sin(angles.x),cos(angles.x))*uv+vec2(0.,center.y);
  float l=foot(p,sole[0],sole[1]);
  float r=foot(p,sole[2],sole[3]);
  float body=.44*soft(p-vec2(-56.,-70.),vec2(1100.,825.));
  float castShadow=.25*soft(p-vec2(-465.,45.),vec2(1470.,450.));
  if(falling>0.){
   float trunk=max(limb(p,joints[0],joints[1],503.),limb(p,joints[1],joints[2],333.));
   float arms=max(limb(p,joints[1],joints[3],205.),limb(p,joints[1],joints[5],205.));
   arms=max(arms,max(limb(p,joints[3],joints[4],176.),limb(p,joints[5],joints[6],176.)));
   float legs=max(limb(p,joints[0],joints[7],270.),limb(p,joints[0],joints[8],270.));
   legs=max(legs,max(limb(p,joints[7],sole[0],195.),limb(p,joints[8],sole[2],195.)));
   body=mix(body,max(trunk,max(legs,arms)),falling);
   castShadow=mix(castShadow,.24*soft(p-joints[0].xz,vec2(1480.,2100.)),falling);
  }
  float alpha=min(.94,1.-(1.-body)*(1.-castShadow)*(1.-l)*(1.-r));
  shade=vec4(.005,.018,.026,1.)*alpha;
 }`;
 for(const [kind,source] of [[gl.VERTEX_SHADER,floorVertex],[gl.FRAGMENT_SHADER,floorPixel]]){
  const sh=gl.createShader(kind);
  gl.shaderSource(sh,source);
  gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(floor,sh);
 }
 gl.linkProgram(floor);
 if(!gl.getProgramParameter(floor,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(floor));
 const loc={};
 for(const k of ['dist','view','angles','center','sole[0]','falling','joints[0]'])loc[k]=gl.getUniformLocation(floor,k);
 function ground(deg,tilt,span,y,dist,z){
  gl.useProgram(floor);gl.bindVertexArray(null);
  gl.uniform2f(loc.angles,deg*Math.PI/180,tilt*Math.PI/180);
  gl.uniform2f(loc.center,y,z);
  gl.uniform1f(loc.falling,animator.down);
  if(animator.down>0)gl.uniform3fv(loc['joints[0]'],animator.contact);
  gl.uniform3fv(loc['sole[0]'],animator.feet);
  gl.uniform2f(loc.view,span*canvas.width/canvas.height,span);
  gl.uniform1f(loc.dist,dist);
  gl.depthMask(false);gl.enable(gl.BLEND);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(pr);
 }

 function draw(deg,tilt,span,y,dist,z,near){
  gl.viewport(0,0,canvas.width,canvas.height);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  // Fit each character's native height to the same frame.
  const scale=(body.height||1.68)/1.68,targetY=(4780-y)*scale;
  span*=scale;dist*=scale;z*=scale;
  if(y>1100)ground(deg,tilt,span,4780-targetY,dist,z);
  gl.uniform2f(U.angles,deg*Math.PI/180,tilt*Math.PI/180);
  gl.uniform1f(U.depthSpan,animator.down>0?6800.:2680.);
  gl.uniform3fv(U.skinTone,body.skinTone);
  gl.uniform1i(U.freckles,body.outfit.freckles?1:0);
  const kit=body.outfit;
  // Filled body regions differ between the athletic top and the lower-cut tanks.
  const male=bodyTypes[kit.body].sex==='Male';
  const denim=kit.pants===(male?4:3);
  const longPants=denim||kit.pants===1||kit.pants===2;
  gl.uniform1i(U.shirtPanel,1);
  gl.uniform4i(U.fitFlags,kit.body===2?1:0,(denim?1:0)+(kit.shoes===3?2:0),kit.jacket,kit.body);
  gl.uniform1i(U.pantsOn,longPants?1:0);
  gl.uniform1i(U.tankOn,!male&&kit.shirt!==0?1:0);
  const sleeveless=!male||kit.shirt===3?0:kit.shirt===0?1:2;
  gl.uniform4i(U.maleKit,sleeveless,male&&longPants?1:0,
    male&&kit.pants===3?1:0,male&&kit.shoes>0?1:0);
  gl.uniformMatrix4fv(U['bones[0]'],false,animator.bones);
  const [hx,hy,hz]=animator.focus,follow=(.9+.1*animator.down)*near;
  gl.uniform3f(U.target,follow*hx,targetY+follow*(hy-4252*scale),z+follow*(hz+12*scale));
  gl.uniform2f(U.view,span*canvas.width/canvas.height,span);
  gl.uniform1f(U.dist,dist);
  for(const {vao,part,count,format,offset,tex} of meshes){
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.bindVertexArray(vao);gl.uniform1i(U.part,part);

   gl.drawElements(gl.TRIANGLES,count,format,offset);

  }
 }
 draw.asPortrait=rig=>{
  const saved=animator;animator=rig;
  try{draw(0,0,Math.max(1570,1160*canvas.height/canvas.width),655,6400,-12,1)}
  finally{animator=saved}
 };
 draw.install=install;return draw;
}

'use strict';
(async()=>{
 const $=x=>document.getElementById(x),root=document.documentElement;
 const canvas=$('model'),stage=$('stage'),label=$('label'),angles=[...document.querySelectorAll('button[data-angle]')];
 const modes=[...document.querySelectorAll('[data-clip]')];
 const state={yaw:0,tilt:0,zoom:false,near:0,spin:false,art:false,clip:'',paused:false};
 let animator,viewMix=0,runMix=0,previousAngle=null;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 function press(el,on){
  if(el.getAttribute('aria-pressed')===String(on))return;
  el.classList.toggle('on',on);el.setAttribute('aria-pressed',String(on));
 }
 const menus={body:bodyTypes.map(({sex,build})=>build?sex+' · '+build:sex),...catalog,gloves:['None','Boxer']};
 const looks=[{body:0,head:0,freckles:false,shirt:0,jacket:0,pants:0,shoes:0},
              {body:1,head:0,gloves:0,shirt:3,jacket:0,pants:0,shoes:0},
              {body:2,head:0,gloves:0,shirt:3,jacket:2,pants:4,shoes:3}];
 let selected=looks[0];
 let current=null,version=0,noticeTimer;
 const panel=$('kit');
 const tabbar=$('slots');
 function slot(name){
  for(const btn of tabbar.children)press(btn,btn.dataset.slot===name);
  for(const row of panel.querySelectorAll('.gearRow'))row.classList.toggle('current',row.dataset.name===name);
 }
 const icons=['#f3f3ed','#827c48','#181819','#a39991'];
 const freckles=document.createElement('button');
 freckles.id='freckles';freckles.textContent='Freckles';
 freckles.onclick=()=>{
  selected.freckles=!selected.freckles;
  markSelections();changeParts();
 };
 const manLabels={head:['Original','Boxer'],shirt:[...catalog.shirt,'Gray tee'],pants:['Shorts','Cargo','Coveralls','Shorts','Jeans']};
 for(const [name,choices] of Object.entries(menus)){
  const title=name[0].toUpperCase()+name.slice(1);
  const tab=document.createElement('button');tab.dataset.slot=name;tab.textContent=title;
  tab.onclick=()=>slot(name);tabbar.appendChild(tab);
  const row=document.createElement('div');row.className='gearRow';row.dataset.name=name;
  row.innerHTML='<strong>'+title+'</strong><div class="picks" role="group" aria-label="'+title+'"></div>';
  (manLabels[name]?.length>choices.length?manLabels[name]:choices).forEach((value,i)=>{
   const b=document.createElement('button');b.textContent=value;b.dataset.choice=i;
   b.setAttribute('aria-label',title+' '+value);
   if(name==='shirt'){b.dataset.swatch='';b.style.setProperty('--swatch',icons[i])}
   b.onclick=()=>{
    if(selected[name]===i)return;
    if(name==='body'){slot('body');selected=looks[i]}
    else selected[name]=i;
    markSelections();changeParts();
   };
   // Keep soldier IDs stable while listing Normal before Heavy.
   if(name==='body'&&i===2)row.lastElementChild.insertBefore(b,row.lastElementChild.lastElementChild);
   else row.lastElementChild.appendChild(b);
  });
  if(name==='head')row.lastElementChild.appendChild(freckles);
  panel.appendChild(row);
 }
 function markSelections(){
  const man=bodyTypes[selected.body].sex==='Male';
  panel.classList.toggle('man',man);
  freckles.hidden=man||selected.head===0;
  press(freckles,!!selected.freckles);
  freckles.parentElement.classList.toggle('hasDetail',!freckles.hidden);
  for(const row of panel.querySelectorAll('.gearRow')){
   const name=row.dataset.name,choices=(man&&manLabels[name])||menus[name];
   for(const el of row.querySelectorAll('button[data-choice]')){
    const i=+el.dataset.choice;
    el.hidden=i>=choices.length;
    if(name==='head'&&choices[i]){
     el.textContent=choices[i];el.setAttribute('aria-label','Head '+choices[i]);
    }
    if(name==='pants'&&choices[i]){
     el.textContent=choices[i];el.setAttribute('aria-label','Pants '+choices[i]);
    }
    if(name==='pants'&&(i===0||i===3)){
     el.toggleAttribute('data-swatch',man);
     el.style.setProperty('--swatch',i===0?'#48474e':'#f3f3ed');
     el.setAttribute('aria-label',man?(i===0?'Pants Charcoal shorts':'Pants White shorts'):'Pants '+choices[i]);
     el.title=man?(i===0?'Charcoal shorts':'White shorts'):'';
    }
    press(el,i===selected[name]);
   }
   const t=tabbar.querySelector('[data-slot="'+name+'"]');
   t.hidden=row.hidden=!man&&name==='gloves';
   t.setAttribute('aria-label',name+', '+choices[selected[name]??0]);
  }
 }
 slot('body');markSelections();
 async function changeParts(){
  const revision=++version;
  panel.setAttribute('aria-busy','true');
  clearTimeout(noticeTimer);$('notice').hidden=true;
  const switching=selected.body!==current.outfit.body;
  noticeTimer=setTimeout(()=>{$('notice').textContent=switching?'Loading soldier…':'Fitting gear…';$('notice').hidden=false},230);
  try{
   const next=await assemble({...selected});
   if(revision!==version)return;
   let rig=animator;
   if(next.rig!==current.rig){
    rig=makeAnimator(next);
    rig.choose(state.clip,true);rig.seek(animator.phase);rig.advance(0);
   }
   draw.install(next,rig);
   current=next;animator=rig;
   if(switching){
    const number=String(next.outfit.body+1).padStart(2,'0');
    document.querySelector('h1 span').textContent=number;
    document.title='Soldier '+number+' · Modular wardrobe';
    canvas.setAttribute('aria-label',canvas.getAttribute('aria-label').replace(/Soldier [0-9]+/,'Soldier '+number));
    $('photo').alt='Soldier '+number+' portrait';
   }
   if(state.art)showArt(true);else paint();
   $('notice').hidden=true;
  }catch(err){
   if(revision!==version)return;
   console.error(err);selected=looks[current.outfit.body];Object.assign(selected,current.outfit);markSelections();
   $('notice').textContent=err&&err.assetUnreachable?assetErrorMessage:'Could not load the selection';$('notice').hidden=false;
  }finally{
   if(revision===version){
    clearTimeout(noticeTimer);panel.removeAttribute('aria-busy');
   }
  }
 }

 const picker=$('posePicker'),list=$('poseList');
 function menu(open,focusPicker=false){
  list.hidden=!open;
  picker.setAttribute('aria-expanded',String(open));
  if(open){
   const choice=modes.find(b=>b.dataset.clip===state.clip);
   choice.focus({preventScroll:true});
   if(choice.offsetTop<list.scrollTop||choice.offsetTop+choice.offsetHeight>list.scrollTop+list.clientHeight)
    list.scrollTop=choice.offsetTop;
  }else if(focusPicker)picker.focus({preventScroll:true});
 }
 picker.onclick=()=>menu(list.hidden);
 function stepPose(delta){
  const i=modes.findIndex(b=>b.dataset.clip===state.clip);
  choose(modes[(i+delta+modes.length)%modes.length].dataset.clip);
 }
 $('priorPose').onclick=()=>stepPose(-1);
 $('nextPose').onclick=()=>stepPose(1);
 document.addEventListener('pointerdown',e=>{
  if(!list.hidden&&!list.contains(e.target)&&!picker.contains(e.target))menu(false);
 });
 document.addEventListener('focusin',e=>{
  if(!list.hidden&&!list.contains(e.target)&&!picker.contains(e.target))menu(false);
 });
 document.addEventListener('keydown',e=>{
  if(list.hidden)return;
  if(e.key==='Escape'){menu(false,true);return}
  if(!list.contains(e.target))return;
  const delta={ArrowUp:-2,ArrowDown:2,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(!delta && e.key!=='Home' && e.key!=='End')return;
  e.preventDefault();e.stopPropagation();
  const i=modes.indexOf(e.target);
  modes[e.key==='Home'?0:e.key==='End'?modes.length-1:(i+delta+modes.length)%modes.length].focus();
 });
 function playback(){
  for(const el of modes){
   const active=el.dataset.clip===state.clip;
   press(el,active);
   if(active)$('poseLabel').textContent=el.textContent;
  }
  const done=animator.finished;
  $('pause').disabled=!state.clip;
  $('freeze').toggleAttribute('hidden',state.paused||done);
  $('resume').toggleAttribute('hidden',!state.paused||done);
  $('replay').toggleAttribute('hidden',!done);
  const action=(done?'Replay':state.paused?'Resume':'Pause')+' animation';
  $('pause').title=action;$('pause').setAttribute('aria-label',action);
 }
 function choose(clip,immediate=false){
  if(!list.hidden)menu(false,true);
  state.clip=clip;state.paused=false;
  const snap=immediate||reduced.matches||animator.down>.08;
  animator.choose(clip,snap);
  if(snap){
   viewMix=Number(Boolean(clip));runMix=Number(clip==='run');
   animator.advance(0);
  }
  last=0;playback();request();
 }
 function pauseClip(){
  if(!state.clip)return;
  if(animator.finished){choose(state.clip,true);return}
  state.paused=!state.paused;
  last=0;playback();request();
 }
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const norm=a=>((a+180)%360+360)%360-180;
 let draw=null,raf=0,last=0,goal=null,turnAt=0,zoomAt=0,ptr=null,px=0,py=0;
 function paint(){
  if(!draw||state.art)return;
  const {width,height}=canvas;
  draw(...framing(animator,height/width,state.yaw,state.tilt,state.near,viewMix,runMix));
  const d=norm(state.yaw);
  for(const el of angles)press(el,!state.spin&&Math.abs(norm(+el.dataset.angle-d))<.7&&Math.abs(state.tilt)<.6);
  const value=Math.round((d+360)%360)%360;
  if(value===previousAngle)return;
  previousAngle=value;
  $('degree').textContent=value+'°';
  $('dial').style.transform='rotate('+value+'deg)';
 }
 function resize(){
  if(!draw||state.art)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const d=Math.min(3,Math.max(1.25,window.devicePixelRatio||1),Math.sqrt(2700000/(w*h)),4096/Math.max(w,h));
  const ww=Math.round(w*d),hh=Math.round(h*d);
  if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh}
  paint();
 }
 function frame(now){
  raf=0;
  if(state.art||document.hidden)return;
  const elapsed=last?clamp(now-last,0,180):16.667;
  const dt=clamp(elapsed,1,58);last=now;
  if(!state.paused&&(state.clip||animator.blending)){
   animator.advance(elapsed/1000);
   if(animator.finished){state.paused=true;playback()}
  }
  const follow=reduced.matches?1:1-Math.exp(-dt*.023);
  const moveTarget=Number(Boolean(state.clip)),runTarget=Number(state.clip==='run');
  viewMix+=(moveTarget-viewMix)*follow;runMix+=(runTarget-runMix)*follow;
  if(Math.abs(moveTarget-viewMix)<.002)viewMix=moveTarget;
  if(Math.abs(runTarget-runMix)<.002)runMix=runTarget;
  let zoom=Number(state.zoom),snap=reduced.matches?1:(1-Math.exp(-dt*.015));
  state.near+=(zoom-state.near)*snap;
  if(now>zoomAt+385||Math.abs(zoom-state.near)<.002)state.near=zoom;
  if(goal!==null){
   state.yaw+=norm(goal-state.yaw)*snap;
   state.tilt*=1-snap;
   if(now>turnAt+420||(Math.abs(norm(goal-state.yaw))<.1&&Math.abs(state.tilt)<.1)){
    state.yaw=goal;state.tilt=0;goal=null;
   }
  }else if(state.spin)state.yaw=norm(state.yaw+dt*.027);
  paint();
  if(goal!==null||state.near!==zoom||state.spin||viewMix!==moveTarget||runMix!==runTarget||
    (!state.paused&&(state.clip||animator.blending)))request();
  else last=0;
 }
 function request(){if(!raf&&!state.art)raf=requestAnimationFrame(frame)}
 function spin(v){
  state.spin=v;goal=null;
  press($('spin'),v);$('turn').toggleAttribute('hidden',v);
  $('halt').toggleAttribute('hidden',!v);
  $('spin').lastElementChild.textContent=v?'Stop':'Spin';
  $('spin').setAttribute('aria-label',v?'Stop rotating':'Spin model');
  document.querySelector('#hint span').textContent=v?'Drag to stop':'Drag to rotate';
  request();
 }
 function select(angle){spin(false);turnAt=performance.now();goal=angle;request()}
 function showArt(on){
  if(on&&draw&&!canvas.getContext('webgl2').isContextLost()){
   if(Object.values(current.outfit).some(Boolean)){
    const headshot=makeAnimator(current);
    draw.asPortrait(headshot);
    $('photo').src=canvas.toDataURL('image/png');
   }else $('photo').src=originalArt;
  }
  spin(false);state.art=on;last=0;
  if(on&&raf){cancelAnimationFrame(raf);raf=0}
  root.classList.toggle('still',on);
  press($('art'),on);press($('three'),!on);
  if(!on){resize();request()}
 }
 if($('label').textContent!==assetErrorMessage)$('label').textContent='Opening 3D model…';
 try{
  current=await assemble(selected);
  animator=makeAnimator(current);
  draw=await portrait(canvas,current,animator);
  if(!reduced.matches)state.yaw=40;
  choose(reduced.matches?'':'walk',true);
  modes.forEach(el=>el.onclick=()=>choose(el.dataset.clip));
  $('pause').onclick=pauseClip;
  label.textContent='Soldier portrait';
  root.classList.add('ready');showArt(false);
  $('art').onclick=()=>showArt(true);
  $('three').onclick=()=>showArt(false);
  for(const [id,k] of [['near','zoom']]){
   $(id).onclick=()=>{if(k==="zoom")zoomAt=performance.now();state[k]=!state[k];press($(id),state[k]);request()}
  }
  $('spin').onclick=()=>spin(!state.spin);
  angles.forEach(a=>a.onclick=()=>select(+a.dataset.angle));
  canvas.onpointerdown=e=>{
   if(ptr!==null||e.button!==0)return;spin(false);
   ptr=e.pointerId;px=e.clientX;py=e.clientY;
   canvas.setPointerCapture(ptr);
  };
  canvas.onpointermove=e=>{
   if(e.pointerId!==ptr)return;
   const factor=185/Math.min(stage.clientHeight,stage.clientWidth);
   state.yaw=norm(state.yaw+(e.clientX-px)*factor);
   state.tilt=clamp(state.tilt+(e.clientY-py)*.15,-16,16);
   px=e.clientX;py=e.clientY;request();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(ptr===e.pointerId)ptr=null};
  canvas.ondblclick=()=>$('near').click();
  window.addEventListener('keydown',e=>{
   if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||state.art)return;
   if(e.code==='Space'&&(e.target===canvas||e.target===document.body)){
    e.preventDefault();if(!e.repeat)pauseClip();return;
   }
   if(e.key==='Home'){select(0);return}
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();spin(false);
   state.yaw=norm(state.yaw+(e.key==='ArrowLeft'?-5:e.key==='ArrowRight'?5:0));
   state.tilt=clamp(state.tilt+(e.key==='ArrowUp'?-4:e.key==='ArrowDown'?4:0),-16,16);request();
  });
  document.addEventListener('visibilitychange',()=>{
   last=0;
   if(document.hidden){cancelAnimationFrame(raf);raf=0}
   else request();
  });
  new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize',resize);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();showArt(true);root.classList.remove('ready');label.textContent='Restoring 3D…'});
  canvas.addEventListener('webglcontextrestored',()=>location.reload());
 }catch(err){
  console.error(err);root.classList.add('still');root.classList.remove('ready');label.textContent=err&&err.assetUnreachable?assetErrorMessage:'Open in a WebGL 2 browser to play animations';
 }
})();

