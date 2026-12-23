'use strict';
window.pulseStyles = ":root{color-scheme:dark;--page:#101115;--panel:#16171d;--stroke:#2b2d35;--dim:#a1a5b2;--fg:#f4f4f7;--accent:#ff844e;--gold:#ffbf55;--green:#68dca0;--side:clamp(266px,21vw,318px);--head:72px;--pad:clamp(26px,3vw,56px);--mono:'SFMono-Regular',Consolas,'Liberation Mono','DejaVu Sans Mono',monospace;font:16px -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;background:var(--page);color:var(--fg);-webkit-font-smoothing:antialiased}\n*,*:before,*:after{box-sizing:border-box}\nbody,h1,h2,h3,p,form{margin:0}\nbody{min-width:320px}\nbutton,input,textarea{font:inherit;color:inherit}\nbutton{border:none;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:9px;font-weight:500;transition:background .15s,color .15s,box-shadow .15s;white-space:nowrap;touch-action:manipulation}\nbutton:hover{color:white}\nbutton:active{transform:translateY(1px)}\nbutton:focus-visible,summary:focus-visible,input:not(#command):focus-visible{outline:2px solid var(--accent);outline-offset:3px}\nsvg{display:block;flex-shrink:0}\ni{display:inline-flex;align-items:center;justify-content:center;font-style:normal}\n[hidden]{display:none!important}\n::selection{background:#ff935455;color:var(--fg)}\n*{scrollbar-color:var(--stroke) transparent;scrollbar-width:thin}\n#top{height:var(--head);display:flex;align-items:center;background:var(--panel);border-bottom:1px solid var(--stroke);position:relative;z-index:4}\n.brandbox{width:var(--side);padding:0 0 0 26px;display:flex;align-items:center;gap:14px;flex-shrink:0}\n.brand{font-size:1.28rem;letter-spacing:-.7px;font-weight:700;gap:11px}\n.brand>span>span{font-weight:400;color:var(--muted)}\n#nav{display:flex;height:100%;margin-left:var(--pad);gap:clamp(22px,2.4vw,48px)}\n#nav button,#tabs button{position:relative;color:var(--muted);font-weight:500;font-size:.95rem;gap:9px}\n#nav button:hover,#tabs button:hover{color:white}\n#nav .current,#tabs .on{color:var(--accent);font-weight:600}\n#nav .current:after,#tabs .on:after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:var(--accent);border-radius:4px 4px 0 0}\n#account{display:flex;align-items:center;gap:21px;margin-left:auto;margin-right:var(--pad)}\n#xp{color:var(--gold);gap:6px;font-size:.94rem}\n#xp:hover{color:var(--fg)}\n#xp i svg{width:18px}\n.vsep{height:25px;border-left:1px solid var(--stroke)}\n#avatar{display:block;width:38px;height:38px;border-radius:50%;overflow:hidden;background:var(--tint);box-shadow:0 0 0 1px var(--tint);transition:box-shadow .2s}\n#profile{color:var(--dim);gap:10px}\n#profile:hover #avatar{box-shadow:0 0 0 2px var(--accent)}\n#profile i svg{width:16px}\n#shell{min-height:calc(100dvh - var(--head))}\n#sidebar{width:var(--side);background:var(--panel);border-right:1px solid var(--stroke);position:fixed;top:var(--head);bottom:0;display:flex;flex-direction:column;z-index:3}\n#sidebarTop{padding:30px 26px 26px}\n.sidehead{display:flex;justify-content:space-between;align-items:center}\nh2{font-size:1.15rem;line-height:1.4;letter-spacing:-.45px}\n.stat{display:flex;align-items:center;justify-content:space-between;color:var(--dim);font-size:.865rem;margin-top:16px}\n.stat b{color:var(--accent);font-weight:600}\n.track{margin-top:11px;background:var(--stroke);height:6px;border-radius:5px;overflow:hidden}\n.track div{width:0;height:100%;background:var(--accent);border-radius:5px;transition:width .25s}\n.sidebody{flex:1;overflow-y:auto;padding:0 14px;min-height:0}\n#course{border-top:1px solid var(--stroke);padding-top:12px;padding-bottom:16px}\n.module{margin:1px 0 3px}\n.modulehead{border-radius:8px;display:flex;justify-content:flex-start;gap:12px;padding:13px 10px 13px 11px;width:100%;font-size:1rem;font-weight:600;color:var(--fg);letter-spacing:-.25px}\n.modulehead .count{margin-left:auto;font-size:.82rem;font-weight:400;letter-spacing:0;color:var(--muted);font-variant-numeric:tabular-nums}\n.modulehead .count.full{color:var(--green)}\n.modulehead>svg:last-child{width:16px;color:var(--muted);transition:transform .18s}\n.modulehead[aria-expanded=true]>svg:last-child{transform:rotate(180deg)}\n.modulehead:hover,.lesson:not(.active):hover,#utilities button:hover,.quiet:hover{background:#ffffff08;color:var(--fg)}\n.lessons{padding:1px 0 6px;position:relative;display:grid;gap:1px}\n.lessons:before{content:'';position:absolute;top:22px;bottom:25px;left:22px;border-left:1px dashed var(--stroke)}\n.lesson{width:100%;min-height:43px;position:relative;color:var(--muted);border-radius:8px;display:flex;justify-content:flex-start;text-align:left;white-space:normal;line-height:1.4;font-size:.91rem;padding:9px 5px 9px 15px;gap:14px;letter-spacing:-.16px}\n.lesson.active{color:var(--accent);background:var(--tint);font-weight:600}\n.node{width:15px;height:15px;flex-shrink:0;border-radius:50%;border:1.5px solid var(--stroke);background:var(--panel);display:inline-grid;place-items:center}\n.lesson.active .node{border-color:var(--accent);border-width:1.5px;background:var(--tint)}\n.lesson.active .node:before{content:'';border-radius:50%;width:7px;height:7px;background:var(--accent)}\n.lesson .node.passed{border:0;background:var(--green);color:var(--panel)}\n.node.passed:before{display:none}\n.node.passed svg{stroke-width:3}\n#utilities{padding:12px 14px;border-top:1px solid var(--stroke);display:grid;gap:3px}\n#utilities button{color:var(--dim);border-radius:8px;justify-content:flex-start;padding:12px;font-size:.91rem;gap:12px}\n#utilities button:not(:last-child),#mobileMenu,#closeNav,#cover{display:none}\nmain{margin-left:var(--side);padding:clamp(22px,3.55vh,40px) var(--pad) 26px}\n#work{margin:auto;max-width:1260px}\n#hero{border-radius:15px;position:relative;isolation:isolate;overflow:hidden;background:var(--panel);height:clamp(155px,14vw,210px);display:flex;align-items:center}\n#hero:after{position:absolute;inset:0;box-shadow:inset 0 0 0 1px #ffffff12;content:'';border-radius:inherit;pointer-events:none}\n#vista,.shade{position:absolute;right:0;top:0;width:100%;height:100%;z-index:-1;image-rendering:pixelated}\n.heroinfo{padding-left:clamp(24px,2.4vw,40px);max-width:64%}\n.crumb,#meta,#meta span,.bar,.helpkeys,.helpkeys span,#actions{display:flex;align-items:center}\n.crumb{gap:12px;color:var(--muted);font-size:.9rem;letter-spacing:.05px}\n#modName{color:var(--accent);font-weight:600}\n.divide{color:var(--stroke);font-weight:400}\nh1{font-size:clamp(2rem,2.8vw,2.75rem);letter-spacing:-1.3px;line-height:1.13;font-weight:700;margin:14px 0 20px;text-shadow:0 1px 5px #17152129}\n#meta{gap:19px;color:var(--fg);line-height:1.4;font-size:.91rem}\n#meta span{gap:7px}\n#meta .reward{color:var(--gold);font-weight:600}\n#meta .reward svg{width:16px}\n#meta span:nth-child(2) svg{color:var(--muted)}\n#meta span.finished{color:var(--green)}\n#meta .bars{height:15px;display:flex;align-items:flex-end;gap:3px}\n.bars b{display:block;width:3px;height:6px;border-radius:1px;background:currentColor}\n.bars b:nth-child(2){height:10px}\n.bars b:nth-child(3){height:14px}\n.bars.easy{color:var(--muted)}.bars.medium{color:var(--accent)}.bars.hard{color:var(--accent)}\n.bars.easy b:not(:first-child),.bar";
;window.pulseLoaded++;

window.pulseStyles += "s.medium b:last-child{opacity:.38}\n#instructions{margin:clamp(14px,2.15vh,24px) 0 22px}\n.bar{height:54px;border-bottom:1px solid var(--stroke);justify-content:space-between}\n#tabs{display:flex;align-self:stretch;gap:30px}\n#tabs button{font-size:1rem;padding:0 2px}\n#hint{font-size:.885rem;background:var(--panel);box-shadow:inset 0 0 0 1px var(--stroke);padding:9px 14px;border-radius:8px;color:var(--fg);gap:7px;margin-bottom:6px}\n#hint svg{color:var(--accent);width:17px;height:17px}\n#hint:hover,#hint[aria-expanded=\"true\"]{color:var(--accent);background:var(--soft);box-shadow:inset 0 0 0 1px var(--tint)}\n#description{font-size:1.045rem;color:var(--muted);line-height:1.66;margin-top:18px;max-width:1000px}\nstrong{font-weight:650;color:var(--fg)}\ncode,kbd,.bash{font-family:var(--mono)}\ncode{color:var(--accent);background:var(--tint);padding:2px 6px;font-size:.92em;border-radius:5px;overflow-wrap:anywhere}\n#tip{background:var(--soft);border-radius:9px;border:1px solid var(--tint);margin-top:16px;padding:14px 18px;font-size:.96rem;line-height:1.65;color:var(--fg)}\n#tip .tipTitle{font-size:.9rem;color:var(--gold);font-weight:600;margin-bottom:4px}\n#tip details{margin-top:8px}\nsummary{cursor:pointer;width:fit-content;color:var(--accent);font-size:.885rem}\n.step{display:flex;gap:10px;justify-content:space-between;align-items:center;background:var(--panel);border:1px solid var(--stroke);margin-top:8px;padding:6px 12px;border-radius:7px}\n.step code,.example code{background:transparent;color:var(--fg);padding:0}\n.step button,.example button{color:var(--accent);font-size:.85rem;padding:6px 0 6px 10px}\n#terminal{border:1px solid #34353e;background:#0a0c10;border-radius:14px;display:flex;overflow:hidden;flex-direction:column;min-height:286px;height:clamp(300px,calc(100dvh - var(--head) - clamp(155px,14vw,210px) - 320px),520px);box-shadow:0 5px 18px #0000000c}\n#termbar{background:#1d1e25;display:flex;height:48px;align-items:center;gap:12px;padding:0 14px 0 20px;flex-shrink:0;border-bottom:1px solid #2b2c33}\n.dots{display:flex;gap:7px;margin-right:7px}\n.dots i{width:11px;height:11px;background:#fa6865;border-radius:50%}\n.dots i:nth-child(2){background:#f9bf4b}\n.dots i:last-child{background:#5ec875}\n#termbar b{font-size:.92rem;font-weight:550;color:#e5e6ef}\n.bash{font-size:.8rem;color:#b8bbc7;padding:2px 7px;background:#2c2d36;border:1px solid #383a45;border-radius:5px}\n.termtools{display:flex;gap:4px;margin-left:auto}\n.iconbtn{color:var(--muted);width:34px;height:34px;flex-shrink:0;border-radius:6px}\n.iconbtn svg{width:18px;height:18px}\n.iconbtn:hover{color:var(--fg);background:#ffffff0c}\n#console{flex:1;overflow:auto;cursor:text;padding:18px 22px;font:clamp(.9rem,1.08vw,1.04rem)/1.62 var(--mono);color:#d2d6e0;overflow-wrap:anywhere;scrollbar-gutter:stable}\n.entry{margin:0 0 9px}\n.echo,.out{white-space:pre-wrap}\n.echo{color:#f8f6f7}\n.out{color:#c7c9d4}\n.out .fname{color:#97bafb}\n.outputnote{color:var(--gold)}\n.out.err{color:#ff948b}\n.userhost{color:#6edba3}\n.path{color:#89b0ff}\n.dollar{color:#e6e5ec}\n#line{display:flex;align-items:flex-start;gap:0;flex-wrap:wrap}\n#prompt{white-space:pre;display:flex}\n.editor{min-width:120px;display:flex;flex:1;align-items:stretch;position:relative}\n#command{background:none;border:0;outline:none;width:100%;padding:0;min-width:0;font:inherit;line-height:inherit;caret-color:#ff925e;color:#f8f6f7;box-shadow:none;border-radius:0}\n.editor i{display:none;pointer-events:none}\n#command:placeholder-shown{caret-color:transparent}\n#command:placeholder-shown+i{display:block;position:absolute;left:0;top:12%;width:.56em;height:1.22em;background:#fa8b51;opacity:.75}\n#command:focus:placeholder-shown+i{animation:cursor 1.24s steps(1) infinite;opacity:1}\n@keyframes cursor {0%,65%,100%{opacity:1}66%,99%{opacity:.28}}\n#send{display:none}\n.helpkeys{border-top:1px solid #21232c;height:43px;padding:0 20px;gap:22px;font-size:.8rem;color:#9298a9;flex-shrink:0;background:#101217}\n.helpkeys span{gap:6px}\n.helpkeys kbd{font-size:.78rem;border:1px solid #353842;background:#1c1e26;border-radius:4px;color:#bdc1ce;padding:1px 5px;line-height:1.24}\n.helpkeys button{margin-left:auto;font-size:.82rem;gap:6px}\n.helpkeys button svg{width:15px}\n#actions{margin-top:20px;justify-content:space-between}\n.quiet{font-size:.93rem;color:var(--muted);border-radius:9px;padding:12px 10px;margin-left:-7px}\n.quiet svg{width:18px}\n.primary,.secondary{padding:0 23px;min-height:48px;border-radius:9px;font-size:.96rem;font-weight:600;letter-spacing:-.12px}\n.primary{background:var(--accent);color:var(--tint);box-shadow:inset 0 1px #ffffff26}\n.primary svg{stroke-width:2.1}\n.primary:hover{background:var(--accent);color:var(--panel)}\n.secondary{background:var(--stroke);color:var(--fg)}\n.secondary:hover{background:var(--stroke)}\n#feedback{display:flex;gap:10px;line-height:1.55;font-size:.94rem;margin-top:14px;padding:14px;border-radius:9px;background:var(--tint);border:1px solid var(--tint);color:var(--accent);align-items:flex-start}\n#feedback.ok{background:var(--panel);border-color:var(--stroke);color:var(--muted)}\n#feedback svg{margin-top:2px}\n#feedback b{display:block;margin-bottom:2px}\nbody.expanded{overflow:hidden}\nbody.expanded #terminal{position:fixed;inset:0;z-index:10;height:100dvh;min-height:0;border-radius:0}\nbody.expanded #console{font-size:1.05rem}\nbody:has(dialog[open]){overflow:hidden}\ndialog{background:var(--panel);max-width:min(620px,94vw);width:100%;margin:auto;border:1px solid var(--stroke);padding:0;color:var(--fg);border-radius:16px;box-shadow:0 36px 100px #0008;max-height:86dvh;overflow:auto}\ndialog::backdrop{background:#06070bdd;backdrop-filter:blur(4px)}\n.dialogHead{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:15px 20px 15px 24px;background:var(--panel);z-index:1;border-bottom:1px solid var(--stroke)}\n.dialogHead h2{display:flex;align-items:center;gap:10px;font-size:1.21rem}\n.dialogHead h2 svg{color:var(--accent)}\n#modalBody{padding:22px 24px 24px;color:var(--muted);line-height:1.58}\n#modalBody h3{margin:18px 0 6px;font-size:1rem;color:var(--fg)}\n#modalBody p+p{margin-top:12px}\n#modalBody kbd{font-size:.92em;color:var(--fg)}\n#modalBody .buttons{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:24px}\n#modalBody .buttons button{min-height:42px}\n.selector{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 16px}\n.selector button{border:1px solid var(--stroke);color:var(--muted);font-size:.86rem;padding:6px 10px;border-radius:8px}\n.selector button.selected{background:var(--tint);color:var(--accent);border-color:var(--tint)}\n.example{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--stroke);gap:12px;padding:12px 2px}\n.example span{font-size:.855rem;display:block;color:var(--muted)}\n.example button:hover,.step button:hover,summary:hover{color:var(--accent)}\n.filter{display:flex;gap:10px;align-items:center;border:1px solid var(--stroke);background:var(--panel);padding:8px 12px;border-radius:8px;margin-bottom:16px}\n.filter input{background:none;outline:0!important;border:0;width:100%;co";
;window.pulseLoaded++;

window.pulseStyles += "lor:var(--fg)}\n.filter:focus-within{border-color:var(--accent)}\n.statbox{display:flex;align-items:center;gap:15px}\n.statbox .avatarBig{background:var(--tint);display:flex;border-radius:50%;overflow:hidden;width:60px;height:60px}\n.avatarBig svg{width:100%;height:100%}\n.statbox b{color:var(--fg);font-size:1.2rem}\n.ach{display:flex;align-items:center;gap:16px;padding:13px 0;border-bottom:1px solid var(--stroke)}\n.ach strong{font-size:.95rem;display:block;margin-bottom:3px}\n.ach div{flex:1}\n.ach span{font-size:.865rem;color:var(--muted)}\n.ach svg:last-child{color:var(--muted)}\n.ach.won svg:last-child{color:var(--gold)}\n.ach.won strong{color:var(--green)}\n#toast{position:fixed;z-index:50;left:50%;bottom:22px;transform:translateX(-50%);border-radius:10px;max-width:90%;background:var(--stroke);color:var(--fg);box-shadow:0 4px 18px #0007;border:1px solid var(--stroke);padding:12px 18px;font-size:.9rem}\n@media(min-width:1051px) and (max-height:805px){\n :root{--head:62px}\n main{padding-top:20px;padding-bottom:18px}\n #hero{height:clamp(135px,20.5vh,166px)}\n .heroinfo h1{margin:10px 0 14px;font-size:2.12rem}\n #instructions{margin:10px 0 15px}\n #description{margin-top:12px;line-height:1.52;font-size:1rem}\n .bar{height:49px}\n #terminal{min-height:252px;height:clamp(252px,calc(79.5dvh - 302px),360px)}\n #console{line-height:1.48;padding-block:13px}\n #termbar{height:42px}\n .helpkeys{height:38px}\n #actions{margin-top:15px}\n .primary{min-height:44px}\n #sidebarTop{padding:20px 25px}\n .modulehead{padding-block:10px}\n .lesson{min-height:38px;padding-block:7px}\n #course{padding-top:6px}\n #utilities{padding:6px 14px}\n}\n@media(min-width:1051px) and (min-height:806px) and (max-height:880px){\n #terminal{height:clamp(280px,calc(100dvh - var(--head) - clamp(155px,14vw,210px) - 300px),450px);min-height:268px}\n #actions{margin-top:17px}\n main{padding-top:24px}\n #instructions{margin:14px 0 18px}\n}\n@media(max-width:1150px){\n :root{--side:255px;--pad:25px}\n #nav{gap:20px}\n .brandbox{padding-left:19px}\n #sidebarTop{padding-inline:21px}\n .sidebody{padding-inline:10px}\n .modulehead{gap:10px}\n .lesson{font-size:.865rem}\n .heroinfo{max-width:71%}\n #meta{gap:14px}\n #nav button{font-size:.9rem}\n}\n@media(max-width:1050px){\n :root{--side:280px;--head:62px}\n #nav{display:none}\n #utilities button:not(:last-child),#mobileMenu,#closeNav{display:flex}\n .brandbox{width:auto;gap:10px}\n .brand{font-size:1.18rem}\n .brand img{width:31px;height:31px}\n #account{gap:14px}\n #mobileMenu svg{width:23px;height:23px}\n #sidebar{transform:translateX(-101%);transition:transform .19s;top:0;z-index:8;visibility:hidden}\n #sidebarTop{padding-top:15px;padding-bottom:20px}\n body.menu-open{overflow:hidden}\n body.menu-open #sidebar{transform:none;visibility:visible}\n body.menu-open #cover{display:block;position:fixed;inset:0;background:#03040bcc;z-index:7;cursor:default}\n main{margin:0 auto;padding:22px var(--pad)}\n #hero{height:clamp(148px,18.5vw,196px)}\n #terminal{height:clamp(286px,calc(100dvh - 510px),500px)}\n .helpkeys{gap:12px}\n .heroinfo{max-width:62%}\n h1{font-size:clamp(1.7rem,3.8vw,2.4rem)}\n .lesson{font-size:.92rem}\n #utilities{padding-block:7px}\n #utilities button{padding-block:9px}\n}\n@media(max-width:750px){\n :root{--pad:16px}\n .brandbox{padding-left:10px}\n .brand{font-size:1.12rem;gap:8px}\n #work{max-width:690px}\n #hero{height:148px}\n .heroinfo{max-width:74%;padding-left:19px}\n .shade{background:linear-gradient(90deg,var(--panel) 0%,#191821ef 27%,#19182177 57%,transparent 77%)}\n #vista{height:100%;width:115%;right:-6%}\n h1{font-size:1.75rem;margin:10px 0 14px}\n #meta{gap:12px;font-size:.825rem}\n .crumb{font-size:.84rem;gap:8px}\n #meta span{gap:5px}\n #meta span.finished{display:none}\n #description{font-size:1rem;line-height:1.55;margin-top:14px}\n #instructions{margin:10px 0 16px}\n #tabs{gap:18px}\n #tabs button{font-size:.94rem;gap:6px}\n #hint{padding:8px 10px;font-size:.85rem}\n #console,body.expanded #console{padding:14px;font-size:.85rem;line-height:1.6;scrollbar-gutter:auto}\n #termbar{height:43px;padding:0 8px 0 15px}\n .helpkeys{padding:0 13px;height:38px}\n .helpkeys span:nth-child(3){display:none}\n #actions{margin-top:14px}\n #send{display:inline-flex;background:var(--stroke);color:var(--fg);width:36px;height:30px}\n #prompt{min-height:30px;align-items:center}\n .editor{min-height:30px;align-items:center;flex-basis:100px}\n #command{font-size:16px}\n #command:placeholder-shown+i{top:6px;height:18px}\n .primary{min-height:46px;padding:0 16px}\n #terminal{height:clamp(277px,calc(100dvh - 490px),375px);min-height:0}\n}\n@media(max-width:570px){\n :root{--head:56px;--pad:13px}\n main{padding-block:14px 20px}\n .brand img{width:26px;height:26px}\n .brandbox{gap:5px;padding-left:6px}\n .brand{font-size:1.035rem;letter-spacing:-.55px;gap:7px}\n #account{gap:12px}\n #xp{font-size:.81rem;gap:3px}\n #xp svg{width:15px!important}\n #profile>i,.vsep{display:none}\n #avatar,#avatar svg{width:31px;height:31px}\n #hero{border-radius:12px;height:136px}\n #vista{width:140%;height:100%;right:-10%}\n .shade{background:linear-gradient(90deg,var(--panel) 0%,#191821f5 14%,#1918218a 46%,#19182100 71%),linear-gradient(0deg,#15151ee0,transparent 58%)}\n h1{font-size:1.54rem;line-height:1.1;margin:8px 0 15px;letter-spacing:-.7px;text-shadow:0 1px 5px var(--panel)}\n .heroinfo{padding-left:15px;max-width:86%}\n .crumb{font-size:.785rem;gap:7px;color:var(--fg)}\n #meta{font-size:.8rem;gap:14px}\n #meta .bars{transform:scale(.88)}\n #instructions{margin-top:8px}\n .bar{height:47px}\n #tabs{gap:17px}\n #tabs button{font-size:.9rem;gap:5px}\n #tabs svg{width:17px;height:17px}\n #hint{font-size:.8rem;padding:7px 9px;margin-bottom:0;gap:5px}\n #description{font-size:.985rem;line-height:1.5;margin-top:12px}\n .helpkeys{display:none}\n #console,body.expanded #console{font-size:.8rem;line-height:1.6;padding:12px 11px}\n #line{column-gap:0}\n #prompt{width:100%;min-height:20px}\n .editor{margin-top:3px}\n #send{height:35px;width:42px;margin-left:4px}\n #termbar b{font-size:.85rem}\n .dots{gap:5px;margin-right:2px}\n .dots i{width:9px;height:9px}\n #termbar{gap:8px}\n .bash{font-size:.75rem}\n #termbar .iconbtn svg{width:16px}\n .termtools{gap:0}\n .primary,.secondary,.quiet{font-size:.855rem;padding:0 12px;letter-spacing:-.15px;min-height:43px;gap:6px}\n .quiet{padding-left:7px}\n .primary svg,.quiet svg{width:17px;height:17px}\n #terminal{height:clamp(248px,calc(100dvh - 482px),380px)}\n #tip{padding:12px}\n #modalBody{padding:16px}\n .dialogHead{padding:14px 16px}\n .example button{font-size:.79rem}\n .example code{font-size:.85rem}\n}\n@media(max-width:380px){\n .brand>span>span{display:none}\n #tabs{gap:11px}\n #tabs button{gap:4px}\n #tabs i{display:none}\n .quiet{font-size:.8rem;padding-right:2px}\n .primary{padding:0 9px;font-size:.8rem}\n #meta{gap:10px}\n .heroinfo{max-width:95%}\n}\n@media(pointer:coarse){#send{display:flex}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n\n#hero{background:linear-gradient(100deg,var(--panel) 26%,var(--tint) 78%,var(--bad))}\n#lab[hidden]{display:none!important}.quicklink{color:var(--accent)}#lab{display:contents}";
;window.pulseLoaded++;

window.pulseView = "\n<header id=\"cloudHead\">\n <div id=\"cloudRail\">\n  <button class=\"cloudBrand\" data-route=\"home\"><i data-i=\"terminal\"></i>DevOps Academy</button>\n  <nav id=\"cloudNav\" aria-label=\"Основное меню\">\n   <button data-route=\"home\"><i data-i=\"home\"></i>Главная</button>\n   <button data-route=\"practice\"><i data-i=\"lab\"></i>Практика</button>\n   <button data-route=\"theory\"><i data-i=\"book\"></i>Теория</button>\n   <button data-action=\"reference\"><i data-i=\"file\"></i>Справочник</button>\n  </nav>\n  <div class=\"railMore\">\n   <button data-route=\"linux\"><i data-i=\"stack\"></i>База Linux</button>\n   <a href=\"pocket.html\"><i data-i=\"cards\"></i>Карточки</a>\n   <small>Личное</small>\n   <button data-route=\"profile\"><i data-i=\"person\"></i>Профиль</button>\n   <button data-route=\"theory/saved\"><i data-i=\"mark\"></i>Закладки</button>\n   <button data-action=\"awards\"><i data-i=\"cup\"></i>Достижения</button>\n  </div>\n  <button class=\"cloudProgress\" data-route=\"profile\"><span id=\"ring\"><b id=\"cloudPercent\">0%</b></span><b>Твой прогресс</b><span id=\"cloudTally\"></span></button>\n  <button class=\"railHelp\" data-action=\"help\"><i data-i=\"help\"></i>Как пользоваться</button>\n </div>\n <div id=\"cloudBar\">\n  <div class=\"smallBrand\"><button id=\"mobileMenu\" class=\"iconbtn\" data-i=\"menu\" aria-label=\"Программа курса\" aria-controls=\"sidebar\" aria-expanded=\"false\"></button><button class=\"cloudBrand\" data-route=\"home\"><i data-i=\"terminal\"></i>DevOps Academy</button></div>\n  <div id=\"cloudTitle\">Моё обучение</div>\n  <div class=\"cloudUser\">\n    <button id=\"modeSwitch\" aria-label=\"Сменить тему\"></button>\n    <button id=\"experience\" data-action=\"awards\" aria-label=\"Опыт и достижения\"><i data-i=\"bolt\"></i><b id=\"xpNum\">0 XP</b></button>\n    <button id=\"profileLink\" data-route=\"profile\" aria-label=\"Твой профиль\" title=\"Открыть профиль\"><span id=\"avatar\"></span></button>\n  </div>\n </div>\n</header>\n  <div id=\"hub\" role=\"main\" hidden></div>\n  <div id=\"shell\" hidden>\n    <button id=\"cover\" aria-label=\"Закрыть меню\"></button>\n    <aside id=\"sidebar\" aria-label=\"Программа курса\">\n      <div id=\"sidebarTop\">\n        <div class=\"sidehead\"><h2>Программа курса</h2><button class=\"iconbtn\" id=\"closeNav\" data-i=\"close\" aria-label=\"Закрыть программу\"></button></div>\n        <div class=\"stat\"><span id=\"counter\"></span><b id=\"pct\"></b></div>\n        <div class=\"track\"><div id=\"progress\"></div></div>\n      </div>\n      <div class=\"sidebody\"><div id=\"course\"></div></div>\n      <div id=\"utilities\"><a class=\"goLabs\" href=\"#linux\">База Linux и лабораторные →</a>\n        <button data-action=\"reference\"><i data-i=\"book\"></i>Справочник</button>\n        <button data-action=\"awards\"><i data-i=\"cup\"></i>Достижения</button>\n        <button data-action=\"help\"><i data-i=\"help\"></i>Как пользоваться</button>\n      </div>\n    </aside>\n    <main>\n      <div id=\"work\">\n        <section id=\"hero\">\n          <canvas id=\"vista\" width=\"528\" height=\"104\" aria-hidden=\"true\"></canvas>\n          <div class=\"shade\"></div>\n          <div class=\"heroinfo\">\n            <div class=\"crumb\"><span id=\"modName\"></span><span class=\"divide\">/</span><span id=\"lessonNum\"></span></div>\n            <h1 id=\"title\"></h1>\n            <div id=\"meta\"></div>\n          </div>\n        </section>\n        <section id=\"instructions\">\n          <div class=\"bar\">\n            <div id=\"tabs\" role=\"tablist\" aria-label=\"Условия\">\n              <button id=\"task\" type=\"button\" class=\"on\" aria-selected=\"true\" role=\"tab\" aria-controls=\"description\"><i data-i=\"task\"></i>Задание</button>\n              <button id=\"theory\" type=\"button\" aria-selected=\"false\" role=\"tab\" aria-controls=\"description\"><i data-i=\"book\"></i>Теория</button>\n            </div>\n            <button id=\"hint\" data-action=\"hint\" aria-expanded=\"false\" aria-controls=\"tip\"><i data-i=\"light\"></i><span>Подсказка</span></button>\n          </div>\n          <div id=\"description\" role=\"tabpanel\" aria-labelledby=\"task\"></div>\n          <div id=\"tip\" hidden></div>\n        </section>\n        <section id=\"terminal\" aria-label=\"Учебный терминал\">\n          <div id=\"termbar\">\n            <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n            <b>Терминал</b><span class=\"bash\">bash</span>\n            <div class=\"termtools\">\n              <button id=\"clear\" class=\"iconbtn\" data-i=\"trash\" title=\"Очистить терминал (Ctrl+L)\" aria-label=\"Очистить терминал\"></button>\n              <button id=\"expand\" class=\"iconbtn\" data-i=\"max\" title=\"Развернуть терминал\" aria-label=\"Развернуть терминал\"></button>\n            </div>\n          </div>\n          <div id=\"console\">\n            <div id=\"output\" role=\"log\" aria-live=\"polite\"></div>\n            <form id=\"line\" autocomplete=\"off\">\n              <span id=\"prompt\"></span>\n              <span class=\"editor\"><input type=\"text\" name=\"command\" id=\"command\" aria-label=\"Команда терминала\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" autocorrect=\"off\" maxlength=\"500\" enterkeyhint=\"go\" placeholder=\" \"><i></i></span>\n              <button type=\"submit\" id=\"send\" class=\"iconbtn\" data-i=\"back\" aria-label=\"Выполнить команду\"></button>\n            </form>\n          </div>\n          <div class=\"helpkeys\">\n            <span><kbd>Enter</kbd> Выполнить</span>\n            <span><kbd>↑</kbd><kbd>↓</kbd> История</span>\n            <span><kbd>Tab</kbd> Дополнить</span>\n            <button data-action=\"help\"><i data-i=\"info\"></i>Симулятор</button>\n          </div>\n        </section>\n        <div id=\"feedback\" aria-live=\"polite\" hidden></div>\n        <div id=\"actions\">\n          <button id=\"restart\" class=\"quiet\" data-action=\"restart\"><i data-i=\"rotate\"></i><span>Начать заново</span></button>\n          <button id=\"check\" class=\"primary\"></button>\n        </div>\n      </div>\n    </main>\n  </div>\n  <dialog id=\"modal\" aria-labelledby=\"modalTitle\">\n    <div class=\"dialogHead\"><h2 id=\"modalTitle\"></h2><button id=\"dismiss\" class=\"iconbtn\" data-i=\"close\" aria-label=\"Закрыть\"></button></div>\n    <div id=\"modalBody\"></div>\n  </dialog>\n  <div id=\"toast\" role=\"status\" hidden></div>\n  ";
;window.pulseLoaded++;

const modules = ['Linux', 'Сети', 'Git', 'Docker', 'GitLab CI/CD', 'Kubernetes'];
const levels = ['Легко','Средне','Сложно'];
const trophies = ['Знаток Linux','Сетевой инженер','Хранитель истории','Мастер контейнеров','Инженер CI/CD','Администратор кластера'];
// Название, сложность, минуты, задание, теория, подсказка, пример решения, критерий, пояснение после проверки.
const rows = [
['Чтение логов',0,5,
'Пользователи сообщают о сбоях на сайте. Выведи последние **10 строк** файла ~access.log~ в текущем каталоге, чтобы посмотреть недавние запросы.',
'В журнале доступа одна строка соответствует одному HTTP-запросу. Новые записи добавляются в конец. Команда ~tail~ показывает конец файла, а ~head~ — начало. Например, ~tail -n 3 error.log~ выведет три самые свежие ошибки.',
'Попробуй команду ~tail~. После ключа ~-n~ укажи количество строк, затем имя файла.',
'tail -n 10 access.log','tail','Последние записи показывают ответы 503. В этой версии журнала код ответа находится в четвёртом столбце.'],
['Ошибки сервера',0,5,
'Выведи из ~access.log~ только строки с кодом ответа **503**. Время ответа ~503ms~ попадать в выборку не должно.',
'Команда ~grep~ ищет строки по шаблону. Например, ~grep " 404 " access.log~ ищет число, отделённое пробелами. Команда ~awk~ умеет сравнивать отдельные поля. В этом журнале они идут в порядке «время, метод, путь, код, длительность».',
'Заключи 503 в кавычки вместе с пробелами по обе стороны числа. Можно также проверить четвёртое поле в ~awk~.',
'grep " 503 " access.log','filter','У запроса со временем 503ms может быть код 200. Границы поля помогают исключить ложное совпадение.'],
['Подсчёт запросов',0,5,
'Сколько раз сервер вернул код ~503~? Выведи **только число** по всему файлу ~access.log~.',
'Канал ~|~ передаёт вывод одной программы на вход другой. Например, ~grep GET access.log | wc -l~ считает строки с GET. В самом grep есть короткая форма подсчёта — ключ ~-c~.',
'Используй фильтр по коду из прошлого задания с опцией ~-c~ или передай результат в ~wc -l~.',
'grep " 503 " access.log | wc -l','count','Для отчёта достаточно числа. Канал позволяет передавать строки между командами без временного файла.'],
['Отчёт об ошибках',1,7,
'Создай каталог ~reports~. Запиши все строки с кодом **503** из ~access.log~ в файл ~reports/errors.log~ в исходном порядке.',
'Команда ~mkdir~ создаёт каталог, ключ ~-p~ разрешает уже существующий каталог. Оператор ~>~ заменяет содержимое файла выводом программы. Например, ~ls > files.txt~ сохранит список файлов. Для добавления в конец служит ~>>~.',
'Сначала создай каталог через ~mkdir -p~. Затем добавь ~> reports/errors.log~ к команде фильтрации.',
'mkdir -p reports\ngrep " 503 " access.log > reports/errors.log','report','Файл отчёта сохранён. Повторный запуск с > заменит прошлый результат, а >> добавит копию строк.'],
['Права доступа',1,6,
'Разреши **только владельцу** читать и изменять ~reports/errors.log~. Убери право запуска и проверь результат через ~ls -l~.',
'В записи режима три цифры отвечают за владельца, группу и остальных. Чтение даёт 4, запись 2, выполнение 1. Права складываются. Например, ~chmod 640 file.txt~ разрешит группе только чтение.',
'Сложи 4 и 2 для владельца. Группе и остальным назначь нули. Затем выведи подробную информацию о файле или каталоге reports.',
'chmod 600 reports/errors.log\nls -l reports/errors.log','mode','У файла режим -rw-------. Право на изменение содержимого осталось только у владельца.'],

['Адрес интерфейса',0,4,
'Приложение запущено на виртуальной машине. Выведи **IP-адреса интерфейсов** и найди адрес ~eth0~ с длиной префикса.',
'Интерфейс ~lo~ обслуживает запросы к самому компьютеру. Для связи с другими узлами в нашей сети используется ~eth0~. Команда ~ip~ работает с интерфейсами, адресами и маршрутами.',
'Нужен раздел ~addr~ утилиты ~ip~. Можно ограничить вывод через ~show dev eth0~.',
'ip addr show eth0','addr','У eth0 адрес 10.20.4.18/24. В этой сети первые 24 бита задают сеть 10.20.4.0/24.'],
['Шлюз по умолчанию',0,4,
'Выведи таблицу маршрутизации, чтобы увидеть **шлюз по умолчанию** и интерфейс для выхода за пределы подсети.',
'Маршрут задаёт, куда передать пакет. Сначала выбирают наиболее конкретный совпадающий префикс. Запись ~default~ применяется, когда более точного маршрута нет.',
'Утилита ~ip~ показывает маршруты через раздел ~route~.',
'ip route','route','Пакеты за пределы локальной сети уходят через 10.20.4.1. До соседа из 10.20.4.0/24 можно добраться напрямую.'],
['Поиск адреса по имени',0,5,
'Сервис доступен по имени ~api.internal~. Узнай его **IPv4-адрес** с помощью ~getent~ или ~dig~.',
'Имена могут разрешаться через DNS и локальные источники. Команда ~getent hosts~ использует системную настройку поиска. Команда ~dig~ запрашивает DNS, а флаг ~+short~ оставляет краткий ответ.',
'Укажи имя после ~getent hosts~. Вариант через DNS — ~dig +short~ с тем же именем.',
'getent hosts api.internal','dns','Имя api.internal указывает на 10.20.4.18. Теперь можно перейти к проверке порта.'],
['Открытые порты',1,6,
'Найди процесс, который принимает подключения к API. Через ~ss~ выведи **слушающие TCP-сокеты**, числовые порты и процессы.',
'Сокет связывает процесс с сетевым адресом и портом. Для диагностики в ~ss~ нужны ключи ~-l~ для слушающих сокетов, ~-t~ для TCP, ~-n~ для чисел и ~-p~ для процессов.',
'Короткие ключи можно объединить в одну группу после дефиса. Убедись, что в выводе виден порт 8000 и имя процесса.',
'ss -ltnp','sockets','Процесс python3 слушает порт 8000. Доступный порт сам по себе ещё не подтверждает готовность приложения.'],
['Ответ от API',1,6,
'Через ~curl~ запроси ~http://api.internal:8000/health~. Выведи заголовки **вместе с телом ответа**, чтобы увидеть код и причину сбоя.',
'В HTTP код состояния и заголовки идут перед телом. Ключ ~-i~ добавляет их к выводу curl. У ключа ~-I~ другая задача — сделать запрос HEAD без тела.',
'Используй строчную ~-i~ перед адресом. В URL должен быть порт 8000 и путь /health.',
'curl -i http://api.internal:8000/health','http','Код 503 и состояние maintenance означают, что соединение установлено, а приложение находится в режиме обслуживания.']];
;window.pulseLoaded++;

rows.push(['Состояние репозитория',0,4,
'Прежде чем вносить изменения, посмотри **текущую ветку** и состояние файлов в репозитории ~pulse~ одной командой Git.',
'Рабочая папка содержит текущие файлы. Индекс хранит выбранные для следующего коммита изменения. Команда ~git status~ сравнивает их с последним коммитом и показывает ветку.',
'Используй подкоманду ~status~ без флагов либо короткий формат с отображением ветки.',
'git status','status','Ты на main. Файл config.json изменён в рабочей папке, его ещё нет в индексе.'],
['Новая ветка',0,4,
'Создай от ~main~ отдельную ветку ~fix/health~ и переключись на неё. Сохрани изменения рабочей папки.',
'Ветка в Git указывает на коммит. При создании ветки от текущей позиции правки в рабочей папке сохраняются. Ключ ~-c~ у ~git switch~ создаёт новую ветку и активирует её.',
'После ~git switch -c~ укажи имя ветки. Подойдёт и ~git checkout -b~.',
'git switch -c fix/health','branch','Ветка fix/health создана. Теперь исправление можно оформить независимо от основной ветки.'],
['Индекс Git',0,5,
'В ветке ~fix/health~ уже изменён файл ~config.json~. Добавь его в индекс и посмотри **подготовленные изменения** через ~git diff~.',
'Команда ~git add~ добавляет текущее содержимое файла в индекс. Обычный ~git diff~ сравнивает рабочую папку с индексом. Для сравнения индекса с последним коммитом нужен флаг ~--staged~.',
'Выполни ~git add~ с именем файла и посмотри ~git diff --staged~.',
'git add config.json\ngit diff --staged','stage','В индексе теперь одна правка. Режим обслуживания в config.json выключен.'],
['Первый коммит',1,5,
'Исправление в ~config.json~ уже в индексе. Создай коммит с **осмысленным сообщением** и проверь историю в одну строку на коммит.',
'Коммит фиксирует содержимое индекса. Флаг ~-m~ позволяет передать заголовок прямо в командной строке. ~git log --oneline~ показывает короткий идентификатор и заголовок каждого коммита.',
'Опиши исправление в кавычках после ~git commit -m~. Используй хотя бы два слова. Затем запроси короткую историю.',
'git commit -m "Disable maintenance mode"\ngit log --oneline','commit','Коммит появился в истории fix/health. Его заголовок помогает найти причину изменения.'],
['Слияние веток',1,7,
'В ветке ~fix/health~ готов коммит с исправлением. Переключись в ~main~ и **влей изменения** из ветки исправления.',
'Команда ~git merge~ переносит историю указанной ветки в текущую. Если в основной ветке не было новых коммитов, Git может просто передвинуть её указатель вперёд. Такой способ называется fast-forward.',
'Сначала ~git switch~ с именем целевой ветки. Затем ~git merge~ с именем ветки, из которой берёшь коммиты.',
'git switch main\ngit merge fix/health','merge','Теперь main содержит исправление из fix/health. Код можно упаковывать в образ.'],

['Список контейнеров',0,4,
'Контейнер ~api~ исчез из списка запущенных. Покажи **все контейнеры**, включая остановленные.',
'Образ — шаблон с файлами и настройками. Контейнер — его экземпляр. После завершения главного процесса контейнер останавливается и часто остаётся доступен для диагностики.',
'Стандартная команда ~docker ps~ показывает работающие контейнеры. Добавь флаг ~-a~.',
'docker ps -a','containers','У api статус Exited (1). Код завершения указывает на ошибку, а причину ищи в журнале.'],
['Логи контейнера',0,5,
'Проверь, почему завершился ~api~. Выведи **последние 5 строк** журнала этого контейнера.',
'Команда ~docker logs~ читает вывод приложения. Ключ ~--tail~ ограничивает число строк, а ~-f~ позволяет следить за новыми записями в реальном времени.',
'Укажи ~--tail 5~ после ~docker logs~, а затем имя контейнера.',
'docker logs --tail 5 api','dlogs','В журнале видно, что в образе отсутствует config.json. В следующем задании Dockerfile уже исправлен.'],
['Сборка образа',1,6,
'В текущем каталоге есть исправленный ~Dockerfile~. Собери из него образ с тегом ~pulse:v1~, используя **текущий каталог** как контекст.',
'Сборка обрабатывает инструкции Dockerfile. Путь в конце команды определяет контекст, из которого разрешено копировать файлы. Ключ ~-t~ присваивает имя и тег образа.',
'Начни с ~docker build -t~, укажи тег, а затем точку отдельным аргументом.',
'docker build -t pulse:v1 .','build','Образ pulse:v1 готов. Инструкция COPY добавила в него и код приложения, и файл конфигурации.'],
['Запуск контейнера',1,8,
'Запусти ~pulse:v1~ в фоне с именем ~pulse~. Опубликуй порт контейнера **8000** на порту хоста **8080** только для ~127.0.0.1~.',
'У ~docker run~ флаг ~-d~ включает фоновый режим. Флаг ~--name~ задаёт имя. Публикация через ~-p~ записывается в порядке «IP хоста, порт хоста, порт контейнера» с двоеточиями между значениями.',
'Пример для других портов — ~-p 127.0.0.1:9000:80~. В конце укажи образ с тегом.',
'docker run -d --name pulse -p 127.0.0.1:8080:8000 pulse:v1','run','В этом окружении 127.0.0.1:8080 на хосте ведёт к порту 8000 контейнера.'],
['Связка сервисов',1,8,
'Подними оба сервиса из ~compose.yaml~ **в фоновом режиме** и посмотри состояние проекта через Docker Compose.',
'Compose запускает группу сервисов, описанных в одном YAML-файле. Внутри общей сети контейнеры обращаются друг к другу по имени сервиса. В проекте Pulse прокси знает API по имени ~api~.',
'Сочетай ~docker compose up~ с флагом ~-d~. Затем выполни ~docker compose ps~.',
'docker compose up -d\ndocker compose ps','compose','Оба сервиса запущены. Прокси принимает внешние запросы, а API доступен через внутреннюю сеть.']);
;window.pulseLoaded++;

rows.push(['Конфигурация CI',0,5,
'В текущем каталоге проекта найди скрытые файлы через ~ls~ и выведи **содержимое конфигурации GitLab CI**.',
'Стандартное имя конфигурации GitLab CI — ~.gitlab-ci.yml~. В Linux файлы с точкой в начале скрыты от обычного ls. Поле ~stages~ задаёт этапы, а ~script~ содержит команды задания.',
'Покажи скрытые файлы флагом ~-a~. Затем прочитай нужный файл через ~cat~.',
'ls -a\ncat .gitlab-ci.yml','yaml','В конфигурации два этапа. Сначала запускаются тесты, затем собирается пакет.'],
['Проверка YAML',1,5,
'Используй учебный клиент ~glab~ для проверки файла ~.gitlab-ci.yml~. Включи **симуляцию создания пайплайна**.',
'В этом сценарии клиент GitLab CLI уже авторизован в учебном проекте. Команда ~glab ci lint~ проверяет конфигурацию. Опция ~--dry-run~ помогает найти ошибки при формировании пайплайна до запуска заданий.',
'Передай флаг ~--dry-run~ команде проверки. По умолчанию она читает .gitlab-ci.yml в текущем каталоге.',
'glab ci lint --dry-run','lint','Этапы и ссылки на задания согласованы. Успешная проверка конфигурации ещё не гарантирует прохождение тестов.'],
['Статус пайплайна',0,4,
'После отправки коммита сборка остановилась. Через ~glab~ выведи **статус пайплайна** для текущей ветки и найди упавшее задание.',
'Пайплайн объединяет задания, которые выполняют runner-ы. Статус failed указывает на ошибку, а skipped часто означает, что предыдущий обязательный этап не пройден.',
'Используй подкоманду ~status~ группы ~glab ci~. Ветка уже выбрана.',
'glab ci status','pipeline','У задания test с идентификатором 214 статус failed. Следующий этап package пропущен.'],
['Разбор падения',1,5,
'Прочитай через ~glab~ **журнал задания** ~test~ с идентификатором ~214~. Выясни, на каком этапе произошла ошибка.',
'Журнал задания показывает подготовку окружения, получение исходников и вывод команд. Клиент GitLab использует ~ci trace~ для чтения журнала по имени или идентификатору.',
'После ~glab ci trace~ передай номер задания или его имя.',
'glab ci trace 214','trace','Runner потерял соединение при загрузке образа. До запуска тестов дело не дошло.'],
['Повторный запуск',1,6,
'Связь с хранилищем образов восстановлена. Перезапусти **только задание 214** через ~glab~ и проверь статус пайплайна.',
'Повторный запуск полезен при временном сбое инфраструктуры. Команда ~glab ci retry~ создаёт новую попытку с отдельным идентификатором. Ошибка в самом коде потребовала бы нового коммита.',
'Укажи номер задания после ~glab ci retry~. Затем снова запроси ~glab ci status~.',
'glab ci retry 214\nglab ci status','retry','Новая попытка получила номер 215. Тесты прошли, и этап package завершился успешно.'],

['Поды приложения',0,5,
'В учебном кластере выведи список **Pod с меткой** ~app=pulse~ в текущем пространстве имён.',
'Pod — единица запуска контейнеров в Kubernetes. Метки объединяют объекты. Селектор ~-l~ у ~kubectl get pods~ оставляет только объекты с нужными метками.',
'После ~kubectl get pods -l~ укажи метку вместе со значением, без пробелов вокруг знака равенства.',
'kubectl get pods -l app=pulse','pods','Один из двух Pod не готов к работе. В столбце READY у него 0/1.'],
['Диагностика Pod',1,5,
'Pod ~pulse-b7~ не готов к работе. Через ~kubectl~ прочитай его **журнал приложения**.',
'Команда ~kubectl logs~ показывает стандартный вывод контейнера в Pod. В этом Pod один контейнер, поэтому достаточно указать имя Pod. Для нескольких контейнеров можно использовать ключ ~-c~.',
'Укажи имя проблемного Pod после ~kubectl logs~.',
'kubectl logs pulse-b7','klogs','Проверка готовности /health получает 503, хотя /live возвращает 200. Процесс работает, но пока не готов к трафику.'],
['Маршрутизация Service',1,7,
'Оба Pod готовы и имеют метку ~app=pulse~. Через ~kubectl describe~ посмотри, почему **Service** с именем ~pulse~ не передаёт им запросы.',
'Service выбирает Pod по меткам. В описании Service сравни ~Selector~ с метками Pod и проверь поле ~Endpoints~. Если подходящих Pod нет, у сервиса не будет адресов назначения.',
'Используй тип ресурса ~service~ или сокращение ~svc~ и укажи имя pulse.',
'kubectl describe service pulse','describe','Селектор app=pulses содержит лишнюю букву s. Поэтому оба Pod с меткой app=pulse пропущены.'],
['Масштабирование',1,7,
'Селектор исправлен, нагрузка выросла. Увеличь число реплик Deployment ~pulse~ до **трёх** и проверь список Pod.',
'Deployment управляет желаемым числом реплик. Команда ~kubectl scale~ меняет это число, а ~kubectl get pods~ позволяет проверить фактически запущенные экземпляры.',
'Используй ~kubectl scale deployment pulse~ с ключом ~--replicas~. Затем запроси список Pod.',
'kubectl scale deployment pulse --replicas=3\nkubectl get pods','scale','Теперь готовы три реплики Pulse. В реальном кластере запуск новых Pod может занять время.'],
['Откат обновления',2,10,
'Релиз ~v2~ завис из-за ошибки готовности. Проверь историю Deployment ~pulse~, **откати последнюю ревизию** и дождись успешного статуса обновления.',
'Группа команд ~kubectl rollout~ позволяет увидеть историю, вернуть предыдущий шаблон и дождаться завершения обновления. Откат создаёт новую ревизию, сохраняя историю сбоя.',
'Выполни три команды ~kubectl rollout~ с действиями ~history~, ~undo~ и ~status~ в этом порядке. Ресурс везде один — ~deployment/pulse~.',
'kubectl rollout history deployment/pulse\nkubectl rollout undo deployment/pulse\nkubectl rollout status deployment/pulse','rollback','Предыдущий рабочий шаблон v1 снова обслуживает трафик. Ревизия 3 хранит результат отката.']);
;window.pulseLoaded++;

const lessons=rows.map(([title,level,min,task,theory,hint,answer,key,why],id)=>({title,level,min,task,theory,hint,answer,key,why,id,group:Math.floor(id/5),xp:[50,75,100][level]}));
const reference=[
[['pwd','Показать текущий каталог'],['ls -la','Права и скрытые файлы'],['cd reports','Сменить каталог'],['cat access.log','Прочитать файл'],['head -n 2 access.log','Взять первые строки'],['tail -n 5 access.log','Взять последние строки'],['grep " 200 " access.log','Отобрать совпадения'],["awk '$4 == 200' access.log",'Сравнить четвёртое поле'],['cat access.log | wc -l','Посчитать строки'],['mkdir -p reports','Создать каталог'],['ls > files.txt','Сохранить вывод в файле'],['chmod 640 files.txt','Изменить права']],
[['ip addr','Адреса интерфейсов'],['ip route','Таблица маршрутизации'],['getent hosts api.internal','Адрес по имени'],['dig +short api.internal','Краткий ответ DNS'],['ss -ltnp','Сокеты и процессы'],['curl -i http://api.internal:8000/live','HTTP-запрос с заголовками']],
[['git status','Состояние рабочей папки'],['git switch -c dev','Создать ветку'],['git branch','Локальные ветки'],['git add config.json','Добавить в индекс'],['git diff --staged','Изменения в индексе'],['git commit -m "Fix configuration"','Создать коммит'],['git log --oneline','Короткая история'],['git switch main','Сменить ветку'],['git merge dev','Влить ветку']],
[['docker ps -a','Все контейнеры'],['docker logs --tail 3 api','Последние записи'],['docker build -t pulse:v1 .','Собрать образ'],['docker images','Список образов'],['docker run -d --name web -p 127.0.0.1:9000:8000 pulse:v1','Запустить контейнер'],['docker compose up -d','Запустить проект'],['docker compose ps','Сервисы проекта']],
[['cat .gitlab-ci.yml','Посмотреть конфигурацию'],['glab ci lint --dry-run','Проверить сборку пайплайна'],['glab ci status','Проверить статус'],['glab ci trace test','Посмотреть журнал задания'],['glab ci retry test','Повторить задание']],
[['kubectl get pods','Список Pod'],['kubectl get pods -l app=pulse','Фильтр по метке'],['kubectl logs pulse-b7','Журнал Pod'],['kubectl describe svc pulse','Селектор и адреса'],['kubectl scale deployment/pulse --replicas=2','Изменить число реплик'],['kubectl rollout history deployment/pulse','Ревизии Deployment'],['kubectl rollout undo deployment/pulse','Откатить обновление'],['kubectl rollout status deployment/pulse','Статус обновления']]
];
const paths={
 terminal:'<polyline points="4 5 11 12 4 19"/><path d="M12 19h8"/>',
 lab:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
 book:'<path d="M12 6C9 4 6 4 2 4.5V19c4-.5 7-.5 10 1.5 3-2 6-2 10-1.5V4.5C18 4 15 4 12 6zm0 0v14"/>',
 cup:'<path d="M7 3h10v5c0 3-2 7-5 7s-5-4-5-7V3zM7 5H3v2c0 3 2 5 5 5m9-7h4v2c0 3-2 5-5 5m-4 3v4m-5 2h10m-8 0 1-2h4l1 2"/>',
 bolt:'<path fill="currentColor" d="M13.5 2 4 14h7l-.5 8L20 9h-7z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 checkcircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 light:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zm1 4h4"/><path d="M10 6q.5-1 2-1"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 task:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
 trash:'<path d="M3 6h18M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 6V3h6v3m-5 5v6m4-6v6"/>',
 max:'<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
 min:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
 rotate:'<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7"/>',
 play:'<path d="m6 4 13 8-13 8z" fill="currentColor"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 3.8 2.4c-.9.4-1.3.8-1.3 2m0 3.5v.1"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 file:'<path d="M13 3H6a2 2 0 0 0-2 2v14q0 2 2 2h12q2 0 2-2V10l-7-7zM13 3v7h7M8 14h8m-8 3h6"/>',
 key:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15h8"/>',
 back:'<path d="M18 5v8H5m4-4-4 4 4 4"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v12h1"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
 badge:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/>',
 chart:'<path d="M5 20v-6m7 6V9m7 11V4" stroke-width="3"/>',
 settings:'<path d="m12 2 2 .3.7 2.2 2 .9 2-.9L21.5 8l-1.4 1.8.2 2.1 1.6 1.4-1.6 4.3-2.4-.2-1.5 1.4-.2 2.3-4.1.9-1.3-2-2-.5-2 1-3.1-3 .8-2.2-.8-1.9-2-1 .6-4.1 2.3-.6L6 6l-.1-2 3.9-2 1.4 1.2Z"/><circle cx="12" cy="12" r="3.3"/>'
}
function icon(name,size=20){return '<svg aria-hidden="true" focusable="false" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
const techs=[
'<path fill="#050607" stroke="#647084" stroke-width=".6" d="M6 21C0 19 3 12 6 9c1-2-.4-8 5-8 6 0 4 6 6 9 3 3 6 10 1 11-2 2-9 2-12 0"/> <path fill="#eee" d="M7 18Q4 17 9 9h5q6 8 2 11Q10 23 7 18Z"/><ellipse cx="9.5" cy="7" rx="1.6" ry="2.3" fill="white"/><ellipse cx="13.4" cy="7" rx="1.7" ry="2.3" fill="white"/><ellipse cx="10" cy="7.5" rx=".8" ry="1.2"/><ellipse cx="13.2" cy="7.5" rx=".8" ry="1.2"/><path fill="#ffb623" d="M7.5 9q3-3 8 0l-4 2zM1 21l2-5 3-.8 4 6-2 1.5zm13 1 3-5 4-1 2 4-6 3z"/>',
'<g stroke="#52b4ff" fill="none" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></g>',
'<path fill="#fa593a" d="M10.7 1.6q1.3-1.3 2.6 0l9.1 9.1q1.3 1.3 0 2.6l-9.1 9.1q-1.3 1.3-2.6 0l-9.1-9.1q-1.3-1.3 0-2.6z"/><path fill="none" stroke="#15171b" stroke-width="1.6" d="m7.5 4.7 9 9M12 9v8"/><g fill="#15171b"><circle cx="12" cy="9" r="2"/><circle cx="12" cy="17" r="2"/><circle cx="16.5" cy="13.5" r="2"/></g>',
'<path fill="#229cff" d="M1 12h16q1 0 2-1c-1-2-.7-3 .2-4.5 1 .3 2.2 2 2.2 3C22 9.1 23.7 10 24 10.3c-.9 2.3-2.1 2.4-3.6 2.6C18 18 15 20 9 20c-5 0-7.5-2.5-8-8Zm1-3h3v2H2zm4 0h3v2H6zm4 0h3v2h-3zm4 0h3v2h-3zM6 6h3v2H6zm4 0h3v2h-3zm0-3h3v2h-3z"/><circle cx="5" cy="14" r=".7"/>',
'<path fill="#ff592c" d="M1 13 4.3 2 8 9h8l3.7-7L23 13q.3 1-1 2L12 22 2 15q-1.3-1-1-2"/> <path fill="#ffa426" d="M1 12 8 9l4 13-10-7zm22 0-7-3-4 13 10-7z"/><path fill="#f74029" d="M8 9h8l-4 13z"/>',
'<path fill="#387cf8" d="m12 1 8.6 4 2.2 9.4-6 7.5H7.2l-6-7.5L3.4 5z"/><g fill="none" stroke="white" stroke-width="1.2"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.6"/>'+Array.from({length:7},(_,i)=>'<path d="M12 10V4" transform="rotate('+i*360/7+' 12 12)"/>').join('')+'</g>'
]
function tech(i,size=23){return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true">'+techs[i]+'</svg>'}
const pixel=[
'................',
'................',
'..OO........OO..',
'..OYO......OYO..',
'..OYYOOOOOOYYO..',
'..OYOOOOOOOOYO..',
'..OOOOOOOOOOOO..',
'..OOOBBOOBBOOO..',
'..WOOBBOOBBOOW..',
'..WWOOWWWW OOWW..'.replace(' ',''),
'...WWWWBBWWWW...',
'....WWWWWWWW....',
'.....OWWWWO.....',
'....OOWWWWOO....',
'...OOOWWWWOOO...',
'...OOOWWWWOOO...']
const avatar='<svg viewBox="0 0 16 16" width="38" height="38" shape-rendering="crispEdges" aria-hidden="true">'+pixel.map((row,y)=>[...row].map((c,x)=>c==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+({O:'#ff803a',Y:'#ffb58c',B:'#191728',W:'#fff1d2'})[c]+'"/>').join('')).join('')+'</svg>'

;window.pulseLoaded++;

// Pixel landscape. Fixed pixel grid gives each module a reproducible view.
function draw(canvas, chapter=0){
 const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return;const ref=chapter+'-'+cw+'-'+ch;if(canvas.dataset.scene===ref)return;let ctx;try{ctx=canvas.getContext('2d',{willReadFrequently:true,alpha:false})}catch(e){return}if(!ctx)return;canvas.dataset.scene=ref
 const W=528,H=104
 canvas.width=W;canvas.height=H
 let seed=68+chapter*739
 const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
 function rect(color,x,y,w=1,h=1){ctx.fillStyle=color;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
 function line(c,x,y,u,v,size=1){const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);for(let i=0;i<=n;i++)rect(c,x+(u-x)*i/n,y+(v-y)*i/n,size,size)}
 function grad(c,x,y,u,v){let a=ctx.createLinearGradient(x,y,u,v);c.forEach(([p,t])=>a.addColorStop(p,t));return a}
 const X=381+chapter*3,Y=49-chapter*2
 let sky=grad([[0,'#302440'],[.11,'#5e345a'],[.28,'#b24d60'],[.435,'#fb7350'],[.58,'#ffb457'],[.76,'#ffc460'],[1,'#481c40']],0,0,0,H)
 rect(sky,0,0,W,H)
 let light=ctx.createRadialGradient(X,Y,0,X,Y,105)
 light.addColorStop(0,'#ffea80');light.addColorStop(.24,'#ff9b3885');light.addColorStop(1,'#ff672000')
 rect(light,0,0,W,H)
 for(let i=0;i<115;i++){
   let x=Math.floor(rand()*W),y=Math.floor(rand()*32)
   if(Math.abs(x-X)<37&&y>20)continue
   rect(['#fff9d6a0','#fff2c05c','#fffacf70','#fff8ddb2'][i%4],x,y)
   if(i%18===0){rect('#ffe7c951',x-1,y,3,1);rect('#ffeab455',x,y-1,1,3)}
 }
 function cloud(x,y,w,h,tint,edge){
   let points=Array.from({length:Math.floor(w/4)},()=>rand())
   for(let i=0;i<w;i++){
    const p=i/w, q=Math.min(points.length-1,Math.floor(i/4))
    const depth=Math.floor((Math.sin(p*Math.PI)*.74+points[q]*.26)*h)
    const b=Math.floor(Math.sin(p*8)*h*.16)
    rect(tint,x+i,y-depth+b,1,depth+1)
    if(rand()>.16&&p>.36)rect(edge,x+i,y+b+1)
   }
   for(let i=0;i<8;i++)rect(edge,x+rand()*w-7,y+rand()*5+2,rand()*w*.18+1)
 }
 for(let i=0;i<38;i++){
    const x=rand()*W,y=14+rand()*42
    if(Math.abs(x-X)<60)continue
    cloud(x,y,10+Math.floor(rand()*56),rand()*6,y>32?'#e4655844':'#78396054','#ff956849')
 }
 cloud(262,26,68,6,'#ac4d60','#ee735c')
 cloud(301,32,49,3,'#da5856','#ff875b')
 cloud(184,13,91,9,'#493153','#ab5362')
 cloud(420,20,76,6,'#7c3d58','#db615c')
 cloud(465,13,70,7,'#513053','#a44159')
 for(let j=0;j<20;j++)rect('#ffd17d55',288+rand()*178,40+rand()*22,rand()*25)
 const sx=Math.max(.65,Math.min(1.45,(canvas.clientHeight||H)*W/(canvas.clientWidth||W)/H))
 const sun=grad([[0,'#fffed4'],[.5,'#fff7ad'],[1,'#ffbd50']],0,Y-21,0,Y+21)
 for(let j=-20;j<=20;j++){
   const d=Math.round(Math.sqrt(420-j*j)*sx)
   rect(sun,X-d,Y+j,d*2+1)
 }
 for(const [x,y,w] of [[-36,4,22],[-52,6,36],[6,9,38],[12,10,26],[-27,14,39],[-21,16,47],[4,-3,26]])rect('#ffbb6585',X+x,Y+y,w)
 function height(points,x){
   let i=1
   while(i<points.length-1&&x>points[i][0])i++
   const [ax,ay]=points[i-1],[bx,by]=points[i]
   return ay+(by-ay)*(x-ax)/(bx-ax)
 }
 function ridge(points,tint,jitter,shadow,highlight){
   let arr=[],delta=0
   for(let x=0;x<W;x++){
     delta=delta*.72+(rand()-.5)*jitter
     let y=arr[x]=Math.floor(height(points,x)+delta)
     rect(tint,x,y,1,H-y)
     if(shadow&&rand()>.4){
       let towards=x<X?-1:1,n=3+rand()*10
       for(let j=1;j<n;j++)if(rand()>.26)rect(shadow,x+towards*Math.floor(j*.65),y+j,1,2)
     }
     if(highlight&&rand()>.58)rect(highlight,x,y,1,1+rand()*2)
   }
   return arr
 }
 ridge([[0,37],[218,52],[249,41],[287,52],[304,46],[318,53],[337,43],[352,51],[361,52],[379,62],[391,60],[411,46],[420,50],[440,38],[459,52],[485,38],[528,53]],'#cb5252',2,'#ac435045','#f9815c88')
 ridge([[0,75],[202,42],[240,60],[270,40],[282,47],[293,46],[315,60],[327,55],[348,65],[362,63],[385,71],[409,57],[421,58],[433,46],[473,68],[510,33],[528,48]],'#943854',2,'#692d4a84','#bd4a50')
 ridge([[0,75],[232,53],[281,61],[299,54],[316,62],[336,70],[350,68],[380,77],[413,63],[427,64],[452,56],[472,52],[503,55],[528,45]],'#612d4a',2,'#5b2249','#7c354b')
 const tree=(x,y,n,c)=>{
   let r=n*.17
   rect(c,x,y-n,1,n+1)
   for(let k=2;k<n*.9;k++){
    let w=Math.max(0,Math.floor((k/n*r)*(1-(k%Math.max(3,Math.floor(n/5)))/n*2)+rand()*.85))
    rect(c,x-w,y-n+k,2*w+1)
    if(rand()>.64)rect(c,x-w-1,y-n+k+1,1+rand()*2)
    if(rand()>.5)rect(c,x+w,y-n+k+1,1+rand())
   }
 }
 const far=ridge([[0,40],[200,63],[270,65],[301,72],[336,74],[350,78],[372,79],[389,80],[435,72],[474,66],[528,56]],'#3c223b',1.2)
 for(let x=214;x<W;x+=1+Math.floor(rand()*3))tree(x,far[x]+1,3+rand()*9*Math.min(1,Math.abs(X-x)*.01),'#3c223b')
 rect(grad([[0,'#e96556'],[.35,'#9b3c58'],[1,'#34213f']],0,80,0,H),0,80,W,H-80)
 for(let i=0;i<440;i++){
   let x=282+rand()*174,y=80+rand()*24
   rect(Math.abs(x-X)<(rand()*19+4)?(rand()>.5?'#ffcd72':'#ff964b'):(rand()>.55?'#3f234254':'#e5555555'),x,y,1+rand()*10)
 }
 const bank=ridge([[0,55],[181,75],[235,61],[267,69],[288,71],[313,81],[346,84],[359,90],[368,101],[375,109],[390,106],[403,93],[425,87],[438,76],[455,72],[473,71],[491,67],[528,63]],'#211a32',1.5)
 for(let x=185;x<W;x+=2+Math.floor(rand()*4)){
  if((x>345&&x<425)||(x>445&&x<479))continue
  tree(x,bank[x]+3,5+Math.floor(rand()*(Math.abs(x-X)*.13)),'#211a32')
 }
 const ink='#110f20',rim='#522339'
 // Timber lookout with lit windows, balcony, ladder and aerial
 const T=459
 for(let x of [-10,8])rect(ink,T+x,44,3,32)
 for(let y=47;y<70;y+=11){
   line(ink,T-9,y,T+9,y+10,1.7);line(ink,T+9,y,T-9,y+10,1.7)
   rect(ink,T-10,y+10,21)
 }
 for(let i=0;i<2;i++){
  const y=49+i*12,x=i===0?T+13:T-14,u=i===0?T-13:T+13
  line(ink,x,y,u,y+12,1.6);line(ink,x,y-3,u,y+9)
  for(let n=0;n<27;n+=4)rect(ink,Math.floor(x+(u-x)*n/27),y+n*12/27-3,1,4)
 }
 rect(ink,T-16,43,33,3)
 rect(ink,T-11,32,22,12)
 rect(rim,T-10,32,1,10)
 rect('#c95536',T-10,34,20,5)
 for(let i=0;i<4;i++){
   rect(i===3?'#fb7936':'#ffb645',T-10+i*5,34,4,4)
   rect('#ffdc78',T-10+i*5,36,3,2)
   rect(ink,T-6+i*5,33,1,6)
 }
 rect(ink,T-14,31,29,2)
 for(let i=0;i<=6;i++)rect(ink,T-13+i*2,31-i,27-i*4)
 rect('#452139',T-8,28,8)
 rect(ink,T-16,39,33)
 for(let i=-16;i<=16;i+=4)rect(ink,T+i,39,1,5)
 rect(ink,T-6,13,1,18);rect(ink,T+7,20,1,11)
 rect(ink,T-8,18,5);rect(ink,T-10,22,8)
 rect('#ff6445',T-6,12,2,2);rect('#ffe284',T-6,12)
 rect(ink,T+5,23,4,1)
 for(let x=472;x<W;x++){
  const u=(x-472)/66
  let y=37+13*u+Math.sin(u*Math.PI)*6
  rect(ink,x,y);rect(ink,x,y+3)
 }
 for(let i=0;i<5;i++){
  let x=338+Math.floor(rand()*25),y=18+Math.floor(rand()*17)
  rect('#402235',x,y,2);rect('#402235',x+2,y+1);rect('#402235',x+3,y,2)
 }
 const near=ridge([[0,88],[170,75],[225,81],[258,78],[308,90],[338,97],[368,109],[403,106],[422,95],[446,88],[472,81],[491,78],[528,65]],ink,1.7)
 for(let x=205;x<W;x+=2+Math.floor(rand()*6)){
   if(x>338&&x<422)continue
   tree(x,near[x]+5,Math.round(6+rand()*13),ink)
 }
 for(const [x,h] of [[212,53],[227,36],[255,41],[265,18],[273,27],[285,21],[296,34],[310,15],[324,20],[341,12],[424,17],[437,23],[477,18],[485,30],[497,43],[506,32],[513,60],[523,50],[527,39]])tree(x,near[x]+3,h,ink)
 // Keep copy on the left legible.
 rect(grad([[0,'#191821'],[.245,'#191821'],[.34,'#191821fa'],[.42,'#191821db'],[.5,'#19182185'],[.59,'#19182124'],[.68,'#19182100']],0,0,W,0),0,0,W,H)
 for(let i=0;i<45;i++)rect('#ffddd948',164+rand()*127,rand()*72)
}

;window.pulseLoaded++;

const HOME='/home/student', LOGS=HOME+'/logs', PROJ=HOME+'/pulse', REPORT=LOGS+'/reports/errors.log'
const access=`09:20:00 GET /live 200 3ms
09:20:05 GET /health 200 5ms
09:20:08 GET / 200 6ms
09:21:02 GET /old 404 2ms
09:21:05 GET /health 200 5ms
09:21:06 GET / 200 503ms
09:22:00 GET /live 200 4ms
09:22:01 GET /health 503 2ms
09:22:02 GET / 503 3ms
09:22:10 GET /live 200 3ms
09:22:11 GET /health 503 4ms
09:22:12 GET / 503 5ms
09:22:22 GET /no-such-page 404 4ms
09:22:30 GET /live 200 4ms
09:22:31 GET /health 503 3ms
09:22:35 GET / 503 3ms`
const errors=access.split('\n').filter(l=>l.includes(' 503 ')).join('\n')
const config='{\n  "maintenance": false\n}', original=config.replace('false','true')
const yaml='stages: [test, package]\n\ntest:\n  stage: test\n  image: python:3.12-slim\n  script:\n    - python3 -m unittest -v\n\npackage:\n  stage: package\n  script:\n    - tar -czf pulse.tar.gz app.py config.json'
const compose='services:\n  api:\n    image: pulse:v1\n  proxy:\n    image: nginx:alpine\n    ports: ["127.0.0.1:8080:80"]\n    volumes: ["./nginx.conf:/etc/nginx/conf.d/default.conf:ro"]'
const log='Loading modules\nLoading pulse.app\nChecking configuration\nReading /app/config.json\nTraceback (most recent call last):\n  File "/app/app.py", line 14, in <module>\nFileNotFoundError: /app/config.json'
const coreFiles={
 [LOGS+'/access.log']:access,[LOGS+'/error.log']:'09:22:01  WARN   maintenance enabled\n09:22:11  ERROR  readiness probe failed\n09:22:31  ERROR  readiness probe failed',
 [LOGS+'/system.log']:'09:00:12  systemd  Started Pulse API\n09:21:58  systemd  Reloading Pulse API\n09:21:59  systemd  Reloaded Pulse API',
 [PROJ+'/config.json']:config,[PROJ+'/app.py']:'from pulse import serve\nserve(port=8000, config="config.json")',
 [PROJ+'/.gitlab-ci.yml']:yaml, [PROJ+'/Dockerfile']:'FROM python:3.12-slim\nWORKDIR /app\nCOPY app.py config.json pulse.py ./\nEXPOSE 8000\nCMD ["python", "app.py"]',
 [PROJ+'/pulse.py']:'# Pulse · учебный модуль сервера',[PROJ+'/compose.yaml']:compose,[PROJ+'/nginx.conf']:'server { listen 80; location / { proxy_pass http://api:8000; } }'
}
function fresh(i){
 const g=lessons[i].group
 let s={id:i,cwd:g===0?LOGS:g===1?HOME:PROJ,dirs:['/','/home',HOME,LOGS,PROJ],files:{...coreFiles},modes:{},flags:{},history:[],last:'',done:false,
  branch:i>=12&&i<15?'fix/health':'main',branches:{main:0},staged:i===13,committed:i===14,message:'Disable maintenance mode',
  images:i>=18?['pulse:v1']:[],containers:{},compose:false,retried:false,pods:i===29?3:2,undone:false}
 if(i===4){s.dirs.push(LOGS+'/reports');s.files[REPORT]=errors}
 if(i>=12&&i<=14)s.branches['fix/health']=Number(i===14)
 return s
}
const intro=['ls -lh','ls -lh','ls','ls','ls -l reports','hostname','ip -br addr','hostname','ip -br addr','getent hosts api.internal','pwd','git status -sb','git status -sb','git status -sb','git branch','docker ps','docker ps -a','cat Dockerfile','docker images','ls','pwd','ls -a','git branch','glab ci status','glab ci status','pwd','kubectl get pods','kubectl get pods --show-labels','kubectl get deployments','kubectl get deployments']
const prompt=s=>s.cwd.replace(HOME,'~')
const fail=message=>{throw new Error(message)}
const lines=text=>text?text.split('\n'):[]
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
function path(s,p='.'){
 let str=p.replace(/^~(?=\/|$)/,HOME)
 let parts=[]
 for(const x of (str.startsWith('/')?str:s.cwd+'/'+str).split('/')){
   if(x==='..')parts.pop()
   else if(x&&x!=='.')parts.push(x)
 }
 return '/'+parts.join('/')
}
const parent=p=>p.slice(0,p.lastIndexOf('/'))||'/'
const dir=(s,p)=>s.dirs.includes(p)
const read=(s,p)=>{const k=path(s,p); if(!own(s.files,k)) fail(p+(dir(s,k)?' — это каталог.':' — файл не найден. Проверь путь через ls.'));return s.files[k]}
const modeStr=n=>[...n].map(n=>['---','--x','-w-','-wx','r--','r-x','rw-','rwx'][+n]).join('')
function list(s,args){
 let opt=args.filter(a=>a.startsWith('-')).join(''),names=args.filter(a=>!a.startsWith('-'))
 if(!names.length)names=['.']
 let output=[]
 for(const p of names){
  const k=path(s,p), d=dir(s,k)
  if(!d&&!own(s.files,k))fail('ls: '+p+' — нет такого файла или каталога')
  let files=d?[...s.dirs,...Object.keys(s.files)].filter(f=>f!==k&&parent(f)===k).map(f=>f.split('/').pop()).sort():[p]
  if(d&&!/[aA]/.test(opt))files=files.filter(n=>!n.startsWith('.'))
  if(d&&opt.includes('a'))files.unshift('.','..')
  if(k===PROJ&&/[aA]/.test(opt))s.flags.hidden=true
  if(!opt.includes('l')){output.push(files.join('   '));continue}
  if(d)output.push('total '+files.length*4+(opt.includes('h')?'K':''))
  for(const name of files){
   const f=d?path(s,k+'/'+name):k, folder=dir(s,f)
   if(f===REPORT)s.flags.listed=s.modes[REPORT]==='600'
   const size=folder?(opt.includes('h')?'4.0K':'4096'):String(new TextEncoder().encode(s.files[f]+'\n').length)
   const time=({'access.log':'09:22','error.log':'09:22','system.log':'09:21'})[name]||'09:20'
   output.push((folder?'d':'-')+modeStr(s.modes[f]||(folder?'755':'644'))+' '+(folder?'2':'1')+' student student '+size.padStart(4)+'  Dec 21 '+time+'  '+name)
  }
 }
 return output.join('\n')
}
// Parse the limited shell language without executing commands in the host OS.
function parse(str){
 let quoted='',escape=false,word='',parts=[],commands=[],active=false
 function end(){if(active){parts.push(word);word='';active=false}}
 for(let i=0;i<str.length;i++){
   let c=str[i]
   if(escape){word+=c;escape=false;active=true;continue}
   if(c==='\\'&&quoted!=="'"){escape=true;continue}
   if(quoted){if(c===quoted)quoted='';else word+=c;continue}
   if(c==='"'||c==="'"){quoted=c;active=true;continue}
   if(/\s/.test(c)){end();continue}
   if('|;>&'.includes(c)){
    end()
    if((c==='>'||c==='&')&&str[i+1]===c){c+=c;i++}
    if(c==='&')fail('Запуск фоновых программ через & здесь недоступен.')
    if(!parts.length)fail('Проверь, где стоит оператор '+c)
    commands.push({parts,op:c});parts=[];continue
   }
   word+=c;active=true
 }
 if(quoted||escape)fail('Не закрыта кавычка или не закончена команда.')
 end()
 if(parts.length)commands.push({parts,op:''})
 else if(commands[commands.length-1]?.op!==';')fail('После оператора нужен аргумент.')
 return commands
}
function write(s,name,text,append){
 const f=path(s,name)
 if(!dir(s,parent(f)))fail('Каталог ещё не создан. Используй mkdir.')
 if(dir(s,f))fail('Нужно указать имя файла, а не каталог.')
 if(own(coreFiles,f))fail('Исходные файлы практикума защищены от записи. Выбери имя нового файла.')
 if(Object.keys(s.files).length>45&&!own(s.files,f))fail('Лимит учебных файлов. Перезапусти задание.')
 const out=append&&s.files[f]?s.files[f]+'\n'+text:text
 if(out.length>16000)fail('Результат слишком большой для учебного файла.')
 s.files[f]=out
}
function filtered(pattern,row,flags){
 if(flags.includes('i')){pattern=pattern.toLowerCase();row=row.toLowerCase()}
 let yes
 if(!flags.includes('F')&&['5..','5[0-9][0-9]','5[0-9]{2}'].includes(pattern.trim()))yes=/(^|\s)5\d\d(\s|$)/.test(row)
 else if(flags.includes('w'))yes=row.split(/[^A-Za-z0-9_]+/).includes(pattern)
 else if(!flags.includes('F')&&pattern.startsWith('^'))yes=row.startsWith(pattern.slice(1))
 else if(!flags.includes('F')&&pattern.endsWith('$'))yes=row.endsWith(pattern.slice(0,-1))
 else yes=row.includes(pattern)
 return flags.includes('v')?!yes:yes
}

;window.pulseLoaded++;

function utility(s,cmd,a,stdin){
 const input=files=>files.length?files.map(p=>read(s,p)).join('\n'):stdin??fail('Укажи имя файла или передай данные через |.')
 const bare=a.filter(a=>!a.startsWith('-')), opt=a.filter(a=>a.startsWith('-')).join('')
 switch(cmd){
  case 'pwd':return s.cwd
  case 'hostname':return 'lab-01'
  case 'whoami':return 'student'
  case 'echo':return a.join(' ')
  case 'cd':{
   const k=path(s,a[0]||HOME)
   if(!dir(s,k))fail('cd: нет такого каталога.')
   s.cwd=k;return ''
  }
  case 'ls':return list(s,a)
  case 'cat':{
   if(bare.some(p=>path(s,p)===PROJ+'/.gitlab-ci.yml'))s.flags.ciRead=true
   return input(bare)
  }
  case 'touch':case 'mkdir':{
   if(!bare.length)fail(cmd+': укажи имя.')
   for(const name of bare){
    const k=path(s,name)
    if(cmd==='touch'){if(!own(s.files,k))write(s,name,'',false);continue}
    if(s.dirs.length>40||k.split('/').length>20)fail('Достигнут лимит каталогов тренажёра.')
    if(own(s.files,k))fail('Это имя занято файлом.')
    if(dir(s,k)&&!opt.includes('p'))fail('Каталог уже существует.')
    const parts=k.split('/').filter(Boolean)
    let prev=''
    for(const piece of parts){
     prev+='/'+piece
     if(!dir(s,prev)){
      if(prev!==k&&!opt.includes('p'))fail('Нет родительского каталога. Попробуй -p.')
      if(own(s.files,prev))fail('В пути указан файл вместо каталога.')
      s.dirs.push(prev)
     }
    }
   }return ''
  }
  case 'chmod':{
   let [mode,p]=a
   if(!p)fail('chmod: укажи режим и файл.')
   const k=path(s,p)
   if(!own(s.files,k))fail('Файл не найден.')
   if(['u=rw,go=','u=rw,g=,o=','go-rwx','go-r'].includes(mode))mode='600'
   if(!/^0?[0-7]{3}$/.test(mode))fail('Используй числовой режим из трёх цифр.')
   s.modes[k]=mode.slice(-3); if(k===REPORT)s.flags.listed=false;return ''
  }
  case 'head':case 'tail':{
   let num=10,files=[],follow=false
   for(let j=0;j<a.length;j++){
    const t=a[j]
    if(['-n','--lines'].includes(t))num=Number(a[++j])
    else if(/^(-n?|--lines=)\d+$/.test(t))num=Number(t.match(/\d+/)[0])
    else if(['-f','--follow'].includes(t))follow=true
    else files.push(t)
   }
   if(!Number.isInteger(num)||num<0)fail('Ожидается целое количество строк.')
   const data=lines(input(files))
   if(follow)s.notice='Симулятор показывает снимок журнала. Новые строки автоматически не поступают.'
   return (cmd==='tail'?data.slice(Math.max(0,data.length-num)):data.slice(0,num)).join('\n')
  }
  case 'grep':{
   const [pattern,...files]=bare
   if(!pattern)fail('grep: укажи шаблон и имя файла.')
   const rows=lines(input(files)).filter((row)=>filtered(pattern,row,opt))
   return opt.includes('c')?String(rows.length):rows.join('\n')
  }
  case 'awk':{
   const [pat,...files]=a
   if(!pat)fail('awk: укажи выражение в одинарных кавычках.')
   const test=pat.trim().match(/^(?:\$(\d+)\s*==\s*["']?(\d+)["']?)?\s*(?:\{\s*print\s*\$(\d+)\s*\})?$/)
   if(!test)fail("Доступно сравнение полей вида '$4 == 200' или '{print $3}'.")
   return lines(input(files)).filter(row=>!test[1]||row.split(/\s+/)[test[1]-1]===test[2]).map(row=>test[3]?row.split(/\s+/)[test[3]-1]||'':row).join('\n')
  }
  case 'sort':{
   const sorted=lines(input(bare)).sort(opt.includes('n')?(a,b)=>parseFloat(a)-parseFloat(b):undefined)
   return (opt.includes('r')?sorted.reverse():sorted).join('\n')
  }
  case 'uniq':{
   const grouped=[]
   for(const text of lines(input(bare))){
    if(grouped[grouped.length-1]?.text===text)grouped[grouped.length-1].count++
    else grouped.push({text,count:1})
   }
   return grouped.map(g=>(opt.includes('c')?String(g.count).padStart(7)+' ':'')+g.text).join('\n')
  }
  case 'wc':{
   const data=input(bare), num=lines(data).length
   return (opt.includes('l')?num:[num,data.trim().split(/\s+/).length,new TextEncoder().encode(data).length+(data?1:0)].join(' '))+(bare.length?' '+bare.join(' '):'')
  }
 }
}
function network(s,cmd,a){
 const f=s.flags
 if(cmd==='ip'){
  const pos=a.filter(t=>!t.startsWith('-'))
  if(['addr','address','a'].includes(pos[0])){
   const names=pos.slice(1).filter(t=>!['show','dev','list'].includes(t))
   if(names.length&&!['lo','eth0'].includes(names[0]))fail('Интерфейс не найден.')
   const short=a.includes('-br')
   const lo=short?'lo     UNKNOWN    127.0.0.1/8':'1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo'
   const eth=short?'eth0   UP         10.20.4.18/24':'2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 10.20.4.18/24 brd 10.20.4.255 scope global eth0'
   if(names[0]==='lo')return lo
   f.addr=true
   return names[0]?eth:lo+'\n'+eth
  }
  if(['r','route'].includes(pos[0])&&(!pos[1]||['list','show'].includes(pos[1]))){
   f.route=true
   return 'default via 10.20.4.1 dev eth0\n10.20.4.0/24 dev eth0 proto kernel scope link src 10.20.4.18'
  }
 }
 if(['dig','getent','nslookup','host'].includes(cmd)){
  if(cmd==='getent'&&!['hosts','ahostsv4','ahosts'].includes(a[0]))fail('Попробуй getent hosts ИМЯ.')
  if(!a.includes('api.internal'))fail('Узел не найден в учебной сети.')
  f.dns=true
  if(cmd==='getent')return '10.20.4.18      api.internal'
  if(cmd==='dig')return a.includes('+short')?'10.20.4.18':'api.internal.   60   IN   A   10.20.4.18'
  return 'api.internal has address 10.20.4.18'
 }
 if(cmd==='ss'){
  const flags=a.filter(t=>t.startsWith('-')).join('')
  const proc=flags.includes('p')
  f.sockets=['l','n','t','p'].every(c=>flags.includes(c))
  return 'State    Recv-Q  Send-Q  Local Address:Port   Peer Address:Port'+(proc?'   Process':'')+
    '\nLISTEN   0       128     0.0.0.0:8000         0.0.0.0:*'+(proc?'             users:(("python3",pid=731,fd=3))':'')+
    '\nLISTEN   0       128     127.0.0.1:8081       0.0.0.0:*'+(proc?'             users:(("nginx",pid=817,fd=5))':'')
 }
 if(cmd==='curl'){
  const p=a.find(t=>!t.startsWith('-'))
  if(!p)fail('curl: укажи URL.')
  const match=p.match(/^(?:http:\/\/)?(api\.internal|10\.20\.4\.18|127\.0\.0\.1|localhost):(\d+)(\/.*)?$/)
  if(!match)fail('Этот адрес недоступен. Проверь имя, протокол и порт в учебной сети.')
  const [,host,port,route]=match
  const local=['localhost','127.0.0.1'].includes(host)
  const running=local&&(Object.values(s.containers).some(c=>c.port?.includes(':'+port+':8000'))||s.compose&&port==='8080')
  if(!(port==='8000'&&lessons[s.id].group===1)&&!running)fail('curl: (7) Failed to connect · проверь порт.')
  const code=route==='/live'?200:route!=='/health'&&route!=='/'?404:running?200:503
  const flags=a.filter(x=>x.startsWith('-')&&!x.startsWith('--')).join('')
  const head=flags.includes('I')||a.includes('--head')
  const headers=head||flags.includes('i')||a.includes('--include')||a.includes('--show-headers')
  f.http=host==='api.internal'&&route==='/health'&&headers&&!head
  const status=({200:'OK',503:'Service Unavailable',404:'Not Found'})[code]
  const body=code===503?'maintenance':code===404?'unknown path':route==='/live'?'alive':'ready'
  return (headers?'HTTP/1.1 '+code+' '+status+'\nContent-Type: application/json\n\n':'')+(head?'':JSON.stringify({service:'pulse',state:body}))
 }
}

;window.pulseLoaded++;

function git(s,[sub,...a]){
 const f=s.flags
 if(s.cwd!==PROJ)fail('Git: перейди в рабочий каталог ~/pulse.')
 const changed=!(s.branches[s.branch]||s.committed)
 if(sub==='status'){
  if(a.some(k=>!['--short','-s','-b','--branch','-sb','-bs'].includes(k)))fail('Проверь параметры git status.')
  const opt=a.join('')
  if(opt.includes('-s')||opt.includes('--short')){
   f.status=opt.includes('b')
   return (f.status?'## '+s.branch+'\n':'')+(changed?(s.staged?'M  ':' M ')+'config.json':'')
  }
  f.status=true
  return 'On branch '+s.branch+'\n'+(changed?(s.staged?'Changes to be committed:\n  modified:   config.json':'Changes not staged for commit:\n  modified:   config.json'):'nothing to commit, working tree clean')
 }
 if(sub==='diff'){
  const staged=a.includes('--staged')||a.includes('--cached')
  if(staged&&s.staged)f.stage=true
  return changed&&staged===s.staged?'diff --git a/config.json b/config.json\n--- a/config.json\n+++ b/config.json\n@@ -1,3 +1,3 @@\n {\n-  "maintenance": true\n+  "maintenance": false\n }':''
 }
 if(sub==='branch'&&!a.length)return Object.keys(s.branches).map(b=>(b===s.branch?'* ':'  ')+b).join('\n')
 if(['switch','checkout','branch'].includes(sub)){
  const create=sub==='branch'||a[0]===(sub==='switch'?'-c':'-b')||a[0]==='--create'
  const name=a[create&&sub!=='branch'?1:0]
  if(!name||!/^[a-zA-Z0-9][a-zA-Z0-9/_-]*$/.test(name)||name==='constructor')fail('Git: проверь имя ветки и флаг создания.')
  if(create){
    if(own(s.branches,name))fail('Ветка уже существует. Переключись на неё без флага создания.')
    s.branches[name]=s.branches[s.branch]
    if(sub==='branch')return ''
  }else if(!own(s.branches,name))fail('Ветка не найдена. Сначала создай её.')
  s.branch=name
  if(s.committed)s.files[PROJ+'/config.json']=s.branches[name]?config:original
  return 'Switched to '+(create?'a new ':'')+"branch '"+name+"'"
 }
 if(sub==='add'){
  if(!a.some(p=>['.','-A','--all','config.json','./config.json'].includes(p)))fail('Укажи существующий файл.')
  if(changed)s.staged=true
  return ''
 }
 if(sub==='commit'){
  if(!s.staged)fail('В индексе нет изменений. Сначала выполни git add.')
  const msg=a[0]==='-m'||a[0]==='--message'?a[1]:''
  if(!msg||msg.trim().split(/\s+/).length<2)fail('Опиши изменение хотя бы двумя словами после -m в кавычках.')
  s.message=msg.trim();s.committed=true;s.branches[s.branch]=1;s.staged=false
  return '['+s.branch+' ca87dc1] '+msg+'\n 1 file changed, 1 insertion(+), 1 deletion(-)'
 }
 if(sub==='log'){
  const short=a.includes('--oneline')
  if(short&&s.committed&&s.branches[s.branch])f.commit=true
  return (s.branches[s.branch]?(short?'ca87dc1 ':'commit ca87dc1\n    ')+s.message+'\n':'')+(short?'15ec702 ':'commit 15ec702\n    ')+'Initial commit'
 }
 if(sub==='merge'){
  const src=a.find(x=>!x.startsWith('-'))
  if(!own(s.branches,src))fail('Проверь имя исходной ветки.')
  if(s.branches[s.branch]>=s.branches[src])return 'Already up to date.'
  s.branches[s.branch]=s.branches[src];s.files[PROJ+'/config.json']=config
  f.merge=s.branch==='main'&&src==='fix/health'
  return 'Updating 15ec702..ca87dc1\nFast-forward\n 1 file changed, 1 insertion(+), 1 deletion(-)'
 }
}
function flagValue(a,...keys){
 for(let j=0;j<a.length;j++)for(const k of keys){
  if(a[j]===k)return a[j+1]
  if(a[j].startsWith(k+'='))return a[j].slice(k.length+1)
 }
}
function docker(s,[sub,...a]){
 const f=s.flags
 if(sub==='container'||sub==='image'&&a[0]!=='ls'){sub=a.shift()}
 if(sub==='image'&&a[0]==='ls')sub='images'
 if(sub==='ps'||sub==='ls'){
  const all=a.includes('--all')||a.some(k=>/^-[a-z]*a[a-z]*$/.test(k))
  if(all)f.containers=true
  let out='CONTAINER ID   IMAGE          STATUS          NAMES'
  if(s.id<17)out+='\na851983b1c21   nginx:alpine   Up 2 minutes    proxy'+(all?'\n3d0171bc65fd   pulse:v0       Exited (1)      api':'')
  for(const [name,c] of Object.entries(s.containers))out+='\n'+c.id+'   '+c.image.padEnd(15)+'Up 2 seconds    '+name
  if(s.compose)out+='\nca130a1b76da   pulse:v1       Up 2 seconds    pulse-api-1\nf2a31cb7993d   nginx:alpine   Up 2 seconds    pulse-proxy-1'
  return out
 }
 if(sub==='logs'){
  if(a.some(n=>own(s.containers,n)))return 'Ready on 0.0.0.0:8000'
  if(!a.includes('api')&&!a.includes('3d0171bc65fd'))fail('Контейнер не найден. Проверь имя через docker ps -a.')
  let n=Number(flagValue(a,'--tail','-n')??lines(log).length)
  if(!Number.isInteger(n)||n<0)fail('После --tail укажи число строк.')
  return n?lines(log).slice(-n).join('\n'):''
 }
 if(sub==='images')return 'REPOSITORY    TAG       IMAGE ID'+s.images.map(name=>'\n'+name.split(':')[0].padEnd(14)+(name.split(':')[1]||'latest').padEnd(10)+'f012337da921').join('')
 if(sub==='build'){
  if(a[a.length-1]!=='.'||s.cwd!==PROJ)fail('Укажи текущую папку проекта как контекст сборки.')
  const name=flagValue(a,'-t','--tag')
  if(!name||name==='.')fail('Задай тег образа через -t.')
  if(!s.images.includes(name))s.images.push(name)
  return '[+] Building 1.4s (6/6) FINISHED\n => COPY app.py config.json pulse.py ./\n => naming to '+name
 }
 if(sub==='run'){
  const name=flagValue(a,'--name'),port=flagValue(a,'-p','--publish'),image=a[a.length-1]
  if(!s.images.includes(image))fail('Образ '+image+' не найден. Проверь тег через docker images.')
  if(!name||!/^[\w][\w.-]*$/.test(name))fail('В этом упражнении задай имя контейнера через --name.')
  if(own(s.containers,name))fail('Имя уже занято. Удали учебный контейнер через docker rm -f '+name+' и повтори запуск.')
  if(!a.includes('-d')&&!a.includes('--detach'))fail('Для этого занятия используй фоновый режим -d.')
  const id='24b072a7d3'+String(Object.keys(s.containers).length+1).padStart(2,'0')
  s.containers[name]={id,port,image}
  return id
 }
 if(sub==='rm'&&a.includes('-f')&&own(s.containers,a[a.length-1])){delete s.containers[a[a.length-1]];return a[a.length-1]}
 if(sub==='compose'){
  if(s.cwd!==PROJ)fail('Файл compose.yaml находится в ~/pulse.')
  if(a[0]==='up'){
   if(!a.includes('-d')&&!a.includes('--detach'))fail('Запусти проект в фоновом режиме.')
   s.compose=true;return '[+] Running 2/2\n ✔ pulse-api-1     Started\n ✔ pulse-proxy-1   Started'
  }
  if(a[0]==='down'){s.compose=false;return 'Removed pulse-api-1, pulse-proxy-1'}
  if(a[0]==='ps'){
   f.compose=s.compose
   return 'NAME            SERVICE   STATUS     PORTS'+(s.compose?'\npulse-api-1     api       Up         8000/tcp\npulse-proxy-1   proxy     Up         127.0.0.1:8080->80/tcp':'')
  }
 }
}
function glab(s,[ci,sub,...a]){
 if(ci!=='ci')return
 const f=s.flags
 if(sub==='lint'){
  if(a.some(x=>!x.startsWith('-')&&x!=='.gitlab-ci.yml'))fail('Файл CI не найден.')
  f.lint=a.includes('--dry-run')
  return 'Validating .gitlab-ci.yml…\n✓ CI configuration is valid'+(f.lint?'\n✓ Pipeline simulation succeeded · 2 jobs':'')
 }
 if(['status','stats'].includes(sub)){
  f.pipeline=true;f.retry=s.retried
  return 'Pipeline #82 · main\n'+(s.retried?'✓ test       #215    passed\n✓ package    #216    passed\nPipeline passed':'✗ test       #214    failed\n– package    #213    skipped\nPipeline failed')
 }
 if(['retry','trace'].includes(sub)){
  if(!['test','214','215'].includes(a[0])||a[0]==='215'&&!s.retried)fail('Укажи ID или имя задания из glab ci status.')
  if(sub==='trace'){
   if(s.retried&&a[0]!=='214')return 'Running unit tests…\n4 passed\nJob succeeded'
   f.trace=true
   return 'Running with gitlab-runner\nPulling docker image python:3.12-slim…\nERROR: registry connection timed out\nERROR: Job failed (system failure)'
  }
  if(s.retried)fail('Задание уже запущено повторно. Проверь статус пайплайна.')
  s.retried=true;return 'Retried job test · new job #215'
 }
}
function kube(s,[cmd,...a]){
 const f=s.flags
 const spec=a.join(' ').replace('deployment/pulse','deployment pulse').replace('deploy/pulse','deploy pulse').replace('svc/pulse','svc pulse').replace('service/pulse','service pulse')
 const failed=s.id<=26||s.id===29&&!s.undone
 if(cmd==='get'){
  if(['pods','pod','po'].includes(a[0])){
   const selector=flagValue(a,'-l','--selector')
   if(selector&&selector!=='app=pulse')return 'No resources found in default namespace.'
   if(selector)f.pods=true
   if(s.pods===3)f.scale=true
   const labels=a.includes('--show-labels')
   const names=['pulse-a3','pulse-b7','pulse-c9','pulse-d2','pulse-e6'].slice(0,s.pods)
   if(!selector)names.push('proxy-q8')
   return 'NAME        READY   STATUS    RESTARTS   AGE'+(labels?'   LABELS':'')+names.map(n=>'\n'+n.padEnd(12)+(failed&&n==='pulse-b7'?'0':'1')+'/1     Running   0          2m'+(labels?'    app='+n.split('-')[0]:'')).join('')
  }
  if(['deploy','deployment','deployments'].includes(a[0]))return 'NAME    READY    UP-TO-DATE   AVAILABLE\npulse   '+(s.pods-Number(failed))+'/'+s.pods+'      '+s.pods+'            '+(s.pods-Number(failed))
  if(['svc','services','service'].includes(a[0]))return 'NAME     TYPE        CLUSTER-IP    PORT(S)\npulse    ClusterIP   10.96.40.24   80/TCP'
 }
 if(cmd==='logs'){
  const name=a[0]?.replace(/^pod\//,'')
  if(!['pulse-a3','pulse-b7','proxy-q8'].includes(name))fail('Pod не найден. Посмотри kubectl get pods.')
  f.klogs=name==='pulse-b7'
  return 'Listening on port 8000\nGET /live 200\n'+(failed&&f.klogs?'GET /health 503 maintenance\nGET /health 503 maintenance':'GET /health 200 ready')
 }
 if(cmd==='describe'&&/^(service|svc) pulse$/.test(spec)){
  f.describe=true
  return 'Name:          pulse\nNamespace:     default\nSelector:      app='+(s.id===27?'pulses':'pulse')+'\nPort:          80/TCP\nTargetPort:    8000/TCP\nEndpoints:     '+(s.id===27?'<none>':'10.244.0.4:8000,10.244.0.5:8000')
 }
 if(cmd==='scale'&&/\b(deployment|deploy) pulse\b/.test(spec)){
  const replicas=Number(flagValue(a,'--replicas'))
  if(!Number.isInteger(replicas)||replicas<1||replicas>5)fail('Укажи --replicas от 1 до 5 в этом тренажёре.')
  s.pods=replicas;f.scale=false
  return 'deployment.apps/pulse scaled'
 }
 if(cmd==='rollout'&&/\b(deployment|deploy) pulse\b/.test(spec)){
  if(a[0]==='history'){
   if(!s.undone)f.history=true
   return 'deployment.apps/pulse\nREVISION  CHANGE-CAUSE\n1         Release v1\n2         Release v2'+(s.undone?'\n3         Rollback to v1':'')
  }
  if(a[0]==='undo'){
   if(!f.history)fail('Сначала проверь историю ревизий перед откатом.')
   if(s.undone)fail('Откат уже выполнен. Проверь статус обновления.')
   if(flagValue(a,'--to-revision')&&!['0','1'].includes(flagValue(a,'--to-revision')))fail('Выбери рабочую ревизию.')
   s.undone=true;return 'deployment.apps/pulse rolled back'
  }
  if(a[0]==='status'){
   f.rollback=s.undone
   return failed?'Waiting for deployment "pulse" rollout to finish…':'deployment "pulse" successfully rolled out'
  }
 }
}

;window.pulseLoaded++;

function perform(s,[cmd,...a],stdin){
 if(s.lab){
   const value=linuxTasks.execute(s,cmd,a,stdin)
   if(value!==undefined)return value
 }
 if(cmd==='help'||cmd==='man'){
  const current=lessons[s.id].group
  return 'Симулятор · '+modules[current]+'\n'+reference[current].map(([example,d])=>example+'   —   '+d).join('\n')+'\nclear · history · pwd · ls · cd · echo · whoami'
 }
 if(cmd==='clear'){s.clear=true;return ''}
 if(cmd==='history')return s.history.map((v,i)=>(i+1)+'  '+v).join('\n')
 const u=utility(s,cmd,a,stdin)
 if(u!==undefined)return u
 const g=lessons[s.id].group
 let out
 if(g===1||cmd==='curl'&&g===3)out=network(s,cmd,a)
 if(cmd==='git'&&(g===2||g===4))out=git(s,a)
 if(cmd==='docker'&&g===3)out=docker(s,a)
 if(cmd==='docker-compose'&&g===3)out=docker(s,['compose',...a])
 if(cmd==='glab'&&g===4)out=glab(s,a)
 if((cmd==='kubectl'||cmd==='k')&&g===5)out=kube(s,a)
 if(out!==undefined)return out
 fail('Команда или её параметры недоступны в этом модуле. Введи help для списка поддерживаемых примеров.')
}
function run(s,raw,initial=false){
 s.clear=false;s.notice=''
 if(!initial&&raw.trim()){s.history=[...s.history,raw].slice(-60)}
 let result=[],input=null
 try{
  if(raw.length>500)fail('Слишком длинная команда. Введи не более 500 символов.')
  const commands=parse(raw)
  if(commands.length>12)fail('Раздели команду на несколько шагов.')
  for(let i=0;i<commands.length;i++){
   let {parts,op}=commands[i]
   const originalInput=input
   const data=perform(s,parts,input)
   if(data.length>60000)fail('Слишком большой вывод для учебной среды.')
   input=null
   if(s.lab)linuxTasks.record(s,parts,data,op,commands[i+1]?.parts[0],originalInput)
   if(op==='|'){input=data;continue}
   if(op==='>'||op==='>>'){
    const target=commands[++i]
    if(!target||target.parts.length!==1||!['','&&',';'].includes(target.op))fail('После > нужно указать один файл.')
    write(s,target.parts[0],data,op==='>>')
   }else if(data)result.push(data)
  }
  const out=result.join('\n')
  if(!initial&&!s.clear){
   s.last=out
   s.lastOps=commands.map(c=>c.parts[0])
   s.lastFiles=commands.flatMap(c=>c.parts.slice(1).map(x=>path(s,x)))
  }
  return {out,clear:s.clear,notice:s.notice}
 }catch(e){s.last='';return {out:[...result,e.message].join('\n'),error:true}}
}
function initialSession(i){
 const s=fresh(i),cmd=intro[i],p=prompt(s)
 const {out}=run(s,cmd,true)
 s.flags={};s.history=[];s.last=''
 return {s,entries:[{p,cmd,out}]}
}
function verify(s){
 const f=s.flags, k=lessons[s.id].key, query=s.history.length>0, out=s.last
 if(!query)return 'Введи команду в терминале и нажми Enter. Для начала можно открыть подсказку.'
 const fromLog=s.lastOps?.some(c=>['tail','cat','awk','grep','head'].includes(c))&&s.lastFiles?.includes(LOGS+'/access.log')&&!s.lastOps.includes('echo')
 const row=f[k]
 const rules={
  tail:[fromLog&&out===lines(access).slice(-10).join('\n'),'Последний вывод должен содержать ровно 10 последних строк access.log в исходном порядке.'],
  filter:[fromLog&&out===errors,'Нужны все строки с кодом 503. Проверь, не попало ли в результат время 503ms.'],
  count:[fromLog&&out.trim()===String(lines(errors).length)&&s.lastOps.some(c=>['wc','grep','awk'].includes(c)),'Выведи одно число через подсчёт совпадений в файле.'],
  report:[s.files[REPORT]===errors,!dir(s,LOGS+'/reports')?'Сначала создай каталог reports рядом с журналом.':'Сверь содержимое reports/errors.log с выборкой по четвёртому полю.'],
  mode:[f.listed&&s.modes[REPORT]==='600',s.modes[REPORT]==='600'?'Права выставлены. Проверь их через ls -l.':'Нужен режим rw------- у reports/errors.log.'],
  addr:[row,'Убедись, что в выводе есть IPv4-адрес eth0.'],route:[row,'Покажи таблицу маршрутов со строкой default.'],
  dns:[row,'Узнай адрес api.internal по имени. Проверь написание имени.'],sockets:[row,'Проверь четыре ключа — слушающие сокеты, TCP, числа и процессы.'],
  http:[row,'Нужен ответ с HTTP-заголовками и телом. Проверь адрес, путь и регистр ключа.'],
  status:[row,'Посмотри состояние рабочей папки вместе с именем ветки.'],branch:[s.branch==='fix/health','Активной должна стать ветка fix/health.'],
  stage:[row&&s.staged,s.staged?'Теперь выведи изменения в индексе.':'Сначала помести config.json в индекс.'],
  commit:[row&&s.committed,s.committed?'Осталось проверить историю в кратком формате.':'Нужен коммит с сообщением в ветке исправления.'],
  merge:[row&&s.branch==='main','Слияние нужно выполнить в main из fix/health.'],
  containers:[row,'Покажи и работающие, и остановленные контейнеры.'],dlogs:[s.lastOps?.includes('docker')&&out===lines(log).slice(-5).join('\n'),'Выведи лишь пять последних строк журнала api.'],
  build:[s.images.includes('pulse:v1'),'Проверь, что образ получил тег pulse:v1.'],
  run:[s.containers.pulse?.image==='pulse:v1'&&s.containers.pulse?.port==='127.0.0.1:8080:8000','Проверь имя и порядок портов. Если имя занято, перезапусти задание.'],
  compose:[s.compose&&row,s.compose?'Проверь состояние сервисов именно через Compose.':'Подними проект в фоновом режиме.'],
  yaml:[f.hidden&&f.ciRead,!f.hidden?'Сначала выведи скрытые файлы в папке проекта.':'Посмотри содержимое .gitlab-ci.yml.'],
  lint:[row,'Добавь флаг симуляции создания пайплайна к проверке YAML.'],pipeline:[row,'Покажи статус пайплайна текущей ветки.'],
  trace:[row,'Прочитай журнал test через GitLab CLI.'],retry:[row,s.retried?'Осталось проверить новый статус.':'Повтори упавшее задание.'],
  pods:[row,'Примени селектор app=pulse при получении списка Pod.'],klogs:[row,'Нужны логи именно pulse-b7.'],
  describe:[row,'Выполни описание Service с именем pulse.'],scale:[s.pods===3&&row,s.pods===3?'Проверь результат через список Pod.':'Укажи три реплики для deployment/pulse.'],
  rollback:[f.history&&s.undone&&row,!f.history?'Сначала изучи историю Deployment.':s.undone?'Осталось посмотреть статус обновления.':'Верни предыдущую рабочую ревизию.']
 }
 return rules[k][0]?'':rules[k][1]
}

;window.pulseLoaded++;

window.pulseStyles += ":root{--room:min(1180px,100% - var(--pad) * 2);--muted:#a9acba}\na{color:inherit;text-decoration:none}\na:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\n#lab a.primary,#lab a.secondary,.textAction,.readMore{display:inline-flex;align-items:center;justify-content:center;gap:9px}\n#lab a.primary,#lab a.secondary{white-space:nowrap;transition:background .15s}\n#avatar svg{width:100%;height:100%}\n#profileLink.current #avatar{box-shadow:0 0 0 2px var(--accent)}\n#top{position:sticky;top:0;z-index:5}\n#nav [data-route=profile]{display:none}\nbody:not([data-page=practice]) #mobileMenu{display:none}\nbody:not([data-page=practice]) #top{padding-inline:max(var(--pad),(100% - 1180px)/2)}\nbody:not([data-page=practice]) .brandbox{padding-left:0;width:auto}\nbody:not([data-page=practice]) #account{margin-right:0}\nbody:not([data-page=practice]) #nav{margin-left:clamp(34px,6vw,112px)}\n#hub{width:var(--room);margin:clamp(20px,2.4vw,36px) auto 64px;line-height:1.45}\n#hub h1{font-size:clamp(2rem,3vw,2.55rem);margin:0 0 10px;letter-spacing:-.04em}\n#hub h2{font-size:clamp(1.3rem,2.3vw,1.63rem);letter-spacing:-.03em}\n#hub p{color:var(--muted)}\n.banner,.identity{position:relative;background:var(--panel);border-radius:20px;overflow:hidden;isolation:isolate}\n.banner:before,.identity:before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;border:1px solid #ffffff16;border-radius:inherit}\n#sunset{width:95%;height:100%;position:absolute;top:0;right:0;image-rendering:pixelated;z-index:-2}\n.banner:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,var(--panel) 7%,#191821fa 22%,#191821dc 35%,#19182186 47%,#19182100 68%);z-index:-1}\n.coverText{padding:clamp(26px,3vw,40px) clamp(26px,3.55vw,48px)}\n.eyebrow,.overline,.moduleNo{display:flex;align-items:center;color:var(--accent);gap:9px;font-size:.73rem;font-weight:650;letter-spacing:1.35px;text-transform:uppercase;line-height:1.35}\n.spark{width:7px;height:7px;background:var(--accent);box-shadow:0 0 11px #ff7849b0;border-radius:1px}\n#hub .banner h1{font-size:clamp(2.2rem,3.6vw,3.24rem);margin:13px 0 11px;letter-spacing:-.044em}\n#hub .banner p{max-width:min(49%,476px);font-size:1.03rem;line-height:1.5;color:var(--muted);text-wrap:pretty}\n.linkRow{display:flex;gap:12px;flex-wrap:wrap;margin-top:25px}\n.banner .secondary{background:#282832de;border:1px solid var(--stroke)}\n.banner .secondary:hover{background:var(--stroke)}\n.sectionTitle,.blockHeading,.libraryTop,.crumbRow,.localBox,.readerFoot,.prevNext{display:flex;justify-content:space-between;align-items:center;gap:15px}\n.sectionTitle{margin:29px 0 17px}\n.overall{display:flex;align-items:center;gap:9px;font-size:.91rem;color:var(--muted)}\n.overall b{color:var(--fg)}\n.overall:hover,.textAction:hover,.readMore:hover,.tileFoot a:hover{color:var(--accent)}\n.overall .track{width:clamp(80px,11vw,155px);margin:0 7px 0 0}\n.tiles,.resources{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}\n.tile,.pBlock,.metrics a,.chapterBlock,.contents,#quiz{border-radius:16px;border:1px solid var(--stroke);background:var(--panel)}\n.tile{position:relative;display:flex;flex-direction:column;isolation:isolate;overflow:hidden;transition:border-color .15s,background .15s;padding:22px 23px 15px}\n.tile:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 42% 72% at 86% 32%,var(--tone),transparent);opacity:.11}\n.tile:hover,.tile:focus-within{border-color:var(--stroke);background:var(--panel)}\n.tile .moduleNo{font-size:.665rem;letter-spacing:1.4px;color:var(--muted)}\n.moduleNo svg{color:var(--green)}\n.tile h3{margin:8px 0 7px;font-size:1.46rem;line-height:1.24;letter-spacing:-.55px}\n.tile h3 a:after{content:'';position:absolute;inset:0;z-index:1}\n#hub .tile p{font-size:.92rem;max-width:70%;min-height:44px;line-height:1.45;margin-bottom:16px;text-wrap:pretty}\n.sprite{width:33%;position:absolute;right:6px;top:12px;z-index:-1}\n.tileFoot{display:flex;align-items:center;gap:18px;margin-top:auto;padding-top:13px;border-top:1px solid #ffffff12;font-size:.82rem}\n.tileFoot a,.tileFoot span{display:inline-flex;align-items:center;gap:7px}\n.tileFoot span{color:var(--muted)}\n.tileFoot a{color:var(--fg);position:relative;z-index:2;padding:8px 3px 8px 0;margin:-8px 0}\n.tileFoot i{margin-left:auto;color:var(--muted);transition:transform .2s}\n.tile:hover .tileFoot i{color:var(--accent);transform:translateX(3px)}\n.resources{margin-top:24px;padding-top:20px;border-top:1px solid var(--stroke)}\n.resources>a,.resources>button{display:flex;justify-content:flex-start;align-items:center;gap:15px;padding:13px 17px;font-size:.87rem;font-weight:400;text-align:left;color:var(--muted);border-radius:10px;white-space:normal}\n.resources b{display:block;color:var(--fg);font-size:1rem;margin-bottom:3px}\n.resources>a:hover,.resources>button:hover{background:var(--panel)}\n.resources svg:first-child{color:var(--accent)}\n.resources svg:last-child{margin-left:auto}\n.readMore,.textAction{color:var(--accent);font-size:.93rem;font-weight:550}\n.readMore{display:flex;max-width:max-content;margin-top:10px}\nbody[data-page=profile] #hub,body[data-page=theory] #hub{max-width:1080px}\n.identity{display:flex;align-items:center;gap:25px;padding:30px 34px;background:radial-gradient(ellipse 60% 180% at 0% 50%,var(--tint) 0%,transparent 80%),var(--panel)}\n.portrait{width:100px;height:100px;flex-shrink:0;border-radius:50%;background:var(--tint);box-shadow:0 0 0 3px #ffffff28;overflow:hidden}\n.portrait svg{width:100%;height:100%}\n.userInfo{min-width:0}\n#hub .userInfo h1{margin:7px 0;overflow-wrap:anywhere}\n.rank,.rank span,.metrics a div,.localBox span,.blockHeading h2,.blockHeading strong{display:flex;align-items:center;gap:8px}\n.rank{color:var(--fg);gap:15px;font-size:.93rem}\n.rank span{color:var(--gold);font-weight:600;gap:5px}\n#editProfile{margin-left:auto;background:#ffffff0b;border:1px solid #ffffff26;min-height:41px;font-size:.9rem;padding-inline:16px}\n#editProfile:hover{background:#ffffff18}\n.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-block:20px}\n.metrics a{padding:20px 24px;color:var(--fg)}\n.metrics a div{color:var(--muted);font-size:.93rem}\n.metrics a:hover{border-color:var(--stroke)}\n.metrics a svg{color:var(--accent)}\n.metrics b{display:block;font-size:1.72rem;line-height:1.3;margin-top:10px}\n.metrics small{font-size:1rem;font-weight:400;color:var(--muted)}\n.pGrid{display:grid;grid-template-columns:1.28fr 1fr;gap:20px;align-items:start}\n.pStack{display:grid;gap:18px}\n.pBlock{padding:25px 26px}\n#hub .pBlock h2,#hub .blockHeading h2{font-size:1.27rem}\n.blockHeading strong{color:var(--accent);font-size:1.15rem}\n.blockHeading span{color:var(--muted);font-size:.89rem}\n.modRow{display:flex;align-items:center;gap:16px;padding:22px 0;border-bottom:1px solid var(--stroke)}\n.modRow:last-child{border:0;padding-bottom:8px}\n.modRow>div{flex:1}\n.modRow>div>div:first-child{display:flex;align-items:center;justify-content:space-between}\n.modRow span{font-size:.91rem;color:var(--muted)}\n.modRow svg:last-child{color:var(--muted)}\n.modRow:hover,.bookmarkRow:hover{color:var(--accent)}\n.modRow .track{height:5px}\n.pBlock p{font-size:.94rem;margin:10px 0 16px}\n.resume .overline{margin-bottom:9px}\n.resume .primary{min-height:42px}\n.badges{display:flex;justify-content:space-between;width:100%;gap:5px;margin:17px 0}\n.badges span,.faces span{display:grid;place-items:center;border-radius:50%;overflow:hidden}\n.badges span{background:var(--soft);border:1px dashed var(--stroke);width:min(14%,46px);aspect-ratio:1;filter:grayscale(1);opacity:.54}\n.badges svg{width:65%}\n.badges .earned{border:1px solid var(--gold);opacity:1;filter:none;background:var(--stroke)}\n.bookmarkRow{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--stroke);font-size:.94rem;gap:6px}\n.bookmarkRow+.textAction{margin-top:16px}\n.localBox{color:var(--muted);font-size:.86rem;margin-top:27px}\n.localBox button{font-size:.85rem;color:var(--accent)}\n#studentName{background:var(--panel);border:1px solid var(--stroke);border-radius:9px;display:block;padding:12px 14px;width:100%;margin-top:6px}\n#editStudent fieldset{margin:15px 0;padding:0;border:0;min-width:0}\n.faces{display:flex;gap:10px;justify-content:space-between;margin:12px 4px;position:relative}\n.faces label{display:block;width:min(15%,64px);position:relative;cursor:pointer}\n.faces span{background:var(--tint);aspect-ratio:1}\n.faces svg{width:100%;height:100%}\n.faces input{position:absolute;width:1px;height:1px;opacity:0}\n.faces input:checked+span{box-shadow:0 0 0 3px var(--accent)}\n.faces input:focus-visible+span{outline:2px solid white;outline-offset:4px}\n.storageNote{color:var(--muted);font-size:.9rem}\n\n#profileLink{gap:11px;color:var(--muted);font-size:.95rem}\n#profileLink:hover,#profileLink.current{color:var(--accent)}\n#profileLink:hover #avatar{box-shadow:0 0 0 2px var(--accent)}\n@media(max-width:1180px){.profileText{display:none}}\n@media(max-width:570px){#avatar svg{width:31px;height:31px}}\n@media(max-width:610px){#hub #sunset{width:213%;right:-10%}}";
;window.pulseLoaded++;

window.pulseStyles += ".libraryTop{margin:34px 0 25px}\n.readCount,.findBar,.findBar label,.findBar a,.categories,.categories a,.chapterLine,.chapterLine a,.contents a,.quizLabel,#passed{display:flex;align-items:center;gap:10px}\n.readCount{color:var(--muted);font-size:.94rem}\n.readCount svg,#passed,.chapterLine .read,#readIt[aria-pressed=true],.contents a i svg{color:var(--green)}\n.findBar label{flex:1;background:var(--panel);color:var(--muted);padding:0 15px;border:1px solid var(--stroke);border-radius:10px}\n.findBar label:focus-within{border-color:var(--accent)}\n.findBar input{width:100%;height:46px;background:transparent;border:none}\n.findBar input:focus-visible{outline:none!important}\n.findBar input::placeholder{color:var(--muted)}\n.findBar a,.categories a{color:var(--muted);border:1px solid var(--stroke);border-radius:10px;padding:0 16px;min-height:48px;font-size:.94rem;white-space:nowrap;gap:7px}\n.findBar a:hover,.categories a:hover,.markBtn:hover{background:var(--soft)}\n.findBar a[aria-current],.categories a[aria-current]{background:var(--tint);color:var(--accent);border-color:var(--tint)}\n.categories{flex-wrap:wrap;margin:15px 0 23px;gap:9px}\n.categories a{min-height:38px;padding:0 14px;font-size:.9rem}\n#readingList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:start}\n#readingList.single{grid-template-columns:1fr}\n.chapterBlock{padding:21px 24px 6px}\n.chapterBlock .blockHeading{padding:0 0 15px}\n.chapterLine{border-top:1px solid var(--stroke);gap:2px}\n.chapterLine a{flex:1;padding:13px 0;gap:13px;font-size:.96rem;line-height:1.45}\n.chapterLine i,.contents a i{min-width:19px;color:var(--muted);font:13px var(--mono)}\n.chapterLine a:hover,.contents a:hover{color:var(--accent)}\n.markBtn{min-width:37px;min-height:37px;border-radius:8px;color:var(--muted);font-size:.92rem}\n.markBtn[aria-pressed=true]{color:var(--accent)}\n.markBtn[aria-pressed=true] svg{fill:#ff894749}\n.emptyState{text-align:center;background:var(--panel);border-radius:16px;padding:50px 12px}\n.emptyState svg{margin:0 auto 15px;color:var(--accent)}\n.emptyState button{margin-top:12px}\n.crumbRow{margin-bottom:20px}\n.crumbRow button{padding:0 12px;border:1px solid var(--stroke);color:var(--muted)}\n.readerCols{display:grid;grid-template-columns:minmax(0,1fr) 302px;gap:clamp(34px,4.6vw,75px);align-items:start}\narticle{min-width:0;line-height:1.7;color:var(--muted);font-size:1.06rem}\n#hub article h1{margin:12px 0 23px;color:var(--fg);line-height:1.15;text-wrap:pretty}\n#hub article p{margin:0 0 15px;color:var(--muted)}\n#hub article h2{color:var(--fg);font-size:1.38rem;margin:26px 0 12px}\narticle pre{margin:0 0 20px;white-space:pre;overflow-x:auto;border:1px solid #33343e;background:#0a0c10;padding:18px 22px;line-height:1.65;border-radius:13px}\narticle pre code{padding:0;background:transparent;font-size:.94rem;color:#c7ccd8;overflow-wrap:normal}\narticle pre strong{color:#75e0b0;font-weight:500}\n.contents{position:sticky;top:calc(var(--head) + 22px);padding:22px}\n.contents .blockHeading{margin-bottom:15px}\n.contents a{align-items:flex-start;font-size:.92rem;color:var(--muted);padding:11px 9px;margin:0 -9px;border-radius:8px}\n.contents a i{line-height:1.55}\n.contents a[aria-current]{color:var(--accent);background:#ff794413}\n.practiceTease{border-top:1px solid var(--stroke);margin-top:12px;padding-top:17px}\n.practiceTease small{color:var(--muted)}\n.practiceTease b{display:block;margin:5px 0}\n.practiceTease a.textAction{justify-content:flex-start;padding-bottom:0;color:var(--accent)}\n#quiz{margin:26px 0 20px;padding:22px 24px}\n.quizLabel{color:var(--accent);font-size:.95rem;font-weight:600;gap:7px}\n#passed{font-size:.84rem;margin-left:auto;gap:5px}\n#quiz h3{margin:9px 0 16px;color:var(--fg);font-size:1.1rem;line-height:1.45}\n#quiz button{border:1px solid var(--stroke);border-radius:10px;padding:11px 13px;width:100%;font-size:.99rem;line-height:1.4;white-space:normal;justify-content:flex-start;text-align:left;background:var(--soft);gap:12px;overflow-wrap:anywhere}\n#quiz button+button{margin-top:9px}\n#quiz button i{border-radius:6px;min-width:25px;height:25px;flex-shrink:0;background:#ffffff0b;font-size:.85rem}\n#quiz button:hover{border-color:var(--stroke)}\n#quiz .right{border-color:var(--muted);color:var(--muted);background:var(--panel)}\n#quiz .miss{border-color:var(--tint);color:var(--accent);background:var(--tint)}\n#explanation{margin-top:15px;font-size:.97rem}\n.prevNext{margin-top:22px;padding-top:20px;border-top:1px solid var(--stroke)}\n@media(max-width:1090px){\n .tiles,.resources{gap:12px}\n .tile{padding:18px}\n .tileFoot{gap:12px}\n #hub .tile p{max-width:76%}\n .sprite{top:9px;right:3px;width:30%}\n .metrics a{padding:18px}\n}\n@media(min-width:861px) and (max-width:1050px){\n #nav{display:flex;gap:17px;margin-left:25px}\n #nav button{font-size:.9rem}\n #nav button i{display:none}\n body:not([data-page=practice]) #nav{margin-left:4vw}\n .brandbox{padding-left:var(--pad)}\n}\n@media(max-width:950px){\n .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}\n .banner h1{max-width:62%}\n #hub .banner p{font-size:.97rem;max-width:57%}\n .coverText{padding:28px}\n .sprite{width:30%;top:10px;right:8px}\n .readerCols{grid-template-columns:minmax(0,1fr) 249px;gap:25px}\n .pBlock,.chapterBlock,.contents{padding:19px}\n .chapterBlock{padding-bottom:6px}\n .pGrid{grid-template-columns:1.1fr 1fr}\n .metrics a div{font-size:.85rem;gap:5px}\n .resources>a,.resources>button{padding:10px 6px;gap:10px}\n}\n@media(max-width:860px){\n #top{height:auto;min-height:calc(var(--head) + 43px);align-content:flex-start;flex-wrap:wrap;position:relative}\n .brandbox{height:var(--head)}\n #nav,body:not([data-page=practice]) #nav{display:flex;gap:10px;order:3;justify-content:space-between;margin:0 auto;width:100%;height:43px;max-width:560px}\n body[data-page=practice] #nav{padding-inline:var(--pad)}\n #nav button{gap:6px;font-size:.9rem}\n #nav button[data-action=reference]{display:none}\n #nav [data-route=profile]{display:flex}\n .metrics,.pGrid{gap:11px}\n .metrics a{padding:14px}\n .metrics a div{font-size:.83rem}\n .findBar{flex-wrap:wrap}\n .findBar label{flex-basis:100%}\n .findBar a{min-height:38px}\n .categories{gap:7px;border-top:1px solid var(--stroke);padding-top:15px}\n .categories a,.findBar a{padding:0 11px;font-size:.87rem}\n .contents{position:relative;top:auto}\n .readerCols{grid-template-columns:1fr}\n #hub .tile p{max-width:72%}\n}\n@media(max-width:750px){\n body:not([data-page=practice]) #top{padding:0 var(--pad)}\n #hub{margin-top:17px}\n .banner:after{background:linear-gradient(90deg,#191821fa 15%,#191821c4 46%,#19182122 85%),linear-gradient(0deg,#18182485,transparent)}\n #sunset{width:127%;right:-10%}\n #hub .banner h1{font-size:2rem;max-width:68%}\n #hub .banner p{font-size:.95rem;max-width:65%}\n .linkRow{margin-top:19px}\n .overall .track{display:none}\n .tileFoot{gap:10px;font-size:.8rem}\n .tileFoot span,.tileFoot a{gap:5px}\n .resources,.pGrid,#readingList{grid-template-columns:1fr}\n .resources{margin-top:18px;padding-top:10px;gap:0}\n .metrics{grid-template-columns:1fr 1fr}\n .pStack{gap:12px}\n .portrait{width:72px;height:72px}\n .identity{padding:22px;gap:18px;flex-wrap:wrap}\n .userInfo{max-width:calc(100% - 92px)}\n #editProfile{margin-left:0}\n .localBox,.libraryTop{flex-direction:column;align-items:flex-start}\n .libraryTop{margin:20px 0}\n .categories a{padding-inline:10px}\n .chapterLine a{padding-block:15px}\n .readerFoot{flex-wrap:wrap;gap:9px}\n}\n@media(max-width:610px){\n #nav button{font-size:.86rem}\n #nav button i{display:none}\n .sectionTitle{margin:21px 0 13px;gap:5px}\n .overall{font-size:.78rem;gap:1px}\n #hub .sectionTitle h2{font-size:1.14rem}\n .tiles{grid-template-columns:1fr}\n .sprite{width:32%;max-width:127px;top:4px;right:6px}\n .tile{padding:17px 18px 14px}\n .tile h3{margin:6px 0;font-size:1.32rem}\n #hub .tile p{font-size:.91rem;min-height:38px;max-width:69%;margin-bottom:13px}\n .tileFoot{padding-top:12px;gap:16px;font-size:.84rem}\n #hub{margin-top:14px}\n .banner{border-radius:16px;background:var(--panel)}\n #sunset{height:175px;width:213%;right:-29%;top:0}\n .banner:after{background:linear-gradient(0deg,var(--panel) 0%,var(--panel) calc(100% - 171px),#1b1924cc calc(100% - 131px),transparent calc(100% - 79px))}\n .coverText{padding:124px 19px 21px}\n .eyebrow{font-size:.63rem;letter-spacing:1.05px}\n #hub .banner h1{font-size:clamp(1.43rem,6.65vw,2.1rem);max-width:100%;margin:8px 0 9px}\n #hub .banner p{font-size:.915rem;max-width:100%}\n .linkRow{gap:7px;flex-wrap:nowrap}\n .linkRow a{flex:1;font-size:.84rem;min-height:43px}\n #lab .linkRow a{gap:6px;padding:0 8px}\n #lab .linkRow svg{width:15px}\n .identity{padding:20px 17px;gap:13px;border-radius:15px}\n #hub .identity h1{font-size:1.52rem}\n .overline{font-size:.65rem}\n .portrait{width:64px;height:64px}\n .rank{font-size:.85rem;gap:9px}\n .userInfo{max-width:calc(100% - 78px)}\n #editProfile{width:100%}\n .metrics{margin:12px 0}\n .metrics b{font-size:1.45rem;margin-top:6px}\n .pBlock{padding:19px}\n .modRow{padding-block:16px}\n .faces{gap:7px}\n #hub .libraryTop h1,#hub article h1{font-size:1.82rem}\n .libraryTop p{font-size:.96rem}\n #readingList{gap:12px}\n .categories{margin:11px 0 16px}\n .categories a,.findBar a{font-size:.81rem;padding-inline:9px}\n .categories a{min-height:35px}\n .categories svg{width:16px}\n .chapterBlock{padding-inline:15px}\n .chapterLine a{font-size:.92rem;gap:8px}\n .markBtn{font-size:.85rem}\n .crumbRow button{padding:0 8px}\n article{font-size:1rem}\n article pre{padding:14px}\n article pre code{font-size:.85rem}\n #quiz{padding:16px}\n #quiz h3{font-size:1.03rem}\n #quiz button{font-size:.93rem}\n .textAction{font-size:.86rem}\n .readerFoot>*{flex:1 1 auto}\n #readIt{width:100%}\n .readerFoot .primary{min-height:43px}\n}\n@media(max-width:390px){\n #lab .linkRow a{font-size:.8rem}\n .linkRow .secondary svg{display:none}\n .metrics a{padding:12px 9px}\n .metrics a div{font-size:.78rem}\n .pBlock{padding:16px}\n #hub .sectionTitle h2{font-size:1.02rem}\n .overall{font-size:.74rem}\n #hub .tile p{max-width:75%}\n}\n@media(max-width:353px){\n #lab .linkRow svg{display:none}\n .overall svg,.tileFoot span svg,.categories svg{display:none}\n .tileFoot{gap:13px}\n .sprite{top:15px;width:28%}\n #nav button{font-size:.79rem}\n .metrics a div svg{display:none}\n .textAction{font-size:.79rem}\n}";
;window.pulseLoaded++;

window.pulseStyles += "@font-face{font-family:Manrope;src:url(Manrope_400Regular.ttf);font-weight:400 549;font-display:swap}\n@font-face{font-family:Manrope;src:url(Manrope_700Bold.ttf);font-weight:550 900;font-display:swap}\n:root{color-scheme:light;--fg:#142340;--muted:#546782;--panel:#fff;--page:#f4f7fc;--rim:white;--stroke:#dde5f1;--tint:#edf3ff;--action:#265eea;--accent:#2257d6;--green:#067852;--gold:#8b5800;--bad:#b43229;--soft:#f4f7fe;--track:#dae6fc;--dim:var(--muted);--rail:clamp(235px,18.75vw,275px);--edge:clamp(25px,3.6vw,60px);--head:72px;--pad:clamp(21px,3vw,48px);font-family:Manrope,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-weight:400}\n:root[data-mode=dark]{color-scheme:dark;--page:#0a101d;--fg:#f0f5ff;--muted:#afbed5;--rim:#101827;--accent:#89b3ff;--stroke:#26344a;--panel:#131e2f;--soft:#172338;--track:#293954;--action:#3069f6;--tint:#1c3258;--green:#54dcb0;--gold:#ffbf55;--bad:#ffac9e}\n:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\nh1{text-shadow:none}#lab a:not(.primary):hover,#lab button:not(.primary):hover{color:var(--accent)}\n#lab .primary,#lab .secondary{border-radius:11px;font-weight:700}\n#lab .primary{background:var(--action);color:white;box-shadow:0 4px 14px #144fe115,inset 0 1px #ffffff23}\n#lab .primary:hover{background:#1b50d7;color:white}\n#lab .secondary{background:var(--tint);border:1px solid var(--track);color:var(--accent)}\n#lab .secondary:hover{border-color:var(--accent)}\n#hub{width:auto;max-width:1180px;margin:0 auto 60px}\nbody:not([data-page=\"practice\"]){padding:0 var(--edge) 4px calc(var(--rail) + var(--edge))}\n#cloudHead{max-width:1180px;margin:auto}\n#cloudBar,.smallBrand,.cloudBrand,.cloudUser,#cloudNav,.railMore,.cloudProgress,#experience,.cloudKicker,.cta,.cloudRow,.cloudCard,.cloudCard b,.onDeck{display:flex;align-items:center}\n#cloudBar{height:clamp(86px,7.3vw,110px);justify-content:space-between}\n.smallBrand{display:none}\n#cloudTitle{font-size:clamp(1.7rem,2.25vw,2.15rem);font-weight:700;letter-spacing:-.04em}\n#cloudRail{position:fixed;inset:0 auto 0 0;width:var(--rail);background:var(--rim);border-right:1px solid var(--stroke);display:flex;flex-direction:column;overflow:auto;z-index:5;padding:clamp(18px,3.4vh,34px) 7.7% 26px;padding-inline:calc(var(--rail)*.077)}\n.cloudBrand{gap:10px;font-weight:700;font-size:clamp(18px,1.46vw,21px);letter-spacing:-.045em;min-height:36px}\n.cloudBrand i{height:35px;width:35px;border-radius:10px;background:var(--action);color:#fff}\n.cloudBrand i svg{width:24px;height:24px;stroke-width:2.5}\n#cloudNav,.railMore{flex-direction:column;align-items:stretch;gap:clamp(2px,.55vh,7px)}\n#cloudNav{margin-top:clamp(22px,3.5vh,41px)}\n.railMore{margin-top:5px;margin-bottom:20px}\n#cloudNav button,.railMore :is(button,a),.railHelp{justify-content:flex-start;display:flex;align-items:center;gap:14px;color:var(--muted);font-size:1rem;font-weight:600;min-height:clamp(41px,5.25vh,53px);padding:0 17px;border-radius:13px;text-align:left}\n.railMore small{font-weight:700;font-size:11px;letter-spacing:.16em;color:var(--muted);text-transform:uppercase;margin:clamp(10px,2vh,25px) 12px 8px;padding:clamp(13px,2.4vh,24px) 5px 3px;border-top:1px solid var(--stroke)}\n#cloudNav .current,.railMore .current,#cloudNav button:hover,.railMore :is(button,a):hover,.railHelp:hover{background:var(--tint);color:var(--accent)}\n.cloudProgress{flex-direction:column;border-radius:18px;background:var(--soft);margin:auto 6px 0;padding:20px;gap:5px;font-size:15px;color:var(--muted)}\n.cloudProgress>b{color:var(--fg);font-size:17px}\n#ring{width:83px;height:83px;border-radius:50%;background:conic-gradient(var(--action) var(--done,0%),var(--track) 0);padding:7px;margin-bottom:6px}\n#ring b{border-radius:50%;background:var(--soft);width:100%;height:100%;display:grid;place-items:center;color:var(--accent);font-size:21px}\n.railHelp{margin-top:16px;font-size:15px}\n.cloudUser{gap:clamp(14px,1.55vw,24px)}\n#profileLink,#modeSwitch,#experience{border-radius:99px;background:var(--panel);border:1px solid var(--stroke);color:var(--muted);height:40px}\n#experience{font-size:15px;padding-inline:15px;gap:6px;color:var(--fg)}\n#experience i{color:#ffb32a}\n#experience svg{width:17px}\n#modeSwitch{width:40px}\n#profileLink,#avatar{width:44px;height:44px;background:var(--track);box-shadow:none}\nbody[data-page=profile] #cloudHead,body[data-page=theory] #cloudHead{max-width:1080px}\n.cloudHero,.cloudCard,.sheet,.labSteps,.workArea,.linuxPromo{background:var(--panel);border:1px solid var(--stroke);border-radius:19px;box-shadow:0 5px 16px #2b498906,0 1px 3px #2b498903}\n.cloudHero{position:relative;overflow:hidden;border-radius:25px;min-height:clamp(290px,23.5vw,360px);padding:34px clamp(26px,2.72vw,44px);display:flex;align-items:center;isolation:isolate}\n.cloudArt{position:absolute;right:1%;height:82%;width:53.4%;background:url(day.webp) center center/100% auto no-repeat;z-index:-1;mask-image:linear-gradient(to right,transparent,#000 17%)}\n[data-mode=dark] .cloudHero{background:linear-gradient(111deg,#152540 0%,#111f37 40%,#0a1429 70%,#071228 100%)}\n[data-mode=dark] .cloudArt{height:100%;width:49%;right:-1.5%;top:0;background-image:url(night.webp);mask-image:linear-gradient(to right,transparent,#000 20%)}\n.cloudIntro{width:56%}\n.cloudKicker,.linuxOver{color:var(--accent);text-transform:uppercase;font-size:12px;gap:8px;letter-spacing:1.4px;font-weight:bold}\n#hub .cloudIntro h1{font-size:clamp(30px,2.96vw,48px);letter-spacing:-.045em;margin:19px 0 15px}\n#hub .cloudIntro p{max-width:490px;width:93%;font-size:clamp(15px,1.21vw,18px);color:var(--muted);line-height:1.5}\n.cta{margin-top:27px;gap:14px}\n#lab .cta a{min-height:51px;gap:11px;font-size:16px;letter-spacing:0;padding:0 clamp(16px,1.52vw,22px)}\n.cloudRow{gap:10px;justify-content:space-between;margin:33px 0 19px}\n#hub .cloudRow h2{font-size:clamp(21px,1.81vw,27px);letter-spacing:-.03em}\n.onDeck{gap:9px;color:var(--muted);font-size:15px}\n.onDeck b,.onDeck svg,.compactTally{color:var(--accent)}\n.compactTally{display:none}\n.cloudCards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}\n.cloudCard{gap:17px;min-height:clamp(102px,8.3vw,123px);padding:18px clamp(18px,1.65vw,26px);color:var(--fg);transition:box-shadow .16s,border-color .16s}\n.cloudCard.active,.cloudCard:hover{border-color:#5081ff;box-shadow:0 3px 11px #2059d314}\n[data-mode=dark] .cloudCard.active{background:linear-gradient(105deg,#182948,#142238)}\n.cloudCard i{width:62px;height:62px;border-radius:16px;flex-shrink:0;background:var(--tint);color:var(--accent);background:color-mix(in srgb,var(--mc,var(--action)) 12%,var(--panel))}\n.cloudCards:first-of-type .cloudCard:first-child i{background:#fef2cc}\n.cloudCard div{flex:1}\n.cloudCard h3{font-size:clamp(18px,1.47vw,22px);letter-spacing:-.025em}\n.cloudCard span,.cloudCard b,.cloudCard>svg{color:var(--muted);font-size:clamp(13px,1.06vw,16px)}\n.cloudCard span{display:block;margin-top:5px}\n.cloudCard b{gap:7px}\n.cloudCard.active b,.cloudCard.active>svg{color:var(--accent)}\n.cloudCard b svg{color:var(--green)}\n.extras .cloudCard{min-height:98px}\n.extras i{width:50px;height:50px}\n@media(max-height:870px){.cloudProgress{padding:14px;font-size:13px}#ring{height:65px;width:65px}#ring b{font-size:17px}.railHelp{margin-top:6px}#cloudRail{padding-bottom:12px}}\n@media(max-height:766px){#ring{display:none}.cloudProgress{padding:12px}}\nbody[data-page=practice] #cloudHead{position:sticky;top:0;max-width:none;display:flex;align-items:center;background:var(--rim);border-bottom:1px solid var(--stroke);height:var(--head);z-index:5;padding:0 var(--pad)}\nbody[data-page=practice] #cloudRail,body[data-page=practice] #cloudBar{display:contents}\nbody[data-page=practice] :is(#cloudTitle,.railHelp,.railMore,.cloudProgress){display:none}\nbody[data-page=practice] #cloudNav{flex-direction:row;margin:0 auto}\nbody[data-page=practice] #cloudNav button{font-size:14px;min-height:40px;padding-inline:13px;gap:9px}\n.goLabs{display:block;padding:11px;color:var(--accent);font-size:14px;font-weight:700}\n#hero{background:linear-gradient(120deg,#132647 30%,#134dbf);color:#fff;border-radius:18px}\n#hero:before{content:'';position:absolute;inset:0 0 0 auto;width:36%;background:url(night.webp) center 55%/cover;mask-image:linear-gradient(90deg,transparent,#000 25%);z-index:-1}\n#vista,.shade{display:none}\n#hero .crumb,#hero #meta,#hero #modName{color:#d7e4ff}\n#hero #title{color:white}\n#hero #meta .reward{color:#ffcf61}\n#hero #meta .finished{color:#60ecb7}\n#sidebar,.node{background:var(--rim)}\n#sidebar{left:0}\n#terminal,.darkShell,article pre{color:#dae6fb;background:#091324;--accent:#86b6ff;--gold:#ffca6b;--green:#5add99;color-scheme:dark}\n#termbar,.helpkeys{background:#101d31;border-color:#263956}\n#terminal .iconbtn{color:#a7bad7}\n#terminal strong{color:#fff}\n#command:placeholder-shown+i{background:#659bff}\n#hub article pre code{background:transparent;color:#dce7fa}\n#hub article pre strong{color:#6edba3}\n#tip,#hint,#hint:hover,#hint[aria-expanded=true]{background:var(--tint);color:var(--fg);box-shadow:none;border-color:var(--track)}\n#hint svg{color:var(--gold)}\n.lesson .node.passed{color:var(--panel)}\n#feedback.ok,#quiz .right{border-color:var(--green);color:var(--green);background:var(--panel)}\n#feedback,#quiz .miss{border-color:var(--bad);color:var(--bad);background:var(--panel)}\n#sidebar .lesson.active,.lesson.active .node,.filter,.identity,.selector button.selected,.categories a[aria-current],.findBar a[aria-current],.contents a[aria-current]{background:var(--tint);border-color:var(--track)}\n#lab .localBox button{color:var(--bad)}\n#lab .identity{border-color:var(--track)}\n#lab .contents{top:18px}\n#lab #toast{bottom:92px}\n#hub .chapterLine a{overflow-wrap:anywhere}\n#quiz button{color:var(--fg)}\nbody #lab #hub .textAction,.markBtn[aria-pressed=true]{color:var(--accent)}\n#hub article p,#modalBody{color:var(--fg)}\n#lab .track{background:var(--track)}\n#sidebarTop .sidehead h2{font-size:17px}\n@media (max-width:1220px){.cloudCard{padding:15px;gap:12px}.cloudCard i{width:52px;height:52px}.cloudCard i svg{width:30px}.readerCols{grid-template-columns:minmax(0,1fr) 240px;gap:20px}.metrics a{padding:15px}.metrics{gap:10px}.cloudHero{padding-inline:26px}.cloudArt{width:51%}.cloudIntro{width:54%}#lab .cta a{font-size:14px;min-height:45px;padding-inline:15px}.cta{gap:10px}}\n@media(max-width:1050px){\n :root{--edge:clamp(16px,3vw,32px);--head:68px}\n body:not([data-page=practice]),body[data-page=practice]{padding:0 var(--edge) calc(96px + env(safe-area-inset-bottom))}\n body[data-page=practice]{padding-inline:0}\n body:not(.expanded) #hub{margin-bottom:0}\n #cloudHead,body[data-page=practice] #cloudHead{position:sticky;top:0;height:calc(var(--head) + env(safe-area-inset-top));padding:env(safe-area-inset-top) var(--edge) 0;background:var(--rim);margin-inline:calc(0px - var(--edge));border-bottom:1px solid var(--stroke);z-index:5;margin-bottom:16px;display:block}\n body[data-page=practice] #cloudHead{margin:0}\n #cloudRail,body[data-page=practice] #cloudRail{display:contents}\n #cloudRail>.cloudBrand,#cloudTitle,.railMore,.cloudProgress,.railHelp{display:none}\n #cloudBar,body[data-page=practice] #cloudBar{display:flex;gap:8px;height:100%}\n .smallBrand{display:flex;gap:6px}\n .cloudBrand{font-size:19px;gap:8px}\n .cloudBrand i{width:30px;height:30px;border-radius:8px}\n .cloudBrand i svg{width:21px;height:21px}\n #cloudNav,body[data-page=practice] #cloudNav{display:flex;position:fixed;z-index:6;left:0;bottom:0;right:0;flex-direction:row;align-items:stretch;margin:0;gap:0;justify-content:space-around;border-top:1px solid var(--stroke);height:calc(69px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:var(--rim)}\n #cloudNav button,body[data-page=practice] #cloudNav button{flex:1;max-width:170px;padding:0 2px;font-size:13px;justify-content:center;flex-direction:column;gap:6px}\n #cloudNav button.current,#cloudNav button:hover{background:none}\n .cloudUser{gap:12px}\n #avatar,#avatar svg,#profileLink{width:34px;height:34px}\n #experience{padding:0;background:none;border:none;font-size:14px;gap:4px}\n #modeSwitch{border:0;background:none;width:34px}\n body.expanded #cloudHead{display:none}\n #lab .contents{top:90px}\n #lab .railMore{display:none}\n .cloudHero{min-height:265px}\n .cloudCard{min-height:94px}\n #hero:before{width:41%}\n}\n@media(max-width:790px){.cloudCards{grid-template-columns:1fr;gap:14px}.cloudCard{min-height:84px}.compactTally{display:block;font-weight:700;font-size:13px}.onDeck{display:none}.cloudIntro{width:59%}#hub .cloudIntro h1{font-size:27px}#lab .cta a{padding-inline:12px}.cloudHero{padding:24px 21px}.cloudArt{width:47%;right:0}.readerCols{grid-template-columns:1fr}.metrics a div{font-size:13px}}\n@media(max-width:670px){\n .cloudHero{display:block;padding:0 18px 20px;border-radius:17px}\n .cloudArt,[data-mode=dark] .cloudArt{position:relative;right:auto;top:auto;margin:0 auto;width:min(100%,365px);height:clamp(134px,43vw,205px);background-position:50% 50%;mask-image:none}\n [data-mode=dark] .cloudHero{background:linear-gradient(180deg,#071228,#0d1a31 37%,#14243e 63%,#15243d)}\n [data-mode=dark] .cloudArt{mask-image:linear-gradient(180deg,black 84%,transparent),linear-gradient(90deg,transparent,black 14%,black 86%,transparent);mask-composite:intersect}\n .cloudIntro{width:100%}.cloudKicker{display:none}\n #hub .cloudIntro h1{font-size:clamp(22px,6.65vw,32px);margin:7px 0 8px}\n #hub .cloudIntro p{font-size:15px;line-height:1.46;width:auto}\n .cta{margin-top:17px;gap:10px}\n #lab .cta a{flex:1;font-size:14px;padding:0 5px;min-height:44px;gap:7px;border-radius:11px}\n #lab .cta a svg{width:16px}\n .cloudRow{margin:22px 0 13px}\n #hub .cloudRow h2{font-size:19px}\n .cloudCard,.extras .cloudCard{border-radius:15px;gap:11px;min-height:82px;padding:13px}\n .cloudCard i{width:46px;height:46px;border-radius:13px}\n .cloudCard i svg{width:28px;height:28px}\n .cloudCard span{font-size:13px;margin-top:2px}\n .cloudCard b{font-size:13px;gap:4px}\n .cloudCard>svg{width:15px}\n .cloudUser{gap:9px}\n #cloudNav button,body[data-page=practice] #cloudNav button{font-size:12px}\n #hero:before{display:none}\n #hero .heroinfo{max-width:100%}\n #lab .contents{position:static}\n}\n@media(max-width:440px){\n .cloudBrand{font-size:18px}\n .cloudUser{gap:6px}\n #experience{font-size:13px}\n #experience svg{width:14px}\n #avatar,#avatar svg,#profileLink{width:31px;height:31px}\n body[data-page=practice] .smallBrand .cloudBrand i{display:none}\n}\n@media(max-width:390px){:root{--edge:12px}.cloudBrand{font-size:16px}.cloudBrand i{width:26px;height:26px}.compactTally{font-size:11px}.cloudHero{padding-inline:14px}#hub .cloudRow h2{font-size:17px}.cloudCard{gap:8px;padding-inline:10px}.cloudCard span{font-size:12px}.cloudCard i{width:40px;height:40px}.cloudCard h3{font-size:17px}.cloudUser{gap:4px}#experience{font-size:12px}#modeSwitch{width:29px}#modeSwitch svg{width:17px}#lab .cta a{font-size:13px}#cloudNav button,body[data-page=practice] #cloudNav button{font-size:11px}}\n@media(max-width:350px){.cloudBrand{font-size:15px;gap:5px}.cloudUser{gap:3px}#hub .cloudIntro h1{font-size:21px}#lab .cta a{font-size:12px}.compactTally{font-size:10px}.cloudCard i{width:34px;height:36px}.cloudCard b{font-size:12px}.cloudCard i svg{width:24px}#lab .cta a svg,#experience i{display:none}#hub .cloudRow h2{font-size:16px}}\n.linuxStart,.lineHeading,.miniLabs a,.linuxPromo,.workButtons,.smallForm,.vimTools,.shellTop{display:flex;align-items:center;gap:12px}\n.linuxStart,.workButtons,.vimTools{flex-wrap:wrap}\n.linuxPromo{padding:14px 18px;font-size:15px;margin-bottom:20px;gap:14px}\n.linuxPromo b{color:var(--accent);margin-right:12px}\n.linuxPromo span{flex:1}\n.miniLabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(307px,100%),1fr));gap:13px}\n.miniLabs a{padding:15px;border-radius:14px;font-weight:600;letter-spacing:-.02em}\n.miniLabs a:hover,.linuxPromo:hover{border-color:var(--accent)}\n.miniLabs span,.stepItem>i{background:var(--tint);display:grid;place-items:center;min-width:36px;height:36px;border-radius:9px;color:var(--accent);font-weight:bold;font-size:14px}\n.miniLabs a>svg,.linuxIndex .chapterLine a>svg,.shellTop span,.lineHeading b,#drillPassed{margin-left:auto}\n.linuxIndex{margin-top:16px}\n.sources{display:flex;gap:12px;flex-wrap:wrap}\n.sources a{color:var(--accent);font-size:15px;font-weight:700;border-radius:10px;background:var(--tint);padding:10px 14px}\n.sheet.drill{padding:22px}\n.drill h3{margin:12px 0;font-size:1.04rem}\n.drill details,.rel{margin-top:14px}\n.drill summary,.stepItem summary,.rel summary{cursor:pointer;color:var(--accent);font-size:14px;font-weight:600;padding:6px 0}\n#drillPassed,.lineHeading b{color:var(--green);font-size:14px}\n#drillHint,#labStatus{font-size:.94rem;line-height:1.55}\n#drillHint:not(:empty),#labStatus:not(:empty){margin-top:13px}\n#hub .labDesc{max-width:760px;margin-bottom:26px;line-height:1.65}\n.labGrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.37fr);gap:22px;align-items:start}\n.labSteps,.workArea{min-width:0;padding:22px}\n.workArea{position:sticky;top:14px}\n#hub .labSteps h2{font-size:21px}\n.stepItem{display:flex;gap:12px;border-bottom:1px solid var(--stroke);font-size:15px;line-height:1.55;padding-block:16px}\n.stepItem>div{flex:1;min-width:0;overflow-wrap:anywhere}\n.stepItem>i{min-width:27px;height:27px;border-radius:50%}\n.stepItem.met>i{background:var(--green);color:var(--panel)}\n.stepItem pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.6 var(--mono);margin:8px 0;padding:10px;background:var(--soft);border-radius:8px}\n.stepItem small,.notice{display:block;color:var(--muted);font-size:13px;line-height:1.55}\n.stepItem details{margin-top:4px}\n.stepItem .sampleCmd{padding:8px 10px;display:block;width:100%;margin-top:7px;white-space:normal;overflow-wrap:anywhere;font:14px/1.5 var(--mono);text-align:left;background:var(--tint);color:var(--accent);border-radius:8px}\n.rel a{display:flex;width:100%;justify-content:space-between;margin-top:8px}\n.darkShell{border-radius:14px;overflow:hidden}\n.shellTop{padding:12px 16px;font-weight:600;font-size:14px;border-bottom:1px solid #293852}\n.shellTop span{font-size:12px;color:#a8beda;font-weight:400}\n#labLog,#labLine,#vimBox,#vimAction{font:14px/1.65 var(--mono)}\n#labLog{height:clamp(175px,32vh,420px);overflow:auto;white-space:pre-wrap;word-break:break-word;padding:15px 16px}\n#labLog>div{margin-bottom:11px}\n#labLog b{font-weight:400;color:#bccce3}\n#labLog .error{color:#ffb1a3}\n#labLog span,#labPwd{color:#72e6bb}\n#labLine{padding:0 16px 14px;overflow-wrap:anywhere}\n#labLine>div{display:flex;gap:8px;margin-top:6px}\n#labLine .primary{padding:0 13px;min-height:42px}\n#labCmd,#vimBox,#vimAction,.smallForm input{background:var(--soft);color:var(--fg);padding:10px 12px;border:1px solid var(--stroke);border-radius:10px;width:100%;min-width:0;font-size:16px}\n#labCmd,#vimBox{color:#eff5ff;background:#14253c;border-color:#314566}\n#labCmd::placeholder{color:#a1b5d3}\n.workButtons{margin-top:14px;justify-content:space-between}\n.smallForm input{flex:1}\n.smallForm button{padding-inline:14px}\n.notice{margin-top:12px}\n#sysAnswer,.vimTools{margin:14px 0}\n#vimMode{display:block;color:var(--accent);margin:6px 0}\n.successNote{background:var(--soft);padding:15px;border-radius:10px}\n.successNote b{color:var(--green)}\n.successNote p{margin-block:6px}\n@media(max-width:1110px){.workArea,.labSteps{padding:16px}.labGrid{gap:15px}.workArea{top:88px}}\n@media(max-width:850px){.labGrid{grid-template-columns:1fr}.workArea{position:static}.labSteps{padding:17px}.labSteps .stepItem{padding:11px 0}.linuxPromo b{display:block}.linuxStart{gap:9px}#lab .linuxStart a{font-size:14px;padding-inline:12px}}\n@media(max-width:520px){.linuxStart a{flex-grow:1}.sheet.drill{padding:16px}.linuxStart .textAction{min-height:34px}.labSteps,.workArea{padding:13px}.lineHeading{padding-bottom:5px}.labDesc{font-size:15px}.smallForm{gap:7px}.smallForm button{padding:0 10px;font-size:13px}.quizLabel{font-size:14px}#hub article pre{padding:14px;white-space:pre-wrap;overflow-wrap:anywhere}#hub article pre code{font-size:14px}.shellTop{gap:8px;font-size:13px;padding:12px}#labLog{font-size:13px;padding:12px}#labLine{padding:0 11px 12px}.workButtons{gap:6px}.linuxOver{font-size:10px}.linuxPromo{font-size:14px}}\n@media(max-width:355px){.shellTop span{display:none}.workArea{padding:9px}.stepItem{gap:8px}.workButtons button{font-size:13px}.smallForm{flex-direction:column;align-items:stretch}.smallForm input{flex:none}}\n\n@media(max-width:670px){[data-mode=dark] .cloudArt{margin-top:8px;background-size:94% auto;background-position:50% 45%}}\n@media(min-width:1051px) and (max-width:1180px){body[data-page=practice] #cloudNav button{padding-inline:9px;font-size:13px}}\nbody[data-page=home] #lab .cloudCard.quicklink{color:var(--fg)}\n#hub .cloudCards:not(.extras)>.cloudCard:first-child>i{background:#fff5da}\n[data-mode=dark] #hub .cloudCards:not(.extras)>.cloudCard:first-child>i{background:#322e29}\n#lab .iconbtn:hover,#lab .modulehead:hover,#lab .lesson:not(.active):hover{background:var(--tint)}\n#lab #hero .heroinfo{z-index:1}\n#lab #check.primary{color:white}\n#hub .cloudCard .moduleCount{min-width:36px}\n";
;window.pulseLoaded++;

const units=[{"title": "Учебная машина и первый вход", "intro": "Для первых команд хватит терминала на сайте. Для загрузки ОС, работы со службами и дисками пригодится собственная виртуальная машина. На Windows можно использовать VirtualBox, на Mac — UTM с образом под архитектуру процессора. Если у тебя уже есть личная тестовая Linux-система, используй её.", "detail": "В качестве отправной точки возьми Ubuntu, 2 виртуальных процессора и виртуальный диск на 40 ГБ. На примере из задания выделено 2 ГБ памяти. Для рабочего стола лучше выделить больше, если позволяет компьютер. После установки сделай снимок чистой системы. В вводном плейлисте начни с урока 1 или с урока 3, если сервер готов, и дойди до урока 20.", "example": "$ whoami\nstudent\n$ hostname\nlab-01\n$ pwd\n/home/student\n$ grep '^ID=' /etc/os-release\nID=ubuntu", "note": "Перед изменением файлов проверь три вещи. Кто выполняет команду, на какой машине и из какого каталога? Здесь ~student~ работает на ~lab-01~ в домашнем каталоге.", "quiz": ["Какая команда покажет имя текущей машины?", "hostname", "whoami", "whoami печатает имя пользователя, от которого выполняется команда."], "task": ["По выводу выше введи абсолютный путь к рабочему каталогу.", "/home/student", "Подсказку даёт строка под pwd. Абсолютный путь начинается с корня /."], "refs": [["UTM на Mac", "https://youtu.be/1PL-0-5BNXs"], ["VirtualBox в Windows", "https://youtu.be/fAHpGshMCgQ"], ["Инструкция по VirtualBox", "https://www.nic.ru/help/kak-pol6zovat6sya-virtualbox-poshagovaya-instrukciya_11257.html"], ["Плейлист по Linux", "https://www.youtube.com/playlist?list=PLg5SS_4L6LYuE4z-3BgLYGkZrs-cF4Tep"]]}, {"title": "Пути, каталоги и скрытые файлы", "intro": "Единое дерево каталогов начинается с ~/~. В ~/etc~ хранятся системные настройки, в ~/var/log~ — многие журналы, в ~/home~ — каталоги пользователей. Абсолютный путь читается от корня. Относительный начинается в текущем рабочем каталоге.", "detail": "Точка обозначает текущий каталог, две точки — родительский. Имена с точкой в начале не видны в обычном выводе ~ls~. Создай отдельную папку, чтобы не смешать тренировочные файлы с другими данными.", "example": "$ pwd\n/home/student\n$ mkdir -p project/dir1\n$ touch project/dir1/.hidden.txt\n$ cd project\n$ ls -A dir1\n.hidden.txt\n$ find . -name '.hidden.txt'\n./dir1/.hidden.txt", "note": "Ключ ~-p~ создаёт недостающие родительские каталоги. ~touch~ создаёт файл, если его нет, а у существующего обновляет метки времени. При поиске по маске поставь шаблон в кавычки, чтобы его обработал find.", "quiz": ["Как увидеть скрытые имена без каталогов . и ..?", "ls -A", "ls -l", "Ключ -l отвечает за подробный формат. Заглавная A включает скрытые имена без двух служебных записей."], "task": ["Ты в project. Какой относительный путь к скрытому файлу без префикса ./?", "dir1/.hidden.txt;./dir1/.hidden.txt", "После cd project повторять project в пути уже не нужно."], "refs": [["Структура Linux", "https://youtu.be/WOeZ-Tt3IkY"], ["Дополнительное повторение", "https://youtu.be/Hl82309UD1U"]]}, {"title": "Vim и редактирование строки", "intro": "В обычном режиме Vim клавиши управляют редактором. Нажми ~i~ для вставки, набери текст, затем Esc для возврата в обычный режим. Введи ~:wq~ и нажми Enter, чтобы записать файл и выйти. Команда ~:q!~ отбрасывает несохранённые изменения.", "detail": "В командной строке Bash с обычными настройками Readline сочетания Ctrl+A и Ctrl+E отправляют курсор в начало и конец строки. Ctrl+W удаляет слово слева, Ctrl+L очищает экран. В браузере часть сочетаний перехватывается, например Ctrl+W может закрыть вкладку.", "example": "$ vim note.txt\n  i → первая строка → Esc → :wq → Enter\n$ cat note.txt\nпервая строка", "note": "Средняя строка показывает действия в редакторе. В оболочку вводи только команды после знака доллара. На телефоне встроенный редактор позволяет сохранить файл кнопкой.", "quiz": ["Как вернуться из режима вставки в обычный режим Vim?", "Esc", "Ctrl+L", "Esc завершает ввод текста. Файл остаётся открытым."], "task": ["Ты в обычном режиме. Введи команду Vim для выхода с сохранением.", ":wq;:x", "w записывает файл, q закрывает окно."], "refs": [["Быстрые клавиши", "https://youtu.be/olDETlc1Ahc"]]}, {"title": "Потоки и файловые дескрипторы", "intro": "Процесс обращается к открытому файлу, каналу или сокету через номер в своей таблице дескрипторов. Обычно 0 — стандартный ввод, 1 — обычный вывод, 2 — диагностика. Одинаковый номер у разных процессов может означать разные открытые файлы.", "detail": "Оболочка открывает файл до запуска команды. Оператор ~>~ создаёт его или обнуляет прежнее содержимое, ~>>~ дописывает в конец. Конвейер ~|~ передаёт обычный вывод соседней команде. Ошибки по умолчанию остаются в терминале.", "example": "$ echo старое > note.txt\n$ echo textik > note.txt\n$ echo конец >> note.txt\n$ cat note.txt | wc -l\n2\n$ ls missing 2> errors.log", "note": "Вторая запись заменила «старое», третья добавила строку. ~wc -l~ считает переводы строки. Последняя команда отправляет диагностику в отдельный файл. Не перенаправляй вывод в собственный входной файл.", "quiz": ["Какой дескриптор обычно связан с сообщениями об ошибках?", "2", "1", "В Bash запись 2> перенаправляет stderr, а 1> перенаправляет stdout."], "task": ["Какой оператор поставишь между echo тест и note.txt, чтобы сохранить обе прежние строки?", ">>", "Знак > в одиночку обнулил бы содержимое."], "refs": [["Файловый дескриптор", "https://timeweb.com/ru/community/articles/chto-takoe-faylovyy-deskriptor-prostymi-slovami"]]}, {"title": "Права доступа и запуск скрипта", "intro": "В выводе ~ls -l~ после типа объекта идут тройки прав владельца, группы и остальных. Для обычного файла r разрешает читать, w изменять, x исполнять. Для каталога x даёт возможность проходить по известным именам. В числовой записи r стоит 4, w стоит 2, x стоит 1.", "detail": "Чтобы запустить файл по пути, добавь владельцу право исполнения и укажи интерпретатор в первой строке, например ~#!/bin/bash~. Запись ~bash compare.sh~ запускает сам Bash, которому достаточно возможности прочитать скрипт и пройти по пути.", "example": "$ ls -l compare.sh\n-rw-r----- 1 student team 106 Dec 21 09:00 compare.sh\n$ chmod u+x compare.sh\n$ ls -l compare.sh\n-rwxr----- 1 student team 106 Dec 21 09:01 compare.sh\n$ ./compare.sh 7 3\n7 больше 3", "note": "Владелец получил x. Группа сохранила чтение, остальные не получили прав. Префикс ~./~ указывает оболочке конкретный путь без поиска по PATH.", "quiz": ["Нужен ли файлу бит x для команды bash compare.sh?", "Нет, нужен доступ на чтение", "Да, всегда", "Здесь исполняется программа bash. При запуске ./compare.sh уже проверяется право исполнения файла."], "task": ["Запиши тремя цифрами режим -rwxr----- после изменения.", "740;0740", "У владельца 4 + 2 + 1, у группы только 4, у остальных 0."], "refs": [["Базовые команды", "https://www.youtube.com/playlist?list=PLg5SS_4L6LYuE4z-3BgLYGkZrs-cF4Tep"]]}, {"title": "Bash и сравнение чисел", "intro": "После ~bash compare.sh 10 2~ параметры ~$1~ и ~$2~ содержат 10 и 2. Сравнение целых чисел выполняют операторы ~-gt~ и ~-lt~. В одиночных квадратных скобках нужны пробелы между всеми аргументами и перед закрывающей скобкой.", "detail": "Условие if проверяет код завершения команды в скобках. Ноль означает успех. Если первое условие ложно, выполняется проверка elif. В оставшемся случае два корректных целых числа равны. В полноценном скрипте перед проверкой стоит убедиться, что передано ровно два целых числа.", "example": "#!/bin/bash\nif [ \"$1\" -gt \"$2\" ]; then\n  echo \"$1 больше $2\"\nelif [ \"$1\" -lt \"$2\" ]; then\n  echo \"$2 больше $1\"\nelse\n  echo \"Числа равны\"\nfi", "note": "Проверь три ветки на парах 10 и 2, −5 и −1, 4 и 4. Строковое сравнение дало бы неверный результат для 10 и 2. Не заменяй -gt обычным знаком > в команде test.", "quiz": ["Что содержит $2 при bash compare.sh 5 -3?", "-3", "5", "Нумерация аргументов начинается с единицы. В $0 находится имя запускаемого скрипта."], "task": ["Какой оператор вставить в [ \"$1\" … \"$2\" ], чтобы условие было истинно для 2 и 10, но ложно для 10 и 10?", "-lt", "Строгое сравнение «меньше» исключает равенство."], "refs": [["Основы Bash", "https://www.youtube.com/playlist?list=PLg5SS_4L6LYuE4z-3BgLYGkZrs-cF4Tep"]]}, {"title": "Чтение и фильтрация текста", "intro": "При разборе длинного файла начни с нескольких строк. ~head~ берёт начало, ~tail~ — конец. Ключ ~-n~ задаёт число строк. Команда ~cat~ соединяет файлы в порядке аргументов, поэтому проверь, что у каждой части есть перевод строки в конце.", "detail": "По умолчанию ~grep~ возвращает всю совпавшую строку. С ~-o~ он выводит каждое непустое совпадение отдельно, с ~-c~ считает подходящие строки, с ~-n~ добавляет их номера.", "example": "$ head -n 2 all.txt\nHello, Linux!\nHello, Linux!\n$ tail -n 2 all.txt\n19\n20\n$ grep -o Hello all.txt\nHello\nHello", "note": "Если в одной строке два раза встретится Hello, то grep -o вернёт две строки. По этой причине число совпадений и число строк с совпадениями могут различаться.", "quiz": ["Что посчитает grep -c Hello в одной строке «Hello Hello»?", "1", "2", "Вся строка проходит фильтр один раз, хотя слов два."], "task": ["Выведи последние пять строк all.txt одной командой с ключом -n.", "tail -n 5 all.txt;tail -n5 all.txt;tail -5 all.txt", "Начало файла выбирает head, конец — tail."], "refs": [["Команды для повторения", "https://youtu.be/Hl82309UD1U"]]}, {"title": "Загрузка Linux", "intro": "После включения прошивка UEFI или BIOS подготавливает оборудование. В распространённой схеме загрузчик GRUB выбирает и загружает ядро с начальным образом initramfs. Бывают и другие схемы, например прямой запуск ядра через UEFI.", "detail": "Ядро настраивает устройства. Ранняя пользовательская среда initramfs помогает найти корневую файловую систему, в том числе на LVM. После перехода к основной системе процесс с PID 1, часто systemd, запускает службы согласно зависимостям.", "example": "$ ps -p 1 -o pid,comm\nPID COMMAND\n  1 systemd\n$ systemctl get-default\ngraphical.target\n$ systemd-analyze time\nStartup finished in 3s (kernel) + 8s (userspace) = 11s", "note": "В этой машине PID 1 управляет службами. В контейнере первым процессом может быть само приложение. Появление приглашения GRUB указывает на другую стадию загрузки, чем упавшая после входа служба.", "quiz": ["Что в обычной схеме GRUB загружает в память?", "Ядро и образ initramfs", "Сразу все службы systemd", "Службы запускаются позднее, когда уже доступна пользовательская среда."], "task": ["По выводу укажи имя цели загрузки этой машины.", "graphical.target", "Смотри на результат systemctl get-default. Сервер может использовать multi-user.target."], "refs": [["Этапы запуска", "https://youtu.be/eBqMWeVVzXE"]]}, {"title": "Ядро и каталог /proc", "intro": "Программа работает в пользовательском пространстве. Для открытия файла, чтения данных и общения с устройствами она обращается к ядру через системные вызовы. Ядро проверяет права, работает с драйверами и возвращает результат или код ошибки.", "detail": "Виртуальная файловая система ~/proc~ показывает текущее состояние ядра. В каталогах с номерами PID доступны данные процессов. Записи в ~/proc/self~ относятся к процессу, который их читает. При завершении процесса его каталог исчезает.", "example": "$ head -n 4 /proc/1/status\nName:   systemd\nUmask:  0022\nState:  S (sleeping)\nTgid:   1\n$ head -n 2 /proc/meminfo\nMemTotal:  2026400 kB\nMemFree:    203060 kB", "note": "Это снимок состояния. Размер виртуального файла по ls не всегда отражает объём доступных при чтении данных. Читай нужные поля и не пытайся править параметры ядра на рабочей машине.", "quiz": ["Откуда берутся значения в /proc/meminfo?", "Их формирует ядро при чтении", "Их сохраняет редактор при входе", "Повторное чтение может дать другие значения даже через секунду."], "task": ["Укажи путь к файлу status процесса с PID 321.", "/proc/321/status", "Вместо 1 в примере укажи номер нужного процесса."], "refs": [["Виртуальная ФС proc", "https://losst.pro/fajlovaya-sistema-proc-v-linux"], ["Пространство ядра", "https://qinet.ru/2023/03/1707/"], ["Ядро Linux", "https://younglinux.info/bash/kernellinux"]]}, {"title": "Файловые системы и монтирование", "intro": "Монтирование делает корень файловой системы доступным по выбранному каталогу. Если каталог содержал файлы, они остаются под точкой монтирования и временно не видны по этому пути. ~findmnt -T~ помогает выяснить, какой носитель обслуживает конкретный файл или каталог.", "detail": "ext4 и XFS — журналируемые файловые системы. Обе умеют расти. Уменьшение ext4 требует размонтирования и подготовки. Обычные инструменты XFS не предусматривают сокращения существующей файловой системы. Выбор зависит от нагрузки, размера и планов изменения тома.", "example": "$ findmnt -T /var/log\nTARGET   SOURCE    FSTYPE OPTIONS\n/var/log /dev/vdb1 xfs    rw,relatime\n$ df -h /var/log\nFilesystem Size Used Avail Use% Mounted on\n/dev/vdb1   10G 9.5G  0.5G  95% /var/log", "note": "Здесь журналы лежат на отдельном разделе. Очистка данных в домашней директории на другом разделе не добавит места журналам. Для постоянных монтирований администраторы описывают устройства в ~/etc/fstab~.", "quiz": ["Как определить файловую систему под каталогом /var/log?", "findmnt -T /var/log", "pwd", "pwd показывает рабочую директорию, а findmnt связывает путь с устройством и типом ФС."], "task": ["Укажи путь к блочному устройству с заполнением 95%.", "/dev/vdb1", "Сопоставь первую колонку df с колонкой SOURCE в findmnt."], "refs": [["Монтирование", "https://youtu.be/j7iKs5xiujM"], ["Сравнение ext4 и XFS", "https://losst.pro/obzor-ext4-vs-btrfs-vs-xfs"]]}, {"title": "Жёсткие и символические ссылки", "intro": "Имя файла в каталоге связано с inode, который хранит метаданные и сведения о данных. Жёсткая ссылка создаёт ещё одно имя того же inode в пределах одной файловой системы. Изменения через любое имя видны через другое.", "detail": "Символическая ссылка хранит путь. Она может указывать в другую файловую систему и остаётся существовать даже при исчезновении цели. Относительный путь отсчитывается от каталога самой ссылки.", "example": "$ ln note.txt twin.txt\n$ ln -s note.txt shortcut\n$ ls -li\n741 -rw-r--r-- 2 student team 12 note.txt\n741 -rw-r--r-- 2 student team 12 twin.txt\n809 lrwxrwxrwx 1 student team  8 shortcut -> note.txt", "note": "Если удалить только note.txt, данные будут доступны через twin.txt, а shortcut станет битой ссылкой. Содержимое освобождается после удаления последнего жёсткого имени и закрытия оставшихся ссылок на открытый файл.", "quiz": ["Какая ссылка может указывать на ещё не созданную цель?", "Символическая", "Жёсткая", "Символическая ссылка хранит строку с путём, целевой inode для её создания не требуется."], "task": ["Какой номер inode общий для note.txt и twin.txt?", "741", "Первое число в выводе ls -i — номер inode. Сравнивать их нужно в одной файловой системе."], "refs": [["Два вида ссылок", "https://youtu.be/32FUJlM-iuE"]]}, {"title": "Пользователи, sudo и visudo", "intro": "Команда ~id~ показывает пользователя и группы. ~su - имя~ начинает сеанс выбранного пользователя с окружением входа. Программа ~sudo~ проверяет политику и запускает разрешённую команду от имени целевого пользователя, обычно root.", "detail": "Изменение sudoers на настоящей машине может лишить администратора доступа. Для правок в своей учебной среде применяют visudo. Он блокирует параллельную правку и проверяет синтаксис. Проверка синтаксиса не доказывает, что выбранные права безопасны.", "example": "$ id -un\nstudent\n$ sudo -l\nUser student may run the following commands on lab-01:\n    (root) /usr/bin/systemctl status pulse.service", "note": "Список даёт разрешение на просмотр статуса с указанными аргументами. При чтении правил смотри на целевого пользователя и точную команду. Никакие пароли в тренажёр вводить не нужно.", "quiz": ["Как посмотреть список разрешений sudo для себя?", "sudo -l", "su -", "Ключ -l выводит подходящие правила, тогда как su меняет пользователя сеанса."], "task": ["Какая утилита проверяет синтаксис при редактировании sudoers?", "visudo", "visudo проверяет синтаксис перед записью изменений."], "refs": [["Права и sudo", "https://youtu.be/dKaDTeNAm8k"], ["su и visudo", "https://youtu.be/dMZ35y61GI4"]]}, {"title": "CPU, память и отчёт о системе", "intro": "При диагностике держи рядом несколько показателей. ~lscpu~ описывает процессоры, ~free -h~ показывает оперативную память и swap, ~df -h~ измеряет место в смонтированных файловых системах. Для конкретного каталога используй ~du -sh каталог~.", "detail": "Память под файловый кеш ускоряет чтение и частично освобождается по запросу. Столбец available оценивает, сколько памяти ещё можно дать программам без подкачки. Столбец free показывает только полностью свободные страницы.", "example": "$ lscpu\nArchitecture: x86_64\nCPU(s):       2\n$ free -h\n       total  used  free  shared  buff/cache  available\nMem:    2Gi  1.1Gi  90Mi    20Mi       842Mi      730Mi\nSwap:   1Gi     0B   1Gi\n$ df -h / > DiskSpace", "note": "В примере свободно лишь 90 МиБ, но доступная оценка заметно выше. Последняя команда записала снимок в файл. Для воспроизводимого отчёта полезно добавить дату и имя узла.", "quiz": ["Какой столбец free лучше показывает запас памяти для новых приложений?", "available", "shared", "Эта оценка учитывает часть памяти, которую можно вернуть из кешей."], "task": ["Сохрани описание процессора в новый файл CPU одной командой.", "lscpu > CPU;lscpu>CPU", "Введи утилиту, оператор перезаписи и имя с учётом регистра."], "refs": [["Повторение команд", "https://youtu.be/Hl82309UD1U"]]}, {"title": "Процессы и состояния", "intro": "Процесс — работающий экземпляр программы. У него есть PID, родитель PPID, состояние и открытые дескрипторы. Один исполняемый файл может встретиться в списке процессов много раз. Всегда проверяй PID вместе с командой и временем запуска.", "detail": "R обозначает выполнение или готовность к нему, S — прерываемый сон, D — непрерываемое ожидание, часто связанное с вводом и выводом. Z — уже завершившийся процесс, статус которого родитель ещё не забрал.", "example": "$ ps -eo pid,ppid,stat,comm\nPID PPID STAT COMMAND\n  1    0 Ss   systemd\n275    1 S    pulse\n294  275 D    worker\n295  275 Z    worker", "note": "Оба worker принадлежат одному родителю. У зомби уже нет исполняемого кода. Разбираться нужно с тем, почему родитель не забирает статус завершения. При долгом D проверь, что происходит с устройствами и хранилищем.", "quiz": ["Какое поле связывает дочерний процесс с родителем?", "PPID", "STAT", "Поле STAT описывает состояние процесса."], "task": ["Введи PID рабочего процесса, который находится в непрерываемом ожидании.", "294", "Найди состояние D и возьми первое число этой строки."], "refs": [["Процессы · первые 4 минуты", "https://youtu.be/6-h6HtqPXNA"]]}, {"title": "Средняя нагрузка", "intro": "Три числа load average в Linux — сглаженные показатели числа выполняющихся или готовых выполняться задач и задач в непрерываемом ожидании. Окна усреднения примерно соответствуют 1, 5 и 15 минутам.", "detail": "Сравнение с количеством доступных процессоров полезно только как ориентир. При высоком load и простаивающем CPU проверь задачи в D и задержки диска. В контейнере учитывай ограничения процессора и область видимости показателей.", "example": "$ nproc\n2\n$ uptime\n 12:00:00 up 1 day, 2 users, load average: 6.10, 3.40, 1.20\n$ ps -eo stat,comm\nD  worker\nD  writer\nS  pulse", "note": "Краткосрочное значение выше долгосрочного. Вероятно, нагрузка недавно выросла. Две задачи D дают повод проверить ввод и вывод. Одного снимка недостаточно, чтобы обвинить конкретное устройство.", "quiz": ["Может ли нагрузка расти, когда часть CPU свободна?", "Да, в неё входят и задачи D", "Нет, это процент занятости CPU", "В load average нет единицы «процент». Часть задач может ждать ввода или вывода."], "task": ["Введи значение за пять минут из примера.", "3.40;3.4;3,40;3,4", "Смотри на среднее из трёх по позиции, вычислять среднее арифметическое не нужно."], "refs": [["Load average", "https://youtu.be/_6PkYxsVvxI"]]}, {"title": "Оперативная память и swap", "intro": "Ядро может перенести редко используемые анонимные страницы памяти в область подкачки. Это освобождает оперативную память для активных данных. Возврат страницы с диска занимает время, особенно при постоянном обмене.", "detail": "~swapon --show~ показывает активные области и их размеры. ~vmstat 1~ позволяет наблюдать обмен. В обычном выводе si — данные, поступившие из подкачки, so — ушедшие в неё. Первая строка статистики обычно усреднена с момента загрузки.", "example": "$ swapon --show\nNAME      TYPE SIZE USED PRIO\n/swapfile file   1G 128M   -2\n$ vmstat 1\n...  si   so ...\n...   0    0 ...\n...   0    0 ...\n...   0    0 ...", "note": "Здесь часть подкачки занята, но свежие интервалы не показывают активного обмена. Пустая таблица swapon допустима, если подкачка не настроена. Не отключай её на нагруженной машине ради эксперимента.", "quiz": ["Что показывает столбец so в vmstat?", "Перенос данных в подкачку", "Общий размер swap", "Объём области виден в swapon, поток данных за интервал — в vmstat."], "task": ["Запиши список активных областей в файл Swap через swapon.", "swapon --show > Swap;swapon --show>Swap", "Имя файла начинается с большой S."], "refs": [["Память и swap", "https://youtu.be/4aRS6t2xsdM"]]}, {"title": "LVM и уровни хранения", "intro": "LVM отделяет логические тома от физических носителей. Сначала устройство или раздел подготавливают как физический том PV. Затем один или несколько PV включают в группу VG. Из свободного пространства группы выделяют логические тома LV.", "detail": "Этапам соответствуют pvcreate, vgcreate и lvcreate. Команды создания меняют метаданные дисков. Для знакомства достаточно чтения через pvs, vgs и lvs. Поверх LV можно создать файловую систему и смонтировать её в дерево каталогов.", "example": "$ pvs\nPV         VG     PSize   PFree\n/dev/vdb1  data   40.00g  10.00g\n$ vgs\nVG    #PV #LV VSize   VFree\ndata    1   2 40.00g  10.00g\n$ lvs\nLV     VG    LSize\nlogs   data  20.00g\nbackup data  10.00g", "note": "Суммарно томам выдано 30 ГиБ. Остаток в VG ещё не виден приложениям. После расширения LV может потребоваться отдельное увеличение файловой системы. Перед изменениями проверь резервную копию.", "quiz": ["На каком уровне объединяются физические тома?", "VG", "LV", "VG служит общим пулом места, а LV получают части этого пула."], "task": ["Сколько целых ГиБ в этом примере осталось в группе data? Введи число.", "10", "Вычти размеры обоих LV из размера группы или прочитай VFree."], "refs": [["Схема LVM", "https://youtu.be/MnAv-SXUdig"], ["Тома на практике", "https://youtu.be/6nB_W6qz2gg"]]}, {"title": "Задания по расписанию с cron", "intro": "В пользовательском crontab перед командой идут пять полей в порядке минута, час, день месяца, месяц, день недели. Звёздочка означает любое допустимое значение, диапазон задаётся дефисом, а шаг — косой чертой.", "detail": "У cron часто меньше переменных окружения, чем в интерактивной оболочке. Указывай полные пути и проверяй часовой пояс машины. В пользовательском crontab имя пользователя не добавляют. В системном /etc/crontab есть отдельное поле пользователя.", "example": "$ crontab -l\n30 2 * * 1-5 /home/student/backup.sh >> /home/student/backup.log 2>&1\n*/15 * * * * /home/student/report.sh", "note": "Первая строка запускает архивирование по будням в 02:30 и объединяет потоки в журнале. Вторая запускает отчёт на 0-й, 15-й, 30-й и 45-й минутах каждого часа.", "quiz": ["Как часто срабатывает выражение 0 * * * *?", "В начале каждого часа", "В полночь раз в сутки", "Минуты зафиксированы на нуле, поле часа допускает все значения."], "task": ["Введи пять полей cron для ежедневного запуска в 03:15.", "15 3 * * *;15 03 * * *", "Сначала укажи минуты, следом часы, остальные поля оставь открытыми."], "refs": [["Расписание cron", "https://youtu.be/ynK_9Q7tkVk"]]}, {"title": "Управление службами systemd", "intro": "В systemd объект управления называется юнитом. Служба имеет суффикс .service, таймер — .timer, а цель, объединяющая юниты, — .target. Сначала уточни, есть ли юнит в системе и в каком он состоянии.", "detail": "~systemctl start~ запускает службу сейчас. ~systemctl enable~ настраивает связи для запуска по зависимостям, обычно при загрузке. Комбинация ~enable --now~ делает обе операции для подходящей службы.", "example": "$ systemctl is-active pulse.service\nactive\n$ systemctl is-enabled pulse.service\ndisabled\n$ systemctl status pulse.service\nActive: active (running)\nMain PID: 275 (pulse)", "note": "Служба работает, но обычный автозапуск через enable не настроен. После перезагрузки её всё равно может запустить другой юнит. Состояние active само по себе не подтверждает, что HTTP-запросы успешны.", "quiz": ["Может ли работающая служба иметь статус disabled?", "Да", "Нет", "Текущее состояние и настройка запуска проверяются независимо."], "task": ["Введи команду systemctl, которая показывает только состояние активности pulse.service.", "systemctl is-active pulse.service;systemctl is-active pulse", "Подробный status включает дополнительные поля. Нужен запрос is-active."], "refs": [["Устройство systemd", "https://youtu.be/1NYNJUR59FE"], ["Короткий обзор", "https://youtu.be/JmVjL2jbk5E"]]}, {"title": "Как читать unit-файл", "intro": "В секции [Unit] задают описание и зависимости. В [Service] описывают процесс. В [Install] задают связи для включения службы. ~After~ устанавливает порядок между запускаемыми юнитами, но не требует автоматически запустить указанный юнит.", "detail": "Проверь, что пользователь существует, путь к программе верен, а рабочая папка доступна. Для долгоживущего процесса удобно задать перезапуск после ошибки. Программа должна работать на переднем плане, если тип службы simple.", "example": "[Unit]\nDescription=Pulse API\nAfter=network.target\n\n[Service]\nType=simple\nUser=student\nWorkingDirectory=/opt/pulse\nExecStart=/usr/bin/python3 /opt/pulse/app.py\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target", "note": "В личной ВМ такой файл можно сохранить как /etc/systemd/system/pulse.service после подготовки приложения. Затем проверяют файл через systemd-analyze verify и перечитывают определения командой systemctl daemon-reload. Само перечитывание не перезапускает процесс.", "quiz": ["Какая директива задаёт команду запуска службы?", "ExecStart", "WantedBy", "WantedBy используется при включении юнита."], "task": ["Какой рабочий каталог получит приложение из примера?", "/opt/pulse", "Прочитай значение WorkingDirectory в секции Service."], "refs": [["Создание юнитов", "https://youtu.be/-v3Ai8mjCuA"]]}, {"title": "Журналы и диагностика", "intro": "Сбой проще понять, если ограничить журнал одной службой и интервалом. ~journalctl -u~ выбирает юнит, ~-b~ текущую загрузку, ~-n~ последние записи. Ключ ~--no-pager~ удобен для коротких фрагментов и отчётов.", "detail": "Сопоставляй события с моментом перезапуска. У сообщения о завершении процесса часто есть более полезная строка выше. Фильтр по высокому приоритету может скрыть эту строку, если приложение записало её как обычный текст.", "example": "$ journalctl -u pulse.service -b -n 3 --no-pager\n09:20:01 systemd[1]: Started Pulse API.\n09:20:03 pulse[275]: FileNotFoundError: /opt/pulse/app.ini\n09:20:03 systemd[1]: pulse.service: Main process exited, status=1/FAILURE", "note": "Приложение не смогло найти указанный файл. До перезапуска проверь путь в конфигурации, рабочий каталог и наличие файла. Команда journalctl -f позволяет наблюдать новые сообщения.", "quiz": ["Какой ключ journalctl выбирает текущую загрузку без указания номера?", "-b", "-f", "Ключ -f продолжает показывать новые события в реальном времени."], "task": ["Введи абсолютный путь к файлу, который ищет приложение.", "/opt/pulse/app.ini", "Ищи первую ошибку приложения перед сообщением systemd о завершении."], "refs": [["Логирование", "https://youtu.be/p7BNIBFsgPM"]]}, {"title": "Открытые файлы и порты с lsof", "intro": "Утилита lsof связывает процессы и их открытые объекты, включая сетевые сокеты. В её выводе COMMAND — имя программы, PID — номер процесса, FD — файловый дескриптор, NAME — путь или адрес.", "detail": "Чтобы проверить собственный учебный сервер, выбери TCP-порт и состояние LISTEN. Ключи -n и -P оставляют адреса и номера портов числовыми. Доступность сведений о чужих процессах зависит от прав.", "example": "$ lsof -nP -iTCP:80 -sTCP:LISTEN\nCOMMAND PID USER   FD TYPE DEVICE SIZE/OFF NODE NAME\nnginx   812 www     6u IPv4   771      0t0  TCP *:80 (LISTEN)", "note": "В этом снимке порт слушает nginx. Обычный браузер чаще подключается к удалённому порту и не обязан слушать локальный порт 80. Отсутствие результата может означать и нехватку прав, и отсутствие слушателя.", "quiz": ["Какое состояние отличает слушающий сокет от уже установленного соединения?", "LISTEN", "ESTABLISHED", "LISTEN обозначает готовность принимать новые соединения."], "task": ["Какой PID у слушателя в этом примере?", "812", "Число 6 в столбце FD — номер дескриптора, а PID указан левее."], "refs": [["Разбор lsof", "https://habr.com/ru/companies/ruvds/articles/337934/"]]}, {"title": "Резервная копия и проверка восстановления", "intro": "Архив удобен для переноса дерева файлов. Ключи tar отвечают за создание c, распаковку x и просмотр t. Опция z включает gzip, а после f идёт имя архива. Размести архив за пределами исходного каталога, иначе он может попасть в собственную копию.", "detail": "Проверять нужно и чтение архива, и восстановление. В учебной ВМ создай небольшой каталог project с текстовым файлом. Выполни скрипт из родительского каталога. Для распаковки он использует новую временную папку, поэтому исходный проект останется на месте.", "example": "#!/bin/bash\nset -eu\narchive=\"project-$(date +%Y%m%d-%H%M%S).tar.gz\"\ntar -czf \"$archive\" project\ntar -tzf \"$archive\"\nrestore=$(mktemp -d)\ntar -xzf \"$archive\" -C \"$restore\"\ndiff -r project \"$restore/project\"", "note": "Если деревья совпали, diff обычно завершается с кодом 0 и не печатает различий. Для настоящего бэкапа храни отдельную копию вне исходного устройства. Файлы работающей базы требуют согласованного снимка или специального экспорта.", "quiz": ["Как посмотреть список файлов в архиве tar.gz без распаковки?", "tar -tzf", "tar -xzf", "t запрашивает список, x извлекает данные."], "task": ["Выведи список содержимого файла daily.tar.gz одной командой.", "tar -tzf daily.tar.gz;tar tzf daily.tar.gz;tar -tf daily.tar.gz;tar tf daily.tar.gz", "Сначала задай режим просмотра и имя файла архива."], "refs": [["Скрипт резервного копирования", "https://youtu.be/vQUVsHwyRhg"]]}, {"title": "Системные вызовы и strace", "intro": "Программа strace показывает обращения процесса к ядру и возвращаемые значения. Используй её для собственного тестового скрипта. В трассу могут попасть пути и данные, поэтому не публикуй рабочие журналы. Трассировка может замедлить процесс.", "detail": "Ключ ~-o~ пишет трассу в файл, ~-f~ отслеживает созданные дочерние процессы. Это важно, когда Bash запускает внешние cat и grep. Для поиска события сначала отфильтруй строки по имени нужного файла.", "example": "$ strace -f -o strace_output.txt ./test_script.sh\n$ grep os-release strace_output.txt\n522 openat(AT_FDCWD, \"/etc/os-release\", O_RDONLY) = 3\n522 read(3, \"NAME=...\", 4096) = 88", "note": "В этой трассе openat вернул дескриптор 3. При ошибке можно увидеть −1 и причину, например ENOENT. В других системах могут встретиться open или openat2. Вызов execve загружает программу. Строка #!/bin/bash задаёт интерпретатор скрипта.", "quiz": ["Какой ключ strace включает наблюдение за дочерними процессами?", "-f", "-o", "Аргумент -o выбирает файл для отчёта."], "task": ["Какой дескриптор получил процесс 522 при открытии /etc/os-release?", "3", "Возвращённое значение идёт после знака равенства, а 522 обозначает PID."], "refs": [["Практика со strace", "https://youtu.be/8PCXptyOyRQ"]]}];
;window.pulseLoaded++;

const chapters=[];
chapters.push(...[["Как читать журнал запросов", "Представь, что в 09:23 сайт перестал отвечать. В большом файле сначала нужен небольшой фрагмент вокруг сбоя. Начни с конца и посмотри на время. В Pulse за ним идут метод, путь, код HTTP и время обработки. В другом приложении порядок полей может отличаться.", "$ tail -n 2 access.log\n09:22:31 GET /health 503 3ms\n09:22:35 GET / 503 3ms", "Оба запроса завершились быстро, но получили код ~503~. Значение ~3ms~ говорит о длительности ответа. По нему нельзя судить об успехе. Если видишь только старые записи, проверь имя журнала и время последнего запроса.", "Что покажет ~tail -n 2~ в файле из 500 строк?", "Строки 499 и 500", "Строки 1 и 2", "Отсчёт идёт от конца файла. Первые две строки покажет ~head -n 2~."], ["Как отобрать ошибки по коду HTTP", "Код ~503~ означает временную недоступность сервиса. В логах цифры могут встретиться в пути, статусе и длительности запроса. Для точного поиска определи, в каком столбце записан статус. В Pulse четвёртое поле содержит именно его.", "$ grep 503 access.log\n09:01:10 GET /items/503 200 4ms\n09:01:12 GET /health 503 7ms", "Это пример двух совпадений, но сбой только один. В данном формате ~grep \" 503 \"~ требует пробелы по краям. Ещё точнее сработает ~awk '$4 == 503' access.log~. Пробелы в поисковой строке сохранятся благодаря кавычкам.", "В строке ~12:00:00 GET /503 200 9ms~ какой статус получил клиент?", "200", "503", "После метода и пути идёт статус. Число внутри адреса относится к запрошенному ресурсу."], ["Конвейер команд и подсчёт строк", "В оболочке программа читает стандартный ввод и пишет результат в стандартный вывод. Вертикальная черта соединяет эти потоки. Сначала выполни левую часть отдельно и убедись, что в выборку попали нужные записи. Потом добавь счётчик.", "$ grep \" 404 \" access.log | wc -l\n2", "Здесь ~wc -l~ считает переводы строк в отфильтрованных записях. В обычном журнале с переводом строки после каждой записи результат совпадёт с количеством запросов. Если после ~wc -l~ явно указать исходный файл, счётчик прочитает его целиком.", "Одна строка содержит слово ERROR дважды. Сколько строк выдаст обычный ~grep ERROR~ для неё?", "Одну", "Две", "Стандартный режим grep печатает каждую совпавшую строку один раз независимо от количества совпадений внутри неё."], ["Сохраняем результат в файл", "Оболочка открывает файл для записи ещё до запуска команды. Если родительского каталога нет, перенаправление прервётся с ошибкой. Поэтому сначала создают каталог, затем записывают результат и читают несколько строк для проверки.", "$ mkdir -p reports\n$ grep \" 404 \" access.log > reports/missing.log\n$ wc -l < reports/missing.log\n2", "В примере ~<~ передаёт файл на стандартный ввод счётчика. Будь внимателен с ~>~. Если имена файла на входе и на выходе совпадут, оболочка может очистить исходник ещё до чтения.", "В отчёте уже есть данные. Как дописать новую строку в конец?", "Использовать >>", "Использовать >", "Два знака включают добавление. Один знак открывает существующий файл с очисткой его содержимого."], ["Читаем права доступа Linux", "В первой колонке ~ls -l~ первый символ показывает тип объекта. Дальше идут три группы по три символа. В каждой позиции ~r~ означает чтение, ~w~ запись, ~x~ выполнение, а дефис обозначает отсутствие права. Для отчёта достаточно прав на чтение и запись.", "$ ls -l summary.log\n-rw-r----- 1 student team 320 Dec 21 09:20 summary.log", "Владелец student может читать и менять файл, группа team может читать, для остальных прав нет. Числовая запись получается из ~4+2~, ~4~ и ~0~. Для каталога право ~x~ означает возможность проходить через него по пути.", "Какой режим оставляет чтение и запись только владельцу?", "600", "640", "Первая цифра равна 6. Два нуля убирают права группы и остальных. При 640 у группы осталось бы чтение."]]);
;window.pulseLoaded++;

chapters.push(...[["IP-адрес, интерфейс и префикс", "У компьютера может быть несколько сетевых интерфейсов, а у каждого из них несколько адресов. Выбери нужный интерфейс и найди строку ~inet~ для IPv4. Число после косой черты обозначает длину сетевого префикса в битах.", "$ ip addr show eth0\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 10.20.4.18/24 brd 10.20.4.255", "Префикс ~/24~ означает, что первые 24 бита задают сеть. Здесь это ~10.20.4.0/24~. Последний октет адреса узла равен 18. Значение ~brd~ обозначает широковещательный адрес сети.", "Какой адрес попадает в ту же сеть ~10.20.4.18/24~?", "10.20.4.37", "10.20.5.18", "При префиксе /24 у адресов одной сети совпадают три первых октета. Для других префиксов граница может проходить внутри октета."], ["Куда уходит пакет", "Таблица маршрутов связывает сети назначения с интерфейсом и, при необходимости, следующим узлом. В простой таблице Linux запись ~dev~ указывает интерфейс, а ~via~ задаёт адрес шлюза. Адрес конечного получателя при этом остаётся в IP-пакете.", "$ ip route\ndefault via 10.20.4.1 dev eth0\n10.20.4.0/24 dev eth0 scope link", "Узел ~10.20.4.35~ достижим напрямую через eth0. Для ~10.30.0.8~ здесь подходит только маршрут по умолчанию, поэтому пакет отправится через ~10.20.4.1~. Порядок вывода строк не определяет приоритет.", "Какой маршрут используется для ~10.20.4.99~ в этом примере?", "Прямой маршрут /24", "Маршрут default", "Совпадающий префикс /24 конкретнее, чем /0 у default. Таблица позволяет связаться с этим соседом напрямую."], ["От имени сервиса к адресу", "Когда приложение обращается к сервису по имени, сначала требуется найти его адрес. В Linux порядок источников может включать локальный файл ~/etc/hosts~ и DNS. Результат поиска зависит от настроек машины или контейнера, где работает клиент.", "$ getent hosts api.internal\n10.20.4.18    api.internal", "Имя удалось преобразовать в адрес. Следующие проверки относятся к маршруту, порту и протоколу приложения. Даже правильная DNS-запись ничего не говорит о состоянии процесса на другом конце.", "Почему ~getent hosts~ может вернуть адрес при отсутствии записи в DNS?", "Имя есть в /etc/hosts", "HTTP-сервер вернул код 200", "Системный поиск может взять соответствие из локального файла. HTTP-запрос выполняется на следующем этапе."], ["Как читать список слушающих портов", "TCP-сервер открывает сокет и ждёт соединений. В строке ~LISTEN~ интересны локальный адрес, номер порта и процесс. Если порт выглядит правильным, проверь ещё и адрес привязки. Один и тот же номер может использоваться на разных адресах.", "$ ss -ltn\nState   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port\nLISTEN       0     128  127.0.0.1:8081       0.0.0.0:*\nLISTEN       0     128  0.0.0.0:8000         0.0.0.0:*", "Адрес ~127.0.0.1~ относится к локальному окружению. Запись ~0.0.0.0~ в колонке локального адреса означает все локальные IPv4-адреса. Доступ извне также зависит от маршрутов и правил сети.", "Какой порт привязан только к loopback в этом примере?", "8081", "8000", "У порта 8081 указан локальный адрес 127.0.0.1. Смотреть нужно именно на колонку Local Address."], ["Что говорит HTTP-ответ", "В запросе к API полезно различать транспортную ошибку, HTTP-статус и содержание ответа. Если curl получил статус, соединение с отвечающим узлом состоялось. За ответом может стоять приложение, прокси или балансировщик.", "$ curl -i http://api.internal:8000/health\nHTTP/1.1 503 Service Unavailable\nContent-Type: application/json\n\n{\"service\":\"pulse\",\"state\":\"maintenance\"}", "Пустая строка отделяет заголовки от тела. Здесь поле ~state~ указывает на режим обслуживания. Следующий шаг для Pulse — проверить конфигурацию. При ошибке разрешения имени строки HTTP-статуса вообще не было бы.", "Какой вывод следует из полученного ~503~?", "Узел ответил по HTTP", "Имя не удалось разрешить", "Код 503 уже является ответом HTTP. Он помогает сузить область поиска, но сам по себе не доказывает конкретную причину сбоя."]]);
;window.pulseLoaded++;

chapters.push(...[["Три состояния файлов в Git", "Думай о файле в трёх версиях. Последний коммит хранит исходный снимок, индекс задаёт содержимое следующего, рабочая папка содержит текущие правки. Сравнение этих версий объясняет, почему один файл иногда появляется в двух разделах статуса сразу.", "$ git status --short\n M config.json\n?? notes.txt", "В коротком формате первая позиция отражает отличие индекса от последнего коммита, вторая — рабочего файла от индекса. Здесь перед ~M~ стоит пробел, значит правки ещё не подготовлены. Два вопросительных знака указывают на новый неотслеживаемый файл.", "Что означает ~MM config.json~ в обычной рабочей ветке?", "Файл подготовили и снова изменили", "У файла появилось две копии", "Первая M относится к индексу, вторая — к рабочей папке. Обычный коммит сохранит только подготовленную версию."], ["Ветка и текущая позиция HEAD", "Вместо копирования проекта Git создаёт новое имя для коммита. Обычно ~HEAD~ указывает на активную ветку. Когда в ней появится следующий коммит, её указатель переместится. Остальные ветки останутся на своих позициях.", "$ git switch -c fix/timeout\nSwitched to a new branch 'fix/timeout'\n$ git branch --show-current\nfix/timeout", "Сразу после создания ветки её история совпадает с исходной. Команда ~git switch fix/timeout~ пригодится при возвращении в существующую ветку. С ключом ~-c~ Git попытается создать её повторно.", "Создали ветку от main и сделали в ней коммит. Где окажется main?", "На прежнем коммите", "На новом коммите", "Пока ты работаешь в новой ветке, её коммиты сами по себе не передвигают main. Для переноса изменений можно выполнить слияние."], ["Что попадёт в коммит", "При добавлении файла Git запоминает его содержимое на этот момент. Если потом сохранить ещё одну правку, в индексе останется предыдущая версия. Полезная привычка перед коммитом — просмотреть именно подготовленные изменения.", "$ git diff --staged\n@@ -1,3 +1,3 @@\n {\n-  \"timeout\": 1\n+  \"timeout\": 5\n }", "Минус отмечает строку из старой версии, плюс — из подготовленной. Если в редакторе уже стоит 10, то ~git diff~ покажет отличие 10 от 5. Повторный ~git add~ обновит содержимое индекса.", "В индексе значение 5, в рабочем файле 10. Что сохранит обычный ~git commit -m \"Tune timeout\"~?", "5", "10", "Без дополнительных параметров коммит берёт снимок из индекса. Неподготовленные изменения остаются в рабочей папке."], ["Коммит и история изменений", "Коммит связывает снимок проекта с его историей. В нём есть ссылка на дерево файлов, данные об авторе, сообщение и обычно ссылка на родительский коммит. Короткий заголовок помогает найти нужное изменение при расследовании сбоя.", "$ git commit -m \"Increase API timeout\"\n[fix/timeout b31d8ac] Increase API timeout\n$ git log --oneline -2\nb31d8ac Increase API timeout\n15ec702 Initial commit", "В выводе видны ветка и сокращённый идентификатор. По нему можно открыть конкретный коммит через ~git show b31d8ac~. Чтобы передать локальные коммиты в удалённый репозиторий, потребуется отдельная отправка.", "После успешного локального коммита коллега уже увидит его в удалённой ветке?", "Только после отправки изменений", "Да, сразу после коммита", "Создание коммита происходит локально. Публикация ветки обычно выполняется командой ~git push~."], ["Направление слияния веток", "Сначала переключись в ветку, которая должна получить изменения. Затем передай ~git merge~ имя ветки с исправлением. В простом случае история исправления уже содержит все коммиты целевой ветки.", "$ git switch main\n$ git merge fix/timeout\nUpdating 15ec702..b31d8ac\nFast-forward", "После такого слияния обе ветки указывают на один коммит. Если разработка шла в обеих ветках, Git может создать коммит слияния. При пересекающихся несовместимых правках потребуется разрешить конфликт.", "В какой ветке нужно находиться, чтобы влить fix/timeout в main?", "main", "fix/timeout", "Слияние обновляет текущую ветку. В команде указывают источник изменений."]]);
;window.pulseLoaded++;

chapters.push(...[["Образ, контейнер и его состояние", "Из одного образа можно запустить несколько контейнеров. Каждый получает своё имя, процессы и записываемый слой файловой системы. В обычном контейнере судьба основного процесса определяет, продолжает ли работать контейнер.", "$ docker ps -a\nCONTAINER ID   IMAGE          STATUS       NAMES\na851983b1c21   nginx:alpine   Up 2 mins    proxy\n3d0171bc65fd   pulse:v0       Exited (1)   api", "Контейнер proxy работает. Контейнер api завершился с кодом 1. Код подсказывает, что завершение было неуспешным, но для выяснения причины понадобятся логи. В запущенном состоянии приложение тоже может отвечать с ошибками.", "Почему api мог отсутствовать в выводе обычного ~docker ps~?", "Контейнер остановился", "У контейнера есть имя", "По умолчанию список показывает работающие контейнеры. Флаг ~-a~ добавляет и остановленные экземпляры, которые ещё существуют."], ["Как искать причину остановки", "Контейнерные приложения часто пишут события в стандартный вывод и поток ошибок. Docker собирает их через настроенный драйвер логирования. Если приложение пишет только в собственный файл, этот текст может не появиться в ~docker logs~.", "$ docker logs --tail 3 api\nReading /app/config.json\nTraceback (most recent call last):\nFileNotFoundError: /app/config.json", "Последняя строка называет тип сбоя и путь. Проверь, копируется ли нужный файл при сборке и не закрывает ли его подключённый том. Перезапуск прежнего экземпляра с тем же набором файлов вряд ли изменит результат.", "На что указывает этот фрагмент?", "Приложение не нашло файл", "Порт хоста уже занят", "Здесь есть прямое сообщение об отсутствии файла конфигурации. Ошибку публикации порта обычно сообщает сам Docker при запуске."], ["Как Docker собирает образ", "Сборка использует Dockerfile и контекст — набор доступных ей файлов. В примере рабочий каталог внутри образа задан инструкцией ~WORKDIR~. Источники для ~COPY~ берутся относительно корня контекста, а относительный путь назначения зависит от рабочего каталога образа.", "FROM python:3.12-slim\nWORKDIR /app\nCOPY app.py config.json ./\nCMD [\"python\", \"app.py\"]", "При сборке командой ~docker build -t demo:v1 .~ последняя точка передаёт текущий каталог как контекст. Проверь, что оба файла лежат в нём и не исключены через ~.dockerignore~. Уже работающий контейнер продолжит использовать прежний образ.", "Что определяет точка в конце команды сборки?", "Каталог контекста", "Тег образа", "Тег задан в ~demo:v1~. Точка указывает, откуда сборщик получает доступные исходные файлы."], ["Как устроена публикация порта", "У хоста и контейнера обычно разные сетевые пространства. Порт приложения внутри контейнера может отличаться от порта, который использует клиент на хосте. Слева в привязке указывают сторону хоста, справа — порт сервиса внутри.", "$ docker run -d --name demo -p 127.0.0.1:9090:8000 demo:v1\n2c2e9dd62db8…\n$ curl http://127.0.0.1:9090/health\n{\"state\":\"ok\"}", "Браузер на хосте обращается к порту 9090. Внутри приложение должно принимать запросы на доступном контейнеру сетевом адресе и порту 8000. При привязке приложения только к loopback внутри контейнера запросы через такую публикацию обычно не дойдут.", "Какой порт указывает клиент на хосте в этом примере?", "9090", "8000", "Левая часть после адреса хоста задаёт порт публикации. Внутренний порт приложения остаётся 8000."], ["Сеть сервисов Docker Compose", "Compose описывает сервисы, тома и сети проекта. По умолчанию сервисы одного проекта подключаются к общей сети. Для взаимодействия между контейнерами удобно использовать имена сервисов, потому что после пересоздания контейнера его адрес может поменяться.", "services:\n  api:\n    image: pulse:v1\n  proxy:\n    image: nginx:alpine\n    ports:\n      - \"127.0.0.1:8080:80\"", "В конфигурации прокси можно указать адрес ~http://api:8000~. Сам фрагмент Compose ещё не настраивает пересылку запросов Nginx. На хосте опубликован порт прокси, а api доступен соседнему сервису напрямую по внутреннему порту.", "Куда ведёт ~localhost~ из контейнера proxy в такой сети?", "В сам контейнер proxy", "В контейнер api", "У каждого из этих контейнеров свой loopback. Чтобы достичь соседнего сервиса, используй его имя и фактический порт."]]);
;window.pulseLoaded++;

chapters.push(...[["Из чего состоит пайплайн", "Пайплайн объединяет задания, связанные с конкретным запуском проверки или сборки. Этапы задают общий порядок. В простом пайплайне без специальных зависимостей задания одного этапа могут выполняться параллельно при наличии свободных исполнителей.", "stages: [test, package]\nunit_tests:\n  stage: test\n  image: python:3.12-slim\n  script:\n    - python3 -m unittest -v", "Верхний ключ ~unit_tests~ задаёт имя задания. Поле ~stage~ связывает его с этапом test. Для исполнителя с поддержкой контейнеров ~image~ задаёт среду. Команды для выполнения перечислены в ~script~. Пока здесь есть только одно задание.", "Сколько заданий определяет этот фрагмент?", "Одно", "Два", "Список stages называет два этапа. Для этапа package ещё не описано ни одного задания."], ["Как проверить конфигурацию до запуска", "Сначала GitLab разбирает YAML, затем проверяет допустимость ключей и связей между заданиями. Синтаксически корректный YAML может описывать невозможный пайплайн. Например, задание ссылается на отсутствующий этап.", "stages: [test, package]\narchive:\n  stage: build\n  script:\n    - tar -czf app.tar.gz app.py", "В списке stages нет build. Можно указать существующий этап package, если он соответствует цели. Параметр ~--dry-run~ у ~glab ci lint~ моделирует создание пайплайна. На этом шаге скрипты заданий ещё не выполняются.", "Что подтверждает успешная симуляция?", "Пайплайн можно сформировать в выбранном контексте", "Все тесты успешно прошли", "Проверка конфигурации не запускает команды из script. Для проверки кода нужны выполняющиеся задания."], ["Как читать статусы заданий", "GitLab Runner получает задание и выполняет его в настроенной среде. Статус ~pending~ говорит, что задание ждёт выполнения, ~running~ означает работу, ~failed~ сообщает о неудачной попытке. У пайплайна и каждого его задания разные идентификаторы.", "$ glab ci status\nPipeline #82 · main\n✗ test       #214    failed\n– package    #213    skipped", "В этой схеме упаковка идёт после обязательного теста. Статус ~skipped~ сообщает, что шаг был пропущен. Начни с журнала теста. В других проектах причиной пропуска могут быть условия запуска.", "Какой идентификатор нужен для журнала неудачного теста?", "214", "82", "Номер 82 относится ко всему пайплайну. Номер 214 идентифицирует конкретную попытку выполнения test."], ["Разбираем журнал упавшего задания", "Читай журнал по этапам, от подготовки исполнителя и образа до команд проекта. Последняя строка часто лишь подводит итог. Ищи первое конкретное сообщение об ошибке и проверь, какая операция выполнялась непосредственно перед ним.", "$ glab ci trace 214\nPulling docker image python:3.12-slim…\nERROR: registry connection timed out\nERROR: Job failed (system failure)", "Исполнитель ждал ответ от реестра, чтобы скачать образ. До запуска Python дело ещё не дошло. Имеет смысл проверить доступность реестра для runner и сопоставить время сбоя с другими заданиями.", "Что следует из показанного лога?", "Сбой произошёл при получении образа", "Тест обнаружил регрессию в коде", "В журнале есть тайм-аут обращения к реестру. Вывода тестов в нём нет, поэтому делать вывод об их результате рано."], ["Когда помогает повторная попытка", "Временный тайм-аут может исчезнуть после восстановления сервиса. Ошибка синтаксиса останется при каждом запуске того же кода. Перед повтором уточни, какие действия задание уже успело выполнить. Повтор публикации релиза может иметь последствия.", "$ glab ci retry 214\nRetried job test · new job #215\n$ glab ci status\n✓ test       #215    passed\n✓ package    #216    passed", "У новой попытки появился собственный идентификатор. Успех теста открыл путь к упаковке. Чтобы понять итог, проверь весь пайплайн и сохрани ссылку на исходное падение для диагностики.", "Что разумно сделать при повторяемой ошибке синтаксиса в тесте?", "Исправить код и создать новый коммит", "Снова перезапустить тот же тест", "Новая попытка на прежнем коде воспроизведёт ту же ошибку. Исправление должно попасть в проверяемую версию."]]);
;window.pulseLoaded++;

chapters.push(...[["Как понять состояние Pod", "Контейнеры одного Pod используют общий сетевой адрес и могут обращаться друг к другу через localhost. Для поиска всех экземпляров приложения удобны метки. Имена Pod при замене меняются, а метку приложения задаёт шаблон.", "$ kubectl get pods -l app=pulse\nNAME       READY   STATUS    RESTARTS\npulse-a3   1/1     Running   0\npulse-b7   0/1     Running   0", "В колонке READY видна доля готовых контейнеров. Второй Pod запущен, но его контейнер пока не готов к трафику. Для обычного Service важна готовность. Ищи сообщения приложения и события проверок готовности.", "Какой Pod стоит проверить первым при жалобе на недоступность?", "pulse-b7", "pulse-a3", "Единственный контейнер в pulse-b7 пока не готов. Состояние Running само по себе не подтверждает готовность приложения."], ["Готовность и жизнеспособность", "Проверка жизнеспособности помогает решить, нужен ли контейнеру перезапуск. Проверка готовности определяет, можно ли направлять к Pod обычный трафик Service. Маршруты HTTP для них задаёт разработчик. В Pulse это ~/live~ и ~/health~.", "$ kubectl logs pulse-b7\nListening on port 8000\nGET /live 200\nGET /health 503 maintenance", "Приложение живо и отвечает, но находится в режиме обслуживания. При такой проверке готовности Pod может оставаться Running со значением ~0/1~. Если контейнер успел перезапуститься, для предыдущего экземпляра бывает полезен ~kubectl logs --previous~.", "Какую проверку в примере нужно изучить из-за ответа 503?", "Готовность по /health", "Жизнеспособность по /live", "Именно запрос к /health вернул ошибку. Неуспех проверки готовности сам по себе не требует перезапуска контейнера."], ["Как Service находит нужные Pod", "Service даёт клиентам стабильное имя и порт. Селектор сопоставляется с метками Pod в том же пространстве имён. Подходящие адреса описываются в EndpointSlice. Обычно трафик направляется на готовые адреса.", "$ kubectl describe service pulse\nSelector:    app=pulses\nPort:        80/TCP\nTargetPort:  8000/TCP\nEndpoints:   <none>", "Клиент обращается на порт 80, а приложение слушает 8000. Разные номера допустимы. Обрати внимание на лишнюю букву s в ~app=pulses~. Если у Pod метка ~app=pulse~, такой селектор их не выберет. Ещё проверь готовность и пространство имён.", "Что исправить в этом примере, если метка приложения верна?", "Значение селектора Service", "Сделать оба порта равными 80", "Селектор должен совпадать с меткой. Service умеет направлять трафик с одного порта на другой."], ["Желаемое и фактическое число реплик", "Deployment описывает, сколько экземпляров приложения нужно поддерживать и какой шаблон использовать. Контроллеры стремятся привести кластер к этому состоянию. После изменения числа реплик создание Pod, получение образа и подготовка приложения занимают время.", "$ kubectl scale deployment pulse --replicas=3\ndeployment.apps/pulse scaled\n$ kubectl get deployment pulse\nNAME    READY   UP-TO-DATE   AVAILABLE\npulse   2/3     3            2", "Запрос на изменение принят. Все три экземпляра соответствуют текущему шаблону, но готовы только два. Проверь состояние третьего Pod. Если включено автоматическое масштабирование, контроллер может снова изменить желаемое число.", "Сколько реплик уже готовы в приведённом выводе?", "Две", "Три", "В колонке READY слева указано количество готовых реплик, справа — желаемое. Подтверждение scaled ещё не означает завершения запуска."], ["Как проверить откат Deployment", "При изменении шаблона Pod, например версии образа, Deployment создаёт новую ревизию. Посмотри историю, выбери известную рабочую версию и после отката дождись завершения обновления. Перед настоящим изменением важно проверить кластер и пространство имён.", "$ kubectl rollout history deployment/pulse\nREVISION  CHANGE-CAUSE\n1         Release v1\n2         Release v2\n$ kubectl rollout undo deployment/pulse --to-revision=1\n$ kubectl rollout status deployment/pulse", "Откат возвращает шаблон Pod из доступной ревизии. Если приложение изменило схему базы данных, возврат образа не вернёт старую схему. После успешного rollout проверь ещё и пользовательский запрос к сервису.", "Какой объект восстанавливается при таком откате?", "Шаблон Pod в Deployment", "Данные в базе приложения", "Kubernetes разворачивает прежний шаблон. Состояние внешних хранилищ управляется отдельно, поэтому совместимость данных стоит проверить заранее."]]);
;window.pulseLoaded++;


const lab=document.createElement('div')
lab.id='lab';lab.hidden=true;lab.innerHTML=window.pulseView;document.body.appendChild(lab)
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q))
const escape=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const rich=str=>escape(str).replace(/~([^~]+)~/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const cmd=$('#command'), term=$('#console'),modal=$('#modal'),body=$('#modalBody')
const PREFIX='pulse-academy-v1.'
let ephemeral={},storage=true
function readSaved(key,def){
 try{return JSON.parse(localStorage.getItem(PREFIX+key)??'null')??def}catch{storage=false;return ephemeral[key]??def}
}
function save(key,value){
 ephemeral[key]=value
 try{localStorage.setItem(PREFIX+key,JSON.stringify(value))}
 catch{if(storage)toast('Хранилище браузера недоступно. Прогресс останется только до перезагрузки.');storage=false}
}
let current=readSaved('current',0)
if(!Number.isInteger(current)||!lessons[current])current=0
let lesson,session,tab,showHints=false,refGroup=0,historyIndex=0,pending='',expanded=new Set([lessons[current].group]),toastTimer
const saved=readSaved('completed',[]);let solved=new Set(Array.isArray(saved)?saved.filter(v=>Number.isInteger(v)&&lessons[v]):[])
const totalXP=()=>lessons.reduce((t,l)=>t+(solved.has(l.id)?l.xp:0),0)
const totalIn=n=>lessons.filter(l=>l.group===n&&solved.has(l.id)).length
function toast(text){
 const t=$('#toast');t.hidden=false;t.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200)
}
function keep(){
 session.entries=session.entries.slice(-45)
 session.draft=cmd.value
 save('task.'+current,session)
}
function focusInput(){cmd.focus({preventScroll:true});term.scrollTop=term.scrollHeight}
function centerCurrent(){
 const list=$('.sidebody'),active=$('.lesson.active')
 if(!active)return
 const {top,bottom}=active.getBoundingClientRect(),box=list.getBoundingClientRect()
 if(top<box.top||bottom>box.bottom)list.scrollTop+=top-box.top-list.clientHeight*.35
}
function menu(flag){
 document.body.classList.toggle('menu-open',flag)
 $('#mobileMenu').setAttribute('aria-expanded',String(flag))
 if(flag){centerCurrent();$('#closeNav').focus({preventScroll:true})}
}
function stats(){
 const n=solved.size,pct=Math.round(n*100/lessons.length)
 $('#counter').textContent=n+' из 30 заданий'
 $('#pct').textContent=pct+'%'
 $('#progress').style.width=pct+'%'
 $('#xpNum').textContent=totalXP()+' XP'
 $('#course').innerHTML=modules.map((m,i)=>{
  const count=totalIn(i),open=expanded.has(i)
  return '<div class="module"><button data-module="'+i+'" class="modulehead" aria-controls="group'+i+'" aria-expanded="'+open+'">'+tech(i)+escape(m)+'<span class="count '+(count===5?'full':'')+'">'+count+'/5</span>'+icon('down',17)+'</button><div class="lessons" id="group'+i+'" '+(open?'':'hidden')+'>'+
    lessons.filter(l=>l.group===i).map(l=>{
      const active=l.id===current,passed=solved.has(l.id)
      return '<button class="lesson '+(active?'active':'')+'" data-lesson="'+l.id+'" '+(active?'aria-current="step"':'')+'><i aria-label="'+(passed?'Выполнено':'')+'" class="node '+(passed?'passed':'')+'">'+(passed?icon('check',12):'')+'</i>'+l.title+'</button>'
    }).join('')+'</div></div>'
 }).join('')
}
function head(){
 $('#modName').textContent=modules[lesson.group]
 $('#lessonNum').textContent='Задание '+(current%5+1)+' из 5'
 $('#title').textContent=lesson.title
 const lev=lesson.level
 $('#meta').innerHTML='<span><i class="bars '+['easy','medium','hard'][lev]+'"><b></b><b></b><b></b></i>'+levels[lev]+'</span><span>'+icon('time',17)+lesson.min+' мин</span><span class="reward">'+icon('bolt',17)+'+'+lesson.xp+' XP</span>'+(solved.has(current)?'<span class="finished">'+icon('checkcircle',16)+'Пройдено</span>':'')
 document.title=lesson.title+' · DevOps Academy'
}
function selectTab(name){
 tab=name
 for(const el of $$('#tabs button')){
  const active=el.id===name
  el.classList.toggle('on',active);el.setAttribute('aria-selected',active);el.tabIndex=active?0:-1
 }
 $('#description').setAttribute('aria-labelledby',name)
 $('#description').innerHTML=rich(lesson[name])+(name==='theory'?'<a class="readMore" href="#theory/'+(current+1)+'">'+icon('book',17)+'Читать полный разбор'+icon('arrow',17)+'</a>':'')
}
function hint(open){
 showHints=open
 $('#tip').hidden=!open
 $('#hint').setAttribute('aria-expanded',open)
 if(open)$('#tip').innerHTML='<div class="tipTitle">С чего начать</div>'+rich(lesson.hint)+'<details><summary>Показать решение</summary>'+
 lesson.answer.split('\n').map((c,i)=>'<div class="step"><code>'+escape(c)+'</code><button data-step="'+i+'">Вставить</button></div>').join('')+'</details>'
}
function symbol(path){
 return '<span class="userhost">student@devops</span><span>:</span><span class="path">'+escape(path)+'</span><span class="dollar">$&nbsp;</span>'
}
function printEntry(v){
 let html=escape(v.out)
 if(v.cmd.startsWith('ls'))html=html.replace(/(\S+\.log|\.gitlab-ci\.yml|[^ ]+\.json|Dockerfile|compose\.yaml|reports)(?=\s|$)/g,'<span class="fname">$1</span>')
 return '<div class="entry"><div class="echo">'+symbol(v.p)+escape(v.cmd)+'</div>'+(v.out?'<div class="out '+(v.error?'err':'')+'">'+html+'</div>':'')+(v.notice?'<div class="outputnote">'+escape(v.notice)+'</div>':'')+'</div>'
}
function terminal(){
 $('#output').innerHTML=session.entries.map(printEntry).join('')
 $('#prompt').innerHTML=symbol(prompt(session.s))
 historyIndex=session.s.history.length
 pending=''
 term.scrollTop=term.scrollHeight
}
function actionLabel(){
 const done=session.s.done
 $('#check').innerHTML=done?(solved.size===30?icon('cup')+'Итоги курса':'Следующее задание'):icon('checkcircle',20)+'Проверить'
}
function result(message='',success=false,newXP=0){
 const box=$('#feedback')
 box.hidden=!message
 box.className=success?'ok':''
 box.innerHTML=message?(icon(success?'checkcircle':'info',20)+'<div>'+(success?'<b>Задание выполнено'+(newXP?' · +'+newXP+' XP':'')+'</b>':'')+escape(message)+'</div>'):''
}
function openLesson(n,reset=false,first=false){
 if(!first&&!reset&&session)keep()
 current=n;lesson=lessons[n]
 session=reset?initialSession(n):readSaved('task.'+n,null)||initialSession(n)
 if(!session.s||session.s.id!==n||!Array.isArray(session.s.history)||!Array.isArray(session.entries)||!session.entries.every(item=>item&&typeof item.cmd==='string'&&typeof item.out==='string'))session=initialSession(n)
 expanded=new Set([lesson.group])
 menu(false)
 save('current',n);stats();head();draw($('#vista'),lesson.group)
 selectTab('task');hint(false)
 cmd.value=session.draft||''
 terminal();actionLabel();result(session.s.done?lesson.why:'',true)
 if(reset)keep()
 if(!first)window.scrollTo(0,0)
 if(window.matchMedia && window.matchMedia('(pointer:fine)').matches)focusInput()
 requestAnimationFrame(()=>{centerCurrent();term.scrollTop=term.scrollHeight})
}
function execute(){
 const raw=cmd.value.trim()
 if(!raw){focusInput();return}
 const p=prompt(session.s)
 const r=run(session.s,raw)
 if(r.clear)session.entries=[]
 else session.entries.push({p,cmd:raw,...r})
 cmd.value=''
 if(!session.s.done)result()
 keep();terminal();focusInput()
}
function check(){
 if(document.body.classList.contains('expanded'))zoom(false)
 if(session.s.done){
   if(solved.size===30){popup('awards');return}
   const next=lessons.find(l=>l.id>current&&!solved.has(l.id))||lessons.find(l=>!solved.has(l.id))
   academy.go('practice/'+(next.id+1));return
 }
 if(cmd.value.trim())execute()
 const msg=verify(session.s)
 if(msg){result(msg);focusInput()}
 else{
   const award=solved.has(current)?0:lesson.xp
   session.s.done=true
   solved.add(current);save('completed',[...solved]);keep()
   stats();head();actionLabel();hint(false);result(lesson.why,true,award)
   if(totalIn(lesson.group)===5&&award)toast('Достижение получено · '+trophies[lesson.group])
 }
 $('#actions').scrollIntoView({block:'nearest',behavior:'instant'})
}
function clear(){
 session.entries=[];terminal();keep();focusInput()
}
function insert(text){
 if(modal.open)modal.close()
 if($('#shell').hidden)academy.go('practice/'+(current+1))
 cmd.value=text
 $('#line').scrollIntoView({block:'nearest'})
 focusInput();cmd.setSelectionRange(text.length,text.length)
 keep()
}
function complete(){
 const before=cmd.value.slice(0,cmd.selectionStart),after=cmd.value.slice(cmd.selectionEnd),frag=before.split(/\s/).pop()
 if(!frag)return
 const files=[...Object.keys(session.s.files),...session.s.dirs].filter(p=>p.startsWith(session.s.cwd+'/')).map(p=>p.slice(session.s.cwd.length+1))
 const names=reference[lesson.group].flatMap(([s])=>s.split(' '))
 const pool=[...new Set(['echo','awk','cat','tail','grep','head','history','help','pwd','ls','mkdir','chmod','clear','cd','git','docker','glab','kubectl',...names,...files])]
 let found=pool.filter(x=>x.startsWith(frag)&&x!==frag)
 if(found.length===1){
  cmd.value=before.slice(0,-frag.length)+found[0]+after
  const p=cmd.value.length-after.length;cmd.setSelectionRange(p,p)
 }else if(found.length)toast(found.slice(0,7).join('   ·   '))
 else toast('Нет подходящих продолжений')
}

;window.pulseLoaded++;

function zoom(flag){
 document.body.classList.toggle('expanded',flag)
 const b=$('#expand')
 b.innerHTML=icon(flag?'min':'max',18)
 b.title=flag?'Свернуть терминал (Esc)':'Развернуть терминал';b.setAttribute('aria-label',b.title)
 focusInput()
}
function commandKey(e){
 const k=e.key,ctrl=e.ctrlKey||e.metaKey
 if(k==='Enter'&&ctrl){e.preventDefault();check();return}
 if(ctrl&&k.toLowerCase()==='l'){e.preventDefault();clear();return}
 if(k==='Tab'&&!e.shiftKey&&cmd.value.trim()){e.preventDefault();complete();return}
 if(!['ArrowUp','ArrowDown'].includes(k))return
 e.preventDefault()
 const arr=session.s.history
 if(historyIndex===arr.length)pending=cmd.value
 historyIndex=Math.max(0,Math.min(arr.length,historyIndex+(k==='ArrowUp'?-1:1)))
 cmd.value=arr[historyIndex]??pending
 cmd.setSelectionRange(cmd.value.length,cmd.value.length)
}
const profileBlock=()=>'<div class="statbox"><span class="avatarBig">'+academy.face()+'</span><div><b>'+(solved.size===30?'Курс пройден':solved.size>=20?'Инженер DevOps':solved.size>=10?'Практикант':'Стажёр')+'</b><br>'+solved.size+' из 30 заданий · '+totalXP()+' XP</div></div><div class="track"><div style="width:'+solved.size*100/30+'%"></div></div>'
const buttons=(ok,label,cancel='Отмена')=>'<div class="buttons"><button class="secondary" data-action="dismiss">'+cancel+'</button><button class="primary" data-action="'+ok+'">'+label+'</button></div>'
function renderReference(group){
 refGroup=group
 body.innerHTML='<div class="selector">'+modules.map((m,i)=>'<button data-ref="'+i+'" class="'+(i===group?'selected':'')+'">'+m+'</button>').join('')+'</div><label class="filter">'+icon('search',17)+'<input type="search" aria-label="Поиск по командам" placeholder="Поиск по командам"></label><div id="examples"></div>'
 const fill=(q='')=>{
  $('#examples').innerHTML=reference[group].map(([ex,d],i)=>(ex+' '+d).toLowerCase().includes(q.toLowerCase())?'<div class="example"><div><code>'+escape(ex)+'</code><span>'+escape(d)+'</span></div>'+(lesson.group===group?'<button data-example="'+i+'">Вставить</button>':'')+'</div>':'').join('')||'<p>Совпадений нет. Попробуй другое слово.</p>'
 }
 fill()
 $('.filter input').oninput=e=>fill(e.target.value.trim())
 if(lesson.group!==group)body.insertAdjacentHTML('beforeend','<div class="buttons"><button class="primary" data-action="go-group">Открыть модуль</button></div>')
}
function popup(kind){
 let markup='',title='',ico=''
 menu(false)
 if(kind==='help'){
   title='Как пользоваться';ico='help'
   markup='<p><a class="quicklink" href="quick.html">Разминка из 30 карточек</a></p><p>Выбери задание в программе курса. В разделе «Теория» есть примеры и вопросы для самопроверки. В профиле можно выбрать аватар и открыть закладки.</p><p>У каждого задания своя учебная среда. Вкладка «Теория» объясняет команды, а «Подсказка» помогает сделать первый шаг.</p><h3>Терминал</h3><p>Нажми на строку после знака <code>$</code>, введи команду и нажми <kbd>Enter</kbd>. На телефоне нажми кнопку ввода справа. Для нескольких команд повтори это по очереди. В конце нажми «Проверить».</p><h3>Быстрые команды</h3><p><code>help</code> — список примеров для этого модуля.<br><kbd>↑</kbd> и <kbd>↓</kbd> — история команд.<br><kbd>Tab</kbd> — дополнить начало команды.<br><kbd>Ctrl + L</kbd> — очистить вывод.<br><kbd>Ctrl + Enter</kbd> — проверить решение.<br><kbd>Esc</kbd> — выйти из полноэкранного терминала.</p><h3>Границы симулятора</h3><p>Поддерживается часть команд Bash и инструментов курса. Адреса, контейнеры, пайплайны и кластер учебные. Команды обрабатываются в браузере. Не вводи пароли или рабочие данные.</p><h3>Прогресс</h3><p>Баллы начисляются за первое успешное решение. Результаты и команды сохраняются в этом браузере. Очистка данных сайта удалит их.</p>'
 }else if(kind==='reference'){title='Справочник команд';ico='book';renderReference(lesson.group)}
 else if(kind==='awards'){
  title='Достижения';ico='cup'
  markup=profileBlock()+'<h3>Значки модулей</h3><p>Пройди все пять заданий модуля, чтобы получить его значок.</p>'+modules.map((m,i)=>'<div class="ach '+(totalIn(i)===5?'won':'')+'">'+tech(i,28)+'<div><strong>'+trophies[i]+'</strong><span>'+m+' · '+totalIn(i)+' из 5</span></div>'+icon(totalIn(i)===5?'cup':'badge',23)+'</div>').join('')+(solved.size===30?'<h3>Все 30 заданий выполнены!</h3><p>Для повторения выбери задание и нажми «Начать заново». Полученные баллы сохранятся.</p>':'')
 }else if(kind==='restart'){
   title='Начать задание заново?';ico='rotate';markup='<p>Вернуть исходные файлы и очистить команды в задании «'+lesson.title+'»? Пройденные задания и баллы сохранятся.</p>'+buttons('redo','Начать заново')
 }else if(kind==='confirm-all'){
   title='Сбросить практику?';ico='rotate';markup='<p>Удалятся команды из терминала, решения 30 заданий, достижения и XP в этом браузере. Профиль, теория, закладки и разминка сохранятся. Отменить сброс нельзя.</p>'+buttons('reset','Сбросить практику')
 }else return
 $('#modalTitle').innerHTML=icon(ico,22)+title
 if(markup)body.innerHTML=markup
 if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute('open','')}
 modal.scrollTop=0;$('#dismiss').focus({preventScroll:true})
}
function handleAction(action){
 switch(action){
  case 'practice':menu(false);window.scrollTo(0,0);selectTab('task');break
  case 'hint':hint(!showHints);break
  case 'dismiss':modal.close();break
  case 'redo':modal.close();openLesson(current,true);break
  case 'reset':
   modal.close();solved.clear()
   for(let i=0;i<30;i++){delete ephemeral['task.'+i];try{localStorage.removeItem(PREFIX+'task.'+i)}catch{}}
   save('completed',[]);openLesson(0,true);academy.go('profile');toast('Практика сброшена');break
  case 'go-group':modal.close();academy.go('practice/'+(academy.start(refGroup)+1));break
  default:popup(action)
 }
}

;window.pulseLoaded++;

Object.assign(paths,{
 home:'<path d="M3 10 12 3 21 10V21H15V14H9V21H3Z"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 next:'<path d="m9 6 6 6-6 6"/>',
 edit:'<path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1zm10-10 4 4M13 21h8"/>',
 mark:'<path d="M6 3H18a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/>',
 stack:'<path d="m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5"/>'
})
const pictures=(()=>{
 const art=[
 ['Лиса','#3c3246','#ff803a','#ffb58c',pixel],
 ['Кот','#383450','#aaa2fc','#fad0d3',[
 '................','..OO........OO..','..OOO......OOO..','..OYOO....OOYO..','..OYYOOOOOOYYO..','..OOOOOOOOOOOO..','.OOOOOOOOOOOOOO.','.OOBBOOOOOOBBOO.','.OOBBOOYYOOBBOO.','.OOOOWWBBWWOOOO.','..OOWWWWWWWWOO..','...OOWWWWWWOO...','....OOOWWOOO....','...OOOOOOOOOO...','..OOOOWWW WOOOO..'.replace(' ',''),'..OOOOWWWWOOOO..']],
 ['Лягушка','#183d3a','#67d795','#fa9d8e',[
 '................','................','...OOO....OOO...','..OWWWO..OWWWO..','..OWBWO..OWBWO..','.OOWBWOOOO WBWOO.'.replace(' ',''),'.OOOOOOOOOOOOOO.','OOOOOOOOOOOOOOOO','OOYYOOOOOOOOYYOO','OOOOOBBBBBBOOOOO','.OOOWWWWWWWWOOO.','..OWWWWWWWWWWO..','....OOOOOOOO....','...OOOWWWWOOO...','..OOOWWWWWWOOO..','..OOOWWWWWWOOO..']],
 ['Пингвин','#2b495e','#141829','#ffb03d',[
 '................','......OOOO......','....OOOOOOOO....','...OOOOOOOOOO...','..OOOWWOOWWOOO..','..OOWWWWWWWWOO..','..OOWBBWWBBWOO..','..OOWBBWWBBWOO..','..OOWWYYYYWWOO..','..OOWWWYYWWWOO..','..OOWWWWWWWWOO..','..OOOWWWWWWOOO..','.OOOOWWWWWWOOOO.','.OOOWWWWWWWWOOO.','OOOOWWWWWWWWOOOO','OOOOWWWWWWWWOOOO']],
 ['Робот','#22324a','#4caffc','#ffd777',[
 '.......YY.......','.......YY.......','.......OO.......','...OOOOOOOOOO...','..OOOOOOOOOOOO..','..OBBBBBBBBBBO..','.YOBBWWBBWWBBOY.','.YOBBWWBBWWBBOY.','.YOBBBBBBBBBBOY.','..OOOOOOOOOOOO..','..OOOOOBBOOOOO..','...OOOOOOOOOO...','......BBBB......','...OOOOOOOOOO...','..OOOOWWOOOOOO..','..OOOOWWOOOOOO..']],
 ['Медведь','#513539','#ce8666','#ffd5a1',[
 '................','..OOO......OOO..','.OYYYO....OYYYO.','.OYYOOOOOOOOYYO.','.OOOOOOOOOOOOOO.','..OOOOOOOOOOOO..','.OOOOOOOOOOOOOO.','.OOOBBOOOOBBOOO.','.OOOBBYYYYBBOOO.','.OOOOYYBBYYOOOO.','..OOOYYYYYYOOO..','...OOOOOOOOOO...','....OOOOOOOO....','...OOOYYYYOOO...','..OOOYYYYYYOOO..','..OOOYYYYYYOOO..']]
 ]
 function face(index){
  if(!index)return avatar
  const [,bg,main,accent,map]=art[index],colors={O:main,Y:accent,W:'#fff2d6',B:'#191728'}
  let paths={O:'',Y:'',W:'',B:''}
  map.forEach((row,y)=>[...row].forEach((letter,x)=>{if(colors[letter])paths[letter]+='M'+x+' '+y+'h1v1h-1Z'}))
  return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="background:'+bg+'">'+Object.keys(paths).map(k=>'<path d="'+paths[k]+'" fill="'+colors[k]+'"/>').join('')+'</svg>'
 }
 // Six original sprites, each drawn on a small integer grid.
 function sprite(i){
  const [ink,shade,mid,light,hi]=[
   ['#191725','#904927','#fa9146','#ffc56f','#fff2c2'],
   ['#141e38','#1c5792','#2b9bdf','#58dafe','#b1ffff'],
   ['#241a25','#92363b','#f45240','#ff8664','#ffcb91'],
   ['#0f1b33','#1958b7','#2387f1','#58c5ff','#bafafa'],
   ['#272038','#ac3c30','#ff642e','#ffad45','#ffe390'],
   ['#191731','#493bad','#716df3','#aaa3ff','#e1e2ff']
  ][i]
  let out=''
  function box(x,y,w,h,c){out+=`<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}Z"/>`}
  function line(x,y,x2,y2,c,t=1){
    const steps=Math.max(1,Math.abs(x2-x),Math.abs(y2-y))
    for(let n=0;n<=steps;n++)box(Math.round(x+(x2-x)*n/steps),Math.round(y+(y2-y)*n/steps),t,t,c)
  }
  function gem(x,y,r){
    box(x-r,y-r+1,r*2+1,r*2-1,shade);box(x-r+1,y-r,r*2-1,r*2+1,mid)
    box(x-r+1,y-r+1,2*r-1,r*2-1,light);box(x-r+2,y-r+2,2*r-3,r*2-3,ink)
    box(x-1,y-1,2,2,hi)
  }
  out+='<g opacity=".65">'
  for(const [x,y,t] of [[6,17,1],[9,9,3],[7,32,1],[37,5,1],[44,12,1],[43,28,3],[38,34,1],[14,4,1],[3,23,1]]){box(x,y,t,1,light);if(t>1)box(x+1,y-1,1,3,light)}
  out+='</g>'
  if(i===0){
   box(21,27,9,6,shade);box(23,29,6,3,mid);box(16,32,19,2,light);box(14,34,23,1,shade)
   box(11,10,29,17,shade);box(12,9,27,19,mid);box(11,8,28,18,light);box(12,7,26,2,hi);box(13,10,24,14,ink)
   for(let j=12;j<24;j+=2)box(14,j,22,1,'#2d2429')
   line(17,13,20,16,mid,2);line(20,16,17,19,mid,2);box(24,19,7,2,hi);box(34,25,3,1,ink)
  }else if(i===1){
   for(let y=-13;y<=13;y++){
    let w=Math.round(Math.sqrt(169-y*y)),v=Math.round(w*.48)
    box(25-w,20+y,w*2+1,1,ink)
    ;[-w,w,-v,v].forEach(x=>box(25+x,20+y,2,1,x>0?mid:light))
    if([0,-7,7,-13,13].includes(y))box(25-w,20+y,w*2+1,1,light)
   }
   line(9,27,34,9,hi);line(34,9,40,9,hi);line(40,9,41,12,hi)
   line(41,12,17,30,light);line(17,30,9,30,light);box(9,27,1,3,hi)
   gem(36,9,3);gem(13,29,3)
  }else if(i===2){
   box(16,8,3,23,mid);box(17,8,1,23,light)
   line(19,24,34,15,shade,3);line(19,23,34,14,mid,2);box(34,9,3,7,mid)
   gem(17,9,4);gem(17,30,4);gem(35,10,4)
  }else if(i===3){
   for(const [x,y] of [[22,6],[12,13],[22,13],[32,13],[12,20],[22,20],[32,20]]){
    box(x,y,9,6,mid);box(x,y,9,1,light);for(let n=1;n<9;n+=2)box(x+n,y+2,1,4,shade)
   }
   box(8,27,36,2,hi);box(10,29,32,2,mid);box(13,31,26,2,shade);box(19,33,12,1,shade);box(16,29,3,1,hi)
  }else if(i===4){
   for(let y=0;y<21;y++){
    const r=Math.min(6,Math.floor((y+1)*.65))
    box(25-r,4+y,r*2+1,1,y<7?mid:'#ffe3c3')
    box(25+Math.floor(r*.5),4+y,Math.ceil(r*.5)+1,1,y<7?shade:'#c68973')
    if(y>=14){box(19-(y-14),4+y,y-13,1,mid);box(31,4+y,y-13,1,shade)}
   }
   box(19,25,13,2,shade);box(21,27,9,2,mid);box(22,29,7,2,light);box(24,31,3,3,hi);box(25,34,1,2,hi)
   gem(25,15,3);box(24,14,3,3,'#63dcff')
  }else{
   const ring=[[25,7],[37,14],[37,26],[25,33],[13,26],[13,14]]
   ring.forEach(([x,y],j)=>{line(x,y,...ring[(j+1)%6],light);line(x,y,25,20,mid,2)})
   ring.forEach(([x,y])=>gem(x,y,3));gem(25,20,5);box(24,19,3,3,light)
  }
  return `<svg aria-hidden="true" class="sprite" viewBox="0 0 50 40" shape-rendering="crispEdges">${out}</svg>`
 }
 return {face,art,sprites:modules.map((m,i)=>sprite(i))}
})()

;window.pulseLoaded++;

Object.assign(paths,{
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
 cards:'<rect x="3" y="6" width="16" height="14" rx="3"/><path d="M7 3h12a3 3 0 0 1 3 3v10M8 11h6m-6 4h3"/>'
})
const colorMode=(()=>{
 const btn=$('#modeSwitch'),key='devops-cloud-mode'
 function apply(value){
  const dark=value==='dark'
  document.documentElement.dataset.mode=dark?'dark':'light'
  btn.innerHTML=icon(dark?'sun':'moon',20)
  btn.title=dark?'Включить светлую тему':'Включить тёмную тему'
  btn.setAttribute('aria-label',btn.title)
  $('meta[name="theme-color"]').content=dark?'#101827':'#ffffff'
 }
 function loadMode(){
  let pref
  try{pref=localStorage.getItem(key)}catch{}
  apply(pref||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))
 }
 btn.onclick=()=>{
  const mode=document.documentElement.dataset.mode==='dark'?'light':'dark'
  apply(mode);try{localStorage.setItem(key,mode)}catch{}
 }
 window.addEventListener('pageshow',loadMode)
 window.addEventListener('storage',e=>{if(e.key===key)loadMode()})
 loadMode()
})()

;window.pulseLoaded++;

const academy=(()=>{
 const hub=$('#hub'),shell=$('#shell')
 const topics=['Разбери логи и настрой права доступа к файлам.','Проверь IP-адреса, маршруты, порты и ответы HTTP.','Создай ветку, проверь изменения и выполни слияние.','Собери образ и запусти приложение в контейнере.','Найди причину сбоя и восстанови пайплайн.','Проверь состояние Pod и откати обновление.']
 const colors=['#ffa453','#48c9ff','#ff614f','#348dfd','#ff844e','#9886ff']
 const num=n=>String(n+1).padStart(2,'0')
 function items(key){
   const ids=readSaved(key,[])
   return new Set(Array.isArray(ids)?ids.filter(i=>Number.isInteger(i)&&lessons[i]):[])
 }
 const books=items('bookmarks'),seen=items('studied'),quizzes=items('quizzes')
 const initial=readSaved('student',{})||{}
 const user={
  name:typeof initial.name==='string'?initial.name.trim().slice(0,32):'',
  image:Number.isInteger(initial.image)&&pictures.art[initial.image]?initial.image:0
 }
 const face=()=>pictures.face(user.image)
 const started=()=>solved.size>0||current!==0||session.s.history.length>0||cmd.value!==''
 const currentReading=()=>{const id=readSaved('article',-1);return Number.isInteger(id)&&lessons[id]?id:null}
 const countQuick=()=>{try{const q=JSON.parse(localStorage.getItem('pulse-quick-v1'));return lessons.filter(l=>q&&q.done&&q.done[l.id]).length}catch{return 0}}
 const start=(group=-1)=>{
   const list=group===-1?lessons:lessons.filter(l=>l.group===group)
   if(list.includes(lesson)&&(!solved.has(current)||!session.s.done))return current
   const target=list.find(l=>l.id>current&&!solved.has(l.id))||list.find(l=>!solved.has(l.id))
   return target?target.id:list[0].id
 }
 const progress=(value,total=30)=>`<div class="track" role="progressbar" aria-label="Выполнено заданий" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${total}"><div style="width:${value*100/total}%"></div></div>`
 const link=(to,caption,ico='arrow',cls='primary')=>`<a href="#${to}" class="${cls}">${caption}${ico?icon(ico,18):''}</a>`
 const practice=(id=start(),caption='')=>link('practice/'+(id+1),caption||(solved.size===30?'Повторить курс':started()?'Продолжить':'Начать практику'))
 const goBook=id=>link('theory/'+(id+1),chapters[id][0],'next','bookmarkRow')
function home(){
 const target=start(),complete=solved.size===30
 const summaries=['Логи и права доступа','Маршруты, DNS и порты','Ветки, коммиты и слияние','Образы и контейнеры','Сборка и тестирование','Поддержка приложений']
 hub.innerHTML=`<section class="cloudHero">
  <div class="cloudArt" aria-hidden="true"></div>
  <div class="cloudIntro">
   <div class="cloudKicker">${icon('stack',18)} Практический курс</div>
   <h1>От Linux до Kubernetes</h1>
   <p>${complete?'Все 30 заданий пройдены. Повтори команды или отработай навыки в лабораторных по Linux.':'Сервис Pulse вернул ошибку 503. Найди причину в логах и разверни исправление в Kubernetes.'}</p>
   <div class="cta">${practice(target,complete?'Повторить':started()?'Продолжить':'Начать курс')}${link('theory',icon('book',18)+'Теория курса','','secondary')}</div>
  </div>
 </section>
 <div class="cloudRow"><h2>Модули курса</h2>
  <a class="onDeck" href="#practice/${target+1}">${icon('lab',20)} ${complete?'Повторить':'Текущее задание'} <b>${escape(lessons[target].title)}</b></a>
  <a class="compactTally" href="#profile">${solved.size} из 30 заданий · ${Math.round(solved.size*100/30)}%</a>
 </div>
 <div class="cloudCards">${modules.map((m,i)=>{
  const count=totalIn(i)
  return `<a class="cloudCard ${i===lessons[target].group&&!complete?'active':''}" href="${i?'#practice/'+(start(i)+1):'#linux'}" style="--mc:${colors[i]}">
   <i>${tech(i,36)}</i><div><h3>${m}</h3><span>${summaries[i]}</span></div>
   <b>${count===5?icon('checkcircle',18):''} ${count}/5</b>${icon('next',19)}
  </a>`
 }).join('')}</div>
 <div class="cloudRow"><h2>Самостоятельная практика</h2></div>
 <div class="cloudCards extras">
  <a class="cloudCard" href="#linux"><i>${icon('stack',29)}</i><div><h3>База Linux</h3><span>24 темы · 5 лабораторных</span></div>${icon('next',18)}</a>
  <a class="cloudCard" href="pocket.html"><i>${icon('cards',29)}</i><div><h3>Карточки и теория</h3><span>Вопрос часа · Версия для телефона</span></div>${icon('next',18)}</a>
  <a class="cloudCard quicklink" href="quick.html"><i>${icon('bolt',26)}</i><div><h3>Разминка</h3><span>${countQuick()} из 30 команд</span></div>${icon('next',18)}</a>
  <a class="cloudCard" href="pocket.html#install"><i>${icon('time',28)}</i><div><h3>На экран iPhone</h3><span>Иконка и виджет с вопросами</span></div>${icon('next',18)}</a>
 </div>`
 return 'Главная'
}
 function go(path){
  const hash='#'+path
  if(hash!==location.hash){
    try{history.pushState(null,'',hash)}catch{location.hash=hash;return}
  }
  render()
 }
 let previous=''
 function render(){
  const hash=location.hash
  previous=hash
  const [,page='home',part='']=hash.match(/^#(home|practice|theory|profile|linux|unit|lab)(?:\/(m?[0-9]{1,2}|saved|unread))?$/)||[]
  const id=Number(part)-1
  const focusPage=page==='practice'
  menu(false)
  if(document.body.classList.contains('expanded'))zoom(false)
  if(modal.open)modal.close()
  if(!shell.hidden)keep()
  shell.hidden=!focusPage;hub.hidden=focusPage
  document.body.dataset.page=page
  $('#cloudTitle').textContent=({home:'Моё обучение',profile:'Личное',linux:'Моё обучение',lab:'Лабораторная работа',unit:'База Linux',theory:'Библиотека',practice:'Практика'})[page]
  const percent=Math.round(100*solved.size/30)+'%'
  $('#cloudPercent').textContent=percent
  $('#ring').style.setProperty('--done',percent)
  $('#cloudTally').textContent=solved.size+' из 30 заданий'
  for(const button of $$('#cloudHead [data-route]')){
    const selected=button.dataset.route===((page==='unit'||page==='lab')?'linux':(page==='theory'&&part==='saved'?'theory/saved':page))
    button.classList.toggle('current',selected)
    if(selected)button.setAttribute('aria-current','page')
    else button.removeAttribute('aria-current')
  }
  $('#avatar').innerHTML=face()
  let label=''
  if(focusPage){
    hub.innerHTML=''
    const n=lessons[id]?id:current
    if(n!==current)openLesson(n)
    else{
      if(part)selectTab('task')
      head();draw($('#vista'),lesson.group)
      requestAnimationFrame(()=>{centerCurrent();term.scrollTop=term.scrollHeight})
      if(window.matchMedia&&window.matchMedia('(pointer:fine)').matches)focusInput()
    }
    label=lessons[n].title
  }else if(page==='profile')label=studentPage.show()
  else if(page==='theory')label=reader.show(part)
  else if(page==='linux'||page==='unit'||page==='lab')label=linuxTasks.show(page,id)
  else label=home()
  document.title=label+' · DevOps Academy'
  window.scrollTo(0,0)
 }
 function init(){
   document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return
    const a=event.target.closest('[data-route],#lab a[href^="#"]')
    if(!a||a.classList.contains('quicklink'))return
    event.preventDefault();go(a.dataset.route||a.hash.slice(1))
   })
   const changed=()=>{if(previous!==location.hash)render()}
   window.addEventListener('popstate',changed)
   window.addEventListener('hashchange',changed)
   window.addEventListener('pageshow',e=>{if(e.persisted&&!hub.hidden)render()})
   render()
 }
 return {hub,books,seen,quizzes,user,progress,start,practice,num,face,go,init,render,countQuick,goBook,link,colors}
})()

;window.pulseLoaded++;

const studentPage=(()=>{
 const {hub,user,face,progress,books,seen,quizzes,practice,start,countQuick,goBook,link}=academy
 function editProfile(){
  $('#modalTitle').innerHTML=icon('person',22)+'Редактировать профиль'
  body.innerHTML=`<form id="editStudent">
   <label for="studentName">Как тебя называть?</label>
   <input id="studentName" autocomplete="off" type="text" maxlength="32" placeholder="Ученик" value="${escape(user.name)}">
   <fieldset><legend>Выбери аватар</legend>
   <div class="faces">${pictures.art.map(([name],i)=>`<label title="${name}"><input type="radio" name="studentFace" value="${i}" aria-label="${name}" ${user.image===i?'checked':''}><span>${pictures.face(i)}</span></label>`).join('')}</div>
   </fieldset>
   <p class="storageNote">${storage?'Имя и аватар сохраняются только в этом браузере.':'Изменения будут видны до перезагрузки страницы.'}</p>
   <div class="buttons"><button type="button" class="secondary" data-action="dismiss">Отмена</button><button type="submit" class="primary">Сохранить</button></div></form>`
  $('#editStudent').onsubmit=e=>{
   e.preventDefault()
   user.name=$('#studentName').value.trim()
   user.image=Number(e.currentTarget.elements.studentFace.value)
   save('student',user)
   modal.close();academy.render()
   toast(storage?'Профиль сохранён':'Профиль обновлён до перезагрузки')
   $('#editProfile').focus({preventScroll:true})
  }
  if(modal.showModal)modal.showModal();else modal.setAttribute('open','')
  modal.scrollTop=0
 }
 const rank=()=>solved.size===30?'Курс пройден':solved.size>=20?'Инженер DevOps':solved.size>=10?'Практикант':'Стажёр'
 function show(){
  const target=start(),badges=modules.reduce((n,_,i)=>n+Number(totalIn(i)===5),0)
  const metrics=[
    ['lab',solved.size,'Задания','practice'],
    ['book',seen.size,'Прочитано','theory'],
    ['checkcircle',quizzes.size,'Самопроверка','theory'],
    ['bolt',countQuick(),'Карточки','quick.html']
  ]
  hub.innerHTML=`<section class="identity">
    <div class="portrait">${face()}</div><div class="userInfo">
     <div class="overline">Мой профиль</div>
     <h1>${escape(user.name||'Ученик')}</h1>
     <div class="rank">${rank()}<span>${icon('bolt',16)}${totalXP()} XP</span></div>
    </div>
    <button id="editProfile" class="secondary">${icon('edit',17)}Редактировать</button>
   </section>
   <div class="metrics">${metrics.map(([ico,value,label,route])=>`<a ${ico==='bolt'?'class="quicklink" href="quick.html"':'href="#'+route+'"'}><div>${icon(ico,18)}${label}</div><b>${value}<small> / 30</small></b></a>`).join('')}</div>
   ${linuxTasks.tease()}<div class="pGrid">
   <section class="pBlock"><div class="blockHeading"><h2>Прогресс по модулям</h2><strong>${Math.round(100*solved.size/30)}%</strong></div>
    ${modules.map((m,i)=>`<a class="modRow" href="#practice/${start(i)+1}">
     ${tech(i,26)}<div><div><b>${m}</b><span>${totalIn(i)} из 5</span></div>${progress(totalIn(i),5)}</div>${icon('next',16)}</a>`).join('')}
   </section>
   <div class="pStack">
    <section class="pBlock resume">
     <div class="overline">${solved.size===30?'Для повторения':'К практике'}</div>
     <h2>${lessons[target].title}</h2><p>${modules[lessons[target].group]} · Задание ${target%5+1} из 5 · ${lessons[target].min} мин</p>
     ${practice(target)}
    </section>
    <section class="pBlock">
      <div class="blockHeading"><h2>Достижения</h2><span>${badges} из 6</span></div>
      <button class="badges" aria-label="Все достижения" data-action="awards">${modules.map((m,i)=>`<span class="${totalIn(i)===5?'earned':''}" title="${trophies[i]} · ${totalIn(i)} из 5">${tech(i,28)}</span>`).join('')}</button>
      <button class="textAction" data-action="awards">Все достижения ${icon('next',16)}</button>
    </section>
    <section class="pBlock bookmarks"><div class="blockHeading"><h2>Закладки</h2><span>${books.size}</span></div>
    ${books.size?[...books].reverse().slice(0,3).map(goBook).join(''):'<p>Нажми на значок закладки в разборе, чтобы вернуться к нему позже.</p>'}
    ${link(books.size?'theory/saved':'theory',books.size?'Все закладки':'Открыть теорию','next','textAction')}
    </section>
   </div></div>
   <div class="localBox"><span>${icon('info',19)}${storage?'Профиль и прогресс хранятся в этом браузере. При очистке данных сайта они удалятся.':'Браузер запретил сохранение. Прогресс доступен только до перезагрузки.'}</span>
   <button data-action="confirm-all">Сбросить практику</button></div>`
  $('#editProfile').onclick=editProfile
  return 'Мой профиль'
 }
 return {show}
})()

;window.pulseLoaded++;

const reader=(()=>{
 const {hub,books,seen,quizzes,practice,num,link}=academy
 const route=id=>'theory/'+(id+1)
 const topic=i=>'theory/m'+(i+1)
 const mark=(id,inIndex=false)=>`<button class="markBtn" data-bookmark="${id}" aria-pressed="${books.has(id)}" aria-label="${books.has(id)?'Удалить из закладок':'Добавить в закладки'}" title="${books.has(id)?'Удалить из закладок':'Добавить в закладки'}">${icon('mark',19)}${inIndex?'':(books.has(id)?'В закладках':'В закладки')}</button>`
 function toggle(set,key,id){
  if(set.has(id))set.delete(id);else set.add(id)
  save(key,[...set])
 }
 let query='',lastFilter=''
 function hits(l){
   const parts=query.toLowerCase().trim().split(/\s+/)
   const source=[modules[l.group],l.title,l.theory,l.answer,...chapters[l.id]].join(' ').toLowerCase()
   return parts.every(word=>source.includes(word))
 }
 function catalogue(part){
  const filter=/^m[1-6]$|^(saved|unread)$/.test(part)?part:''
  if(lastFilter!==filter)query=''
  lastFilter=filter
  const filterLink=(key,label)=>`<a href="#theory${key?'/'+key:''}" ${key===filter?'aria-current="page"':''}>${label}</a>`
  hub.innerHTML=`<div class="libraryTop">
    <div><h1>Теория</h1><p>30 разборов с примерами и самопроверкой</p></div>
    <div class="readCount">${icon('checkcircle',18)}Прочитано ${seen.size} из 30</div>
   </div>
   ${linuxTasks.tease()}<div class="findBar"><label>${icon('search',20)}<input type="search" aria-label="Поиск по теории" placeholder="Найти тему или команду" autocomplete="off" value="${escape(query)}"></label>
     ${filterLink('unread','Не прочитано')+filterLink('saved',icon('mark',17)+'Закладки <span id="numSaved">'+books.size+'</span>')}
   </div>
   <nav class="categories" aria-label="Модули теории">${filterLink('','Все темы')+modules.map((m,i)=>filterLink('m'+(i+1),tech(i,17)+m)).join('')}</nav>
   <div id="readingList"></div>`
  function fill(){
   const visible=lessons.filter(l=>(!filter||filter==='saved'&&books.has(l.id)||filter==='unread'&&!seen.has(l.id)||filter==='m'+(l.group+1))&&hits(l))
   $('#numSaved').textContent=books.size
   const list=$('#readingList')
   list.innerHTML=modules.map((name,i)=>{
     const subset=visible.filter(l=>l.group===i)
     if(!subset.length)return ''
     const done=lessons.filter(l=>l.group===i&&seen.has(l.id)).length
     return `<section class="chapterBlock">
      <div class="blockHeading"><h2>${tech(i,25)}${name}</h2><span>${done} из 5</span></div>
      ${subset.map(({id})=>`<div class="chapterLine"><a href="#${route(id)}"><i class="${seen.has(id)?'read':''}" title="${seen.has(id)?'Прочитано':'Не прочитано'}">${seen.has(id)?icon('checkcircle',17):num(id%5)}</i>${chapters[id][0]}</a>${mark(id,true)}</div>`).join('')}</section>`
   }).join('')||`<div class="emptyState">${icon('book',32)}<h2>${filter==='saved'&&!books.size?'Пока нет закладок':filter==='unread'&&seen.size===30?'Все разборы прочитаны':'Ничего не найдено'}</h2><button class="textAction" id="resetSearch">Показать все темы</button></div>`
   list.classList.toggle('single',list.children.length===1)
   if($('#resetSearch'))$('#resetSearch').onclick=()=>{query='';academy.go('theory')}
  }
  $('.findBar input').oninput=e=>{query=e.target.value;fill()}
  $('#readingList').onclick=e=>{
    const button=e.target.closest('[data-bookmark]')
    if(!button)return
    const id=+button.dataset.bookmark
    toggle(books,'bookmarks',id);fill()
    const active=$('[data-bookmark="'+id+'"]')
    if(active)active.focus({preventScroll:true})
  }
  fill()
  return 'Теория'
 }
 function article(id){
  const [title,context,example,reading,question,correct,other,why]=chapters[id]
  const l=lessons[id],g=l.group
  save('article',id)
  const numRight=Number(Math.random()<.5)
  const choices=numRight?[other,correct]:[correct,other]
  const readButton=()=>`<button id="readIt" aria-pressed="${seen.has(id)}" class="secondary">${icon(seen.has(id)?'checkcircle':'check',18)}${seen.has(id)?'Прочитано':'Отметить прочитанным'}</button>`
  const answerStatus=()=>quizzes.has(id)?icon('checkcircle',17)+'Пройдено':''
  hub.innerHTML=`<div id="readerRoot">
    <div class="crumbRow">${link('theory'+(lastFilter?'/'+lastFilter:''),icon('left',17)+'К списку тем','','textAction')}<span>${mark(id)}</span></div>
    <div class="readerCols">
     <article>
      <div class="moduleNo">${modules[g]} <span>·</span> Тема ${id%5+1} из 5</div>
      <h1>${title}</h1>
      <p>${rich(l.theory)}</p>
      <p>${rich(context)}</p>
      <h2>Разберём пример</h2>
      <pre><code>${example.split('\n').map(line=>line.startsWith('$ ')?'<strong>'+escape(line)+'</strong>':escape(line)).join('\n')}</code></pre>
      <p>${rich(reading)}</p>
      <section id="quiz">
       <div class="quizLabel">${icon('light',18)} Самопроверка <span id="passed">${answerStatus()}</span></div>
       <h3>${rich(question)}</h3>
       ${choices.map((text,k)=>`<button data-choice="${k}"><i>${k===0?'А':'Б'}</i>${escape(text)}</button>`).join('')}
       <div role="status" id="explanation" hidden></div>
      </section>
      <div class="readerFoot"><span>${readButton()}</span>${practice(id,'К заданию')}</div>
      <nav class="prevNext" aria-label="Соседние темы">
       ${id?link(route(id-1),icon('left',16)+'Предыдущая','','textAction'):'<span></span>'}
       ${id<29?link(route(id+1),'Следующая тема','arrow','textAction'):link('profile','К результатам','arrow','textAction')}
      </nav>
     </article>
     <aside class="contents"><div class="blockHeading"><h2>${tech(g,24)}${modules[g]}</h2></div>
     ${lessons.filter(n=>n.group===g).map(n=>`<a href="#${route(n.id)}" ${n.id===id?'aria-current="page"':''}><i data-read="${n.id}">${seen.has(n.id)?icon('checkcircle',16):num(n.id%5)}</i>${chapters[n.id][0]}</a>`).join('')}
     <div class="practiceTease"><small>Практика по теме</small><b>${l.title}</b>${link('practice/'+(id+1),'В терминал','arrow','textAction')}</div></aside>
    </div>
   </div>`
  $('#readerRoot').onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(button.dataset.bookmark!==undefined){
      toggle(books,'bookmarks',id);button.outerHTML=mark(id)
      $('.crumbRow button').focus({preventScroll:true})
    }
    if(button.id==='readIt'){
      toggle(seen,'studied',id)
      button.outerHTML=readButton()
      $('[data-read="'+id+'"]').innerHTML=seen.has(id)?icon('checkcircle',16):num(id%5)
      $('#readIt').focus({preventScroll:true})
    }
    if(button.dataset.choice!==undefined){
      const win=+button.dataset.choice===numRight,box=$('#explanation')
      if(win){
        quizzes.add(id);save('quizzes',[...quizzes])
        $('#passed').innerHTML=answerStatus()
      }
      for(const b of $$('#quiz button')){
        b.className=b===button?(win?'right':'miss'):''
        b.setAttribute('aria-pressed',String(b===button))
      }
      box.hidden=false
      box.innerHTML=(win?'<b>Верно.</b> ':'<b>Попробуй ещё раз.</b> ')+rich(why)
    }
  }
  return title
 }
 function show(part){return lessons[Number(part)-1]?article(Number(part)-1):catalogue(part)}
 return {show}
})()

;window.pulseLoaded++;

const linuxTasks=(()=>{
 const {hub,link,num}=academy
 const compare=units[5].example
 const script='#!/bin/bash\necho "Hello, strace!"\ntouch example_file\ncat /etc/os-release > example_file\ngrep NAME example_file\nrm example_file'
 const trace='520 execve("./test_script.sh", ["./test_script.sh"], ...) = 0\n521 openat(AT_FDCWD, "example_file", O_WRONLY|O_CREAT, 0666) = 3\n522 openat(AT_FDCWD, "example_file", O_WRONLY|O_CREAT|O_TRUNC, 0666) = 3\n522 openat(AT_FDCWD, "/etc/os-release", O_RDONLY) = 3\n522 read(3, "NAME=...", 4096) = 88\n523 openat(AT_FDCWD, "example_file", O_RDONLY) = 3\n524 unlinkat(AT_FDCWD, "example_file", 0) = 0\n520 +++ exited with 0 +++'
 const statsMap={df:'Filesystem Size Used Avail Use% Mounted on\n/dev/vda1   40G  12G   28G  30% /',lscpu:'Architecture: x86_64\nCPU(s):       2',free:'        total   used   free   shared  buff/cache  available\nMem:      2Gi  1.1Gi   90Mi     20Mi       842Mi      730Mi\nSwap:     1Gi  128Mi  896Mi',swapon:'NAME      TYPE SIZE USED PRIO\n/swapfile file   1G 128M   -2'}
 const listener='COMMAND PID USER   FD TYPE DEVICE SIZE/OFF NODE NAME\nnginx   812 www     6u IPv4   771      0t0  TCP *:80 (LISTEN)'
 const exercises=[
 ['Две строки в файле','Освой Vim, перенаправление вывода и конвейер. Назови каталог и файл как хочешь. В подсказках используются lab и note.txt.',[2,3,4],[
 ['Проверь рабочий каталог. Создай вложенную папку и перейди в неё.','pwd\nmkdir lab\ncd lab'],
 ['Создай в ней файл через vim. Сохрани его, можно пустым.','vim note.txt'],
 ['Выведи textik в терминал. Повтори команду с перезаписью этого файла.','echo textik\necho textik > note.txt'],
 ['Добавь произвольную вторую строку через >>.','echo Linux >> note.txt'],
 ['Покажи обе строки, затем посчитай их через wc -l.','cat note.txt\ncat note.txt | wc -l']
 ],'Запись через > заменила содержимое, а >> сохранила первую строку. В настоящем файле wc -l считает символы перевода строки.'],
 ['Сравнение двух чисел','Напиши Bash-скрипт с параметрами $1 и $2. Проверь обе ветки и равенство. Для редактора выбери пример или напиши свой вариант с if, elif, else и echo.',[3,5,6],[
 ['Создай каталог, оставаясь в домашней папке. Там же создай пустой script.sh.','mkdir scripts\ntouch script.sh'],
 ['За один вызов mv перенеси его в новый каталог под именем compare.sh. Затем перейди туда.','mv script.sh scripts/compare.sh\ncd scripts'],
 ['В Vim запиши сравнение двух целых с помощью -gt и -lt. Начни с #!/bin/bash.','vim compare.sh',compare],
 ['Дай владельцу право исполнения и выведи текст скрипта.','chmod u+x compare.sh\ncat compare.sh'],
 ['Запусти скрипт с разными парами. Покажи случаи «первое больше», «второе больше» и «равны».','bash compare.sh 9 2\n./compare.sh -5 -1\n./compare.sh 4 4']
 ],'У тебя есть три проверенных случая. Для отчёта достаточно текста скрипта из cat и результатов запусков. При прямом вызове нужен бит x.'],
 ['Отчёт о ресурсах','Собери характеристики учебной машины. Сохрани каждый вывод одной командой. Регистр букв в именах файлов важен.',[4,13,16],[
 ['Запиши данные о дисках в DiskSpace, о процессорах в CPU.','df -h > DiskSpace\nlscpu > CPU'],
 ['Сохрани сводку памяти в RAM, список областей подкачки в Swap.','free -h > RAM\nswapon --show > Swap'],
 ['Выведи все четыре файла одной командой в указанном порядке.','cat DiskSpace CPU RAM Swap'],
 ['Объедини данные в Stat в том же порядке.','cat DiskSpace CPU RAM Swap > Stat'],
 ['Переименуй CPU в LSCPU, RAM в FREE, DiskSpace в DF. Проверь список.','mv CPU LSCPU\nmv RAM FREE\nmv DiskSpace DF\nls']
 ],'Отчёт Stat содержит снимок системы до переименования файлов. Он не меняется вместе с исходными данными.'],
 ['Проект и порт 80','Создай дерево файлов в каталоге project и собери сведения о локальном слушателе. Все процессы и порты в этой работе смоделированы.',[2,3,7,22],[
 ['Проверь каталог. Создай project, перейди в него. Создай file1.txt, каталог dir1 и файл dir1/.hidden.txt.','pwd\nmkdir project\ncd project\ntouch file1.txt\nmkdir dir1\ntouch dir1/.hidden.txt'],
 ['Через vim запиши Hello, Linux! в file1.txt. Скопируй его в dir1/file2.txt.','vim file1.txt\ncp file1.txt dir1/file2.txt','Hello, Linux!'],
 ['Объедини оба файла в all.txt. Дополни его ещё 20 строками.','cat file1.txt dir1/file2.txt > all.txt\nseq 1 20 >> all.txt'],
 ['Выведи первые 10, последние 5 строк и отдельно только совпадения Hello.','head -n 10 all.txt\ntail -n 5 all.txt\ngrep -o Hello all.txt'],
 ['Найди .hidden.txt, затем запиши туда вывод lsof о слушателе TCP-порта 80.','find . -name .hidden.txt\nlsof -nP -iTCP:80 -sTCP:LISTEN > dir1/.hidden.txt']
 ],'В выводе lsof есть nginx с PID 812. Чтобы увидеть результат, выполни cat dir1/.hidden.txt. Открывать браузер в этой работе не требуется.'],
 ['Как программа открывает файл','Проследи за запуском своего скрипта и работой дочерних процессов. В этой лабораторной показана сокращённая учебная трасса.',[5,9,24],[
 ['В Vim создай test_script.sh со скриптом из задания.','vim test_script.sh',script],
 ['Добавь владельцу право исполнения.','chmod +x test_script.sh'],
 ['Выполни скрипт под strace с дочерними процессами. Запиши трассу в strace_output.txt.','strace -f -o strace_output.txt ./test_script.sh'],
 ['Прочитай трассу или найди в ней обращение к /etc/os-release.','cat strace_output.txt\ngrep os-release strace_output.txt'],
 ['Какой вызов в этой трассе открывает /etc/os-release? Введи имя в поле под терминалом.','']
 ],'В этой трассе openat вернул 3. execve отвечает за запуск программы. Строка #!/bin/bash указывает интерпретатор. В других системах также встречаются open и openat2.']
 ]
 const stored=key=>{const a=readSaved(key,[]);return new Set(Array.isArray(a)?a.filter(Number.isInteger):[])}
 const answered=stored('linux.answers'),drills=stored('linux.drills'),done=stored('linux.labs')
 const passed=i=>answered.has(i)&&drills.has(i)
 const count=()=>units.filter((u,i)=>passed(i)).length
 const stateKey=i=>'linux.lab.v3.'+i
 const playable=(s,k)=>s.modes[k]&&Number(s.modes[k][0])%2===1
 const norm=t=>t.trim().replace(/\s+/g,' ')
 const isTrace=v=>v&&v.trim().replace(/'/g,'"').replace(/\s*>\s*/g,'>').split(/\n+/).map(t=>t.trim()).join('\n')===script.replace(/ > /g,'>')
 function parseCompare(src){
  if(!src||!/^#!\s*\/bin\/bash\s*\n/.test(src.trim()))return null
  const lines=src.trim().split('\n').slice(1).map(l=>l.trim()).filter(x=>x&&!x.startsWith('#')).join(';').replace(/;+/g,';').replace(/;\s*then;?/g,';then;').replace(/;else\s+/g,';else;').replace(/;$/,'').split(';').map(x=>norm(x)).filter(Boolean)
  const [a,t,b,c,u,d,e,f,g]=lines
  if(lines.length!==9||t!=='then'||u!=='then'||e!=='else'||g!=='fi'||![b,d,f].every(v=>/^echo .+/.test(v)&&!/[;&|<>`]/.test(v)))return null
  const test=(x,k)=>x.replace(/"/g,'').replace(/\$\{([12])\}/g,'$$$1').match(new RegExp('^'+k+' \\[\\[? \\$1 -(gt|lt) \\$2 \\]\\]?$'))?.[1]
  const op=test(a,'if'),second=test(c,'elif')
  if(!op||!second||op===second||b===d||b===f||d===f)return null
  return (x,y)=>{const branch=x===y?f:((op==='gt'?x>y:x<y)?b:d)
   return branch.slice(5).replace(/^"(.*)"$/,'$1').replace(/^'(.*)'$/,'$1').replace(/\$\{?([12])\}?/g,(_,p)=>p==='1'?x:y)}
 }
 function execute(s,cmd,a,stdin){
  const f=s.flags,p=name=>path(s,name)
  if(cmd==='help'||cmd==='man')return 'Учебная среда · pwd, cd, ls, touch, mkdir, vim, cp, mv, echo, cat, wc -l, chmod, bash, head, tail, seq, grep, find, lsof, strace, df -h, lscpu, free -h, swapon --show, history, clear. Доступны команды текущей работы и примеры из подсказок.'
  if(cmd==='cp'||cmd==='mv'){
   if(a.length!==2)fail('Укажи источник и новое имя файла.')
   const from=p(a[0]),to=dir(s,p(a[1]))?p(a[1]+'/'+from.split('/').pop()):p(a[1])
   if(from===to||!from.startsWith(HOME+'/')||!to.startsWith(HOME+'/'))fail('Выбери два разных пути внутри домашнего каталога.')
   const data=read(s,from)
   write(s,to,data,false);s.modes[to]=s.modes[from]||'644'
   if(cmd==='mv'){
    if(from===HOME+'/script.sh'&&parent(to)!==HOME&&to.endsWith('/compare.sh')&&s.cwd===HOME&&data==='')f.moved=to
    delete s.files[from];delete s.modes[from]
   }else if(from===HOME+'/project/file1.txt'&&to===HOME+'/project/dir1/file2.txt')f.copy=true
   return ''
  }
  if(cmd==='chmod'&&['+x','u+x','a+x'].includes(a[0])&&a[1]){
    read(s,a[1]);const name=p(a[1])
    s.modes[name]=[...(s.modes[name]||'644')].map((n,i)=>i&&a[0]==='u+x'?n:String(+n|1)).join('');return ''
  }
  if(cmd==='bash'||cmd.endsWith('/compare.sh')){
   const [file,x,y,...rest]=cmd==='bash'?a:[cmd,...a],code=read(s,file),call=parseCompare(code)
   if(!call)fail('В симуляторе нужен скрипт сравнения из трёх веток с -gt, -lt и echo. Открой образец в Vim.')
   if(cmd!=='bash'&&!playable(s,p(file)))fail('Нет права исполнения. Проверь chmod.')
   if(rest.length||![x,y].every(n=>/^-?\d+$/.test(n)&&Number.isSafeInteger(+n)))fail('Укажи два целых числа, например 7 и -2.')
   if(p(file)===f.moved){
    if(f.tested!==code){f.tested=code;f.tests={}}
    f.tests[Math.sign(+x- +y)]=true
   }
   return call(+x,+y)
  }
  if(own(statsMap,cmd)){
    if(!({df:['-h','-h /'],lscpu:[''],free:['-h'],swapon:['--show']})[cmd].includes(a.join(' ')))fail('Здесь доступен пример из подсказки для '+cmd+'.')
    return statsMap[cmd]
  }
  if(cmd==='seq'){
   const [lo,hi]=a.length===1?[1,+a[0]]:a.map(Number)
   if(!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||hi-lo>200||hi<lo)fail('Попробуй seq 1 20.')
   return Array.from({length:hi-lo+1},(_,i)=>lo+i).join('\n')
  }
  if(cmd==='find'){
   const idx=a.indexOf('-name')
   if(idx<0||!a[idx+1])fail("Пример поиска — find . -name '.hidden.txt'")
   const name=a[idx+1],base=p(idx?a[0]:'.')
   return Object.keys(s.files).filter(k=>k.startsWith(base+'/')&&k.endsWith('/'+name)).map(k=>(idx?a[0]:'.')+k.slice(base.length)).join('\n')
  }
  if(cmd==='grep'&&a.some(v=>/^-\w*o\w*$/.test(v))){
   const [pattern,...rest]=a.filter(x=>!x.startsWith('-'))
   if(!pattern)fail('Укажи слово для поиска.')
   return (rest.length?rest.map(n=>read(s,n)).join('\n'):stdin||'').split(pattern).slice(1).map(()=>pattern).join('\n')
  }
  if(cmd==='lsof'){
   const opts=a.join('').toUpperCase()
   if(!/-I(TCP)?:80(?!\d)/.test(opts)||!opts.includes('-STCP:LISTEN'))fail('Для задания укажи -iTCP:80 и -sTCP:LISTEN.')
   return listener
  }
  if(cmd==='strace'){
    const idx=a.indexOf('-o'),file=a[a.length-1]
    if(!a.includes('-f')||idx<0||!a[idx+1]||!file.endsWith('/test_script.sh'))fail('Проследи за дочерними процессами через -f и задай файл через -o перед путём к скрипту.')
    if(!isTrace(read(s,file)))fail('Сверь скрипт с образцом в Vim, включая первую строку #!/bin/bash.')
    if(!playable(s,p(file)))fail('Дай скрипту право исполнения.')
    write(s,a[idx+1],trace,false);f.traced=p(a[idx+1]);return 'Hello, strace!\nPRETTY_NAME="Ubuntu 24.04 LTS"\nNAME="Ubuntu"'
  }
 }
 function record(s,[cmd,...a],data,op,dest,input){
   const f=s.flags,p=n=>path(s,n),to=op.startsWith('>')?p(dest||''):'',h=HOME+'/',file=s.files[f.edited],all=s.files[h+'project/all.txt']
   if(cmd==='pwd'&&s.cwd===HOME)f.pwd=true
   if(cmd==='cd'&&s.cwd.startsWith(h)&&!f.into)f.into=s.cwd
   if(s.cwd===HOME&&own(s.files,h+'script.sh')&&s.dirs.some(d=>parent(d)===HOME))f.touch=true
   if(cmd==='echo'&&data==='textik'&&!op.startsWith('>'))f.echo=true
   if(cmd==='echo'&&data==='textik'&&to===f.edited&&op==='>')f.first=true
   if(op==='>>'&&to===f.edited&&file==='textik'&&data)f.second=true
   if(cmd==='cat'&&data===file&&file&&lines(file).length===2&&!op.startsWith('>'))f.cat=true
   if(cmd==='wc'&&a.includes('-l')&&/^2( |$)/.test(data)&&(input===file||a.some(x=>p(x)===f.edited)))f.wc=true
   if(cmd==='cat'&&a.some(x=>p(x)===f.moved))f.shown=data
   if(cmd==='cat'&&!to&&data===Object.values(statsMap).join('\n')&&a.length===4)f.seenAll=true
   if(cmd==='ls'&&['LSCPU','FREE','DF'].every(n=>data.includes(n)))f.listed=true
   if(own(statsMap,cmd)&&to===h+({df:'DiskSpace',lscpu:'CPU',free:'RAM',swapon:'Swap'})[cmd])f[cmd]=true
   if(all&&lines(all).length===22&&(a.some(x=>p(x)===h+'project/all.txt')||input===all)){
    if(cmd==='head'&&data===lines(all).slice(0,10).join('\n'))f.head=true
    if(cmd==='tail'&&data===lines(all).slice(-5).join('\n'))f.tail=true
    if(cmd==='grep'&&data.startsWith('Hello\nHello')&&lines(data).every(v=>v==='Hello'))f.grep=true
   }
   if((cmd==='find'||cmd==='ls')&&data.includes('.hidden.txt'))f.find=true
   if(['cat','grep','head','tail'].includes(cmd)&&a.some(x=>p(x)===f.traced)&&data.includes('openat(AT_FDCWD, "/etc/os-release"'))f.viewed=true
 }
 function checks(s){
   const f=s.flags,g=n=>s.files[HOME+'/'+n],f1=s.files[f.edited],src=s.files[f.moved],test=g('test_script.sh'),m=statsMap
   switch(s.lab){
    case 1:return [f.pwd&&f.into,f.edited&&parent(f.edited)===f.into,f.echo&&f.first,f.second&&lines(f1).length===2&&lines(f1)[0]==='textik',f.cat&&f.wc]
    case 2:return [f.touch,f.moved&&f.into===parent(f.moved),f.edited===f.moved&&parseCompare(src),playable(s,f.moved)&&f.shown===src,f.tests&&f.tested===src&&Object.keys(f.tests).length===3]
    case 3:return [f.df&&f.lscpu,f.free&&f.swapon,f.seenAll,g('Stat')===Object.values(m).join('\n'),f.listed&&g('LSCPU')===m.lscpu&&g('FREE')===m.free&&g('DF')===m.df&&['CPU','RAM','DiskSpace'].every(x=>g(x)===undefined)]
    case 4:return [f.pwd&&f.into===HOME+'/project'&&g('project/file1.txt')!==undefined&&g('project/dir1/.hidden.txt')!==undefined,f.edited===HOME+'/project/file1.txt'&&f.copy&&['project/file1.txt','project/dir1/file2.txt'].every(n=>g(n)==='Hello, Linux!'),lines(g('project/all.txt')).length===22&&g('project/all.txt').startsWith('Hello, Linux!\nHello, Linux!\n'),f.head&&f.tail&&f.grep,f.find&&g('project/dir1/.hidden.txt')===listener]
    case 5:return [isTrace(test)&&f.edited===HOME+'/test_script.sh',playable(s,HOME+'/test_script.sh'),g('strace_output.txt')===trace&&f.traced===HOME+'/strace_output.txt',f.viewed,f.answer]
   }
 }
function renderLab(i){
  const [title,description,related,steps,why]=exercises[i]
  let s=readSaved(stateKey(i),null)
  if(!s||s.lab!==i+1||!Array.isArray(s.entries)||!s.flags||!s.files){
    s=fresh(0);Object.assign(s,{lab:i+1,cwd:HOME,dirs:['/','/home',HOME],files:{},entries:[]})
  }
  hub.innerHTML=`<div class="crumbRow">${link('linux',icon('left',16)+'База Linux','','textAction')}<span class="linuxOver">Работа 1.${i+1}</span></div>
   <h1>${title}</h1><p class="labDesc">${description}</p>
   <div class="labGrid"><section class="labSteps"><div class="lineHeading"><h2>План работы</h2><b id="taskCount"></b></div>
    <div id="labChecklist">${steps.map(([text,hint,sample],k)=>`<div class="stepItem"><i>${k+1}</i><div>${escape(text)}
    ${sample&&i===4?'<pre>'+escape(sample)+'</pre>':''}
    ${hint?`<details><summary>Подсказка</summary><small>Нажми на команду, чтобы вставить её в терминал.</small>${hint.split('\n').map(l=>`<button class="sampleCmd" data-lcmd="${escape(l)}">${escape(l)}</button>`).join('')}${sample&&i!==4?'<pre>'+escape(sample)+'</pre>':''}</details>`:''}</div></div>`).join('')}</div>
    <details class="rel"><summary>Что повторить</summary>${related.map(n=>link('unit/'+n,units[n-1].title,'next','textAction')).join('')}</details></section>
   <section class="workArea"><div class="darkShell"><div class="shellTop">${icon('lab',20)} Учебный терминал <span>Симулятор</span></div>
   <div id="labLog" role="log" aria-live="polite"></div><form id="labLine"><span id="labPwd"></span>
    <div><input id="labCmd" aria-label="Команда лабораторной" placeholder="Введи команду" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="500" enterkeyhint="go"><button class="primary" aria-label="Выполнить">${icon('back',20)}</button></div></form></div>
   <p class="notice">Команды выполняются только в браузере. Введи help для справки. Стрелки ↑ и ↓ листают историю.</p>
   ${i===4?'<form id="sysAnswer" class="smallForm"><input required aria-label="Имя вызова" placeholder="Имя вызова" autocomplete="off" autocapitalize="off"><button class="primary">Ответить</button></form>':''}
   <div class="workButtons"><button id="restartLab" class="textAction">${icon('rotate',16)} Заново</button><button id="checkLab" class="secondary">Проверить</button></div>
   <div id="labStatus" role="status"></div>
   </section></div>`
  const field=$('#labCmd'),log=$('#labLog'),status=$('#labStatus')
  let pos=s.history.length
  function redraw(check=false,message=''){
   const marks=checks(s),finished=marks.every(Boolean),n=marks.filter(Boolean).length
   $$('.stepItem').forEach((el,k)=>{el.classList.toggle('met',!!marks[k]);el.firstElementChild.innerHTML=marks[k]?icon('check',16):k+1})
   $('#taskCount').textContent=n+' / '+steps.length
   if(finished){done.add(i);save('linux.labs',[...done])}
   status.innerHTML=finished?`<div class="successNote"><b>Работа 1.${i+1} пройдена</b><p>${why}</p>${i<4?link('lab/'+(i+2),'Следующая работа','arrow','textAction'):link('linux','К базе Linux','arrow','textAction')}</div>`:message?escape(message):check?'Следующий шаг · '+escape(steps[marks.findIndex(v=>!v)][0]):''
   log.innerHTML=s.entries.length?s.entries.map(e=>`<div><span>${escape(e.p)} $</span> ${escape(e.cmd)}${e.out?'<br><b class="'+(e.error?'error':'')+'">'+escape(e.out)+'</b>':''}</div>`).join(''):'<span>Лабораторная 1.'+(i+1)+' · Bash</span>\nВыполняй команды по одной. В плане работы есть подсказки.'
   $('#labPwd').textContent='student@lab-01:'+prompt(s)+' $'
   log.scrollTop=log.scrollHeight
   save(stateKey(i),s)
  }
  function note(cmd,p,out,error=false){
    s.entries.push({cmd,p,out,error})
    s.entries=s.entries.slice(-32)
    pos=s.history.length;redraw()
  }
  function edit(name,line){
    const target=path(s,name)
    if(!dir(s,parent(target))||dir(s,target)||!target.startsWith(HOME+'/'))return note(line,prompt(s),'Проверь каталог файла внутри домашней папки.',true)
    const template=i===1?compare:i===4?script:i===3?'Hello, Linux!':''
    $('#modalTitle').textContent='Vim · '+name
    body.innerHTML=`<p>Учебный редактор. Нажми i или «Ввод», затем Esc и :wq для сохранения. На телефоне можно сразу нажать на текст и сохранить кнопкой.</p>
    <div class="vimTools"><button id="vimInsert" class="textAction">i · Ввод</button>${template?'<button class="textAction" id="sampleText">Вставить пример</button>':''}</div>
    <textarea id="vimBox" rows="10" maxlength="8000" spellcheck="false" aria-label="Текст файла" autocapitalize="off" autocorrect="off"></textarea>
    <span id="vimMode"></span><input id="vimAction" aria-label="Команда Vim" placeholder=":wq или :q!" autocapitalize="off" autocomplete="off">
    <div class="buttons"><button class="secondary" data-action="dismiss">Выйти · :q!</button><button id="vimSave" class="primary">Сохранить · :wq</button></div>`
    const box=$('#vimBox'),action=$('#vimAction')
    box.value=s.files[target]||''
    const saveEdit=()=>{
     try{write(s,target,box.value.replace(/\r/g,'').replace(/\n$/,''),false)}catch(err){$('#vimMode').textContent=err.message;return}
     s.flags.edited=target;modal.close();note(line,prompt(s),'Записан '+target);field.focus({preventScroll:true})
    }
    function normal(){action.value='';$('#vimMode').textContent='Обычный режим';action.focus()}
    box.onfocus=()=>{$('#vimMode').textContent='Ввод'}
    box.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();normal()}}
    action.onkeydown=e=>{
     if(e.key==='i'&&!action.value){e.preventDefault();box.focus()}
     if(e.key==='Enter'){e.preventDefault();if([':wq',':x'].includes(action.value))saveEdit();else if(action.value===':q!')modal.close();else $('#vimMode').textContent='Используй :wq или :q!'}
    }
    $('#vimSave').onclick=saveEdit;$('#vimInsert').onclick=()=>box.focus()
    if(template)$('#sampleText').onclick=()=>{box.value=template;box.focus()}
    modal.showModal();normal()
  }
  field.onkeydown=e=>{
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pos=Math.min(s.history.length,Math.max(0,pos+(e.key==='ArrowUp'?-1:1)));field.value=s.history[pos]||''}
    if(e.ctrlKey&&e.key==='l'){e.preventDefault();s.entries=[];redraw()}
  }
  $('#labLine').onsubmit=e=>{
   e.preventDefault();const raw=field.value.trim();if(!raw)return
   field.value=''
   const p=prompt(s)
   if(/^vi(m)?\s+/.test(raw)){
    const parts=parseSafe(raw)
    if(!parts)return note(raw,p,'Введи vim и имя одного файла.',true)
    s.history=[...s.history,raw].slice(-60);pos=s.history.length;return edit(parts[1],raw)
   }
   const r=run(s,raw)
   if(r.clear){s.entries=[];redraw()}else note(raw,p,r.out,r.error)
   field.focus({preventScroll:true})
  }
  function parseSafe(raw){try{const parts=parse(raw);return parts.length===1&&parts[0].parts.length===2?parts[0].parts:null}catch{return null}}
  $('#labChecklist').onclick=e=>{
    const button=e.target.closest('[data-lcmd]');if(!button)return
    field.value=button.dataset.lcmd;field.focus();field.scrollIntoView({block:'center'})
  }
  $('#checkLab').onclick=()=>redraw(true)
  $('#restartLab').onclick=()=>{if(confirm('Очистить файлы и команды только этой работы? Отметка о прохождении сохранится.')){save(stateKey(i),null);renderLab(i)}}
  if(i===4)$('#sysAnswer').onsubmit=e=>{
   e.preventDefault()
   if(!s.flags.viewed){redraw(false,'Сначала найди в трассе строку с /etc/os-release.');return}
   const ok=$('#sysAnswer input').value.trim().toLowerCase().replace(/\(\)$/,'')==='openat'
   if(ok)s.flags.answer=true
   redraw(false,ok?'Верно. Теперь закончи оставшиеся шаги.':'Смотри на имя перед открывающей скобкой в строке с /etc/os-release.')
  }
  redraw();return title
 }
 function tease(){
   return `<a class="linuxPromo" href="#linux">${tech(0,29)}<span><b>База Linux</b> ${count()} из 24 тем · ${done.size} из 5 лабораторных</span>${icon('next',20)}</a>`
 }
 const groups=[[0,7,'Первые команды и Bash'],[7,12,'Система и доступ'],[12,17,'Ресурсы и процессы'],[17,24,'Администрирование и диагностика']]
 let search=''
 function catalogue(){
  const next=units.findIndex((u,i)=>!passed(i))
  hub.innerHTML=`<div class="libraryTop"><div><h1>База Linux</h1><p>24 темы · 24 мини-задания · 5 лабораторных работ</p></div><div class="readCount">${icon('checkcircle',18)} Освоено ${count()} из 24</div></div>
    <div class="linuxStart">${link('unit/'+(next===-1?1:next+1),count()?'Продолжить изучение':'Начать с нуля')}${link('practice/'+(academy.start(0)+1),icon('lab',18)+'5 заданий курса','','secondary')}${link('theory/m1','Теория курса','next','textAction')}</div>
    <div class="cloudRow"><h2>Лабораторные работы</h2><span class="linuxOver">${done.size} / 5</span></div>
    <div class="miniLabs">${exercises.map(([name],i)=>`<a class="sheet" href="#lab/${i+1}"><span>${done.has(i)?icon('checkcircle',18):'1.'+(i+1)}</span>${name}${icon('next',18)}</a>`).join('')}</div>
    <div class="cloudRow"><h2>Теория и задания</h2></div>
    <div class="findBar"><label>${icon('search',19)}<input type="search" id="lookupLinux" autocomplete="off" aria-label="Поиск по базе Linux" placeholder="Тема или команда, например lsof" value="${escape(search)}"></label></div>
    <div id="readingList" class="linuxIndex"></div>`
  function fill(){
    const html=groups.map(([a,b,label])=>{
     const items=units.slice(a,b).map((u,k)=>{
      const i=k+a,hit=search.toLowerCase().trim().split(/\s+/).every(word=>[u.title,u.intro,u.detail,u.example,u.note,...u.task,...u.quiz].join(' ').toLowerCase().includes(word))
      return !hit?'':`<div class="chapterLine"><a href="#unit/${i+1}"><i class="${passed(i)?'read':''}">${passed(i)?icon('checkcircle',17):num(i)}</i>${u.title}${icon('next',16)}</a></div>`
     }).join('')
     return items?`<section class="chapterBlock"><div class="blockHeading"><h2>${label}</h2></div>${items}</section>`:''
    }).join('')
    $('#readingList').innerHTML=html||'<div class="emptyState">Совпадений нет. Попробуй другое слово.</div>'
  }
  $('#lookupLinux').oninput=e=>{search=e.target.value;fill()};fill()
  return 'База Linux'
 }
 function unit(i){
   const u=units[i],[q,correct,other,why]=u.quiz,[ask,ans,tip]=u.task
   const [start,end,section]=groups.find(([a,b])=>i>=a&&i<b)
   const right=Math.random()<.5?1:0
   const suggested=exercises.map((e,k)=>e[2].includes(i+1)?link('lab/'+(k+1),'1.'+(k+1)+' · '+e[0],'next','textAction'):'').join('')
   hub.innerHTML=`<div id="readerRoot"><div class="crumbRow">${link('linux',icon('left',16)+'К базе Linux','','textAction')}<span class="linuxOver">Тема ${i+1} из 24</span></div>
   <div class="readerCols"><article><h1>${u.title}</h1><p>${rich(u.intro)}</p><p>${rich(u.detail)}</p><h2>Пример</h2><pre><code>${escape(u.example)}</code></pre><p>${rich(u.note)}</p>
    <section id="quiz"><div class="quizLabel">${icon('light',18)} Самопроверка <span id="passed">${answered.has(i)?'Пройдено':''}</span></div>
    <h3>${escape(q)}</h3>${(right?[other,correct]:[correct,other]).map((v,n)=>`<button data-unitchoice="${n}"><i>${n?'Б':'А'}</i>${escape(v)}</button>`).join('')}<div role="status" id="explanation" hidden></div></section>
    <section class="sheet drill"><div class="quizLabel">${icon('lab',20)} Мини-задание <span id="drillPassed">${drills.has(i)?'Выполнено':''}</span></div>
    <h3>${escape(ask)}</h3><form id="drillForm" class="smallForm"><input aria-label="Ответ на мини-задание" required placeholder="Твой ответ" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off"><button class="primary">Проверить</button></form><div id="drillHint" role="status"></div>
    <details><summary>Разобрать ответ</summary><code>${escape(ans.split(';')[0])}</code> ${escape(tip)}</details></section>
    <h2>Видео и материалы</h2><div class="sources">${u.refs.map(([name,url])=>`<a target="_blank" rel="noopener noreferrer" href="${escape(url)}">${escape(name)} ↗</a>`).join('')}</div>
    ${suggested?'<h2>Практика по теме</h2><div class="sources">'+suggested+'</div>':''}
    <nav class="prevNext">${i?link('unit/'+i,icon('left',17)+'Назад','','textAction'):'<span></span>'}${i<23?link('unit/'+(i+2),'Следующая тема','arrow','textAction'):link('linux','К лабораторным','arrow','textAction')}</nav>
   </article><aside class="contents"><div class="blockHeading"><h2>${section}</h2></div>${units.slice(start,end).map((v,k)=>`<a href="#unit/${start+k+1}" ${start+k===i?'aria-current="page"':''}><i>${passed(start+k)?icon('checkcircle',16):num(start+k)}</i>${v.title}</a>`).join('')}</aside></div></div>`
   const update=()=>{if(passed(i))$('.contents [aria-current] i').innerHTML=icon('checkcircle',16)}
   $('#quiz').onclick=e=>{
    const b=e.target.closest('[data-unitchoice]');if(!b)return
    const ok=+b.dataset.unitchoice===right
    if(ok){answered.add(i);save('linux.answers',[...answered]);$('#passed').textContent='Пройдено';update()}
    $$('#quiz button').forEach(x=>x.className=x===b?(ok?'right':'miss'):'')
    $('#explanation').hidden=false;$('#explanation').textContent=(ok?'Верно. ':'Попробуй ещё раз. ')+why
   }
   $('#drillForm').onsubmit=e=>{
    e.preventDefault()
    const value=norm($('#drillForm input').value),ok=ans.split(';').some(a=>norm(a)===value)
    if(ok){drills.add(i);save('linux.drills',[...drills]);$('#drillPassed').textContent='Выполнено';update()}
    $('#drillHint').textContent=(ok?'Верно. ':'Проверь ответ. ')+tip
   }
   return u.title
 }
 function show(page,id){return page==='lab'&&exercises[id]?renderLab(id):page==='unit'&&units[id]?unit(id):catalogue()}
 return {show,tease,record,execute}
})()

;window.pulseLoaded++;

window.pulseFilesOK=window.pulseLoaded===31;
if(window.pulseFilesOK)window.pulseReady(function(){
 const css=document.createElement('style');css.textContent=window.pulseStyles;document.head.appendChild(css)
 const box=$('#q'),oldStyle=$('#mini')
 try{
  box.hidden=true;oldStyle.disabled=true;lab.hidden=false
$$('[data-i]').forEach(x=>x.innerHTML=icon(x.dataset.i))
$('#avatar').innerHTML=avatar
document.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const d=button.dataset
 if(d.action)handleAction(d.action)
 if(d.module!==undefined){
  const n=+d.module,open=!expanded.has(n)
  if(open)expanded.add(n);else expanded.delete(n)
  button.setAttribute('aria-expanded',open)
  $('#group'+n).hidden=!open
  if(open)$('#group'+n).scrollIntoView({block:'nearest'})
 }
 if(d.lesson!==undefined)academy.go('practice/'+(+d.lesson+1))
 if(d.step!==undefined)insert(lesson.answer.split('\n')[+d.step])
 if(d.example!==undefined)insert(reference[refGroup][+d.example][0])
 if(d.ref!==undefined)renderReference(+d.ref)
})
$('#mobileMenu').onclick=()=>menu(true)
$('#closeNav').onclick=$('#cover').onclick=()=>menu(false)
$('#task').onclick=()=>selectTab('task')
$('#theory').onclick=()=>selectTab('theory')
$('#tabs').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();selectTab(tab==='task'?'theory':'task');$('#'+tab).focus()}}
$('#line').onsubmit=e=>{e.preventDefault();execute()}
term.addEventListener('click',e=>{if(!e.target.closest('button,input')&&!window.getSelection().toString())focusInput()})
cmd.onkeydown=commandKey
$('#clear').onclick=clear
$('#check').onclick=check
$('#expand').onclick=()=>zoom(!document.body.classList.contains('expanded'))
$('#dismiss').onclick=()=>modal.close()
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open){
  if(document.body.classList.contains('expanded'))zoom(false)
  else if(document.body.classList.contains('menu-open'))menu(false)
  else if(showHints)hint(false)
 }
})
window.addEventListener('pagehide',keep)
if(document.fonts)document.fonts.ready.then(()=>{term.scrollTop=term.scrollHeight})
openLesson(current,false,true)
academy.init()
if(typeof ResizeObserver==='function'){
 let bannerWidth=0
 const observer=new ResizeObserver(([entry])=>{
   const w=entry.contentRect.width
   if(w!==bannerWidth){bannerWidth=w;draw($('#vista'),lesson.group)}
 })
 observer.observe($('#hero'))
}
if(!storage)toast('Сохранение недоступно. Используй обычное окно браузера.')

  window.scrollTo(0,0)
  
 }catch(e){css.remove();lab.hidden=true;oldStyle.disabled=false;box.hidden=false;throw e}
});
;window.pulseLoaded++;
