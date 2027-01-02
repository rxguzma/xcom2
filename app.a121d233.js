/* Walking_Xcom_v1 app: styles, markup and code, loaded by the thin HTML shell. */
(function(){
const css=":root{\n color-scheme:dark;\n --cyan:#86eaff;--ice:#dcf8ff;--white:#f2fcff;\n --rule:rgba(119,210,234,.45);--glass:rgba(5,31,45,.79);\n --left:max(5vw,env(safe-area-inset-left));--bottom:max(4.6vh,env(safe-area-inset-bottom));\n --width:clamp(278px,26vw,480px);--center:64.5%;\n --display:BarlowLocal,'Arial Narrow',sans-serif;\n --body:InterLocal,-apple-system,system-ui,sans-serif;\n --shot:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none;background:#05171e}\nbody{position:relative;height:100dvh;isolation:isolate;font:14px var(--body);color:var(--white);user-select:none;-webkit-user-select:none}\nbutton,a{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.6em;appearance:none;-webkit-appearance:none;font:700 18px/1.05 var(--display);text-transform:uppercase;letter-spacing:.045em;border:none;text-decoration:none;padding:0;touch-action:manipulation;background:none;color:var(--ice)}\nsvg{width:1.15em;height:1.15em;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\nbutton:focus-visible,canvas:focus-visible,a:focus-visible{outline:2px solid #fff;outline-offset:-3px}\n[hidden]{display:none!important}\n.studio,.veil,#stage,#photo,#model{position:absolute;inset:0}\n.studio{\n z-index:-2;background:#06202d 50% 50% /cover no-repeat;\n filter:saturate(.83) brightness(.91) blur(2.1px);transform:scale(1.016)\n}\n.studio:after{\n content:'';position:absolute;inset:0;\n background:linear-gradient(90deg,rgba(0,9,18,.71),rgba(1,20,28,.32) 27%,transparent 60%),\n radial-gradient(ellipse 37% 65% at 62% 40%,#69a8ad55,transparent),linear-gradient(180deg,#00101b44,transparent 40%,#00111e7a 98%)\n}\n#stage{left:calc(2 * var(--center) - 100%);overflow:hidden}\n#model{width:100%;height:100%;cursor:grab;touch-action:none;display:block}\n#model:active{cursor:grabbing}\n#photo{display:none;object-fit:contain;height:100%;width:auto;max-width:none;top:0;left:50%;transform:translateX(-50%);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent 100%);pointer-events:none}\n.veil{pointer-events:none;background:linear-gradient(0deg,rgba(1,11,19,.9),rgba(2,19,30,.47) 10%,transparent 22%),radial-gradient(ellipse 86% 98% at 58% 46%,transparent 49%,#000e1ba1 93%)}\n#console{\n position:absolute;left:var(--left);top:46%;transform:translateY(-50%);width:var(--width);\n filter:drop-shadow(0 7px 21px #0006)\n}\n.id{position:relative;display:flex;flex-direction:column;justify-content:center;padding:0 0 clamp(17px,2.3vh,31px);color:var(--white)}\n.eyebrow{\n display:flex;align-items:center;gap:12px;\n color:var(--cyan);font:700 clamp(11px,.9vw,17px)/1 var(--body);text-transform:uppercase;letter-spacing:.19em;\n text-shadow:0 0 10px #3bd9f358\n}\n.eyebrow:before{content:'';height:1.12em;width:1.75em;transform:skew(-25deg);background:linear-gradient(90deg,currentColor 24%,transparent 24% 38%,currentColor 38% 62%,transparent 62% 76%,currentColor 76%);}\n.eyebrow:after{content:'';height:1px;background:linear-gradient(90deg,#75d2eeaa,#00badd00);flex:1}\nh1{\n margin:.07em 0 .04em -.025em;font:700 clamp(56px,5.5vw,105px)/1 var(--display);\n letter-spacing:-.015em;text-transform:uppercase;text-shadow:0 0 18px #93deff3d\n}\nh1 span{color:var(--cyan)}\n.switch,.angles{\n display:flex;align-items:stretch;isolation:isolate;\n background:linear-gradient(130deg,#477c89,#609dafb8);\n gap:1px;padding:1px;clip-path:var(--shot);\n}\n.switch button,.angles button{\n position:relative;flex:1;min-height:clamp(45px,5.35vh,67px);font-size:clamp(16px,1.36vw,26px);color:#aad6e0;\n background:linear-gradient(180deg,#062431f5,#071a25f7);white-space:nowrap;\n}\n.switch button:last-child,.angles button:last-child{clip-path:var(--shot)}\n.switch button.on,.angles button.on{\n color:#031d28;background:linear-gradient(180deg,#c9f8fc 0,#86edff 47%,#60cddd);\n box-shadow:inset 0 1px 0 white, inset 0 -3px 0 #2797ad;\n}\n.switch svg,.angles svg{width:1.05em;height:1.05em;stroke-width:1.8}\n#options{\n margin-top:clamp(17px,3vh,42px);border-top:1px solid #8cdff1aa;\n background:repeating-linear-gradient(transparent 0 3px,#85c6e009 3px 4px),linear-gradient(90deg,#051f2de6,#0a3140cd 68%,#072838c4);\n position:relative;\n}\n#options:before,#options:after{\n content:'';pointer-events:none;position:absolute;width:28px;height:2px;background:var(--cyan);left:0;top:-1px;box-shadow:0 0 10px #65f6ff78\n}\n#options:after{top:auto;bottom:0;right:0;left:auto}\n#options button{\n display:flex;width:100%;justify-content:flex-start;gap:1em;position:relative;\n font-size:clamp(18px,1.58vw,32px);height:clamp(54px,7.25vh,87px);\n padding:0 6%;border-bottom:1px solid var(--rule);font-weight:700;color:#c4dae2;\n}\n#options button.on{color:var(--white)}\n#options svg{opacity:.77}\n#options button.on svg{color:var(--cyan);opacity:1;filter:drop-shadow(0 0 4px #48e7ff51)}\n.ind{display:block;flex:none;position:relative;width:.93em;height:.93em;border:1px solid #86c4ce9e;margin-left:auto}\n.on .ind{border-color:#8bf0fd}\n.on .ind:after{content:'';position:absolute;inset:20%;background:var(--cyan);box-shadow:0 0 9px #25dfffa3}\n#flight{position:absolute;bottom:var(--bottom);left:var(--center);transform:translateX(-50%);display:flex;align-items:center;flex-direction:column;gap:1.55vh}\n.angles{width:clamp(340px,29vw,560px)}\n.angles button{font-size:clamp(15px,1.2vw,23px);min-height:clamp(42px,4.75vh,60px);gap:.36em}\n#hint,.stillmsg{\n display:flex;align-items:center;gap:12px;justify-content:center;white-space:nowrap;\n color:var(--ice);font:700 clamp(10px,.8vw,16px)/1.15 var(--body);text-transform:uppercase;letter-spacing:.16em;text-shadow:0 2px 4px #00111c,0 1px 8px #00111c;\n}\n#hint svg{width:2.2em;color:#a3ebff}\n#bearing,.stillmsg{position:absolute;bottom:var(--bottom);height:clamp(42px,4.75vh,60px)}\n\n\n#bearing{right:max(4vw,env(safe-area-inset-right));display:flex;align-items:center;gap:1em;color:var(--cyan);font:700 16px/1 var(--display);letter-spacing:.08em}\n#dial{position:relative;width:34px;height:34px;border:1px solid #85d7ea97;border-radius:50%;background:radial-gradient(circle, #bbedff 1px,transparent 2px)}\n#dial:before{content:'';position:absolute;top:-4px;left:12px;border:4px solid transparent;border-top:9px solid var(--cyan)}\n#dial:after{content:'';position:absolute;left:15px;bottom:0;width:2px;height:4px;background:var(--cyan)}\n.still #photo{display:block}\n.still #model,.still #flight,.still #options,.still #bearing,.still:not(.ready) .switch,.stillmsg{display:none}\n.still .stillmsg{display:flex;left:var(--center);transform:translateX(-50%);text-align:center}\n@media(hover:hover){\n .switch button:not(.on):hover,.angles button:not(.on):hover,#options button:hover{background-color:#1c586f;color:white;box-shadow:inset 3px 0 var(--cyan),inset 0 0 60px #39c6ec33}\n \n}\n@media(min-aspect-ratio:1/1) and (max-width:1100px) {\n :root{--left:4vw;--width:28vw;--center:65.5%;--bottom:3.4vh}\n .angles{width:31vw}\n h1{font-size:6.1vw}\n .eyebrow{font-size:clamp(9px,1.15vw,12px)}\n .switch button,.angles button{font-size:clamp(12px,1.65vw,17px)}\n #options button{font-size:clamp(15px,1.95vw,21px);gap:.76em}\n #bearing{right:2vw;gap:6px;font-size:13px}\n #dial{transform-origin:50% 50%}\n}\n@media(min-aspect-ratio:1/1) and (max-height:565px){\n :root{--left:max(3.8vw,env(safe-area-inset-left));--width:26vw;--bottom:max(3.8vh,env(safe-area-inset-bottom))}\n .id{padding-bottom:4vh}\n h1{font-size:min(12.6vh,5.65vw);margin-top:4px}\n .eyebrow{font-size:clamp(8px,1.07vw,11px);letter-spacing:.13em;gap:7px}\n #console{top:45%}\n #options{margin-top:4vh}\n #options button{height:clamp(34px,10.8vh,52px);font-size:clamp(13px,3.6vh,19px)}\n .switch button,.angles button{min-height:clamp(32px,9.5vh,45px);font-size:clamp(13px,3.55vh,17px)}\n #hint{font-size:9px;height:auto}\n #bearing{height:36px;right:max(2vw,env(safe-area-inset-right))}\n #flight{gap:1.5vh}\n}\n@media(min-aspect-ratio:1/1) and (max-width:760px){\n .angles{width:37vw}#bearing,.switch svg,#hint{display:none}\n  .eyebrow{font-size:8px}\n}\n@media(max-aspect-ratio:1/1){\n :root{--center:50%;--pad:clamp(14px,4.65vw,34px);--top:calc(env(safe-area-inset-top) + 15px);--bottom:calc(env(safe-area-inset-bottom) + 14px);--row:clamp(44px,5.6vh,57px);--foot:calc(var(--row) * 2 + var(--bottom) + 8px);--head:clamp(54px,7.1vh,78px);--shot:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)}\n .studio{background-position:71% 40%;filter:saturate(.97) brightness(.94) blur(1.6px)}\n .studio:after{background:linear-gradient(180deg,rgba(0,12,19,.81) 0,rgba(0,15,23,.22) 22%,#1e888514 60%,#051723e6)}\n .veil{background:linear-gradient(0deg,#04141e,rgba(1,17,27,.92) calc(var(--foot) - 6px),transparent calc(var(--foot) + 88px))}\n #stage{inset:calc(var(--top) + var(--head)) 0 calc(var(--foot) - 28px);mask-image:linear-gradient(0deg,transparent,black 8%,black 97%,transparent)}\n #console{position:static;transform:none;filter:none;width:auto}\n header{position:absolute;top:var(--top);left:var(--pad);right:var(--pad);display:flex;gap:16px;align-items:center;justify-content:space-between;height:var(--head);border-bottom:1px solid var(--rule);padding-bottom:9px}\n h1{font-size:clamp(28px,min(8.5vw,4.02vh),52px);margin:3px 0 0}\n .id{padding:0;flex-shrink:0}\n .eyebrow{font-size:clamp(8px,min(2.25vw,1.3vh),13px);gap:7px;letter-spacing:.15em}\n .eyebrow:after{display:none}\n .switch{width:clamp(142px,42vw,248px);flex-shrink:0}\n .switch button{font-size:clamp(14px,3.55vw,20px);min-height:clamp(36px,4.8vh,48px);gap:.44em}\n .switch button:first-child{flex:.77}\n #options,#flight{position:absolute;left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);margin:0}\n #options{bottom:calc(var(--bottom) + var(--row) + 8px);display:flex;justify-content:center;align-items:stretch;background:#041d2ac9;border-color:#75cfed6b}\n #options:before,#options:after{width:15px;height:1px}\n #options button{height:var(--row);flex:1;font-size:clamp(14px,3.72vw,19px);padding:0;letter-spacing:.025em;gap:6px;min-width:0;justify-content:center;white-space:nowrap}\n #options button.on{color:var(--cyan)}\n #options button+button:before{content:'';position:absolute;left:0;height:43%;width:1px;background:#456c7a}\n #options svg{width:1.22em;height:1.22em}\n #flight{bottom:var(--bottom);height:var(--row)}\n .angles{width:100%;min-height:100%}\n .angles button{min-width:0;min-height:0;font-size:clamp(15px,4vw,21px);letter-spacing:.035em}\n #hint{position:absolute;bottom:calc(var(--row) * 2 + 20px);font-size:9px;letter-spacing:.15em;gap:9px}\n #bearing,.ind{display:none}\n .still #stage{bottom:calc(var(--bottom) + 3px)}\n .still .veil{background:linear-gradient(0deg,#03141ef0,transparent 15%)}\n .stillmsg{font-size:9px;max-width:92%;white-space:normal}\n #photo{max-width:none;mask-image:linear-gradient(0deg,transparent,#000 14%,#000 98%,transparent)}\n}\n@media(max-aspect-ratio:1/1) and (max-width:350px){\n .switch{width:127px}.switch svg{display:none}\n #options button{font-size:13px;gap:4px}\n #options svg{width:1.1em}\n}\n@media (min-aspect-ratio:1/1){\n #console:has(#near.on) ~ #flight #hint{display:none}\n}\n@media (max-aspect-ratio:1/1){\n #console:has(#near.on) ~ #flight #hint{display:flex}\n}\n\n/* The soldier has an unobstructed column from the rafters to the floor. */\n:root{--center:62%;--left:max(6vw,env(safe-area-inset-left));--width:clamp(285px,26vw,460px)}\n.studio{filter:saturate(.88) brightness(.97) blur(1.35px)}\n.studio:after{background:linear-gradient(90deg,rgba(0,8,15,.7),rgba(1,17,25,.38) 28%,transparent 56%),radial-gradient(ellipse 28% 54% at 61% 38%,#6299a149,transparent),linear-gradient(180deg,#00101b48,transparent 24%,transparent 76%,#00111e43 100%)}\n.veil{background:radial-gradient(ellipse 84% 99% at 57% 43%,transparent 47%,#000e1ba1 94%),linear-gradient(0deg,#00101a88,transparent 7%)}\n@media(min-aspect-ratio:1001/1000){\n #console{top:48%}\n #flight{position:static;transform:none;gap:2.25vh;flex-direction:column-reverse;align-items:stretch;margin-top:clamp(18px,3.4vh,40px)}\n #hint{justify-content:center;color:#c0e7f1;font-size:clamp(10px,.75vw,15px)}\n .angles{width:100%}\n .angles button{font-size:clamp(14px,1.18vw,25px)}\n #options{margin-top:clamp(14px,2.4vh,37px)}\n #options button{height:clamp(45px,6.6vh,84px)}\n .still #console{top:44%}\n #stage{left:calc(2 * var(--center) - 100%)}\n \n #bearing{bottom:max(3vh,env(safe-area-inset-bottom))}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:1100px){\n :root{--left:max(4vw,env(safe-area-inset-left));--width:30.5vw;--center:65%}\n .angles button{font-size:clamp(13px,1.6vw,18px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:600px){\n :root{--bottom:max(2.4vh,env(safe-area-inset-bottom));--width:clamp(194px,30.5vw,335px)}\n #console{top:45%} h1{font-size:min(12.1vh,6vw)}\n .id{padding-bottom:3vh}\n .switch button,.angles button{min-height:clamp(29px,8.7vh,45px);font-size:clamp(13px,3.5vh,18px)}\n #options{margin-top:3vh}\n #options button{height:clamp(33px,10vh,48px);font-size:clamp(14px,4vh,20px)}\n #flight{margin-top:3vh;gap:2.25vh}\n #hint{font-size:8px}\n #bearing{bottom:max(1.4vh,env(safe-area-inset-bottom));height:8vh}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:730px){\n #console{top:44%}\n #flight{gap:4px}\n .angles button{font-size:11px}\n #spin svg{display:none}\n}\n@media(min-aspect-ratio:1001/1000) and (min-width:2200px) and (max-height:1000px){\n .id h1{font-size:8.9vh}\n}\n@media(max-aspect-ratio:1/1){\n :root{--center:50%;--head:clamp(46px,6.8vh,78px);--top:calc(10px + env(safe-area-inset-top));--pad:clamp(12px,4vw,36px);--bottom:calc(11px + env(safe-area-inset-bottom))}\n .studio{background-position:68% 50%;filter:saturate(.92) brightness(1.03) blur(1.1px)}\n .studio:after{background:linear-gradient(180deg,rgba(0,12,19,.88) 0,rgba(0,15,23,.20) 17%,#1e888509 64%,#03101a36)}\n #stage{inset:calc(var(--top) + var(--head)) 0 calc(var(--foot) + 5px);mask-image:linear-gradient(0deg,transparent,black 3%,black 98%,transparent)}\n .veil{background:linear-gradient(0deg,#04141e,rgba(1,17,27,.91) calc(var(--foot) - 9px),transparent calc(var(--foot) + 52px)),linear-gradient(90deg,#00101c41,transparent 30%,transparent 70%,#00101c41)}\n #hint{bottom:calc(var(--row) * 2 + 13px);font-size:8px}\n #flight{gap:0}\n #options,#flight{width:min(100% - 2 * var(--pad),510px)}\n .still #stage{bottom:calc(var(--bottom) + 2px)}\n #photo{max-width:none}\n #options button.on{box-shadow:inset 0 -2px #7ae1fa75}\n}\n@media(max-aspect-ratio:1/1) and (max-height:675px){\n #hint{display:none!important}\n #stage{bottom:calc(var(--foot) - 3px)}\n}\n#standby{display:none}\n.still:not(.ready) #photo{display:none}\n.still:not(.ready) #standby{display:block;position:absolute;top:0;height:100%;width:auto;left:50%;transform:translateX(-50%);pointer-events:none}\n.still:not(.ready) .stillmsg{height:20px;bottom:1.25vh}\n@media (max-aspect-ratio:1/1) {\n .still:not(.ready) #stage{bottom:calc(var(--bottom) + 21px)}\n .still:not(.ready) .veil{background:linear-gradient(0deg,#05131c9c,transparent 4%)}\n}\n\n/* Motion controls share the camera panel, with one compact row on phones. */\n.still #playback{display:none}\n#playback{margin-top:clamp(15px,2.65vh,38px)}\n#motion{width:100%;padding:1px}\n#motion button{font-size:clamp(15px,1.28vw,24px);min-width:0;min-height:clamp(46px,5.75vh,70px);gap:.37em}\n#motion svg{width:1.23em;height:1.23em;stroke-width:1.9}\n#motion #pause{flex:0 0 15%;color:var(--cyan)}\n#motion #pause:disabled{cursor:default;color:#497482;box-shadow:none}\n#motion #pause svg{width:1em;height:1em}\n#motion #pause:not(:disabled):active{color:#031d28;background:var(--cyan)}\n#playback #options{margin-top:1.1vh}\n@media(min-aspect-ratio:1001/1000) and (max-width:1000px){\n #motion button{font-size:clamp(13px,1.63vw,16px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:790px){\n #motion button[data-clip] svg{display:none}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:600px){\n #playback{margin-top:2.75vh}\n #motion button{min-height:clamp(32px,9.3vh,48px);font-size:clamp(13px,3.42vh,17px)}\n #console{top:45%}\n #flight{margin-top:2.7vh}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:350px){\n #console{top:44%}\n #hint{display:none}\n #playback,#flight{margin-top:2vh}\n #console .id{padding-bottom:2vh}\n}\n@media(max-aspect-ratio:1/1){\n #playback{position:absolute;bottom:calc(var(--bottom) + var(--row) + 8px);height:var(--row);left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);display:flex;align-items:stretch;gap:7px;margin:0}\n #playback #options{position:relative;left:auto;bottom:auto;width:auto;flex:0 0 25%;transform:none;margin:0}\n #playback #options button{height:auto;font-size:clamp(13px,3.65vw,18px);gap:.35em}\n #motion{flex:1;min-width:0}\n #motion button{min-height:0;font-size:clamp(14px,3.9vw,20px);gap:.25em;letter-spacing:.025em}\n #motion #pause{flex:0 0 max(42px,15%)}\n #motion button[data-clip] svg{width:1.13em;height:1.13em}\n #hint{bottom:calc(var(--row) * 2 + 15px)}\n}\n@media(max-aspect-ratio:1/1) and (max-width:380px){\n #motion button[data-clip] svg{display:none}\n #playback #options svg{display:none}\n}\n/* Each item is independent. Narrow screens show one set of options at a time. */\n#kit{margin-top:clamp(10px,1.85vh,25px);padding:3px 9px;background:linear-gradient(115deg,#061f2eeb,#062733e0);border-top:1px solid #73c7de9e;border-bottom:1px solid #75c7dc75}\n#slots{display:none}\n.gearRow{height:clamp(42px,5.9vh,72px);display:grid;grid-template-columns:21.5% 1fr;align-items:center}\n.gearRow+.gearRow{border-top:1px solid #599bab4f}\n.gearRow strong{font:700 clamp(12px,1.03vw,18px) var(--display);color:#9ac7d3;text-transform:uppercase;letter-spacing:.09em;padding-left:5px}\n.picks{display:flex;gap:3px;height:calc(100% - 10px)}\n.picks button,#slots button{min-width:0;flex:1;letter-spacing:.025em;font-size:clamp(14px,1.07vw,20px);color:#c0e0e9;position:relative;white-space:nowrap}\n.picks button{border:1px solid transparent}\n.picks button.on{background:#1d6379a6;color:#beeffa;border:1px solid #76dbf1;box-shadow:inset 0 -2px #74d9ef}\n.picks button:hover:not(.on),#slots button:not(.on):hover{background:#32748555;color:white}\n.picks button[data-swatch]::before{content:\"\";display:inline-block;width:.6em;height:.6em;border:1px solid #ffffff66;border-radius:50%;background:var(--swatch)}\n.picks button[data-swatch]{gap:.38em}\n.still #kit,.still #notice{display:none}\n#notice{font:700 11px var(--body);text-transform:uppercase;letter-spacing:.1em;position:absolute;top:3.4vh;left:var(--center);transform:translateX(-50%);color:var(--ice);background:#051e2bec;border-left:2px solid var(--cyan);padding:9px 15px;box-shadow:0 4px 20px #0004;pointer-events:none;text-align:center}\n\n@media(min-aspect-ratio:1001/1000){\n :root{--width:clamp(322px,28.4vw,510px);--left:max(4.6vw,env(safe-area-inset-left));--center:63.5%}\n #playback{margin-top:clamp(10px,2vh,25px)}\n #flight{margin-top:clamp(10px,2vh,25px);gap:1.55vh}\n #playback #options button{height:clamp(38px,5.8vh,68px)}\n #console{top:46%}\n #console .id{padding-bottom:1.9vh}\n #console h1{font-size:min(8.25vh,5vw)}\n #bearing{bottom:max(1.8vh,env(safe-area-inset-bottom))}\n #kit{position:relative}\n #kit:before{position:absolute;content:'';width:20px;height:2px;background:var(--cyan);left:0;top:-1px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:1150px){\n :root{--left:max(3vw,env(safe-area-inset-left));--center:66.8%;--width:clamp(270px,33vw,344px)}\n .picks button{font-size:clamp(12px,1.4vw,15px)}\n .gearRow strong{font-size:12px;padding-left:0}\n #kit{padding:2px 5px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:700px){\n .gearRow{height:5.8vh}\n #motion button,.switch button,.angles button{min-height:6.5vh}\n #playback #options button{height:6vh}\n .picks{height:calc(100% - 6px)}\n #bearing{bottom:1vh;height:6.7vh}\n #console h1{font-size:7.9vh}\n}\n@media(max-aspect-ratio:1/1),(max-height:520px),(max-width:816px){\n #slots{display:flex;gap:1px;padding-bottom:4px}\n #slots button{color:#adcfda}\n #slots button.on{color:#8febff;box-shadow:inset 0 -2px #76dbee;background:linear-gradient(0deg,#24748b66,transparent)}\n .gearRow strong{display:none}\n .gearRow+.gearRow{border-top:0}\n .gearRow{display:none}\n .gearRow.current{display:block;height:auto}\n .picks{height:100%}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:520px), (min-aspect-ratio:1001/1000) and (max-width:816px){\n :root{--width:clamp(209px,32vw,333px)}\n #kit{padding:1px 3px 3px;margin-top:2vh}\n #slots{height:clamp(30px,8.7vh,42px)}\n #slots button{font-size:clamp(11px,1.61vw,15px);letter-spacing:.01em}\n .picks{height:clamp(28px,7.6vh,40px)}\n .picks button{font-size:clamp(12px,1.83vw,16px)}\n #flight{margin-top:2vh}\n #console h1{font-size:min(10.2vh,5vw)}\n #console{top:46.5%}\n .switch button,.angles button,#motion button{min-height:clamp(28px,8.45vh,48px)}\n #playback #options button{height:clamp(26px,8vh,38px)}\n #options button{font-size:14px}\n #hint{display:none}\n \n #dial{width:25px;height:25px}\n #dial:before{left:8px}#dial:after{left:11px}\n}\n@media(max-aspect-ratio:1/1){\n :root{--menu:clamp(84px,10.6dvh,112px)}\n #kit{position:absolute;left:50%;transform:translateX(-50%);width:min(100% - 2 * var(--pad),510px);bottom:calc(var(--foot) + 8px);height:var(--menu);padding:0 4px 4px;margin:0}\n #slots{height:52%}\n .gearRow.current{height:48%}\n .picks button,#slots button{font-size:clamp(14px,3.96vw,20px)}\n #stage{bottom:calc(var(--foot) + 12px + var(--menu))}\n #hint{display:none!important}\n #notice{top:calc(var(--top) + var(--head) + 6px);padding:6px 9px;font-size:9px}\n .still #stage{bottom:calc(var(--bottom) + 2px)}\n #motion button[data-clip] svg{display:none}\n .still .stillmsg{display:none}\n .still:not(.ready) .stillmsg{display:flex}\n}\n\n/* Keep the character switch in the wardrobe, including the compact tab bar. */\n#slots button:disabled{opacity:.45;cursor:default;pointer-events:none}\n@media(max-aspect-ratio:1/1){\n #slots button{font-size:clamp(12px,3.72vw,20px);letter-spacing:.015em}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #slots button{font-size:clamp(10px,1.5vw,13px)}\n}\n#kit.man [data-name=shirt] button[data-choice=\"3\"]{order:-1}\n#kit.man [data-name=pants] button[data-choice=\"0\"]{order:-2}\n#kit.man [data-name=pants] button[data-choice=\"3\"]{order:-1}\n#kit.man [data-name=pants] button:nth-child(3){flex:1.3}\n#kit.man [data-name=shirt] button[data-choice=\"3\"]{flex:1.19}\n#kit.man [data-name=pants] button[data-swatch]{flex:1.16;gap:.29em}\n@media(min-aspect-ratio:1001/1000){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks{gap:1px}\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:clamp(11px,.99vw,17px);letter-spacing:0;gap:.25em}\n}\n@media(max-aspect-ratio:1/1) and (max-width:360px){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:13px}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit.man :is([data-name=pants],[data-name=shirt]) .picks button{font-size:clamp(10px,1.46vw,12px)}\n}\n/* Freckles are a separate toggle within the two matching head options. */\n.picks.hasDetail{gap:2px}\n.hasDetail [data-choice=\"1\"]{flex:.7}\n.hasDetail [data-choice=\"2\"]{flex:1.16}\n.picks #freckles{flex:1.42;gap:.34em;border-color:#71bdce73;border-radius:4px;margin-left:3px}\n#freckles::before{content:\"\";width:.55em;height:.55em;border:1px solid #8fbfcc;border-radius:2px}\n#freckles.on::before{background:#94eeff;border-color:#94eeff;box-shadow:inset 0 0 0 1px #145465}\n@media(min-aspect-ratio:1001/1000){\n .picks.hasDetail button{font-size:clamp(11px,.96vw,17px);letter-spacing:0}\n}\n@media(max-aspect-ratio:1/1) and (max-width:360px){\n .picks.hasDetail button{font-size:13px}\n}\n/* One pose at a time, with all ten options within reach of the playback row. */\n@media(min-aspect-ratio:1001/1000){#playback{position:relative}}\n#playback{z-index:3}\n#motion :is(#nextPose,#priorPose){flex:0 0 clamp(38px,16%,65px);color:var(--cyan)}\n#motion #posePicker{flex:1;gap:.47em;letter-spacing:.015em;line-height:1}\n#posePicker span{display:block}\n#posePicker small{display:block;color:#17546a;font:700 clamp(8px,.64vw,11px)/1.05 var(--body);letter-spacing:.15em;margin-bottom:2px}\n#motion #posePicker svg{height:.95em;width:.95em;stroke-width:2.4}\n@media(max-aspect-ratio:1/1) and (max-width:355px){\n #playback #motion #posePicker{font-size:12px;gap:.15em}\n #motion :is(#priorPose,#nextPose,#pause){flex-basis:35px}\n}\n#posePicker[aria-expanded=\"true\"] svg{transform:rotate(180deg)}\n#poseList{position:absolute;bottom:calc(100% + 6px);left:0;right:0;padding:5px;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:3px;\n background:linear-gradient(148deg,#092f40,#041b27);border:1px solid #68b6ca;box-shadow:0 10px 28px #0008,0 -4px 25px #0005;max-height:58dvh;overflow:auto;overscroll-behavior:contain}\n#poseList button{height:clamp(32px,min(5.7vh,4.2vw),58px);font-size:clamp(14px,1.15vw,20px);letter-spacing:.035em;color:#c8e8ef;background:#15405490;border:1px solid transparent}\n#poseList button:hover,#poseList button:focus-visible{background:#21566c;color:white}\n#poseList button.on{border-color:#7be2f9;background:#226b80;color:#d8f9ff;box-shadow:inset 0 -2px #79dbec}\n@media(max-aspect-ratio:1/1){\n #poseList button{height:clamp(39px,5.7dvh,52px);font-size:clamp(15px,4.1vw,20px)}\n #motion #posePicker{font-size:clamp(14px,4vw,20px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-height:520px){\n #posePicker small{display:none}\n #poseList{gap:2px;padding:3px;max-height:52dvh}\n #poseList button{height:clamp(26px,9.2vh,41px);font-size:clamp(12px,3.8vh,15px)}\n #motion :is(#priorPose,#nextPose,#pause){flex-basis:16.5%}\n #motion #posePicker{font-size:clamp(12px,1.7vw,14px)}\n}\n/* Longer clothing lists share the original compact row layout. */\n#kit [data-name=body] [data-choice=\"1\"]{flex:1.48}\n#kit [data-name=body] [data-choice=\"2\"]{flex:1.62}\n#kit [data-name=body] .picks button{letter-spacing:0;padding-inline:1px}\n#kit [data-name=shoes] [data-choice=\"0\"]{flex:1.44}\n#kit [data-name=pants] button[data-choice=\"2\"]{flex:1.43}\n#kit [data-name=body] .picks,#kit [data-name=pants] .picks,#kit [data-name=shoes] .picks{gap:1px}\n#kit.man [data-name=pants] .picks button{font-size:clamp(11px,.93vw,17px);gap:.19em;letter-spacing:0;padding-inline:1px}\n#kit.man [data-name=pants] button[data-swatch]{flex:1.12}\n@media(max-aspect-ratio:1/1){\n #kit.man [data-name=pants] .picks button{font-size:clamp(11px,3.47vw,16px)}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit [data-name=body] .picks button,#kit [data-name=shoes] .picks button{font-size:clamp(11px,1.7vw,13px)}\n #kit.man [data-name=pants] .picks button{font-size:clamp(10px,1.54vw,12px)}\n}\n#kit [data-name=jacket] .picks{gap:1px}\n#kit [data-name=jacket] button{letter-spacing:0}\n#kit [data-name=jacket] button[data-choice=\"2\"]{flex:1.22}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit [data-name=jacket] button{font-size:clamp(10px,1.62vw,12px)}\n}\n/* A dedicated glove slot is available on the two male rigs. */\n#kit.man #slots [data-slot=body],#kit.man #slots [data-slot=head]{flex:.88}\n#kit.man #slots [data-slot=jacket],#kit.man #slots [data-slot=gloves]{flex:1.14}\n@media(max-aspect-ratio:1/1){\n #kit.man #slots button{font-size:clamp(11px,3.42vw,19px);letter-spacing:0}\n}\n@media(min-aspect-ratio:1001/1000) and (max-width:816px){\n #kit.man #slots button{font-size:clamp(9px,1.46vw,12px);letter-spacing:0;padding-inline:0}\n}\n@media(min-aspect-ratio:1001/1000) and (min-width:817px) and (min-height:521px){\n #kit.man .gearRow{height:clamp(30px,5.15vh,65px)}\n}";
const markup="<div class=\"studio\"></div>\n<main id=\"stage\">\n <img draggable=\"false\" id=\"photo\" alt=\"Soldier 01 portrait\">\n <img id=\"standby\" alt=\"Female Mechanic\"><canvas id=\"model\" tabindex=\"0\" aria-label=\"Full-body 3D model of Soldier 01. Drag to turn or use arrow keys. Space pauses or resumes animation.\">View this model in a browser with WebGL enabled.</canvas>\n</main>\n<div class=\"veil\"></div>\n<section id=\"console\" aria-label=\"Soldier view\">\n<header>\n <div class=\"id\"><div class=\"eyebrow\">Civilian militia</div><h1>Soldier <span>01</span></h1></div>\n <div class=\"switch\" role=\"group\" aria-label=\"Display\">\n  <button id=\"three\" aria-pressed=\"true\" class=\"on\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 2 22 7.5v9L12 22 2 16.5v-9ZM12 22v-9L2 7.5M12 13l10-5.5\"/></svg>3D</button>\n  <button id=\"art\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"12\" cy=\"9.5\" r=\"3\"/><path d=\"M6.5 20c0-7 11-7 11 0\"/></svg>Portrait</button>\n </div>\n</header>\n<div id=\"playback\">\n <div id=\"motion\" class=\"angles\" role=\"group\" aria-label=\"Pose controls\">\n  <button id=\"priorPose\" aria-label=\"Previous pose\" title=\"Previous pose\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n  <button id=\"posePicker\" aria-expanded=\"false\" aria-controls=\"poseList\" class=\"on\" title=\"Choose pose\">\n   <span><small>Pose</small><span id=\"poseLabel\" aria-live=\"polite\">Stand</span></span>\n   <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 15l7-7 7 7\"/></svg>\n  </button>\n  <button id=\"nextPose\" aria-label=\"Next pose\" title=\"Next pose\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n  <button id=\"pause\" aria-label=\"Pause animation\" title=\"Pause animation\" disabled>\n   <svg id=\"freeze\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path stroke-width=\"4\" d=\"M8 5v14M16 5v14\"/></svg>\n   <svg hidden id=\"resume\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 4v16l13-8Z\" fill=\"currentColor\"/></svg>\n   <svg hidden id=\"replay\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 4v6h6M4 10a8.2 8.2 0 1 1 .7 6\" stroke-width=\"2.4\"/></svg>\n  </button>\n </div>\n <div id=\"poseList\" hidden role=\"group\" aria-label=\"Select pose\">\n  <button data-clip=\"\" title=\"Original standing pose\">Stand</button>\n  <button data-clip=\"idle\">Idle</button>\n  <button data-clip=\"walk\">Walk</button>\n  <button data-clip=\"run\">Run</button>\n  <button data-clip=\"crouch\">Crouch</button>\n  <button data-clip=\"crouchWalk\">Crouch Walk</button>\n  <button data-clip=\"aim\">Aim</button>\n  <button data-clip=\"shoot\">Shoot</button>\n  <button data-clip=\"reload\">Reload</button>\n  <button data-clip=\"death\">Death</button>\n  <button data-clip=\"sit\">Sit</button>\n  <button data-clip=\"bike\">Bike</button>\n </div>\n<div id=\"options\" role=\"group\" aria-label=\"Appearance\">\n <button id=\"near\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"7.5\"/><path d=\"M16 16l6 6M7 10.5h7M10.5 7v7\"/></svg>Close-up<i class=\"ind\"></i></button>\n</div>\n</div>\n<div id=\"flight\">\n <div id=\"hint\"><svg viewBox=\"0 0 31 14\"><path d=\"M30 7H2m6-6L2 7l6 6\"/></svg><span>Drag to rotate</span><svg viewBox=\"0 0 31 14\"><path d=\"M1 7h28m-6-6 6 6-6 6\"/></svg></div>\n <div class=\"angles\" role=\"group\" aria-label=\"Model angle\">\n <button data-angle=\"0\" class=\"on\" aria-pressed=\"true\">Front</button>\n <button data-angle=\"40\" aria-pressed=\"false\" aria-label=\"Three-quarter view\">\u00be view</button>\n <button data-angle=\"90\" aria-pressed=\"false\">Profile</button>\n <button id=\"spin\" aria-pressed=\"false\"><svg id=\"turn\" viewBox=\"0 0 24 24\"><path d=\"M20 8a9 9 0 1 0 0 8M15 8h6V2\"/><path d=\"m10 8 5 4-5 4Z\"/></svg><svg id=\"halt\" hidden viewBox=\"0 0 24 24\"><path stroke-width=\"4\" d=\"M8 5v14M16 5v14\"/></svg><span>Spin</span></button>\n </div>\n</div>\n</section>\n<div id=\"notice\" role=\"status\" hidden></div>\n<div id=\"bearing\" aria-hidden=\"true\"><span id=\"degree\">0\u00b0</span><div id=\"dial\"></div></div>\n<div class=\"stillmsg\" id=\"label\" role=\"status\">Open in a browser to play animations</div>\n<!-- Grab3D \u00b7 https://grab3d.com/models/characters/man-base-character/ \u00b7 CC0-1.0 -->";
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
  const src=await gunzip(key),n=new DataView(src.buffer).getUint32(0,true);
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
// Grab3D Female Mechanic, CC0 1.0, https://grab3d.com/models/characters/female-mechanic/
const equippedParts=new Map();
function texture(id){
 if(!id)return null;
 return cached(materialCache,id,async()=>{
  const blob=new Blob([await fileBytes(id)],{type:'image/jpeg'});
  const bitmap=await imageFrom(blob);return {key:String(id),id,bitmap};
 });
}
function equip(key,texKey){
 return cached(equippedParts,key,async()=>{
  const [data,mat]=await Promise.all([part(key),texture(texKey)]);
  return Object.freeze({...data,style:0,mat});
 });
}
let mechanicActor;
function assemble(){
 if(!mechanicActor)mechanicActor=Promise.all([motion('mechanicRig'),equip('mechanic','mechanicTex'),texture('mechanicNrm'),texture('mechanicRough'),equip('dirtBike','dirtBikeTex')]).then(([rig,base,normalMap,roughMap,bike])=>{
  const scene={...rig.scene,accessors:rig.scene.accessors.slice()};
  scene.accessors[0]={...scene.accessors[0],count:base.n};
  const bytes=i=>i===3?new Uint8Array(base.v.buffer):i===5?rig.bind:rig.clips;
  return Object.freeze({rig,scene,bytes,base,normalMap,roughMap,height:1.70,focus:[0,4320,-30],parts:[base],bike});
 });
 return mechanicActor;
}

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
  if(!name&&clips.stand)name='stand';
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
  const lift=active==='bike'?0:-minY+running*Math.max(0,minY-.018);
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
 return {wide,choose,advance,bones,feet,focus,contact,get clip(){return active},seek(p){phase=Math.min(1,Math.max(0,p))},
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
 let span=full*(1-u)+detail*u;
 if(animator.clip==='bike'&&u<0.5){span=Math.max(span, 6000+3950*Math.abs(Math.sin(yaw*Math.PI/180)));}
 const y=(2375+530*duck+2040*fall)*(1-u)+(528+485*aim)*u;
 const cameraPitch=tilt*(.32+.68*u)-fall*(40+29*u);
 const z=-12+(100*viewMix-304*runMix-126*duck-1755*fall)*(1-u)+655*aim*u;
 if(animator.clip==='bike'&&u<0.5){
  const bikeSide=Math.abs(Math.sin(yaw*Math.PI/180));
  const bikeFront=Math.min(1.,bikeSide/Math.sin(40*Math.PI/180));
  const screenShift=1500*bikeFront+(2150-1500)*Math.max(0.,(bikeSide-Math.sin(40*Math.PI/180))/(1-Math.sin(40*Math.PI/180)));
  return [yaw,cameraPitch,span,y-screenShift,12800-6850*u,z,u];
 }
 return [yaw,cameraPitch,span,y,12800-6850*u,z,u];
}

async function portrait(canvas,body,animator){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const pr=gl.createProgram();
 const vert=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 normal;
 layout(location=3) in vec2 uv;
 layout(location=4) in uvec4 joints;
 layout(location=5) in vec4 weights;
 uniform mat4 bones[${body.scene.skins[0].joints.length}];
 uniform float depthSpan;
 uniform float rigid;
 uniform vec3 target;
 out vec3 n,p;
 out vec2 st;
 uniform vec2 view,angles;
 uniform float dist;
 void main(){
  float a=angles.x,b=angles.y;
  mat3 r=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
  r=mat3(1.,0.,0.,0.,cos(b),-sin(b),0.,sin(b),cos(b))*r;
  vec4 w=weights/max(dot(weights,vec4(1.)),.0001);
  mat4 skin=rigid>0.5?mat4(1.):(bones[joints.x]*w.x+bones[joints.y]*w.y+bones[joints.z]*w.z+bones[joints.w]*w.w);
  vec3 local=(skin*vec4(position,1.)).xyz*(4780./1.68);
  p=r*(local-target);
  gl_Position=vec4(2.*p.xy/view,-p.z/depthSpan,1.-p.z/dist);
  st=uv;
  n=r*(mat3(skin)*normal);
 }`;
 const frag=`#version 300 es
 precision highp float;
 in vec3 n,p;
 in vec2 st;
 uniform float dist;
 uniform sampler2D ink;
 uniform sampler2D nmap;
 uniform sampler2D rmap;
 out vec4 fragColor;
 float sat(float a){return clamp(a,0.,1.);}
 void main(){
  vec3 N=normalize(n);
  vec3 V=normalize(vec3(0.,0.,dist)-p);
  // Screen-space tangent frame from the skinned position and UV.
  // No stored tangents, so the frame follows skinning automatically.
  vec3 dp1=dFdx(p), dp2=dFdy(p);
  vec2 duv1=dFdx(st), duv2=dFdy(st);
  vec3 dp2perp=cross(dp2,N);
  vec3 dp1perp=cross(N,dp1);
  vec3 T=dp2perp*duv1.x+dp1perp*duv2.x;
  vec3 B=dp2perp*duv1.y+dp1perp*duv2.y;
  float tlen=max(dot(T,T),dot(B,B));
  if(tlen>1e-12){
   float inv=inversesqrt(tlen);
   T*=inv; B*=inv;
   vec3 tn=texture(nmap,st).xyz*2.-1.;
   tn.xy*=.9;
   tn=normalize(tn);
   N=normalize(T*tn.x+B*tn.y+N*max(tn.z,.05));
  }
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
  vec3 edge=amber*(.50*pow(hot,2.4)+.21*hot*rim)+blue*(.57*cold*cold+.34*cold*rim);
  vec3 col=texture(ink,st).rgb;
  col*=mix(vec3(.67,.6,.62),vec3(1.07,1.065,1.07),k);
  float rough=texture(rmap,st).r;
  float shine=pow(spec,mix(22.,10.,rough));
  col+=edge*.76+vec3(.028)*shine*mix(1.05,.8,rough);
  col*=vec3(.965,.976,.99);
  col+=vec3(.018,.06,.088)*(1.-k);
  fragColor=vec4(col,1.);
 }`;
 for(let [t,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const shader=gl.createShader(t);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(pr,shader);
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const U={};for(let k of ['angles','target','depthSpan','dist','view','bones[0]','nmap','rmap','rigid'])U[k]=gl.getUniformLocation(pr,k);
 gl.uniform1i(U.nmap,1);gl.uniform1i(U.rmap,2);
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
  gl.bindTexture(gl.TEXTURE_2D,getTex(model.normalMap||null));
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D,getTex(model.roughMap||null));
  gl.activeTexture(gl.TEXTURE0);
  meshes=body.parts.map(({key:id,v,idx,mat})=>{
   if(gpu.has(id))return gpu.get(id);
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
   setData(gl.ELEMENT_ARRAY_BUFFER,idx);
   const gpuPart={vao,buffers,count:idx.length,format:gl.UNSIGNED_INT,offset:0,tex:getTex(mat)};
   gpu.set(id,gpuPart);
   return gpuPart;
  });
  gl.bindVertexArray(null);
 }
 install(body);

 let bikeMesh=null, flatN=null, flatR=null;
 if(body.bike){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,body.bike.v,gl.STATIC_DRAW);
  for(const [loc,n,offset] of [[0,3,0],[1,3,12],[3,2,24],[4,4,32],[5,4,36]]){
   gl.enableVertexAttribArray(loc);
   if(loc===4)gl.vertexAttribIPointer(loc,4,gl.UNSIGNED_BYTE,52,offset);
   else gl.vertexAttribPointer(loc,n,gl.FLOAT,false,52,offset);
  }
  const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,body.bike.idx,gl.STATIC_DRAW);
  bikeMesh={vao,count:body.bike.idx.length,tex:getTex(body.bike.mat)};
  gl.bindVertexArray(null);
  flatN=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,flatN);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,255,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  flatR=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,flatR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([150,150,150,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 }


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
 uniform float bikeShadow;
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
  if(bikeShadow>.5){
   vec2 rear=(p-vec2(0.,-2253.))/vec2(230.,620.);
   vec2 front=(p-vec2(0.,1955.))/vec2(230.,620.);
   vec2 rearSoft=(p-vec2(0.,-2253.))/vec2(650.,1050.);
   vec2 frontSoft=(p-vec2(0.,1955.))/vec2(650.,1050.);
   vec2 middle=(p-vec2(0.,-150.))/vec2(850.,2550.);
   float tireShadow=.94*max(exp(-dot(rear,rear)),exp(-dot(front,front)));
   float spread=.45*max(exp(-dot(rearSoft,rearSoft)),exp(-dot(frontSoft,frontSoft)));
   alpha=1.-(1.-tireShadow)*(1.-spread)*(1.-.48*exp(-dot(middle,middle)));
  }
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
 for(const k of ['dist','view','angles','center','sole[0]','falling','joints[0]','bikeShadow'])loc[k]=gl.getUniformLocation(floor,k);
 function ground(deg,tilt,span,y,dist,z){
  gl.useProgram(floor);gl.bindVertexArray(null);
  gl.uniform2f(loc.angles,deg*Math.PI/180,tilt*Math.PI/180);
  gl.uniform2f(loc.center,y,z);
  gl.uniform1f(loc.falling,animator.down);
  gl.uniform1f(loc.bikeShadow,animator.clip==='bike'?1.:0.);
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
  const scale=(body.height||1.68)/1.68,targetY=(4780-y)*scale;
  span*=scale;dist*=scale;z*=scale;
  if(y>1100)ground(deg,tilt,span,4780-targetY,dist,z);
  gl.uniform2f(U.angles,deg*Math.PI/180,tilt*Math.PI/180);
  gl.uniform1f(U.depthSpan,animator.down>0?6800.:2680.);
  gl.uniformMatrix4fv(U['bones[0]'],false,animator.bones);
  const [hx,hy,hz]=animator.focus,follow=(.9+.1*animator.down)*near;
  gl.uniform3f(U.target,follow*hx,targetY+follow*(hy-4252*scale),z+follow*(hz+12*scale));
  gl.uniform2f(U.view,span*canvas.width/canvas.height,span);
  gl.uniform1f(U.dist,dist);
  gl.uniform1f(U.rigid,0);
  for(const {vao,count,format,offset,tex} of meshes){
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.bindVertexArray(vao);
   gl.drawElements(gl.TRIANGLES,count,format,offset);
  }
  if(bikeMesh&&animator.clip==='bike'){
   gl.uniform1f(U.rigid,1);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,flatN);
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,flatR);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,bikeMesh.tex);
   gl.bindVertexArray(bikeMesh.vao);
   gl.drawElements(gl.TRIANGLES,bikeMesh.count,gl.UNSIGNED_INT,0);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,getTex(body.normalMap||null));
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,getTex(body.roughMap||null));
   gl.activeTexture(gl.TEXTURE0);
   gl.uniform1f(U.rigid,0);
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
 let animator,viewMix=0,runMix=0,previousAngle=null,current=null;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 function press(el,on){
  if(el.getAttribute('aria-pressed')===String(on))return;
  el.classList.toggle('on',on);el.setAttribute('aria-pressed',String(on));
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
   const headshot=makeAnimator(current);
   draw.asPortrait(headshot);
   $('photo').src=canvas.toDataURL('image/png');
  }
  spin(false);state.art=on;last=0;
  if(on&&raf){cancelAnimationFrame(raf);raf=0}
  root.classList.toggle('still',on);
  press($('art'),on);press($('three'),!on);
  if(!on){resize();request()}
 }
 if($('label').textContent!==assetErrorMessage)$('label').textContent='Opening 3D model…';
 try{
  current=await assemble();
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

