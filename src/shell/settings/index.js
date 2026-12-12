import { getSettings, setSetting, onSettings } from '../../core/settings.js';
import { fullscreenSupported, isFullscreen, enterFullscreen, exitFullscreen, setImmersive } from '../../core/fullscreen.js';
import './wall.css';

const levels = {auto:'自动',low:'低',mid:'中',high:'高'};
const sliders = {volume:'总音量',music:'音乐',sfx:'音效'};
const real = fullscreenSupported();
const switches = {screen:real?'全屏':'沉浸模式',gyro:'陀螺仪视角',haptics:'触感反馈',reducedMotion:'减弱动效',subtitles:'字幕'};

// core/store 没有重置接口。只改开篇标记并立即重新载入，保留纪念物、访问记录。
function replay() {
  const key = 'trees2026.progress.v1';
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    data.seenOpening = false;
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
  const url = new URL(location.href);
  for (const key of ['skip','tree','act']) url.searchParams.delete(key);
  location.replace(url.href);
}

export function createSettings(shell, renderer, close) {
  const wall = document.createElement('section');
  wall.className = 'sw-wall';
  wall.hidden = true;
  wall.setAttribute('role','dialog');
  wall.setAttribute('aria-modal','true');
  wall.setAttribute('aria-label','设置');
  wall.innerHTML = `
    <div class="sw-interior">
      <header><h2>设置</h2><small>2026.12.26</small></header>
      <div class="sw-scroll">
        <div class="sw-rows">
          <div class="sw-row">画质<div class="sw-level">
            ${Object.entries(levels).map(([key,label])=>`<button data-tier="${key}">${label}</button>`).join('')}
          </div><p class="sw-gpu"></p></div>
          ${Object.entries(sliders).map(([key,label])=>`<label class="sw-row">${label}<span class="sw-track"><input type="range" aria-label="${label}" data-volume="${key}" min="0" max="100"><output aria-hidden="true"></output></span></label>`).join('')}
          ${Object.entries(switches).map(([key,label])=>`<div class="sw-row">${label}
            <button aria-label="${label}" role="switch" data-toggle="${key}"><span aria-hidden="true"></span></button>
            ${key==='screen'&&!real?'<p>iPhone 上可用 Safari 的『添加到主屏幕』获得全屏</p>':''}
            ${key==='gyro'||key==='screen'?'<p role="status"></p>':''}
          </div>`).join('')}
          <button class="sw-row sw-replay">重看开篇</button>
          <div class="sw-about">关于<p>六棵树。写给 2026 年圣诞节后第二日。</p><p>致谢与素材许可 · 整理中</p></div>
        </div>
      </div>
      <i class="sw-index" aria-hidden="true"></i>
      <button class="sw-close" aria-label="关闭设置"></button>
    </div>`;
  shell.appendChild(wall);
  const interior = wall.firstElementChild;
  const scroll = wall.querySelector('.sw-scroll');
  const marker = wall.querySelector('.sw-index');
  function track() {
    const h = scroll.clientHeight;
    const full = scroll.scrollHeight;
    marker.hidden = !h || h >= full;
    if (marker.hidden) return;
    const usable = h - 32;
    marker.style.height = usable*h/full+'px';
    marker.style.transform = 'translateY('+(scroll.offsetTop+14+usable*scroll.scrollTop/full)+'px)';
  }
  scroll.addEventListener('scroll',track,{passive:true});
  const observer = window.ResizeObserver ? new ResizeObserver(track) : null;
  observer?.observe(scroll);
  observer?.observe(scroll.firstElementChild);
  const exit = wall.querySelector('.sw-close');
  const toggles = wall.querySelectorAll('[data-toggle]');
  const volumes = wall.querySelectorAll('input');
  const tiers = wall.querySelectorAll('[data-tier]');
  const gpu = renderer.gpu || 'GPU 未知';
  const gpuLabel = wall.querySelector('.sw-gpu');
  gpuLabel.title = gpu;
  gpuLabel.textContent = '检测到 ' + levels[renderer.detectedTier] + ' 档　' + gpu
    .replace(/^.*SwiftShader Device \(([^)]+)\).*$/,'SwiftShader ($1)')
    .replace(/^ANGLE \([^,]+, /,'').replace(/, (D3D\d+|OpenGL|Vulkan).*\)$/,'')
    .replace(/ Direct3D.*$/, '').replace(/ \(0x[a-f\d]+\)/ig,'');
  exit.onclick = close;
  wall.querySelector('.sw-replay').onclick = replay;

  function sync() {
    const state = getSettings();
    const screen = real ? isFullscreen() : document.body.classList.contains('immersive');
    for (const el of tiers) el.setAttribute('aria-pressed',el.dataset.tier === state.quality);
    for (const el of volumes) {
      el.value = Math.round(state[el.dataset.volume]*100);
      el.nextElementSibling.textContent = el.value;
      el.setAttribute('aria-valuetext',el.value+'%');
      el.style.setProperty('--filled', el.value + '%');
    }
    for (const el of toggles) {
      const key = el.dataset.toggle;
      const enabled = key==='screen'?screen:state[key];
      el.setAttribute('aria-checked',enabled);
      el.firstChild.textContent = enabled ? '开' : '关';
    }
  }
  for (const el of tiers) el.onclick = () => setSetting('quality',el.dataset.tier);
  for (const el of volumes) el.oninput = () => setSetting(el.dataset.volume,Number(el.value)/100);
  for (const el of toggles) el.onclick = async () => {
    const key = el.dataset.toggle;
    const on = el.getAttribute('aria-checked')!=='true';
    const message = el.parentNode.querySelector('[role=status]');
    if (message) message.textContent = '';
    if (key==='screen') {
      if (!real) setImmersive(on);
      else if (!on) await exitFullscreen();
      else if (!await enterFullscreen()) message.textContent = '当前浏览器未允许全屏';
      sync();
      return;
    }
    if (key==='gyro' && on && window.DeviceOrientationEvent?.requestPermission) {
      try {
        if (await window.DeviceOrientationEvent.requestPermission()!=='granted') {
          message.textContent = '未获准使用陀螺仪';
          return;
        }
      } catch { message.textContent = '无法请求陀螺仪权限'; return; }
    }
    setSetting(key,on);
  };
  // 列表保留原生惯性滚动。指针被浏览器接管后仍可用 touchend 判断斜甩。
  let start;
  function begin(e) {
    if (e.touches?.length>1) { start=null; return; }
    const p = e.touches?.[0] || e;
    start = e.target.closest('input,button') ? null : [p.clientX,p.clientY,e.timeStamp];
  }
  function end(e) {
    if (!start) return;
    const [x,y,t] = start;
    start = null;
    const p = e.changedTouches?.[0] || e;
    const dx = p.clientX-x, dy = p.clientY-y;
    // 长距离斜拉也能收回。慢速滚动列表时须更接近对角线，避免误关。
    const quick = e.timeStamp-t<550 && dx>53 && dy>43 && dx>dy*.65 && dy>dx*.4;
    const deliberate = dx>100 && dy>72 && dx>dy*.85 && dy>dx*.62;
    if (quick || deliberate) close();
  }
  wall.addEventListener('touchstart', begin,{passive:true});
  wall.addEventListener('touchend', end,{passive:true});
  wall.ontouchcancel = () => { start=null; };
  wall.onpointerdown = e => { if(e.pointerType!=='touch') begin(e); };
  wall.onpointerup = e => { if(e.pointerType!=='touch') end(e); };
  const unsubscribe = onSettings(sync);
  document.addEventListener('fullscreenchange',sync);
  document.addEventListener('webkitfullscreenchange',sync);
  return {
    wall, interior, exit,
    prepare() { sync(); scroll.scrollTop=0; track(); exit.focus({preventScroll:true}); },
    dispose() {
      observer?.disconnect();
      unsubscribe();
      document.removeEventListener('fullscreenchange',sync);
      document.removeEventListener('webkitfullscreenchange',sync);
      wall.remove();
    }
  };
}
