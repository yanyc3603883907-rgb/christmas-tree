let r=!1;function c(){if(r)return;r=!0;const e=document.createElement("style");e.textContent=`
  .ui-caption{position:absolute;left:50%;bottom:calc(64px + var(--safe-bottom));transform:translate(-50%,8px);
    max-width:min(calc(86 * var(--vw, 1vw)),560px);text-align:center;font:400 15px/1.75 var(--serif);letter-spacing:.06em;color:var(--frost);
    text-shadow:0 1px 12px rgba(0,0,0,.65);opacity:0;transition:opacity .9s var(--ease-out),transform .9s var(--ease-out);pointer-events:none}
  .ui-caption.on{opacity:1;transform:translate(-50%,0)}
  .ui-caption small{display:block;font:500 10px/1.6 var(--mono);letter-spacing:.28em;color:var(--frost-dim);margin-bottom:4px;text-transform:uppercase}
  .ui-hint{position:absolute;left:50%;top:calc(22px + var(--safe-top));transform:translateX(-50%);
    padding:7px 14px;border-radius:999px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
    border:.5px solid var(--glass-edge);font:500 12px/1.4 var(--sans);letter-spacing:.04em;color:var(--frost);
    opacity:0;transition:opacity .5s var(--ease-out);pointer-events:none;white-space:nowrap}
  .ui-hint.on{opacity:1}
  .ui-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;
    opacity:0;transition:opacity 1.6s var(--ease-out)}
  .ui-title.on{opacity:1}
  .ui-title .en{font:500 11px/1 var(--mono);letter-spacing:.42em;color:var(--frost-dim);margin-bottom:18px;padding-left:.42em}
  .ui-title .zh{font:400 30px/1.3 var(--serif);letter-spacing:.24em;color:var(--frost);padding-left:.24em}
  .ui-title .sub{margin-top:14px;font:400 13px/1.6 var(--serif);letter-spacing:.16em;color:var(--frost-dim)}
  `,document.head.appendChild(e)}function s(e,o,i){c();const t=document.createElement("div");return t.className=o,t.innerHTML=i,e.appendChild(t),t}function p(e,o,{duration:i=3.5,label:t=""}={}){const a=s(e,"ui-caption hide-in-immersive",(t?`<small>${t}</small>`:"")+o);return requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add("on"))),new Promise(n=>{setTimeout(()=>{a.classList.remove("on"),setTimeout(()=>{a.remove(),n()},900)},i*1e3)})}function m(e,{en:o,zh:i,sub:t=""},{duration:a=3.2}={}){const n=s(e,"ui-title",`<div class="en">${o}</div><div class="zh">${i}</div>${t?`<div class="sub">${t}</div>`:""}`);return requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("on"))),new Promise(l=>{setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>{n.remove(),l()},1600)},a*1e3)})}export{p as c,m as t};
