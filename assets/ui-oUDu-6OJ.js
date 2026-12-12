let s=!1;function l(){if(s)return;s=!0;const e=document.createElement("style");e.textContent=`
  .ui-caption{position:absolute;left:50%;bottom:calc(64px + var(--safe-bottom));transform:translate(-50%,8px);
    max-width:min(86vw,560px);text-align:center;font:400 15px/1.75 var(--serif);letter-spacing:.06em;color:var(--frost);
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
  `,document.head.appendChild(e)}function r(e,i,o){l();const t=document.createElement("div");return t.className=i,t.innerHTML=o,e.appendChild(t),t}function p(e,i,{duration:o=3.5,label:t=""}={}){const n=r(e,"ui-caption hide-in-immersive",(t?`<small>${t}</small>`:"")+i);return requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("on"))),new Promise(a=>{setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>{n.remove(),a()},900)},o*1e3)})}function m(e,i){const o=r(e,"ui-hint",i);return requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add("on"))),{set(t){o.textContent=t},hide(){o.classList.remove("on"),setTimeout(()=>o.remove(),500)}}}function u(e,{en:i,zh:o,sub:t=""},{duration:n=3.2}={}){const a=r(e,"ui-title",`<div class="en">${i}</div><div class="zh">${o}</div>${t?`<div class="sub">${t}</div>`:""}`);return requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add("on"))),new Promise(c=>{setTimeout(()=>{a.classList.remove("on"),setTimeout(()=>{a.remove(),c()},1600)},n*1e3)})}export{p as c,m as h,u as t};
