import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
// 二维码用本地 npm 包打包进单文件，禁止 CDN
import qrcode from 'qrcode-generator';

window.__wishThreeLoaded = true;
if (window.__wishClearWatchdogError) window.__wishClearWatchdogError('not-started');
if (window.__wishHud) {
  window.__wishHud('three loaded r' + THREE.REVISION);
}

/* ============================================================
 * CONFIG
 * 所有可调参数集中在这里。后续步骤只往对应分组里加键，
 * 不要把参数散落到各模块中。
 * ============================================================ */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const CONFIG = {
  // 部署后的 https 网址，例如 'https://example.net/path/'
  // 生成礼物链接时的 base 优先级最高；留空则回退到当前 http(s) 页面地址。
  SHARE_BASE_URL: 'https://yanyc3603883907-rgb.github.io/christmas-tree/',
  scene: {
    background: 0x05030a,
    dprMax: 2,
    fov: 55,
    cameraLift: 1.8,
    cameraDistance: 13.72,
    targetY: 4.4,
    minPolarAngle: 0.6,
    maxPolarAngle: 1.6,
    rotateSpeed: 0.6,
    dampingFactor: 0.055
  },

  tree: {
    height: 6.8,
    // 底部收窄约 20%，让锥形轮廓更清楚
    baseRadius: 2.0,
    // 启动时只按设备选一次，运行中不再改变；数量在上一版基础上 +50%
    particleCountMobile: 12000,
    particleCountDesktop: 30000,
    // 非均匀采样指数：< 1 时越靠近底部越密，顶部更疏
    densifyExponent: 0.55,
    // 半径只在锥体靠外层填充（0 = 实心到轴心）；内发光核心另算
    radialInner: 0.58,
    verticalJitterRatio: 0.024,
    goldRatio: 0.1,
    goldSizeBoost: 1.2,
    selfRotationSpeed: 0.07,
    pointSize: 3.2,
    attenuation: 11.0,
    alpha: 0.78,
    sizeMin: 0.55,
    sizeMax: 1.05,
    // 粒子大小随所在高度的锥体半径缩放，顶部更小
    topSizeScale: 0.32,
    bottomSizeScale: 1.0,
    colorGain: 0.92,
    twinkleAmount: 0.22,
    twinkleSpeed: 1.15,
    // 3~4 条螺旋带：带上更密更亮、稍粗，带间稀疏形成对比
    bandCount: 4,
    bandWidth: 0.32,
    bandTwist: 7.4,
    bandDensity: 0.76,
    bandBrightness: 1.28,
    interBandBrightness: 0.48,
    // 外缘发散减半，避免把锥形轮廓糊掉
    flareRatio: 0.05,
    flareAmount: 0.12,
    // 壳体内部比边缘稍亮，但保持克制以免过曝
    innerBrightness: 1.1,
    edgeBrightness: 0.78,
    // 中心轴附近一层密集小粒子，做从内往外亮的核心
    innerCoreCountMobile: 2400,
    innerCoreCountDesktop: 6000,
    innerCoreRadiusScale: 0.22,
    innerCoreSizeScale: 0.42,
    innerCoreBrightness: 1.18,
    innerCoreGoldRatio: 0.04
  },

  colors: {
    treeTop: 0xffe8f2,
    treeMid: 0xff8fb5,
    treeBottom: 0xc31b5b,
    gold: 0xffd27d,
    stars: [0xcfd8ff, 0xffd9ea, 0xffe6b0]
  },

  stars: {
    count: 240,
    radiusMin: 24,
    radiusMax: 56,
    pointSize: 1.9,
    attenuation: 22.0,
    alpha: 0.34,
    twinkleAmount: 0.35,
    twinkleSpeed: 0.55
  },

  // —— 第 2 步：Bloom / Heart / Rings / Snow ——
  bloom: {
    strengthDesktop: 1.0,
    radiusDesktop: 0.5,
    thresholdDesktop: 0.2,
    strengthMobile: 0.85,
    radiusMobile: 0.4,
    thresholdMobile: 0.24
  },

  heart: {
    // 再缩到上一版的 75%（0.0665 * 0.75），参数方程原始坐标约 ±16
    scale: 0.0499,
    // 树顶之上再抬高多少
    yOffset: 1.05,
    // 体积变小后加密内部填充，整体仍比树稍亮
    particleCountMobile: 1600,
    particleCountDesktop: 3200,
    // 心跳：约 1.2s 一个周期，1.0 → 1.08 → 1.0（平滑曲线）
    beatPeriod: 1.2,
    beatMin: 1.0,
    beatMax: 1.08,
    pointSize: 2.3,
    attenuation: 11.0,
    alpha: 0.85,
    colorGain: 1.08,
    outlineAlphaBoost: 1.18,
    sizeMin: 0.55,
    sizeMax: 1.05,
    outlineSizeBoost: 1.25,
    twinkleAmount: 0.14,
    twinkleSpeed: 1.5,
    // 主色玫红 → 粉红，少量白色高光
    colors: [0xc31b5b, 0xff5e90, 0xff9fb8],
    highlight: 0xfff4f8,
    highlightRatio: 0.1,
    // 外轮廓更亮的一圈；降低轮廓占比，把粒子留给更密的内部填充
    outlineRatio: 0.22,
    outlineSamples: 360,
    outlineJitter: 0.02,
    // 原始坐标下的 z 向厚度，给爱心一点体积
    flatness: 2.0,
    // 第 3 步：愿望灯命中时叠加的“大跳”，快速起跳后指数回落
    jumpPeak: 1.2,
    jumpAttack: 0.1,
    jumpDecay: 5.2,
    jumpDuration: 0.7
  },

  rings: {
    count: 3,
    // 半径均略大于收窄后的树底 2.0，保持空隙以免和树混在一起
    radii: [2.45, 2.7, 2.95],
    y: [0.18, 0.34, 0.5],
    // 每圈不同的小倾斜，形成错落的光带
    tiltX: [0.1, -0.14, 0.06],
    tiltZ: [0.05, 0.09, -0.12],
    particleCountMobile: 240,
    particleCountDesktop: 460,
    // 每圈绕 Y 轴以不同速度、不同方向旋转
    spinSpeed: [0.22, -0.17, 0.13],
    // 径向与高度抖动，避免看起来像实心盘
    radiusJitter: 0.045,
    yJitter: 0.05,
    pointSize: 1.9,
    attenuation: 12.0,
    alpha: 0.42,
    sizeMin: 0.6,
    sizeMax: 1.15,
    twinkleAmount: 0.45,
    twinkleSpeed: 0.9,
    color: 0xffd27d,
    colorAlt: 0xffe9b8
  },

  snow: {
    countMobile: 500,
    countDesktop: 1000,
    radius: 15,
    heightMin: -2.5,
    heightMax: 15,
    fallSpeedMin: 0.25,
    fallSpeedMax: 0.75,
    swayAmplitudeMin: 0.15,
    swayAmplitudeMax: 0.7,
    swaySpeedMin: 0.25,
    swaySpeedMax: 0.7,
    pointSize: 1.6,
    attenuation: 16.0,
    alpha: 0.34,
    color: 0xf4f7ff
  },

  // —— 第 3 步：Wish / Wish Lamps / UI ——
  wish: {
    // localStorage
    storageKey: 'wish-tree.wishes.v1',
    maxChars: 30,

    // —— 霞鹜文楷：CDN 按 unicode-range 分片，采样前必须等字体就绪 ——
    fontPx: 128,
    fontWeight: '400',
    fontFamily: '"LXGW WenKai"',
    fontFallback: '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", serif',
    fontLoadSpec: '40px "LXGW WenKai"',
    fontLoadTimeout: 1500,
    fontCdnFallback: 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css',
    letterSpacingEm: 0.06,
    minSamplePoints: 50,
    sampleStep: 1,
    sampleAlpha: 24,
    sampleJitterPx: 0.35,
    glowDilatePx: 2,

    // 更小更密，保证楷体笔画可读
    particleMin: 1600,
    particleMax: 3600,
    particlePerChar: 420,
    textCoreColor: 0xfff2f6,
    textEdgeColor: 0xff9fb8,
    textGlowColor: 0xffc1d4,
    textColorGain: 0.72,
    textGlowGain: 0.28,
    textSizeMin: 0.28,
    textSizeMax: 0.46,
    textGlowSize: 0.7,
    textPointSize: 0.72,
    textAttenuation: 7.2,
    textAlpha: 0.82,
    textTwinkleAmount: 0.18,
    textTwinkleSpeed: 0.7,
    textCameraDepth: 2.4,
    textScreenPxDesktop: 54,
    textScreenPxMobile: 44,
    textWidthFrac: 0.92,

    // —— HTML 逐字浮现 + 停留 + 碎成光后收拢 ——
    charStagger: 0.12,
    charFadeTime: 0.36,
    charRisePx: 12,
    textHold: 1.8,
    htmlFadeTime: 0.32,
    overlayTopMin: 0.15,
    overlayTopMax: 0.25,
    overlayMaxWidthFrac: 0.92,
    shatterTime: 0.35,
    shatterPx: 18,
    gatherTime: 0.6,
    clusterRadius: 0.08,
    clusterMinScale: 0.35,
    clusterSpread: 0.85,
    clusterOffsetJitter: 0.4,

    // —— 绕树螺旋飞行：1.5 圈、2 秒，逐渐收窄钻进锥体内侧 ——
    flyTime: 2.0,
    spiralTurns: 1.5,
    spiralMaxRadius: 3.35,
    approachTime: 0.22,
    // 落点：锥体表面内侧，高度为树高的 20%~80%
    lampHeightMin: 0.2,
    lampHeightMax: 0.8,
    lampInnerMin: 0.78,
    lampInnerMax: 0.9,
    lampYJitter: 0.08,
    storedRadiusScale: 1.25,

    // —— 短命拖尾粒子池 ——
    trailMax: 1400,
    trailPointSize: 1.35,
    trailAttenuation: 6.0,
    trailAlpha: 0.78,
    trailPerSecond: 420,
    trailLifeMin: 0.4,
    trailLifeMax: 0.85,
    trailSizeMin: 0.4,
    trailSizeMax: 0.95,
    trailSpread: 0.1,
    trailColors: [0xffd3e0, 0xffb7c8, 0xffe0c0, 0xffc07a],
    trailDrag: 1.8,
    trailDriftSpeed: 0.18,
    impactRingCount: 96,
    impactSparkCount: 48,
    impactRingSpeed: 2.6,
    impactSparkSpeedMin: 0.7,
    impactSparkSpeedMax: 2.0,
    impactJitter: 0.06,

    // —— 愿望灯：比普通树粒子大 3~4 倍，柔和光晕 + 缓慢呼吸 ——
    lampColors: [0xff8a3d, 0xffc45a, 0xff6b5c, 0xffd89a, 0xff9f68],
    lampColorGain: 1.08,
    lampPointSize: 13.6,
    lampAttenuation: 11.0,
    lampAlpha: 0.92,
    lampSizeMin: 1.15,
    lampSizeMax: 1.45,
    lampTwinkleAmount: 0.2,
    lampTwinkleSpeed: 0.32,
    lampHaloPointSize: 36.0,
    lampHaloAlpha: 0.2,
    raycasterThreshold: 0.32,

    // —— 树亮度：灯越多基础越亮 + 命中时 0.5s 变亮再恢复 ——
    treeBoostPerLamp: 0.045,
    treeBoostMax: 0.5,
    pulseAmount: 0.48,
    pulseDuration: 0.5
  },

  // —— 第 7 步：长按蓄力 / 树顶烟花 ——
  charge: {
    // 达到该时长才算长按；短于它松开绝不放烟花，短点愿望灯仍走原来的 550ms 判定
    holdMs: 420,
    // 蓄力满格时长：光点亮度 / 聚拢程度随按住时间增长到这里封顶
    fullChargeMs: 1500,
    // 蓄力光点在世界坐标里的聚拢半径（起 → 满）
    radiusStart: 0.95,
    radiusEnd: 0.16,
    swirlSpeed: 2.6,
    // 蓄力平面：平行于相机、过树高的这个比例处
    planeHeightRatio: 0.72,
    pointSize: 2.7,
    attenuation: 9.0,
    alpha: 0.62,
    sizeMin: 0.45,
    sizeMax: 1.25,
    countMobile: 48,
    countDesktop: 84,
    brightnessMin: 0.55,
    brightnessMax: 1.65,
    colors: [0xffe6a8, 0xfff1dc, 0xffc8da, 0xffd27d]
  },
  firework: {
    // 同一个粒子池循环使用，不随每次释放新建几何体
    poolMobile: 1000,
    poolDesktop: 1800,
    particlesMobile: 190,
    particlesDesktop: 340,
    // 释放点：树锥顶略向下，落在爱心下方而不是爱心正中心
    tipOffset: 0.18,
    lifeMin: 1.15,
    lifeMax: 1.85,
    speedMin: 3.1,
    speedMax: 5.4,
    gravity: 2.8,
    drag: 1.25,
    // 略带光感的小点，独立 overlay 层渲染，不经过全场景 Bloom
    pointSize: 2.5,
    attenuation: 9.5,
    alpha: 0.9,
    sizeMin: 0.42,
    sizeMax: 1.12,
    colorGain: 0.9,
    ringRatio: 0.32,
    // 偏金 / 粉白，刻意与愿望灯的橙红分开
    colors: [0xffe6a8, 0xfff4dd, 0xffc9dc, 0xff9fc4, 0xffd27d, 0xfff0c0],
    coreColor: 0xfff7ea
  },
  mic: {
    fftSize: 1024,
    // 时域 RMS 阈值：安静房间约 0.005~0.02，对着麦吹气通常 >0.1
    threshold: 0.055,
    // 连续超过阈值多久视为一次吹气
    holdTime: 0.3,
    // RMS 归一化到 0~1 的参考值
    levelRef: 0.24,
    levelAttack: 9.0,
    levelRelease: 3.0,
    // 雪被吹向一侧的水平风（世界单位），吹停后衰减回 0。
    // 明显加大：雪花大幅横向飘，但仍会随风力衰减回到原位。
    snowWindMax: 8.5,
    snowWindAttack: 6.0,
    snowWindDecay: 0.8,
    // 树上粒子沿水平向外荡开再弹回的弹簧参数。
    // 更大力 + 更轻阻尼：明显向外荡开，回弹余韵约 1.5 秒。
    treePush: 36.0,
    treeSpring: 26.0,
    treeDamping: 4.6,
    treeHeightInfluence: 0.75,
    treeSettleTime: 2.0,
    // 长按按钮模拟吹气：一次中等偏强的默认强度与持续时间
    simLevel: 0.85,
    simDurationMs: 1800
  },
  motion: {
    // 倾斜视差：角度差 → 世界偏移，限幅后平滑跟随
    tiltGainX: 0.022,
    tiltGainY: 0.012,
    parallaxMaxX: 0.34,
    parallaxMaxY: 0.22,
    parallaxSmooth: 4.5,
    // 摇一摇：加速度突变阈值（m/s²）、冷却、雪球上扬速度与回落重力
    shakeThreshold: 16.0,
    shakeCooldown: 2.6,
    shakeGravity: 8.0,
    // 满屏雪花扬起：几乎所有雪都获得明显的向上速度，再在重力下落下
    shakeLiftMin: 8.0,
    shakeLiftMax: 14.0,
    // 点击后多久没有任何体感样本就提示“需要手机上的体感”
    noSensorHintMs: 1500
  },
  gift: {
    maxNameChars: 12,
    maxMessageChars: 40,
    maxSignatureChars: 12,
    // 树从底部到顶部逐层点亮
    revealTime: 2.5,
    heartRevealTime: 0.5,
    introFadeMs: 380,
    // 从树底向上扫过的光环
    sweepParticlesMobile: 180,
    sweepParticlesDesktop: 320,
    sweepRadiusExtra: 0.35,
    sweepColor: 0xffd9a0,
    sweepColorAlt: 0xffb0c8,
    // 点亮开始 5 秒后出现“我也要种一棵”
    plantDelayMs: 5000,
    // 预览播完文字后停留一下再回到发送方界面
    previewHoldMs: 1400,
    // 祝福粒子：淡入 → 停留（清晰可读）→ 缓慢淡出
    textFadeIn: 0.9,
    textHold: 3.2,
    textFadeOut: 1.6,
    textRiseSpeed: 0.07,
    blessingDelay: 0.15,
    // 开场时星尘 / 雪保留的极弱亮度
    starDim: 0.1,
    snowDim: 0.12
  },
  ui: {
    keyboardBottomGap: 10,
    hudBottomGap: 90,
    resultHoldMs: 3000,
    resultFadeMs: 420,
    toastMs: 3000,
    // 长按传感器按钮多久触发一次模拟（不申请真实权限）
    simHoldMs: 1000,
    tapMaxMovePx: 8,
    tapMaxDurationMs: 550,
    // 键盘弹起时给输入栏留出的可见区高度，相机按这个区域重新构图
    keyboardUiReserve: 78,
    keyboardOpenThreshold: 48,
    keyboardRestoreTime: 0.5,
    sendWaitMaxMs: 700
  }
};

/* ============================================================
 * 基础工具
 * ============================================================ */
function getDpr() {
  return Math.min(window.devicePixelRatio || 1, CONFIG.scene.dprMax);
}

function isMobileDevice() {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch = navigator.maxTouchPoints > 0;
  const shortSide = Math.min(window.innerWidth, window.innerHeight);
  return coarse || (touch && shortSide < 768);
}

const palette = {
  top: new THREE.Color(CONFIG.colors.treeTop),
  mid: new THREE.Color(CONFIG.colors.treeMid),
  bottom: new THREE.Color(CONFIG.colors.treeBottom),
  gold: new THREE.Color(CONFIG.colors.gold)
};

/* ============================================================
 * SCENE
 * renderer / camera / controls / 渲染循环 / resize / 可见性暂停
 * ============================================================ */
const canvas = document.getElementById('scene');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance'
});
renderer.debug.checkShaderErrors = true;
renderer.setPixelRatio(getDpr());
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(CONFIG.scene.background, 1);
if (!renderer.getContext()) {
  throw new Error('WebGL 不可用');
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(CONFIG.scene.background);

const camera = new THREE.PerspectiveCamera(
  CONFIG.scene.fov,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.set(
  0,
  CONFIG.scene.targetY + CONFIG.scene.cameraLift,
  CONFIG.scene.cameraDistance
);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, CONFIG.scene.targetY, 0);
controls.enablePan = false;
controls.enableZoom = false;
controls.enableDamping = true;
controls.dampingFactor = CONFIG.scene.dampingFactor;
controls.rotateSpeed = CONFIG.scene.rotateSpeed;
controls.minPolarAngle = CONFIG.scene.minPolarAngle;
controls.maxPolarAngle = CONFIG.scene.maxPolarAngle;
controls.update();
camera.lookAt(controls.target);

const clock = new THREE.Clock();
let running = false;
let rafId = 0;

// 3D 始终使用 window（layout viewport）尺寸；键盘弹起时故意不缩画面
let sceneWidth = window.innerWidth;
let sceneHeight = window.innerHeight;

/* ============================================================
 * 粒子材质
 * 自定义 ShaderMaterial：圆形软边、逐粒子相位闪烁、透视尺寸衰减
 * ============================================================ */
const glowMaterials = [];

function createGlowMaterial({ size, alpha, attenuation, twinkleAmount, twinkleSpeed, blending }) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: size },
      uAlpha: { value: alpha },
      uDpr: { value: renderer.getPixelRatio() },
      uAttenuation: { value: attenuation },
      uTwinkleAmount: { value: twinkleAmount },
      uTwinkleSpeed: { value: twinkleSpeed },
      // 第 3 步：整体亮度倍数。默认 1，只让树在许愿时脉冲/随灯数加亮。
      uBrightness: { value: 1.0 },
      // 第 6 步：礼物开场的自下而上点亮阈值（世界 Y）。
      // 默认 1000：远高于场景高度，普通模式下所有材质完全不受影响。
      uRevealY: { value: 1000.0 }
    },
    vertexShader: `
      attribute vec3 color;
      attribute float aSize;
      attribute float aPhase;

      uniform float uTime;
      uniform float uSize;
      uniform float uDpr;
      uniform float uAttenuation;
      uniform float uTwinkleAmount;
      uniform float uTwinkleSpeed;
      uniform float uRevealY;

      varying vec3 vColor;
      varying float vTwinkle;
      varying float vReveal;

      void main() {
        vColor = color;

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

        float wave = 0.5 + 0.5 * sin(uTime * uTwinkleSpeed + aPhase);
        vTwinkle = 1.0 - uTwinkleAmount + uTwinkleAmount * wave;

        // 世界 Y 低于阈值可见；软边让点亮前沿有一点柔和过渡
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vReveal = 1.0 - smoothstep(uRevealY - 0.45, uRevealY, worldPosition.y);

        gl_PointSize = uSize * aSize * uDpr * (uAttenuation / max(-mvPosition.z, 0.1));
        gl_PointSize = clamp(gl_PointSize, 1.0, 36.0);

        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uAlpha;
      uniform float uBrightness;

      varying vec3 vColor;
      varying float vTwinkle;
      varying float vReveal;

      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        float d = length(p);
        float soft = smoothstep(0.5, 0.05, d);
        float alpha = pow(soft, 1.7) * uAlpha * (0.75 + 0.25 * vTwinkle) * vReveal;

        if (alpha < 0.004) discard;

        vec3 col = vColor * (0.85 + 0.6 * vTwinkle) * uBrightness *
          (0.55 + 0.45 * vReveal);
        gl_FragColor = vec4(col, alpha);

        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: blending == null ? THREE.AdditiveBlending : blending
  });

  glowMaterials.push(material);
  return material;
}

/* ============================================================
 * TREE
 * 黄金角螺旋 + 随机扰动的粒子圆锥，放在会缓慢自转的 treeGroup 里。
 * 用户拖动控制相机，两者互不干扰。
 * ============================================================ */
const treeGroup = new THREE.Group();
scene.add(treeGroup);

// 第 3 步：保存树材质 / Points 引用，用于亮度脉冲与基础加亮
let treeMaterial = null;
let treePoints = null;

// 第 4 步：吹气时树的水平弹簧位移。静止坐标单独保存，每帧写回 position。
const treeBlow = {
  rest: null,
  offsetX: null,
  offsetZ: null,
  velX: null,
  velZ: null,
  count: 0,
  settleUntil: 0,
  settled: true
};

function createTree() {
  const count = isMobileDevice()
    ? CONFIG.tree.particleCountMobile
    : CONFIG.tree.particleCountDesktop;
  const coreCount = isMobileDevice()
    ? CONFIG.tree.innerCoreCountMobile
    : CONFIG.tree.innerCoreCountDesktop;
  const total = count + coreCount;

  const positions = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);
  const sizes = new Float32Array(total);
  const phases = new Float32Array(total);

  const tmpColor = new THREE.Color();
  const height = CONFIG.tree.height;
  const baseRadius = CONFIG.tree.baseRadius;
  const bandCount = CONFIG.tree.bandCount;
  const twoPi = Math.PI * 2;

  for (let i = 0; i < count; i++) {
    // u: 0→1（顶→底），指数小于 1 让底部更密、顶部更疏
    const u = (i + 0.5) / count;
    const t = Math.pow(u, CONFIG.tree.densifyExponent);

    const onBand = Math.random() < CONFIG.tree.bandDensity;
    let theta;
    if (onBand) {
      const band = Math.floor(Math.random() * bandCount);
      theta = (band / bandCount) * twoPi
        + t * CONFIG.tree.bandTwist
        + (Math.random() - 0.5) * CONFIG.tree.bandWidth;
    } else {
      // 落在带间：随机角度，并略微避开螺旋带中心
      theta = Math.random() * twoPi;
      const phase = (theta - t * CONFIG.tree.bandTwist) / twoPi;
      const nearest = Math.round(phase * bandCount) / bandCount;
      const offset = (phase - nearest) * twoPi;
      if (Math.abs(offset) < CONFIG.tree.bandWidth * 0.85) {
        theta += Math.sign(offset || 1) * CONFIG.tree.bandWidth;
      }
    }

    const radial = CONFIG.tree.radialInner +
      (1 - CONFIG.tree.radialInner) * Math.sqrt(Math.random());
    let radius = baseRadius * t * radial;

    // 外缘少量粒子向外轻微发散
    if (radial >= 1 - CONFIG.tree.flareRatio) {
      radius *= 1 + CONFIG.tree.flareAmount * Math.random();
    }

    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    const y = height * (1 - t) +
      (Math.random() - 0.5) * height * CONFIG.tree.verticalJitterRatio;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // 顶粉白 → 中粉 → 底玫红，保留一点逐粒子色差
    const ct = THREE.MathUtils.clamp(
      t + (Math.random() - 0.5) * 0.08,
      0,
      1
    );
    if (ct < 0.55) {
      tmpColor.copy(palette.top).lerp(palette.mid, ct / 0.55);
    } else {
      tmpColor.copy(palette.mid).lerp(palette.bottom, (ct - 0.55) / 0.45);
    }

    const isGold = Math.random() < CONFIG.tree.goldRatio;
    if (isGold) tmpColor.copy(palette.gold);

    const radialSpan = 1 - CONFIG.tree.radialInner;
    const innerMix = radialSpan > 0
      ? 1 - (radial - CONFIG.tree.radialInner) / radialSpan
      : 0;
    const radialGain = THREE.MathUtils.lerp(
      CONFIG.tree.edgeBrightness,
      CONFIG.tree.innerBrightness,
      innerMix
    );
    const bandGain = onBand
      ? CONFIG.tree.bandBrightness
      : CONFIG.tree.interBandBrightness;
    const gain = CONFIG.tree.colorGain * radialGain * bandGain;
    tmpColor.multiplyScalar(gain);

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;

    const baseSize = CONFIG.tree.sizeMin +
      Math.random() * (CONFIG.tree.sizeMax - CONFIG.tree.sizeMin);
    const sizeByRadius = CONFIG.tree.topSizeScale +
      (CONFIG.tree.bottomSizeScale - CONFIG.tree.topSizeScale) * t;
    const bandSize = onBand ? 1.04 : 0.82;
    sizes[i] = baseSize * sizeByRadius * bandSize *
      (isGold ? CONFIG.tree.goldSizeBoost : 1);
    phases[i] = Math.random() * Math.PI * 2;
  }

  // 中心轴附近再铺一层更密、更小的粒子，让树从内部亮起来
  for (let i = 0; i < coreCount; i++) {
    const index = count + i;
    const u = (i + 0.5) / coreCount;
    const t = Math.pow(u, CONFIG.tree.densifyExponent);
    const theta = Math.random() * twoPi;
    const radial = Math.sqrt(Math.random()) * CONFIG.tree.innerCoreRadiusScale;
    const radius = baseRadius * t * radial;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    const y = height * (1 - t) +
      (Math.random() - 0.5) * height * CONFIG.tree.verticalJitterRatio;

    positions[index * 3] = x;
    positions[index * 3 + 1] = y;
    positions[index * 3 + 2] = z;

    const ct = THREE.MathUtils.clamp(
      t + (Math.random() - 0.5) * 0.06,
      0,
      1
    );
    if (ct < 0.55) {
      tmpColor.copy(palette.top).lerp(palette.mid, ct / 0.55);
    } else {
      tmpColor.copy(palette.mid).lerp(palette.bottom, (ct - 0.55) / 0.45);
    }
    // 核心略偏粉白，只留很少金色，避免轴心花掉
    tmpColor.lerp(palette.top, 0.28);
    if (Math.random() < CONFIG.tree.innerCoreGoldRatio) tmpColor.copy(palette.gold);
    tmpColor.multiplyScalar(CONFIG.tree.colorGain * CONFIG.tree.innerCoreBrightness);

    colors[index * 3] = tmpColor.r;
    colors[index * 3 + 1] = tmpColor.g;
    colors[index * 3 + 2] = tmpColor.b;

    const baseSize = CONFIG.tree.sizeMin +
      Math.random() * (CONFIG.tree.sizeMax - CONFIG.tree.sizeMin);
    const sizeByRadius = CONFIG.tree.topSizeScale +
      (CONFIG.tree.bottomSizeScale - CONFIG.tree.topSizeScale) * t;
    sizes[index] = baseSize * sizeByRadius * CONFIG.tree.innerCoreSizeScale;
    phases[index] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: CONFIG.tree.pointSize,
    alpha: CONFIG.tree.alpha,
    attenuation: CONFIG.tree.attenuation,
    twinkleAmount: CONFIG.tree.twinkleAmount,
    twinkleSpeed: CONFIG.tree.twinkleSpeed
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 1;
  treeGroup.add(points);

  treeMaterial = material;
  treePoints = points;

  // 吹气弹簧的静止坐标与位移/速度缓冲（三轴位置里只改 x/z）
  treeBlow.rest = positions.slice();
  treeBlow.offsetX = new Float32Array(total);
  treeBlow.offsetZ = new Float32Array(total);
  treeBlow.velX = new Float32Array(total);
  treeBlow.velZ = new Float32Array(total);
  treeBlow.count = total;
  treeBlow.settled = true;

  return points;
}

/* ============================================================
 * STARS（少量远景星尘，只做背景气氛）
 * ============================================================ */
let starMaterial = null;

function createStars() {
  const count = CONFIG.stars.count;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const tmpColor = new THREE.Color();
  const centerY = CONFIG.scene.targetY - 1.0;

  for (let i = 0; i < count; i++) {
    const radius = CONFIG.stars.radiusMin +
      Math.random() * (CONFIG.stars.radiusMax - CONFIG.stars.radiusMin);
    const cosPhi = Math.random() * 2 - 1;
    const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    const azimuth = Math.random() * Math.PI * 2;

    positions[i * 3] = radius * sinPhi * Math.cos(azimuth);
    positions[i * 3 + 1] = centerY + radius * cosPhi * 0.75;
    positions[i * 3 + 2] = radius * sinPhi * Math.sin(azimuth);

    const starHex = CONFIG.colors.stars[
      Math.floor(Math.random() * CONFIG.colors.stars.length)
    ];
    tmpColor.setHex(starHex).multiplyScalar(0.5 + Math.random() * 0.4);

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;

    sizes[i] = 0.7 + Math.random() * 0.9;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: CONFIG.stars.pointSize,
    alpha: CONFIG.stars.alpha,
    attenuation: CONFIG.stars.attenuation,
    twinkleAmount: CONFIG.stars.twinkleAmount,
    twinkleSpeed: CONFIG.stars.twinkleSpeed
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 0;
  scene.add(points);

  starMaterial = material;

  return points;
}

/* ============================================================
 * POST PROCESSING（Bloom）
 * 全部 addons 与 three 同为 0.160.0，由构建时从 node_modules 打包保证。
 * 场景先渲染到 HalfFloat 目标，再叠加 Bloom，最后由 OutputPass 输出到
 * 屏幕。renderer.outputColorSpace 保持 SRGBColorSpace；着色器里的
 * colorspace_fragment 会在渲染到线性目标时自动跳过转换。
 * ============================================================ */
const isMobile = isMobileDevice();

const composer = new EffectComposer(renderer);
composer.setPixelRatio(getDpr());
composer.setSize(window.innerWidth, window.innerHeight);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  isMobile ? CONFIG.bloom.strengthMobile : CONFIG.bloom.strengthDesktop,
  isMobile ? CONFIG.bloom.radiusMobile : CONFIG.bloom.radiusDesktop,
  isMobile ? CONFIG.bloom.thresholdMobile : CONFIG.bloom.thresholdDesktop
);
composer.addPass(bloomPass);

const outputPass = new OutputPass();
composer.addPass(outputPass);

/* ============================================================
 * HEART
 * 参数方程 + 内部填充的粒子爱心，位于树顶上方。
 * 心跳 1.0 → 1.08，周期 1.2s，用 smoothstep 平滑起伏；
 * 每帧绕 Y 轴朝向相机，避免侧看时变成一条线。
 * ============================================================ */
const heartGroup = new THREE.Group();
heartGroup.position.set(0, CONFIG.tree.height + CONFIG.heart.yOffset, 0);
scene.add(heartGroup);

let heartPoints = null;
let heartMaterial = null;

function heartCurve(t) {
  const sinT = Math.sin(t);
  return {
    x: 16 * sinT * sinT * sinT,
    y: 13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
  };
}

function pointInHeartPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const crosses = ((yi > y) !== (yj > y)) &&
      (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (crosses) inside = !inside;
  }
  return inside;
}

function createHeart() {
  const count = isMobile
    ? CONFIG.heart.particleCountMobile
    : CONFIG.heart.particleCountDesktop;

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const tmpColor = new THREE.Color();
  const fillColors = CONFIG.heart.colors.map((hex) => new THREE.Color(hex));
  const highlight = new THREE.Color(CONFIG.heart.highlight);
  const scale = CONFIG.heart.scale;

  const sampleN = CONFIG.heart.outlineSamples;
  const outlinePoly = new Array(sampleN);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let s = 0; s < sampleN; s++) {
    const p = heartCurve((s / sampleN) * Math.PI * 2);
    outlinePoly[s] = p;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const outlineCount = Math.round(count * CONFIG.heart.outlineRatio);
  const fillCount = count - outlineCount;

  function paintHeartParticle(index, x, y, isOutline) {
    positions[index * 3] = x * scale;
    positions[index * 3 + 1] = y * scale;
    positions[index * 3 + 2] =
      (Math.random() - 0.5) * CONFIG.heart.flatness * scale * (isOutline ? 0.55 : 1);

    if (Math.random() < CONFIG.heart.highlightRatio) {
      tmpColor.copy(highlight);
    } else {
      // 下部更玫红，上部更粉
      const ny = (y - minY) / Math.max(maxY - minY, 0.001);
      const mid = fillColors[1];
      if (ny < 0.5) {
        tmpColor.copy(fillColors[0]).lerp(mid, ny / 0.5);
      } else {
        tmpColor.copy(mid).lerp(fillColors[2], (ny - 0.5) / 0.5);
      }
    }
    if (isOutline) tmpColor.multiplyScalar(CONFIG.heart.outlineAlphaBoost);
    tmpColor.multiplyScalar(CONFIG.heart.colorGain * (0.94 + Math.random() * 0.1));

    colors[index * 3] = tmpColor.r;
    colors[index * 3 + 1] = tmpColor.g;
    colors[index * 3 + 2] = tmpColor.b;

    const baseSize = CONFIG.heart.sizeMin +
      Math.random() * (CONFIG.heart.sizeMax - CONFIG.heart.sizeMin);
    sizes[index] = baseSize * (isOutline ? CONFIG.heart.outlineSizeBoost : 0.92);
    phases[index] = Math.random() * Math.PI * 2;
  }

  // 外轮廓均匀走一圈，不再把左右两半往 x=0 折叠
  for (let i = 0; i < outlineCount; i++) {
    const t = ((i + 0.5) / outlineCount) * Math.PI * 2;
    const p = heartCurve(t);
    const j = CONFIG.heart.outlineJitter;
    paintHeartParticle(
      i,
      p.x * (1 + (Math.random() - 0.5) * j),
      p.y * (1 + (Math.random() - 0.5) * j),
      true
    );
  }

  // 在轮廓多边形内做拒绝采样，得到实心填充（不会在心窝拉出竖线）
  let placed = 0;
  let attempts = 0;
  const maxAttempts = fillCount * 60;
  const padX = (maxX - minX) * 0.02;
  const padY = (maxY - minY) * 0.02;
  while (placed < fillCount && attempts < maxAttempts) {
    attempts += 1;
    const x = minX - padX + Math.random() * (maxX - minX + padX * 2);
    const y = minY - padY + Math.random() * (maxY - minY + padY * 2);
    if (!pointInHeartPolygon(x, y, outlinePoly)) continue;
    paintHeartParticle(outlineCount + placed, x, y, false);
    placed += 1;
  }

  // 若偶尔没填满，沿轮廓内侧补点，仍然不穿过中线缩放
  while (placed < fillCount) {
    const t = Math.random() * Math.PI * 2;
    const p = heartCurve(t);
    const inset = 0.72 + Math.random() * 0.2;
    paintHeartParticle(outlineCount + placed, p.x * inset, p.y * inset, false);
    placed += 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: CONFIG.heart.pointSize,
    alpha: CONFIG.heart.alpha,
    attenuation: CONFIG.heart.attenuation,
    twinkleAmount: CONFIG.heart.twinkleAmount,
    twinkleSpeed: CONFIG.heart.twinkleSpeed
  });

  heartPoints = new THREE.Points(geometry, material);
  heartPoints.frustumCulled = false;
  heartPoints.renderOrder = 3;
  heartGroup.add(heartPoints);

  heartMaterial = material;

  return heartPoints;
}

// 第 3 步：愿望灯命中时让爱心大跳一下（在心跳基础上叠加）
let heartJumpAt = -1e9;

function jumpHeart() {
  heartJumpAt = clock.elapsedTime;
}

function updateHeart(elapsed) {
  if (!heartPoints) return;

  // 绕 Y 轴朝相机 + 很轻的左右摆动
  const yaw = Math.atan2(
    camera.position.x - heartGroup.position.x,
    camera.position.z - heartGroup.position.z
  );
  heartGroup.rotation.y = yaw + Math.sin(elapsed * 0.5) * 0.08;

  // 0 → 1 → 0 的平滑心跳
  const phase = (elapsed % CONFIG.heart.beatPeriod) / CONFIG.heart.beatPeriod;
  let beat = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
  beat = beat * beat * (3 - 2 * beat); // smoothstep

  const beatScale = CONFIG.heart.beatMin +
    (CONFIG.heart.beatMax - CONFIG.heart.beatMin) * beat;

  // 许愿命中：放大到 jumpPeak（1.2）再弹回心跳
  let envelope = 0;
  const jumpAge = elapsed - heartJumpAt;
  const jumpDur = CONFIG.heart.jumpDuration;
  const jumpAtk = CONFIG.heart.jumpAttack;
  if (jumpAge >= 0 && jumpAge <= jumpDur) {
    if (jumpAge <= jumpAtk) {
      const a = jumpAge / Math.max(jumpAtk, 1e-4);
      envelope = a * a * (3 - 2 * a);
    } else {
      const b = (jumpAge - jumpAtk) / Math.max(jumpDur - jumpAtk, 1e-4);
      envelope = 1 - b * b * (3 - 2 * b);
    }
  }
  heartPoints.scale.setScalar(beatScale + (CONFIG.heart.jumpPeak - beatScale) * envelope);
}

/* ============================================================
 * RINGS
 * 树底 3 圈金色粒子光带：每圈独立倾斜，绕本地 Y 轴以不同速度旋转。
 * 半径与高度都加了小抖动，保持“光带”而不是实心盘。
 * ============================================================ */
const ringSpinners = [];
let ringMaterial = null;

function createRings() {
  const count = isMobile
    ? CONFIG.rings.particleCountMobile
    : CONFIG.rings.particleCountDesktop;

  const gold = new THREE.Color(CONFIG.rings.color);
  const goldAlt = new THREE.Color(CONFIG.rings.colorAlt);
  const tmpColor = new THREE.Color();

  const material = createGlowMaterial({
    size: CONFIG.rings.pointSize,
    alpha: CONFIG.rings.alpha,
    attenuation: CONFIG.rings.attenuation,
    twinkleAmount: CONFIG.rings.twinkleAmount,
    twinkleSpeed: CONFIG.rings.twinkleSpeed
  });
  ringMaterial = material;

  for (let r = 0; r < CONFIG.rings.count; r++) {
    const radius = CONFIG.rings.radii[r];
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 +
        (Math.random() - 0.5) * 0.08;
      const rr = radius * (1 + (Math.random() - 0.5) * 2 * CONFIG.rings.radiusJitter);

      positions[i * 3] = Math.cos(angle) * rr;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2 * CONFIG.rings.yJitter;
      positions[i * 3 + 2] = Math.sin(angle) * rr;

      tmpColor.copy(gold).lerp(goldAlt, Math.random());
      const shade = 0.8 + Math.random() * 0.4;
      colors[i * 3] = tmpColor.r * shade;
      colors[i * 3 + 1] = tmpColor.g * shade;
      colors[i * 3 + 2] = tmpColor.b * shade;

      sizes[i] = CONFIG.rings.sizeMin +
        Math.random() * (CONFIG.rings.sizeMax - CONFIG.rings.sizeMin);
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    points.renderOrder = 2;

    const tilt = new THREE.Group();
    tilt.position.y = CONFIG.rings.y[r];
    tilt.rotation.x = CONFIG.rings.tiltX[r];
    tilt.rotation.z = CONFIG.rings.tiltZ[r];
    tilt.add(points);
    scene.add(tilt);

    ringSpinners.push({ points, speed: CONFIG.rings.spinSpeed[r] });
  }
}

/* ============================================================
 * SNOW
 * 独立于树的空中飘雪。缓慢左右摆动 + 不同下落速度，落到底部
 * 回收到顶部。速度场集中在 updateSnow()，方便第 4/5 步扩展。
 * ============================================================ */
const snowState = {
  points: null,
  positions: null,
  // 每个粒子 7 个数：baseX, baseZ, y, fallSpeed, swayAmp, swayPhase, swaySpeed
  data: null,
  count: 0,
  // 第 4 步：吹气叠加的水平风偏移，吹停后衰减回 0
  windX: 0,
  windZ: 0,
  // 第 5 步：摇一摇时每粒雪的上扬速度，落回底部后清零
  shakeVy: null
};

function createSnow() {
  const count = isMobile
    ? CONFIG.snow.countMobile
    : CONFIG.snow.countDesktop;

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const data = new Float32Array(count * 7);

  const baseColor = new THREE.Color(CONFIG.snow.color);
  const rangeY = CONFIG.snow.heightMax - CONFIG.snow.heightMin;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * CONFIG.snow.radius;
    const baseX = Math.cos(angle) * radius;
    const baseZ = Math.sin(angle) * radius;
    const y = CONFIG.snow.heightMin + Math.random() * rangeY;

    const fallSpeed = CONFIG.snow.fallSpeedMin +
      Math.random() * (CONFIG.snow.fallSpeedMax - CONFIG.snow.fallSpeedMin);
    const swayAmp = CONFIG.snow.swayAmplitudeMin +
      Math.random() * (CONFIG.snow.swayAmplitudeMax - CONFIG.snow.swayAmplitudeMin);
    const swayPhase = Math.random() * Math.PI * 2;
    const swaySpeed = CONFIG.snow.swaySpeedMin +
      Math.random() * (CONFIG.snow.swaySpeedMax - CONFIG.snow.swaySpeedMin);

    const o = i * 7;
    data[o] = baseX;
    data[o + 1] = baseZ;
    data[o + 2] = y;
    data[o + 3] = fallSpeed;
    data[o + 4] = swayAmp;
    data[o + 5] = swayPhase;
    data[o + 6] = swaySpeed;

    positions[i * 3] = baseX;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = baseZ;

    const shade = 0.75 + Math.random() * 0.3;
    colors[i * 3] = baseColor.r * shade;
    colors[i * 3 + 1] = baseColor.g * shade;
    colors[i * 3 + 2] = baseColor.b * shade;

    sizes[i] = 0.6 + Math.random() * 0.7;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: CONFIG.snow.pointSize,
    alpha: CONFIG.snow.alpha,
    attenuation: CONFIG.snow.attenuation,
    twinkleAmount: 0.25,
    twinkleSpeed: 0.5
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 0;
  scene.add(points);

  snowState.points = points;
  snowState.positions = positions;
  snowState.data = data;
  snowState.count = count;
  snowState.shakeVy = new Float32Array(count);

  return points;
}

function updateSnow(dt, elapsed) {
  if (!snowState.points) return;

  const { positions, data, count, points } = snowState;
  const minY = CONFIG.snow.heightMin;
  const spanY = CONFIG.snow.heightMax - CONFIG.snow.heightMin;

  // 吹气：整片雪被吹向 +X（略带 -Z），力度随麦克风音量，吹停后指数衰减
  const windTarget = micState.intensity * CONFIG.mic.snowWindMax;
  const windRate = windTarget > snowState.windX
    ? CONFIG.mic.snowWindAttack
    : CONFIG.mic.snowWindDecay;
  snowState.windX += (windTarget - snowState.windX) * Math.min(1, windRate * dt);
  if (Math.abs(snowState.windX) < 0.002) snowState.windX = 0;
  const windZTarget = snowState.windX * -0.18;
  snowState.windZ += (windZTarget - snowState.windZ) * Math.min(1, 6 * dt);
  if (Math.abs(snowState.windZ) < 0.002) snowState.windZ = 0;

  const windX = snowState.windX;
  const windZ = snowState.windZ;
  const shakeVy = snowState.shakeVy;

  for (let i = 0; i < count; i++) {
    const o = i * 7;

    let y = data[o + 2] - data[o + 3] * dt;

    // 第 5 步：摇一摇后雪被抛起，再在重力下慢慢落回（叠加在正常下落之上）
    if (shakeVy) {
      let vy = shakeVy[i];
      if (vy !== 0) {
        y += vy * dt;
        vy -= CONFIG.motion.shakeGravity * dt;
        if (vy < 0 && y < minY) vy = 0;
        shakeVy[i] = vy;
      }
    }

    if (y < minY) y += spanY;
    data[o + 2] = y;

    const sway = Math.sin(elapsed * data[o + 6] + data[o + 5]) * data[o + 4];
    const swayZ = Math.cos(elapsed * data[o + 6] * 0.7 + data[o + 5]) *
      data[o + 4] * 0.6;

    // 越高的雪偏移略大，风看起来有层次；风为 0 时完全回到原位
    const windScale = windX === 0 && windZ === 0
      ? 0
      : 0.7 + 0.5 * THREE.MathUtils.clamp(y / CONFIG.snow.heightMax, 0, 1);

    positions[i * 3] = data[o] + sway + windX * windScale;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = data[o + 1] + swayZ + windZ * windScale;
  }

  points.geometry.attributes.position.needsUpdate = true;
}

/* ============================================================
 * MIC（第 4 步）：吹一口气
 * - 点击话筒：先检查安全上下文，再在同一次点击里恢复 AudioContext、getUserMedia
 * - AnalyserNode 时域 RMS；连续超过阈值 0.3s 才算吹气
 * - 吹气驱动：雪的水平风 + 树上粒子的水平弹簧位移
 * - 权限拒绝 / 不支持 / 非 https：用 toast 说明原因，不刷控制台
 * - 长按话筒 1 秒：不申请权限，直接模拟一次吹气
 * ============================================================ */
const micState = {
  active: false,
  resumeOnVisible: false,
  token: 0,
  ctx: null,
  stream: null,
  source: null,
  mute: null,
  analyser: null,
  data: null,
  overTime: 0,
  level: 0,
  gust: false,
  intensity: 0,
  // 长按模拟：独立于真实麦克风的合成强度
  simIntensity: 0,
  simUntil: 0,
  button: null
};

// 礼物开场等场景会临时锁住所有交互
let interactionLocked = false;

function updateMicButton() {
  const button = micState.button;
  if (!button) return;
  const on = micState.active || micState.resumeOnVisible;
  button.classList.toggle('is-on', on);
  button.setAttribute('aria-pressed', on ? 'true' : 'false');
  button.disabled = interactionLocked;
}

function releaseMicStream() {
  if (micState.stream) {
    try {
      const tracks = micState.stream.getTracks();
      for (let i = 0; i < tracks.length; i++) tracks[i].stop();
    } catch (err) {
      // 停止轨道失败也无所谓，静默继续
    }
    micState.stream = null;
  }
  if (micState.source) {
    try {
      micState.source.disconnect();
    } catch (err) {
      // ignore
    }
    micState.source = null;
  }
  if (micState.mute) {
    try {
      micState.mute.disconnect();
    } catch (err) {
      // ignore
    }
    micState.mute = null;
  }
  if (micState.analyser) {
    try {
      micState.analyser.disconnect();
    } catch (err) {
      // ignore
    }
    micState.analyser = null;
  }
  micState.data = null;
}

function micFailureToast(err, announce) {
  if (!announce) return;
  const name = err && err.name ? String(err.name) : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    showToast('没有麦克风权限');
  } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    showToast('没有找到麦克风');
  } else {
    showToast('无法使用麦克风');
  }
}

async function startMic(announce) {
  if (micState.active) return;

  // 页面常被 content:// / file:// 打开，此时 getUserMedia 会被浏览器直接拦住。
  // 先检查安全上下文，避免「点了完全没反应」。
  if (!window.isSecureContext) {
    if (announce) showToast(SECURE_CONTEXT_TOAST);
    return;
  }

  const token = ++micState.token;

  // iOS：AudioContext 必须在这次用户点击的回调里创建 / resume，
  // 然后才 getUserMedia 并连接 AnalyserNode。
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('no AudioContext');
    if (!micState.ctx || micState.ctx.state === 'closed') {
      micState.ctx = new AudioCtx();
    }
    await micState.ctx.resume();
  } catch (err) {
    micState.active = false;
    micState.resumeOnVisible = false;
    updateMicButton();
    if (announce) showToast('无法使用麦克风');
    return;
  }

  if (token !== micState.token) return;
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    micState.active = false;
    micState.resumeOnVisible = false;
    updateMicButton();
    if (announce) showToast('浏览器不支持麦克风');
    return;
  }

  let stream = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    // 权限拒绝 / 没有设备：回到未开启态，用 toast 说明原因，不 console.error
    if (token === micState.token) {
      micState.active = false;
      micState.resumeOnVisible = false;
      updateMicButton();
      micFailureToast(err, announce);
    }
    return;
  }

  // 等待权限期间用户又点了关闭 / 页面进入礼物锁定
  if (token !== micState.token || interactionLocked) {
    try {
      stream.getTracks().forEach((track) => track.stop());
    } catch (err) {
      // ignore
    }
    return;
  }

  try {
    const source = micState.ctx.createMediaStreamSource(stream);
    const analyser = micState.ctx.createAnalyser();
    analyser.fftSize = CONFIG.mic.fftSize;
    analyser.smoothingTimeConstant = 0.6;
    // 经过一个 0 增益节点连到 destination：保证浏览器持续处理这条音频图，
    // 同时不会把麦克风回放出来（部分 Safari 版本需要这个连接才会产生分析数据）。
    const mute = micState.ctx.createGain();
    mute.gain.value = 0;
    source.connect(analyser);
    analyser.connect(mute);
    mute.connect(micState.ctx.destination);
    micState.stream = stream;
    micState.source = source;
    micState.mute = mute;
    micState.analyser = analyser;
    micState.data = new Uint8Array(analyser.fftSize);
    micState.active = true;
    micState.resumeOnVisible = false;
    micState.overTime = 0;
    micState.level = 0;
    micState.gust = false;
    micState.intensity = 0;
  } catch (err) {
    try {
      stream.getTracks().forEach((track) => track.stop());
    } catch (stopErr) {
      // ignore
    }
    micState.active = false;
    micState.resumeOnVisible = false;
    if (announce) showToast('无法使用麦克风');
  }
  updateMicButton();
}

function stopMic(userStopped) {
  micState.token++;
  micState.active = false;
  micState.resumeOnVisible = false;
  micState.overTime = 0;
  micState.level = 0;
  micState.gust = false;
  micState.intensity = 0;
  micState.simIntensity = 0;
  micState.simUntil = 0;
  releaseMicStream();
  if (userStopped && micState.ctx && micState.ctx.state === 'running') {
    try {
      micState.ctx.suspend();
    } catch (err) {
      // ignore
    }
  }
  updateMicLevelVisual();
  updateMicButton();
}

function toggleMic() {
  if (interactionLocked) return;
  if (micState.active || micState.resumeOnVisible) {
    stopMic(true);
  } else {
    // 安全上下文检查在 startMic 里、任何 getUserMedia 之前完成
    startMic(true);
  }
}

// 长按话筒 1 秒：不申请真实麦克风，直接模拟一次中等偏强的吹气
function simulateBlow() {
  if (interactionLocked) return;
  micState.simUntil = performance.now() + CONFIG.mic.simDurationMs;
  updateMicLevelVisual();
  showToast('模拟吹气');
}

function updateMicLevelVisual() {
  const button = micState.button;
  if (!button) return;
  const level = THREE.MathUtils.clamp(micState.intensity, 0, 1);
  button.style.setProperty('--mic-level', level.toFixed(3));
  button.classList.toggle('is-sim', micState.simUntil > performance.now());
}

// 页面隐藏：停轨道与分析；回到前台若之前是监听态再恢复
function pauseMicForHidden() {
  const wasListening = micState.active || micState.resumeOnVisible;
  // 作废还在等待权限的启动请求，避免它在后台才把麦克风接上
  micState.token++;
  micState.active = false;
  micState.resumeOnVisible = wasListening;
  micState.overTime = 0;
  micState.level = 0;
  micState.gust = false;
  micState.intensity = 0;
  micState.simIntensity = 0;
  micState.simUntil = 0;
  releaseMicStream();
  if (micState.ctx && micState.ctx.state === 'running') {
    try {
      micState.ctx.suspend();
    } catch (err) {
      // ignore
    }
  }
  updateMicLevelVisual();
  updateMicButton();
}

function resumeMicAfterHidden() {
  if (!micState.resumeOnVisible) return;
  micState.resumeOnVisible = false;
  // 无用户手势时浏览器可能拒绝 resume / getUserMedia；失败则关闭并用 toast 说明
  startMic(true);
}

function updateMic(dt) {
  // 长按模拟的合成强度（不依赖麦克风 / 安全上下文）
  const simOn = micState.simUntil > performance.now();
  const simTarget = simOn ? CONFIG.mic.simLevel : 0;
  const simRate = simTarget > micState.simIntensity
    ? CONFIG.mic.levelAttack
    : CONFIG.mic.levelRelease;
  micState.simIntensity += (simTarget - micState.simIntensity) * Math.min(1, simRate * dt);
  if (micState.simIntensity < 0.001) micState.simIntensity = 0;

  // 完全空闲时不每帧写 DOM
  if (!micState.active && !simOn && micState.simIntensity === 0 && micState.intensity === 0) {
    micState.level = 0;
    micState.overTime = 0;
    micState.gust = false;
    return;
  }

  let realIntensity = 0;
  if (micState.active && micState.analyser && micState.data) {
    micState.analyser.getByteTimeDomainData(micState.data);

    let sum = 0;
    const data = micState.data;
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / data.length);

    const threshold = CONFIG.mic.threshold;
    if (rms > threshold) {
      micState.overTime += dt;
    } else {
      micState.overTime = 0;
    }

    const blowing = micState.overTime >= CONFIG.mic.holdTime;
    const norm = THREE.MathUtils.clamp(
      (rms - threshold) / Math.max(0.001, CONFIG.mic.levelRef - threshold),
      0,
      1
    );
    // 达到触发条件后给一个最低强度，之后随音量增大
    realIntensity = blowing ? Math.max(0.18, norm) : 0;
    micState.level = norm;
  } else {
    micState.level = 0;
    micState.overTime = 0;
  }

  const target = Math.max(realIntensity, micState.simIntensity);
  const rate = target > micState.intensity
    ? CONFIG.mic.levelAttack
    : CONFIG.mic.levelRelease;
  micState.intensity += (target - micState.intensity) * Math.min(1, rate * dt);
  if (micState.intensity < 0.001) micState.intensity = 0;

  micState.gust = micState.intensity > 0.01;
  updateMicLevelVisual();
}

/* ---------------- 树的吹气弹簧 ---------------- */

function updateTreeBlow(dt, elapsed) {
  if (!treePoints || !treeBlow.rest) return;

  const gust = micState.intensity;
  if (gust > 0.001) {
    treeBlow.settleUntil = elapsed + CONFIG.mic.treeSettleTime;
    treeBlow.settled = false;
  }
  if (treeBlow.settled) return;

  const positions = treePoints.geometry.attributes.position.array;

  if (gust <= 0.001 && elapsed > treeBlow.settleUntil) {
    // 弹簧已停稳：写回静止坐标，之后不再参与每帧计算
    const rest = treeBlow.rest;
    for (let i = 0; i < treeBlow.count; i++) {
      positions[i * 3] = rest[i * 3];
      positions[i * 3 + 2] = rest[i * 3 + 2];
      treeBlow.offsetX[i] = 0;
      treeBlow.offsetZ[i] = 0;
      treeBlow.velX[i] = 0;
      treeBlow.velZ[i] = 0;
    }
    treePoints.geometry.attributes.position.needsUpdate = true;
    treeBlow.settled = true;
    return;
  }

  const rest = treeBlow.rest;
  const count = treeBlow.count;
  const spring = CONFIG.mic.treeSpring;
  const damping = CONFIG.mic.treeDamping;
  const push = CONFIG.mic.treePush;
  const heightInfluence = CONFIG.mic.treeHeightInfluence;
  const treeHeight = CONFIG.tree.height;
  const gustActive = gust > 0.001;

  for (let i = 0; i < count; i++) {
    const rx = rest[i * 3];
    const ry = rest[i * 3 + 1];
    const rz = rest[i * 3 + 2];

    let ax = 0;
    let az = 0;
    if (gustActive) {
      const len = Math.sqrt(rx * rx + rz * rz);
      if (len > 1e-4) {
        // 越靠树顶摆幅略大
        const heightFactor = 0.55 + heightInfluence *
          THREE.MathUtils.clamp(ry / treeHeight, 0, 1);
        const force = gust * push * heightFactor;
        ax = (rx / len) * force;
        az = (rz / len) * force;
      }
    }

    const vx = treeBlow.velX[i] +
      (ax - spring * treeBlow.offsetX[i] - damping * treeBlow.velX[i]) * dt;
    const vz = treeBlow.velZ[i] +
      (az - spring * treeBlow.offsetZ[i] - damping * treeBlow.velZ[i]) * dt;
    const ox = treeBlow.offsetX[i] + vx * dt;
    const oz = treeBlow.offsetZ[i] + vz * dt;

    treeBlow.velX[i] = vx;
    treeBlow.velZ[i] = vz;
    treeBlow.offsetX[i] = ox;
    treeBlow.offsetZ[i] = oz;

    positions[i * 3] = rx + ox;
    positions[i * 3 + 2] = rz + oz;
  }

  treePoints.geometry.attributes.position.needsUpdate = true;
}

/* ============================================================
 * MOTION（第 5 步）：体感
 * - 倾斜：树 / 雪 / 爱心做平滑、限幅的视差偏移（不碰相机 rest 姿态）
 * - 摇一摇：加速度突变超过阈值，像雪景球一样把雪全部扬起，再慢慢落下
 * - 权限拒绝 / 无传感器：静默降级；桌面可用 HUD 轻提示
 * ============================================================ */
const motionState = {
  active: false,
  button: null,
  baseBeta: null,
  baseGamma: null,
  targetX: 0,
  targetY: 0,
  px: 0,
  py: 0,
  samples: 0,
  hintTimer: 0,
  gravityX: 0,
  gravityY: 0,
  gravityZ: 0,
  gravityInit: false,
  lastMotionAt: 0,
  shakeReadyAt: 0,
  hidden: false
};

let motionBound = false;

function showMotionHint(text) {
  // 统一走非阻塞 toast（不再静默，也不占用 HUD）
  showToast(text);
}

function updateMotionButton() {
  if (!motionState.button) return;
  motionState.button.classList.toggle('is-on', motionState.active);
  motionState.button.setAttribute('aria-pressed', motionState.active ? 'true' : 'false');
  motionState.button.disabled = interactionLocked;
}

function handleOrientation(event) {
  if (!motionState.active || motionState.hidden || document.hidden) return;
  if (event.gamma == null && event.beta == null) return;

  motionState.samples += 1;
  const gamma = event.gamma || 0;
  const beta = event.beta || 0;

  if (motionState.baseGamma == null) {
    motionState.baseGamma = gamma;
    motionState.baseBeta = beta;
    return;
  }

  const M = CONFIG.motion;
  const dx = gamma - motionState.baseGamma;
  const dy = beta - motionState.baseBeta;
  motionState.targetX = THREE.MathUtils.clamp(
    dx * M.tiltGainX,
    -M.parallaxMaxX,
    M.parallaxMaxX
  );
  motionState.targetY = THREE.MathUtils.clamp(
    -dy * M.tiltGainY,
    -M.parallaxMaxY,
    M.parallaxMaxY
  );
}

function handleMotion(event) {
  if (!motionState.active || motionState.hidden || document.hidden) return;

  const M = CONFIG.motion;
  const nowMs = performance.now();
  const lastMs = motionState.lastMotionAt || nowMs;
  const dtm = Math.min(0.25, Math.max(0.001, (nowMs - lastMs) / 1000));
  motionState.lastMotionAt = nowMs;

  let jerk = 0;
  const linear = event.acceleration;
  const hasLinear = linear &&
    (linear.x != null || linear.y != null || linear.z != null);

  if (hasLinear) {
    const ax = linear.x || 0;
    const ay = linear.y || 0;
    const az = linear.z || 0;
    jerk = Math.sqrt(ax * ax + ay * ay + az * az);
    motionState.gravityInit = false;
  } else {
    const acc = event.accelerationIncludingGravity;
    if (!acc || (acc.x == null && acc.y == null && acc.z == null)) return;
    const ax = acc.x || 0;
    const ay = acc.y || 0;
    const az = acc.z || 0;

    if (!motionState.gravityInit) {
      motionState.gravityX = ax;
      motionState.gravityY = ay;
      motionState.gravityZ = az;
      motionState.gravityInit = true;
      motionState.samples += 1;
      return;
    }

    // 低通估计重力方向，与原加速度的差即抖动强度
    const k = 1 - Math.exp(-dtm * 5);
    const dx = ax - motionState.gravityX;
    const dy = ay - motionState.gravityY;
    const dz = az - motionState.gravityZ;
    jerk = Math.sqrt(dx * dx + dy * dy + dz * dz);
    motionState.gravityX += dx * k;
    motionState.gravityY += dy * k;
    motionState.gravityZ += dz * k;
  }

  motionState.samples += 1;

  if (jerk > M.shakeThreshold && nowMs >= motionState.shakeReadyAt) {
    motionState.shakeReadyAt = nowMs + M.shakeCooldown * 1000;
    triggerSnowGlobe();
  }
}

function triggerSnowGlobe() {
  const vy = snowState.shakeVy;
  if (!vy) return;
  const M = CONFIG.motion;
  for (let i = 0; i < snowState.count; i++) {
    const lift = M.shakeLiftMin + Math.random() * (M.shakeLiftMax - M.shakeLiftMin);
    // 连续摇动时取较大的上扬速度，避免把已经飞起的雪压回去
    if (lift > vy[i]) vy[i] = lift;
  }
}

async function startMotion(announce) {
  if (motionState.active || interactionLocked) return;

  // file:// / content:// 不是安全上下文：requestPermission / 传感器会被直接拦住
  if (!window.isSecureContext) {
    if (announce) showToast(SECURE_CONTEXT_TOAST);
    return;
  }

  const hasOrientation = typeof DeviceOrientationEvent !== 'undefined';
  const hasMotion = typeof DeviceMotionEvent !== 'undefined';
  if (!hasOrientation && !hasMotion) {
    if (announce) showToast('无法使用体感');
    return;
  }

  // iOS：requestPermission 只存在于 iOS 的构造函数上；Android Chrome 没有，
  // 因此这里只按“函数是否存在”判断，绝不会在 Android 上乱调。
  // 必须在这次点击的同步回调链里做特性检测并 await。
  try {
    if (hasOrientation && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const res = await DeviceOrientationEvent.requestPermission();
      if (res !== 'granted') {
        if (announce) showToast('没有体感权限');
        return;
      }
    }
    if (hasMotion && typeof DeviceMotionEvent.requestPermission === 'function') {
      const res = await DeviceMotionEvent.requestPermission();
      if (res !== 'granted') {
        if (announce) showToast('没有体感权限');
        return;
      }
    }
  } catch (err) {
    // 拒绝 / 不可用：用 toast 说明原因
    if (announce) showToast('无法使用体感');
    return;
  }

  if (interactionLocked) return;

  if (!motionBound) {
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    window.addEventListener('devicemotion', handleMotion, { passive: true });
    motionBound = true;
  }

  motionState.active = true;
  motionState.hidden = false;
  motionState.baseBeta = null;
  motionState.baseGamma = null;
  motionState.targetX = 0;
  motionState.targetY = 0;
  motionState.samples = 0;
  motionState.gravityInit = false;
  motionState.lastMotionAt = 0;
  motionState.shakeReadyAt = performance.now() + 800;

  if (motionState.hintTimer) clearTimeout(motionState.hintTimer);
  motionState.hintTimer = window.setTimeout(() => {
    motionState.hintTimer = 0;
    if (!motionState.active) return;
    if (motionState.samples === 0) {
      showToast('无法使用体感');
      stopMotion();
    }
  }, CONFIG.motion.noSensorHintMs);

  updateMotionButton();
}

function stopMotion() {
  motionState.active = false;
  motionState.hidden = false;
  motionState.targetX = 0;
  motionState.targetY = 0;
  motionState.baseBeta = null;
  motionState.baseGamma = null;
  motionState.gravityInit = false;
  if (motionState.hintTimer) {
    clearTimeout(motionState.hintTimer);
    motionState.hintTimer = 0;
  }
  updateMotionButton();
}

function toggleMotion() {
  if (interactionLocked) return;
  if (motionState.active) {
    stopMotion();
  } else {
    // 安全上下文检查在 startMotion 里、requestPermission 之前完成
    startMotion(true);
  }
}

// 长按体感按钮 1 秒：不申请权限，直接走和真实摇晃相同的效果函数
function simulateShake() {
  if (interactionLocked) return;
  triggerSnowGlobe();
  showToast('模拟摇晃');
}

function updateMotion(dt) {
  const targetX = motionState.active ? motionState.targetX : 0;
  const targetY = motionState.active ? motionState.targetY : 0;
  const ease = 1 - Math.exp(-CONFIG.motion.parallaxSmooth * dt);

  motionState.px += (targetX - motionState.px) * ease;
  motionState.py += (targetY - motionState.py) * ease;
  if (!motionState.active) {
    if (Math.abs(motionState.px) < 0.0005) motionState.px = 0;
    if (Math.abs(motionState.py) < 0.0005) motionState.py = 0;
  }

  const px = motionState.px;
  const py = motionState.py;

  // 只加在树 / 雪 / 爱心上；相机和 OrbitControls 的构图保持原样
  treeGroup.position.x = px;
  treeGroup.position.y = py;
  heartGroup.position.x = px;
  heartGroup.position.y = CONFIG.tree.height + CONFIG.heart.yOffset + py;
  if (snowState.points) {
    snowState.points.position.x = px * 0.55;
    snowState.points.position.y = py * 0.35;
  }
}

function handleMotionVisibility(hidden) {
  motionState.hidden = hidden;
  motionState.gravityInit = false;
  motionState.lastMotionAt = 0;
  if (hidden) {
    motionState.targetX = 0;
    motionState.targetY = 0;
  } else {
    motionState.shakeReadyAt = performance.now() + 800;
  }
}

/*
 * 传感器按钮：短点 = 原来的开关逻辑；长按 1 秒 = 模拟一次效果。
 * 长按到点后，抬起不再执行短点；指针事件已处理的 click 也不会重复触发。
 */
function bindSensorHold(button, onShort, onLong) {
  if (!button) return;

  let holdTimer = 0;
  let pointerId = null;
  let downX = 0;
  let downY = 0;
  let longFired = false;
  let lastPointerActionAt = 0;

  function clearHold() {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = 0;
    }
  }

  button.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (interactionLocked || button.disabled) return;
    pointerId = event.pointerId;
    longFired = false;
    downX = event.clientX;
    downY = event.clientY;
    clearHold();
    try {
      button.setPointerCapture(event.pointerId);
    } catch (err) {
      // 部分环境不支持 capture，不影响 pointerup
    }
    holdTimer = window.setTimeout(() => {
      holdTimer = 0;
      if (pointerId !== event.pointerId) return;
      longFired = true;
      onLong();
    }, CONFIG.ui.simHoldMs);
  });

  function finish(event) {
    if (pointerId == null || (event && event.pointerId !== pointerId)) return;
    clearHold();
    pointerId = null;
    lastPointerActionAt = performance.now();
    if (longFired) {
      longFired = false;
      return;
    }
    // 明显滑动不当作短点
    if (event &&
      (Math.abs(event.clientX - downX) > 14 || Math.abs(event.clientY - downY) > 14)) {
      return;
    }
    if (interactionLocked || button.disabled) return;
    onShort();
  }

  button.addEventListener('pointerup', finish);
  // 长按模拟时避免系统上下文菜单打断
  button.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });
  button.addEventListener('pointercancel', (event) => {
    if (pointerId != null && event.pointerId !== pointerId) return;
    clearHold();
    pointerId = null;
    longFired = false;
  });

  // 键盘 / 辅助技术触发的 click（detail === 0）仍走短点逻辑；
  // 指针操作已经在 pointerup 里处理，避免开关被重复执行两次。
  button.addEventListener('click', (event) => {
    event.preventDefault();
    if (performance.now() - lastPointerActionAt < 800) return;
    if (event.detail === 0 && !interactionLocked && !button.disabled) onShort();
  });
}

function initSensorUI() {
  micState.button = document.getElementById('mic-toggle');
  bindSensorHold(micState.button, toggleMic, simulateBlow);

  motionState.button = document.getElementById('motion-toggle');
  bindSensorHold(motionState.button, toggleMotion, simulateShake);

  if (micState.button) micState.button.style.setProperty('--mic-level', '0');
  updateMicButton();
  updateMotionButton();
}

/* ============================================================
 * WISH / UI（第 3 步）
 * - 底部输入栏：30 字上限、Enter = SEND、空内容不可发送
 * - 文本粒子：离屏 canvas 采样 → 输入框上方一行字（停留 1s）
 *   → 收拢成光团 → 三次贝塞尔 + 螺旋飞入树的中上部
 * - 短命拖尾粒子池：飞行沿途与命中瞬间逐渐淡出
 * - 愿望灯：treeGroup 的子物体（树本地坐标），随树自转；
 *   点击用 Raycaster 只检测灯的 Points
 * - localStorage 持久化：所有读写都用 try/catch，失败则本次会话有效
 * ============================================================ */
const WISH_UP = new THREE.Vector3(0, 1, 0);
// 文字粒子单独一层，渲染时叠在 bloom 之后，避免被辉光糊成白块
const WISH_LAYER_TEXT = 1;

const wishState = {
  list: [],
  fx: [],
  baseBrightness: 1,
  pulseAt: -1e9,
  textMaterial: null,
  lampCoreMaterial: null,
  lampHaloMaterial: null,
  lampPoints: null,
  lampHaloPoints: null,
  lampGeometry: null,
  trail: null,
  raycaster: null,
  ndc: new THREE.Vector2(),
  tmpColor: new THREE.Color(),
  tmpVec: new THREE.Vector3(),
  tmpVec2: new THREE.Vector3()
};

let wishInputEl = null;
let wishSendEl = null;
let wishShellEl = null;
let wishResultEl = null;
let wishOverlayEl = null;
let wishResultTimer = 0;
let wishComposing = false;
let wishBusy = false;
let deferredResize = false;
let layoutWidth = 0;
let layoutHeight = 0;
let kbInsetPx = 0;
let kbComposeMix = 0;
let kbOpenWant = 0;
let kbAnimFrom = 0;
let kbAnimT = 1;
let kbFrozenVis = null;
let kbLastLogAt = 0;
let kbLastLogKey = '';
let fontFallbackCssInjected = false;
const kbTmpCam = new THREE.Vector3();
const kbTmpTarget = new THREE.Vector3();
const kbTmpDir = new THREE.Vector3();
const kbTmpRight = new THREE.Vector3();
const kbTmpUp = new THREE.Vector3();
const kbTmpView = new THREE.Vector3();

function smooth01(x) {
  return x * x * (3 - 2 * x);
}

/* ---------------- 统一 toast（非阻塞，自动消失） ---------------- */
let toastTimer = 0;

function showToast(message, durationMs) {
  const el = document.getElementById('wish-toast');
  if (!el) return;
  el.textContent = String(message == null ? '' : message);
  el.classList.add('is-visible');
  el.setAttribute('aria-hidden', 'false');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastTimer = 0;
    el.classList.remove('is-visible');
    el.setAttribute('aria-hidden', 'true');
  }, durationMs || CONFIG.ui.toastMs);
}

const SECURE_CONTEXT_TOAST = '需要用 https 网址打开才能使用麦克风/体感';

/* ---------------- 初始化 ---------------- */

function initWishSystem() {
  // 让挂在相机下的文字粒子进入 scene 的渲染树
  scene.add(camera);

  wishState.textMaterial = createGlowMaterial({
    size: CONFIG.wish.textPointSize,
    alpha: CONFIG.wish.textAlpha,
    attenuation: CONFIG.wish.textAttenuation,
    twinkleAmount: CONFIG.wish.textTwinkleAmount,
    twinkleSpeed: CONFIG.wish.textTwinkleSpeed,
    blending: THREE.NormalBlending
  });

  wishState.raycaster = new THREE.Raycaster();
  wishState.raycaster.params.Points.threshold = CONFIG.wish.raycasterThreshold;

  createWishTrailPool();
  createWishLampObjects();

  // 必须先恢复灯，再按灯数设置树的基础亮度
  loadStoredWishes();
  rebuildWishLampGeometry();
  updateTreeBaseBrightness();
}

function createWishLampObjects() {
  wishState.lampCoreMaterial = createGlowMaterial({
    size: CONFIG.wish.lampPointSize,
    alpha: CONFIG.wish.lampAlpha,
    attenuation: CONFIG.wish.lampAttenuation,
    twinkleAmount: CONFIG.wish.lampTwinkleAmount,
    twinkleSpeed: CONFIG.wish.lampTwinkleSpeed
  });

  wishState.lampHaloMaterial = createGlowMaterial({
    size: CONFIG.wish.lampHaloPointSize,
    alpha: CONFIG.wish.lampHaloAlpha,
    attenuation: CONFIG.wish.lampAttenuation,
    twinkleAmount: 0.03,
    twinkleSpeed: 0.35
  });

  const geometry = new THREE.BufferGeometry();
  wishState.lampGeometry = geometry;

  wishState.lampPoints = new THREE.Points(geometry, wishState.lampCoreMaterial);
  wishState.lampPoints.name = 'wish-lamps';
  wishState.lampPoints.frustumCulled = false;
  wishState.lampPoints.renderOrder = 4;
  wishState.lampPoints.visible = false;

  wishState.lampHaloPoints = new THREE.Points(geometry, wishState.lampHaloMaterial);
  wishState.lampHaloPoints.name = 'wish-lamp-halos';
  wishState.lampHaloPoints.frustumCulled = false;
  wishState.lampHaloPoints.renderOrder = 3.9;
  wishState.lampHaloPoints.visible = false;

  // 灯作为 treeGroup 的子物体：位置存树本地坐标，自转时仍贴在树上
  treeGroup.add(wishState.lampHaloPoints);
  treeGroup.add(wishState.lampPoints);
}

/* ---------------- 愿望灯 / localStorage ---------------- */

function assignLampRuntime(wish) {
  // 由 id + 时间派生确定性的尺寸/相位，刷新前后灯的样子保持一致
  const seed = String(wish.id) + ':' + String(wish.time);
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  const r1 = (h & 0xffff) / 65535;
  const r2 = ((h >>> 16) & 0xffff) / 65535;
  wish.size = CONFIG.wish.lampSizeMin +
    (CONFIG.wish.lampSizeMax - CONFIG.wish.lampSizeMin) * r1;
  wish.phase = r2 * Math.PI * 2;
}

function rebuildWishLampGeometry() {
  if (!wishState.lampPoints || !wishState.lampHaloPoints) return;

  const list = wishState.list;
  const count = list.length;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const palette = CONFIG.wish.lampColors;
  const tmp = wishState.tmpColor;

  for (let i = 0; i < count; i++) {
    const wish = list[i];
    const pos = wish.position;
    positions[i * 3] = pos[0];
    positions[i * 3 + 1] = pos[1];
    positions[i * 3 + 2] = pos[2];

    tmp.setHex(palette[wish.colorIndex % palette.length] || palette[0]);
    tmp.multiplyScalar(CONFIG.wish.lampColorGain);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;

    sizes[i] = wish.size;
    phases[i] = wish.phase;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const old = wishState.lampGeometry;
  wishState.lampGeometry = geometry;
  wishState.lampPoints.geometry = geometry;
  wishState.lampHaloPoints.geometry = geometry;
  // 0 盏灯时不提交空的 buffer/draw call
  wishState.lampPoints.visible = count > 0;
  wishState.lampHaloPoints.visible = count > 0;
  if (old && old !== geometry) old.dispose();
}

function loadStoredWishes() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(CONFIG.wish.storageKey);
  } catch (err) {
    return;
  }
  if (!raw) return;

  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return;
  }
  if (!Array.isArray(parsed)) return;

  const maxChars = CONFIG.wish.maxChars;
  const paletteLen = CONFIG.wish.lampColors.length;
  const maxRadius = CONFIG.tree.baseRadius * CONFIG.wish.storedRadiusScale;
  const maxY = CONFIG.tree.height;
  const loaded = [];

  for (let i = 0; i < parsed.length; i++) {
    const item = parsed[i];
    if (!item || typeof item !== 'object') continue;
    if (typeof item.text !== 'string') continue;

    const text = item.text.slice(0, maxChars);
    if (!text) continue;

    const pos = item.position;
    if (!Array.isArray(pos) || pos.length < 3) continue;

    let x = Number(pos[0]);
    let y = Number(pos[1]);
    let z = Number(pos[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) continue;

    // 容错：把损坏/越界的位置收回树附近
    const radius = Math.hypot(x, z);
    if (radius > maxRadius) {
      const k = maxRadius / radius;
      x *= k;
      z *= k;
    }
    y = THREE.MathUtils.clamp(y, 0, maxY);

    let colorIndex = Number.isFinite(item.colorIndex) ? Math.floor(item.colorIndex) : 0;
    colorIndex = ((colorIndex % paletteLen) + paletteLen) % paletteLen;

    const id = typeof item.id === 'string' && item.id
      ? item.id
      : 'restored-' + i + '-' + Date.now().toString(36);
    const time = Number.isFinite(item.time) ? item.time : Date.now();

    const wish = { id, text, colorIndex, position: [x, y, z], time };
    assignLampRuntime(wish);
    loaded.push(wish);
  }

  wishState.list = loaded;
}

function saveWishes() {
  try {
    const records = wishState.list.map((wish) => ({
      id: wish.id,
      text: wish.text,
      colorIndex: wish.colorIndex,
      position: [wish.position[0], wish.position[1], wish.position[2]],
      time: wish.time
    }));
    window.localStorage.setItem(CONFIG.wish.storageKey, JSON.stringify(records));
  } catch (err) {
    // 隐私模式 / 配额不足：静默退化为本次会话有效
  }
}

function pickLampLocalPosition() {
  const W = CONFIG.wish;
  const heightRatio = W.lampHeightMin + Math.random() * (W.lampHeightMax - W.lampHeightMin);
  const y = CONFIG.tree.height * heightRatio + (Math.random() - 0.5) * W.lampYJitter;
  const t = 1 - THREE.MathUtils.clamp(y / CONFIG.tree.height, 0.02, 1);
  const angle = Math.random() * Math.PI * 2;
  const surface = CONFIG.tree.baseRadius * t;
  const radius = surface * (W.lampInnerMin + Math.random() * (W.lampInnerMax - W.lampInnerMin));
  return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

function addWishRecord(text, colorIndex, localPos) {
  const wish = {
    id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
    text,
    colorIndex,
    position: [localPos.x, localPos.y, localPos.z],
    time: Date.now()
  };
  assignLampRuntime(wish);
  wishState.list.push(wish);
  rebuildWishLampGeometry();
  saveWishes();
  updateTreeBaseBrightness();
  return wish;
}

/* ---------------- 树的亮度接口 ---------------- */

function updateTreeBaseBrightness() {
  const perLamp = CONFIG.wish.treeBoostPerLamp;
  const boost = Math.min(wishState.list.length * perLamp, CONFIG.wish.treeBoostMax);
  wishState.baseBrightness = 1 + boost;
  if (treeMaterial) {
    treeMaterial.uniforms.uBrightness.value = wishState.baseBrightness;
  }
}

function triggerWishPulse() {
  wishState.pulseAt = clock.elapsedTime;
}

function updateTreeBrightness(elapsed) {
  if (!treeMaterial) return;
  let pulse = 0;
  const age = elapsed - wishState.pulseAt;
  const dur = CONFIG.wish.pulseDuration;
  if (age >= 0 && age <= dur) {
    // 0.5 秒内变亮再恢复
    pulse = CONFIG.wish.pulseAmount * Math.sin((age / dur) * Math.PI);
  }
  // 只改树自己的材质，星尘 / 雪 / 光环 / 爱心不受影响
  treeMaterial.uniforms.uBrightness.value = wishState.baseBrightness + pulse;
}

/* ---------------- 短命拖尾粒子池 ---------------- */

function createWishTrailPool() {
  const max = CONFIG.wish.trailMax;
  const positions = new Float32Array(max * 3);
  const colors = new Float32Array(max * 3);
  const sizes = new Float32Array(max);
  const phases = new Float32Array(max);

  for (let i = 0; i < max; i++) {
    positions[i * 3] = 0;
    positions[i * 3 + 1] = -999;
    positions[i * 3 + 2] = 0;
    sizes[i] = 0.7;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: CONFIG.wish.trailPointSize,
    alpha: CONFIG.wish.trailAlpha,
    attenuation: CONFIG.wish.trailAttenuation,
    twinkleAmount: 0.35,
    twinkleSpeed: 3.0
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 5;
  points.layers.set(WISH_LAYER_TEXT);
  scene.add(points);

  wishState.trail = {
    max,
    positions,
    colors,
    sizes,
    phases,
    geometry,
    points,
    life: new Float32Array(max),
    maxLife: new Float32Array(max),
    baseColor: new Float32Array(max * 3),
    velocity: new Float32Array(max * 3),
    cursor: 0
  };
}

function emitTrailParticle(x, y, z, vx, vy, vz, life) {
  const trail = wishState.trail;
  if (!trail) return;

  const i = trail.cursor;
  trail.cursor = (i + 1) % trail.max;

  trail.positions[i * 3] = x;
  trail.positions[i * 3 + 1] = y;
  trail.positions[i * 3 + 2] = z;
  trail.velocity[i * 3] = vx;
  trail.velocity[i * 3 + 1] = vy;
  trail.velocity[i * 3 + 2] = vz;

  const palette = CONFIG.wish.trailColors;
  const color = wishState.tmpColor.setHex(palette[(Math.random() * palette.length) | 0]);
  trail.baseColor[i * 3] = color.r;
  trail.baseColor[i * 3 + 1] = color.g;
  trail.baseColor[i * 3 + 2] = color.b;
  trail.colors[i * 3] = color.r;
  trail.colors[i * 3 + 1] = color.g;
  trail.colors[i * 3 + 2] = color.b;

  trail.sizes[i] = CONFIG.wish.trailSizeMin +
    Math.random() * (CONFIG.wish.trailSizeMax - CONFIG.wish.trailSizeMin);
  trail.life[i] = life;
  trail.maxLife[i] = life;

  // 加法混合下颜色 × 淡出系数，黑色即不可见，无需额外 alpha 属性
  trail.geometry.attributes.aSize.needsUpdate = true;
  trail.geometry.attributes.color.needsUpdate = true;
  trail.geometry.attributes.position.needsUpdate = true;
}

function updateWishTrailPool(dt) {
  const trail = wishState.trail;
  if (!trail) return;

  const { life, maxLife, positions, velocity, colors, baseColor, max } = trail;
  const dragBase = CONFIG.wish.trailDrag;

  for (let i = 0; i < max; i++) {
    const l = life[i];
    if (l <= 0) continue;

    const next = l - dt;
    if (next <= 0) {
      life[i] = 0;
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0;
      colors[i * 3 + 2] = 0;
      continue;
    }

    life[i] = next;
    positions[i * 3] += velocity[i * 3] * dt;
    positions[i * 3 + 1] += velocity[i * 3 + 1] * dt;
    positions[i * 3 + 2] += velocity[i * 3 + 2] * dt;

    const drag = Math.max(0, 1 - dt * dragBase);
    velocity[i * 3] *= drag;
    velocity[i * 3 + 1] *= drag;
    velocity[i * 3 + 2] *= drag;

    const k = next / maxLife[i];
    const fade = k * k;
    colors[i * 3] = baseColor[i * 3] * fade;
    colors[i * 3 + 1] = baseColor[i * 3 + 1] * fade;
    colors[i * 3 + 2] = baseColor[i * 3 + 2] * fade;
  }

  trail.geometry.attributes.position.needsUpdate = true;
  trail.geometry.attributes.color.needsUpdate = true;
}

/* ---------------- 愿望文字采样 ---------------- */

function injectWishFontFallback() {
  if (fontFallbackCssInjected) return;
  fontFallbackCssInjected = true;
  const href = CONFIG.wish.fontCdnFallback;
  if (!href) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensureWishFont(text) {
  const primary = CONFIG.wish.fontFamily;
  const fallback = CONFIG.wish.fontFallback;
  const timeout = CONFIG.wish.fontLoadTimeout;
  const fonts = document.fonts;
  const spec = CONFIG.wish.fontLoadSpec;

  async function tryLoad() {
    if (!fonts || !fonts.load) return false;
    try {
      await fonts.load(spec, text);
      return fonts.check ? fonts.check(spec, text) : true;
    } catch (err) {
      return false;
    }
  }

  const raced = await Promise.race([
    tryLoad().then((ok) => (ok ? 'ok' : 'miss')),
    new Promise((resolve) => setTimeout(() => resolve('timeout'), timeout))
  ]);
  if (raced === 'ok') return primary + ', ' + fallback;

  injectWishFontFallback();
  return fallback;
}

function wishCanvasFont(familyList, px) {
  return CONFIG.wish.fontWeight + ' ' + px + 'px ' + familyList;
}

function applyCanvasLetterSpacing(ctx, spacingPx) {
  if ('letterSpacing' in ctx) {
    ctx.letterSpacing = spacingPx + 'px';
    return true;
  }
  return false;
}

function measureChars(ctx, text, fontSize, spacingEm) {
  const gap = fontSize * spacingEm;
  const chars = [];
  let x = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const width = Math.max(ctx.measureText(ch).width, fontSize * 0.12);
    chars.push({ ch, x, width, index: i });
    x += width + (i === text.length - 1 ? 0 : gap);
  }
  return { chars, total: Math.max(x, 1) };
}

function drawWishTextToCanvas(ctx, text, font, fontSize, spacingEm, cx, cy) {
  ctx.font = font;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  if (applyCanvasLetterSpacing(ctx, fontSize * spacingEm)) {
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, cy);
    return;
  }
  const layout = measureChars(ctx, text, fontSize, spacingEm);
  const startX = cx - layout.total / 2;
  for (let i = 0; i < layout.chars.length; i++) {
    const item = layout.chars[i];
    ctx.fillText(item.ch, startX + item.x, cy);
  }
}

function countGlyphPixels(text, fontFamilyList) {
  const fontSize = CONFIG.wish.fontPx;
  const off = document.createElement('canvas');
  const spacing = CONFIG.wish.letterSpacingEm;
  const ctxProbe = off.getContext('2d', { willReadFrequently: true });
  if (!ctxProbe) return 0;
  const font = wishCanvasFont(fontFamilyList, fontSize);
  ctxProbe.font = font;
  applyCanvasLetterSpacing(ctxProbe, fontSize * spacing);
  const widthEst = Math.max(ctxProbe.measureText(text).width, fontSize) + fontSize * spacing * Math.max(0, text.length - 1);
  const cw = Math.max(32, Math.ceil(widthEst + fontSize));
  const ch = Math.max(32, Math.ceil(fontSize * 2));
  off.width = cw;
  off.height = ch;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return 0;
  ctx.clearRect(0, 0, cw, ch);
  drawWishTextToCanvas(ctx, text, font, fontSize, spacing, cw / 2, ch / 2);
  let pixels;
  try {
    pixels = ctx.getImageData(0, 0, cw, ch).data;
  } catch (err) {
    return 0;
  }
  const threshold = CONFIG.wish.sampleAlpha;
  let count = 0;
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] >= threshold) count += 1;
  }
  return count;
}

async function resolveWishFont(text) {
  const loaded = await ensureWishFont(text);
  if (countGlyphPixels(text, loaded) >= CONFIG.wish.minSamplePoints) return loaded;
  return CONFIG.wish.fontFallback;
}

function projectHeartScreenY() {
  const width = layoutWidth || sceneWidth || window.innerWidth;
  const height = layoutHeight || sceneHeight || window.innerHeight;
  if (width <= 0 || height <= 0) return null;
  camera.updateMatrixWorld(true);
  const v = wishState.tmpVec.set(
    0,
    CONFIG.tree.height + CONFIG.heart.yOffset,
    0
  );
  v.project(camera);
  if (Math.abs(v.z) > 1.2) return null;
  return (-v.y * 0.5 + 0.5) * height;
}

function positionOverlayLikeWish(el, options) {
  if (!el) return;
  const width = layoutWidth || window.innerWidth || 390;
  const height = layoutHeight || window.innerHeight || 844;
  const bandTop = height * CONFIG.wish.overlayTopMin;
  const bandBottom = height * CONFIG.wish.overlayTopMax;
  let y = (bandTop + bandBottom) * 0.5;

  const style = window.getComputedStyle(el);
  const fontPx = parseFloat(style.fontSize) || 40;
  const textHalf = Math.max(fontPx * 0.7, 16);
  const gap = Math.max(14, fontPx * 0.28);
  const heartY = projectHeartScreenY();
  if (heartY != null) {
    const maxCenter = heartY - gap - textHalf;
    y = Math.min(y, maxCenter);
    if (y + textHalf + gap > heartY) {
      y = heartY - gap - textHalf;
    }
  }
  y = Math.max(textHalf + 8, Math.min(y, bandBottom));
  if (heartY != null && y + textHalf + gap > heartY) {
    y = Math.max(textHalf + 8, heartY - gap - textHalf);
  }

  el.style.left = '50%';
  el.style.top = y + 'px';
  el.style.transform = 'translate(-50%, -50%)';
  if (!options || !options.keepFontSize) el.style.fontSize = '';

  const maxW = width * CONFIG.wish.overlayMaxWidthFrac;
  const box = el.getBoundingClientRect();
  if (box.width > maxW && box.width > 1) {
    const current = parseFloat(window.getComputedStyle(el).fontSize) || 40;
    el.style.fontSize = (current * maxW / box.width) + 'px';
  }
}

function positionWishOverlay() {
  positionOverlayLikeWish(wishOverlayEl);
}

function clearWishOverlay() {
  if (!wishOverlayEl) return;
  wishOverlayEl.classList.remove('is-on', 'is-out');
  wishOverlayEl.style.visibility = 'hidden';
  wishOverlayEl.style.opacity = '';
  wishOverlayEl.style.transform = 'translate(-50%, -50%)';
  wishOverlayEl.innerHTML = '';
}

async function playWishHtmlReveal(text, fontFamilyList) {
  if (!wishOverlayEl) {
    wishOverlayEl = document.getElementById('wish-text-overlay');
  }
  if (!wishOverlayEl) return;

  wishOverlayEl.style.fontFamily = fontFamilyList;
  wishOverlayEl.classList.remove('is-out');
  wishOverlayEl.style.opacity = '';
  wishOverlayEl.innerHTML = '';

  const units = Array.from(text);
  for (let i = 0; i < units.length; i++) {
    const span = document.createElement('span');
    span.className = 'ch';
    span.textContent = units[i] === ' ' ? '\u00a0' : units[i];
    wishOverlayEl.appendChild(span);
  }

  wishOverlayEl.style.visibility = 'visible';
  wishOverlayEl.classList.add('is-on');
  positionWishOverlay();
  void wishOverlayEl.offsetWidth;

  const spans = wishOverlayEl.querySelectorAll('.ch');
  const stagger = CONFIG.wish.charStagger;
  const fade = CONFIG.wish.charFadeTime;
  for (let i = 0; i < spans.length; i++) {
    spans[i].style.transitionDelay = (i * stagger) + 's';
    spans[i].classList.add('is-in');
  }

  await waitMs((Math.max(0, units.length - 1) * stagger + fade) * 1000);
  positionWishOverlay();
  await waitMs(CONFIG.wish.textHold * 1000);
}

function fadeWishOverlay() {
  if (!wishOverlayEl) return;
  wishOverlayEl.classList.add('is-out');
  const ms = CONFIG.wish.htmlFadeTime * 1000;
  setTimeout(() => {
    if (wishOverlayEl && wishOverlayEl.classList.contains('is-out')) {
      clearWishOverlay();
    }
  }, ms + 40);
}

/* ---------------- 愿望文字采样（按 HTML 叠加层的屏幕位置） ---------------- */

function sampleWishTextFromOverlay(text, fontFamilyList, overlayEl) {
  const W = CONFIG.wish;
  if (!overlayEl) return null;

  const rect = overlayEl.getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;

  const style = window.getComputedStyle(overlayEl);
  const cssFontPx = parseFloat(style.fontSize) || 40;
  const scale = Math.max(2, Math.round(W.fontPx / Math.max(cssFontPx, 1)));
  const cw = Math.max(8, Math.ceil(rect.width * scale));
  const ch = Math.max(8, Math.ceil(rect.height * scale));

  const off = document.createElement('canvas');
  off.width = cw;
  off.height = ch;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  const font = wishCanvasFont(fontFamilyList, cssFontPx * scale);
  ctx.clearRect(0, 0, cw, ch);
  drawWishTextToCanvas(ctx, text, font, cssFontPx * scale, W.letterSpacingEm, cw / 2, ch / 2);

  let pixels = null;
  try {
    pixels = ctx.getImageData(0, 0, cw, ch).data;
  } catch (err) {
    return null;
  }

  const step = Math.max(1, W.sampleStep | 0);
  const hits = [];
  const glowHits = [];

  function alphaAt(x, y) {
    if (x < 0 || y < 0 || x >= cw || y >= ch) return 0;
    return pixels[(y * cw + x) * 4 + 3];
  }

  function edgeDist(x, y) {
    const reach = 5;
    let best = reach;
    for (let dy = -reach; dy <= reach; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        if (dx === 0 && dy === 0) continue;
        if (alphaAt(x + dx, y + dy) < W.sampleAlpha) {
          const d = Math.hypot(dx, dy);
          if (d < best) best = d;
        }
      }
    }
    return best;
  }

  for (let y = 0; y < ch; y += step) {
    for (let x = 0; x < cw; x += step) {
      const a = alphaAt(x, y);
      if (a >= W.sampleAlpha) {
        hits.push(x, y, a, edgeDist(x, y));
      } else if (a > 0) {
        glowHits.push(x, y, a);
      } else {
        let near = false;
        const dlt = W.glowDilatePx;
        for (let oy = -dlt; oy <= dlt && !near; oy++) {
          for (let ox = -dlt; ox <= dlt; ox++) {
            if (ox * ox + oy * oy > dlt * dlt) continue;
            if (alphaAt(x + ox, y + oy) >= W.sampleAlpha) {
              near = true;
              break;
            }
          }
        }
        if (near) glowHits.push(x, y, 10);
      }
    }
  }

  const rawCount = hits.length / 4;
  if (rawCount < W.minSamplePoints) {
    return { tooFew: true, rawCount: rawCount };
  }

  const target = Math.round(THREE.MathUtils.clamp(
    W.particleMin + text.length * (W.particlePerChar * 0.25),
    W.particleMin,
    W.particleMax
  ));
  const glowCount = Math.round(target * 0.22);
  const coreCount = target - glowCount;

  const width = canvasRect.width || layoutWidth || window.innerWidth || 390;
  const height = canvasRect.height || layoutHeight || window.innerHeight || 844;
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5);
  const depth = W.textCameraDepth;
  const aspect = width / Math.max(height, 1);
  const shatter = W.shatterPx * ((2 * depth * tanHalf) / height);

  const positions = new Float32Array(target * 3);
  const burst = new Float32Array(target * 3);
  const colors = new Float32Array(target * 3);
  const sizes = new Float32Array(target);
  const phases = new Float32Array(target);
  const coreColor = new THREE.Color(W.textCoreColor);
  const edgeColor = new THREE.Color(W.textEdgeColor);
  const glowColor = new THREE.Color(W.textGlowColor);
  const tmp = wishState.tmpColor;

  function screenToCamera(pageX, pageY, out, i) {
    const cx = pageX - canvasRect.left;
    const cy = pageY - canvasRect.top;
    const ndcX = (cx / width) * 2 - 1;
    const ndcY = -((cy / height) * 2 - 1);
    out[i * 3] = ndcX * depth * tanHalf * aspect;
    out[i * 3 + 1] = ndcY * depth * tanHalf;
    out[i * 3 + 2] = -depth;
  }

  function placeParticle(i, x, y, kind, dist, alpha) {
    const jx = (Math.random() - 0.5) * 2 * W.sampleJitterPx;
    const jy = (Math.random() - 0.5) * 2 * W.sampleJitterPx;
    const pageX = rect.left + (x + jx) / scale;
    const pageY = rect.top + (y + jy) / scale;
    screenToCamera(pageX, pageY, positions, i);

    const ang = Math.random() * Math.PI * 2;
    const rad = shatter * (0.35 + Math.random());
    burst[i * 3] = Math.cos(ang) * rad;
    burst[i * 3 + 1] = Math.sin(ang) * rad * 0.7 + rad * 0.15;
    burst[i * 3 + 2] = (Math.random() - 0.5) * rad * 0.45;

    if (kind === 'glow') {
      tmp.copy(glowColor).multiplyScalar(W.textGlowGain);
      sizes[i] = W.textGlowSize * (0.8 + Math.random() * 0.4);
    } else {
      const inner = THREE.MathUtils.clamp((dist - 0.7) / 4.0, 0, 1);
      const ink = THREE.MathUtils.clamp(alpha / 255, 0, 1);
      tmp.copy(edgeColor).lerp(coreColor, Math.max(inner, ink * 0.35));
      tmp.multiplyScalar(W.textColorGain);
      sizes[i] = W.textSizeMin + Math.random() * (W.textSizeMax - W.textSizeMin);
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
    phases[i] = Math.random() * Math.PI * 2;
  }

  for (let i = 0; i < coreCount; i++) {
    const pick = (Math.random() * rawCount) | 0;
    const s = pick * 4;
    placeParticle(i, hits[s], hits[s + 1], 'core', hits[s + 3], hits[s + 2]);
  }

  const glowUsable = glowHits.length / 3;
  for (let i = 0; i < glowCount; i++) {
    if (glowUsable > 0) {
      const pick = (Math.random() * glowUsable) | 0;
      const s = pick * 3;
      placeParticle(coreCount + i, glowHits[s], glowHits[s + 1], 'glow', 0, glowHits[s + 2]);
    } else {
      const pick = (Math.random() * rawCount) | 0;
      const s = pick * 4;
      placeParticle(coreCount + i, hits[s], hits[s + 1], 'glow', 0, 20);
    }
  }

  return {
    tooFew: false,
    rawCount,
    positions,
    burst,
    colors,
    sizes,
    phases,
    count: target
  };
}

function sampleWishTextWithFallback(text, fontFamilyList, overlayEl) {
  let sampled = sampleWishTextFromOverlay(text, fontFamilyList, overlayEl);
  if (sampled && !sampled.tooFew) return { sampled, family: fontFamilyList };

  const fallback = CONFIG.wish.fontFallback;
  if (overlayEl) overlayEl.style.fontFamily = fallback;
  positionWishOverlay();
  sampled = sampleWishTextFromOverlay(text, fallback, overlayEl);
  if (sampled && !sampled.tooFew) return { sampled, family: fallback };
  return { sampled: null, family: fallback };
}

/* ---------------- 许愿动画 ---------------- */

function spawnWishParticles(text, sampled, colorIndex, lampLocal) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(sampled.positions.slice(), 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(sampled.colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sampled.sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(sampled.phases, 1));

  const points = new THREE.Points(geometry, wishState.textMaterial);
  points.frustumCulled = false;
  points.renderOrder = 10;
  points.layers.set(WISH_LAYER_TEXT);
  camera.add(points);

  wishState.fx.push({
    text,
    colorIndex,
    lampLocal,
    points,
    geometry,
    count: sampled.count,
    formed: sampled.positions,
    burst: sampled.burst,
    mid: new Float32Array(sampled.count * 3),
    phase: 'shatter',
    tt: 0,
    holdClock: 0,
    trailAcc: 0,
    done: false,
    centroid: new THREE.Vector3(),
    startWorld: null,
    offsets: null,
    clusterOffsets: null,
    pathStart: new THREE.Vector3(),
    pathEnd: new THREE.Vector3(),
    theta0: 0,
    r0: 0,
    r1: 0,
    y0: 0,
    y1: 0
  });
}

function updateWishShatter(fx) {
  const u = smooth01(THREE.MathUtils.clamp(fx.tt / CONFIG.wish.shatterTime, 0, 1));
  const attr = fx.geometry.attributes.position;
  const formed = fx.formed;
  const burst = fx.burst;
  for (let i = 0; i < fx.count; i++) {
    attr.setXYZ(
      i,
      formed[i * 3] + burst[i * 3] * u,
      formed[i * 3 + 1] + burst[i * 3 + 1] * u,
      formed[i * 3 + 2] + burst[i * 3 + 2] * u
    );
  }
  attr.needsUpdate = true;
}

function beginWishGather(fx) {
  const attr = fx.geometry.attributes.position;
  const count = fx.count;
  const mid = fx.mid;
  const centroid = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const x = attr.getX(i);
    const y = attr.getY(i);
    const z = attr.getZ(i);
    mid[i * 3] = x;
    mid[i * 3 + 1] = y;
    mid[i * 3 + 2] = z;
    centroid.x += x;
    centroid.y += y;
    centroid.z += z;
  }
  centroid.multiplyScalar(1 / Math.max(count, 1));
  fx.centroid.copy(centroid);

  const cluster = new Float32Array(count * 3);
  const clusterR = CONFIG.wish.clusterRadius;
  for (let i = 0; i < count; i++) {
    const ox = mid[i * 3] - centroid.x;
    const oy = mid[i * 3 + 1] - centroid.y;
    const oz = mid[i * 3 + 2] - centroid.z;
    const len = Math.hypot(ox, oy, oz) || 1;
    const r = clusterR * (CONFIG.wish.clusterMinScale + Math.random() * CONFIG.wish.clusterSpread);
    cluster[i * 3] = (ox / len) * r + (Math.random() - 0.5) * clusterR * CONFIG.wish.clusterOffsetJitter;
    cluster[i * 3 + 1] = (oy / len) * r + (Math.random() - 0.5) * clusterR * CONFIG.wish.clusterOffsetJitter;
    cluster[i * 3 + 2] = (oz / len) * r + (Math.random() - 0.5) * clusterR * CONFIG.wish.clusterOffsetJitter;
  }
  fx.clusterOffsets = cluster;
  fx.phase = 'gather';
  fx.tt = 0;
}

function updateWishGather(fx) {
  const u = smooth01(THREE.MathUtils.clamp(fx.tt / CONFIG.wish.gatherTime, 0, 1));
  const attr = fx.geometry.attributes.position;
  const mid = fx.mid;
  const cluster = fx.clusterOffsets;
  const c = fx.centroid;
  for (let i = 0; i < fx.count; i++) {
    attr.setXYZ(
      i,
      mid[i * 3] + (c.x + cluster[i * 3] - mid[i * 3]) * u,
      mid[i * 3 + 1] + (c.y + cluster[i * 3 + 1] - mid[i * 3 + 1]) * u,
      mid[i * 3 + 2] + (c.z + cluster[i * 3 + 2] - mid[i * 3 + 2]) * u
    );
  }
  attr.needsUpdate = true;
}

function beginWishFlight(fx) {
  const count = fx.count;
  const attr = fx.geometry.attributes.position;
  const start = new Float32Array(count * 3);
  const centroid = new THREE.Vector3();
  const v = wishState.tmpVec;

  camera.updateMatrixWorld(true);

  for (let i = 0; i < count; i++) {
    v.set(attr.getX(i), attr.getY(i), attr.getZ(i)).applyMatrix4(camera.matrixWorld);
    start[i * 3] = v.x;
    start[i * 3 + 1] = v.y;
    start[i * 3 + 2] = v.z;
    centroid.x += v.x;
    centroid.y += v.y;
    centroid.z += v.z;
  }
  centroid.multiplyScalar(1 / Math.max(count, 1));

  const offsets = new Float32Array(count * 3);
  const cluster = fx.clusterOffsets || new Float32Array(count * 3);
  // cluster is still in camera space; rebuild small orb offsets in world from current positions
  for (let i = 0; i < count; i++) {
    offsets[i * 3] = start[i * 3] - centroid.x;
    offsets[i * 3 + 1] = start[i * 3 + 1] - centroid.y;
    offsets[i * 3 + 2] = start[i * 3 + 2] - centroid.z;
  }

  camera.remove(fx.points);
  scene.add(fx.points);
  fx.points.position.set(0, 0, 0);
  fx.points.quaternion.identity();
  fx.points.scale.set(1, 1, 1);
  fx.points.layers.set(WISH_LAYER_TEXT);

  for (let i = 0; i < count; i++) {
    attr.setXYZ(i, start[i * 3], start[i * 3 + 1], start[i * 3 + 2]);
  }
  attr.needsUpdate = true;

  const end = wishState.tmpVec2
    .copy(fx.lampLocal)
    .applyAxisAngle(WISH_UP, treeGroup.rotation.y);

  const r0raw = Math.hypot(centroid.x, centroid.z);
  const rMax = CONFIG.wish.spiralMaxRadius;
  const r0 = Math.min(r0raw || rMax, rMax);
  const r1 = Math.hypot(end.x, end.z);
  let theta0 = Math.atan2(centroid.z, centroid.x);
  if (!Number.isFinite(theta0)) theta0 = 0;

  fx.startWorld = start;
  fx.offsets = offsets;
  fx.clusterOffsets = cluster;
  fx.centroid.copy(centroid);
  fx.pathStart.copy(centroid);
  fx.pathEnd.copy(end);
  fx.theta0 = theta0;
  fx.r0 = r0;
  fx.r1 = r1;
  fx.y0 = centroid.y;
  fx.y1 = end.y;
  fx.phase = 'flight';
  fx.tt = 0;
  fx.trailAcc = 0;
}

function emitFlightTrailFrom(fx) {
  const W = CONFIG.wish;
  const attr = fx.geometry.attributes.position;
  const idx = (Math.random() * fx.count) | 0;
  const spread = W.trailSpread;
  const drift = W.trailDriftSpeed;

  emitTrailParticle(
    attr.getX(idx) + (Math.random() - 0.5) * spread,
    attr.getY(idx) + (Math.random() - 0.5) * spread,
    attr.getZ(idx) + (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * drift,
    (Math.random() - 0.25) * drift,
    (Math.random() - 0.5) * drift,
    W.trailLifeMin + Math.random() * (W.trailLifeMax - W.trailLifeMin)
  );
}

function emitImpactBurst(center) {
  const W = CONFIG.wish;
  const jitter = W.impactJitter;

  for (let i = 0; i < W.impactRingCount; i++) {
    const ang = (i / W.impactRingCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
    const speed = W.impactRingSpeed * (0.85 + Math.random() * 0.3);
    const life = W.trailLifeMin + Math.random() * (W.trailLifeMax - W.trailLifeMin);
    emitTrailParticle(
      center.x + (Math.random() - 0.5) * jitter,
      center.y + (Math.random() - 0.5) * jitter,
      center.z + (Math.random() - 0.5) * jitter,
      Math.cos(ang) * speed,
      (Math.random() - 0.15) * 0.35,
      Math.sin(ang) * speed,
      life
    );
  }

  for (let i = 0; i < W.impactSparkCount; i++) {
    const u = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const speed = W.impactSparkSpeedMin + Math.random() * (W.impactSparkSpeedMax - W.impactSparkSpeedMin);
    const life = W.trailLifeMin + Math.random() * (W.trailLifeMax - W.trailLifeMin);
    emitTrailParticle(
      center.x + (Math.random() - 0.5) * jitter,
      center.y + (Math.random() - 0.5) * jitter,
      center.z + (Math.random() - 0.5) * jitter,
      Math.cos(phi) * s * speed,
      Math.abs(u) * speed,
      Math.sin(phi) * s * speed,
      life
    );
  }
}

function impactWish(fx) {
  const world = wishState.tmpVec2
    .copy(fx.lampLocal)
    .applyAxisAngle(WISH_UP, treeGroup.rotation.y);

  emitImpactBurst(world);
  addWishRecord(fx.text, fx.colorIndex, fx.lampLocal);
  triggerWishPulse();
  jumpHeart();
  setWishBusy(false);
}

function wishFlightCenter(fx, u, target) {
  const W = CONFIG.wish;
  const eased = smooth01(u);
  const theta = fx.theta0 + Math.PI * 2 * W.spiralTurns * eased;
  const r = THREE.MathUtils.lerp(fx.r0, fx.r1, eased);
  const y = THREE.MathUtils.lerp(fx.y0, fx.y1, eased);

  const spiralX = Math.cos(theta) * r;
  const spiralZ = Math.sin(theta) * r;

  // 起点若比允许半径远，前一小段先收拢到树旁再 spiral，避免飞出画面
  const approach = smooth01(THREE.MathUtils.clamp(u / Math.max(W.approachTime / W.flyTime, 0.08), 0, 1));
  const x = fx.pathStart.x + (spiralX - fx.pathStart.x) * Math.max(approach, eased);
  const z = fx.pathStart.z + (spiralZ - fx.pathStart.z) * Math.max(approach, eased);
  const yy = fx.pathStart.y + (y - fx.pathStart.y) * Math.max(approach, eased);

  target.set(x, yy, z);
  return target;
}

function updateWishFlight(fx, dt) {
  const W = CONFIG.wish;
  const u = THREE.MathUtils.clamp(fx.tt / W.flyTime, 0, 1);

  const target = wishState.tmpVec
    .copy(fx.lampLocal)
    .applyAxisAngle(WISH_UP, treeGroup.rotation.y);
  fx.pathEnd.copy(target);
  fx.r1 = Math.hypot(target.x, target.z);
  fx.y1 = target.y;

  const center = wishFlightCenter(fx, u, wishState.tmpVec2);

  const attr = fx.geometry.attributes.position;
  const offsets = fx.offsets;
  const spin = fx.tt * 4.5;
  const cs = Math.cos(spin);
  const sn = Math.sin(spin);

  for (let i = 0; i < fx.count; i++) {
    const ox = offsets[i * 3];
    const oy = offsets[i * 3 + 1];
    const oz = offsets[i * 3 + 2];
    const rx = ox * cs - oz * sn;
    const rz = ox * sn + oz * cs;
    attr.setXYZ(i, center.x + rx, center.y + oy, center.z + rz);
  }
  attr.needsUpdate = true;

  fx.trailAcc += dt * W.trailPerSecond;
  while (fx.trailAcc >= 1) {
    fx.trailAcc -= 1;
    emitFlightTrailFrom(fx);
  }

  if (u >= 1) fx.done = true;
}

function updateWishFx(dt) {
  updateWishTrailPool(dt);

  for (let i = wishState.fx.length - 1; i >= 0; i--) {
    const fx = wishState.fx[i];
    fx.tt += dt;

    if (fx.phase === 'shatter') {
      updateWishShatter(fx);
      if (fx.tt >= CONFIG.wish.shatterTime) beginWishGather(fx);
      continue;
    }

    if (fx.phase === 'gather') {
      updateWishGather(fx);
      if (fx.tt >= CONFIG.wish.gatherTime) beginWishFlight(fx);
      continue;
    }

    if (fx.phase !== 'flight') continue;

    updateWishFlight(fx, dt);

    if (fx.done) {
      impactWish(fx);
      fx.points.removeFromParent();
      fx.geometry.dispose();
      wishState.fx.splice(i, 1);
    }
  }
}

/* ---------------- 点击愿望灯 ---------------- */

function showWishResult(text) {
  if (!wishResultEl) return;
  wishResultEl.textContent = text;
  wishResultEl.classList.add('is-visible');

  if (wishResultTimer) clearTimeout(wishResultTimer);
  wishResultTimer = setTimeout(() => {
    wishResultEl.classList.remove('is-visible');
    wishResultTimer = 0;
  }, CONFIG.ui.resultHoldMs);
}

function pickWishAt(clientX, clientY) {
  if (!wishState.lampPoints || wishState.list.length === 0) return null;

  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  wishState.ndc.set(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  wishState.raycaster.setFromCamera(wishState.ndc, camera);

  const hits = wishState.raycaster.intersectObject(wishState.lampPoints, false);
  if (!hits.length) return null;

  const index = hits[0].index;
  if (index == null) return null;
  return wishState.list[index] || null;
}

/* ============================================================
 * CHARGE / FIREWORK（第 7 步）
 * - 长按画布：光点在手指处聚拢并越来越亮
 * - 移动超过 tapMaxMovePx：取消蓄力，交还给 OrbitControls 旋转
 * - 按住达到 charge.holdMs 后松开：从世界坐标树尖炸开烟花
 * - 蓄力光点与烟花都使用预分配 Points，独立 overlay 层渲染，
 *   不经过全场景 Bloom，避免糊成白块
 * ============================================================ */

const chargeState = {
  active: false,
  pointerId: null,
  startedAt: 0,
  power: 0,
  anchor: new THREE.Vector3(),
  anchorOk: false,
  ndc: new THREE.Vector2(),
  raycaster: new THREE.Raycaster(),
  plane: new THREE.Plane(),
  planePoint: new THREE.Vector3(),
  normal: new THREE.Vector3(),
  right: new THREE.Vector3(),
  up: new THREE.Vector3(),
  points: null,
  material: null,
  geometry: null,
  count: 0,
  positions: null,
  baseAngle: null,
  radiusFactor: null,
  angleDir: null,
  wobble: null
};

const fireworkState = {
  pool: null,
  tip: new THREE.Vector3(),
  tmpColor: new THREE.Color(),
  // 已放出、尚未结束的烟花时间戳，用于并发上限
  bursts: []
};

function isUiPointerTarget(target) {
  if (!target || target === canvas) return false;
  if (typeof target.closest === 'function') {
    return !!target.closest(
      '#wish-input-bar, #gift-panel, #gift-intro, #sensor-buttons, .sensor-btn, #wish-result, #wish-hud, #wish-error'
    );
  }
  return true;
}

function initChargeGlow() {
  const C = CONFIG.charge;
  const count = isMobileDevice() ? C.countMobile : C.countDesktop;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const baseAngle = new Float32Array(count);
  const radiusFactor = new Float32Array(count);
  const angleDir = new Float32Array(count);
  const wobble = new Float32Array(count);
  const tmp = new THREE.Color();
  const palette = C.colors;

  for (let i = 0; i < count; i++) {
    baseAngle[i] = Math.random() * Math.PI * 2;
    radiusFactor[i] = 0.35 + Math.random() * 0.65;
    angleDir[i] = Math.random() < 0.5 ? -1 : 1;
    wobble[i] = Math.random() * 2 - 1;
    sizes[i] = C.sizeMin + Math.random() * (C.sizeMax - C.sizeMin);
    phases[i] = Math.random() * Math.PI * 2;

    tmp.setHex(palette[(Math.random() * palette.length) | 0]);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: C.pointSize,
    alpha: C.alpha,
    attenuation: C.attenuation,
    twinkleAmount: 0.55,
    twinkleSpeed: 4.6
  });
  material.uniforms.uBrightness.value = C.brightnessMin;
  material.uniforms.uAlpha.value = C.alpha * 0.35;

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 8;
  points.layers.set(WISH_LAYER_TEXT);
  points.visible = false;
  scene.add(points);

  chargeState.points = points;
  chargeState.material = material;
  chargeState.geometry = geometry;
  chargeState.count = count;
  chargeState.positions = positions;
  chargeState.baseAngle = baseAngle;
  chargeState.radiusFactor = radiusFactor;
  chargeState.angleDir = angleDir;
  chargeState.wobble = wobble;
}

function updateChargeAnchor(clientX, clientY) {
  const cs = chargeState;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    cs.anchorOk = false;
    return;
  }

  cs.ndc.set(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  camera.updateMatrixWorld();
  cs.raycaster.setFromCamera(cs.ndc, camera);
  camera.getWorldDirection(cs.normal);
  cs.planePoint.set(
    treeGroup.position.x,
    treeGroup.position.y + CONFIG.tree.height * CONFIG.charge.planeHeightRatio,
    treeGroup.position.z
  );
  cs.plane.setFromNormalAndCoplanarPoint(cs.normal, cs.planePoint);
  cs.anchorOk = !!cs.raycaster.ray.intersectPlane(cs.plane, cs.anchor);
}

function beginPointerCharge(event) {
  if (interactionLocked) return false;
  const cs = chargeState;
  cs.active = true;
  cs.pointerId = event.pointerId;
  cs.startedAt = performance.now();
  cs.power = 0;
  cs.anchorOk = false;
  // 与 OrbitControls 共用同一次 pointer 序列；尚未移动时先不让相机转动
  controls.enableRotate = false;
  try {
    canvas.setPointerCapture(event.pointerId);
  } catch (err) {
    // 部分浏览器/场景下 capture 不可用：不影响后续 pointerup
  }
  updateChargeAnchor(event.clientX, event.clientY);
  return true;
}

function cancelPointerCharge() {
  const cs = chargeState;
  cs.active = false;
  cs.pointerId = null;
  cs.power = 0;
  cs.anchorOk = false;
  if (cs.points) cs.points.visible = false;
  // 一旦判定为拖动 / 取消，立刻把旋转还给 OrbitControls
  controls.enableRotate = true;
}

function releasePointerCharge(pointerId, moved, targetOk, duration) {
  const cs = chargeState;
  if (!cs.active || cs.pointerId !== pointerId) return false;

  const shouldFire = targetOk && !moved && !interactionLocked &&
    duration >= CONFIG.charge.holdMs;
  const power = THREE.MathUtils.clamp(
    duration / CONFIG.charge.fullChargeMs,
    0,
    1
  );

  cancelPointerCharge();
  if (!shouldFire) return false;

  spawnFirework(power);
  return true;
}

function updateCharge(elapsed) {
  const cs = chargeState;
  if (!cs.active) {
    if (cs.points && cs.points.visible) cs.points.visible = false;
    return;
  }
  if (interactionLocked) {
    cancelPointerCharge();
    return;
  }
  if (!cs.points || !cs.geometry || !cs.anchorOk) {
    if (cs.points) cs.points.visible = false;
    return;
  }

  const C = CONFIG.charge;
  cs.power = THREE.MathUtils.clamp(
    (performance.now() - cs.startedAt) / C.fullChargeMs,
    0,
    1
  );

  camera.updateMatrixWorld();
  cs.right.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
  cs.up.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

  const radius = THREE.MathUtils.lerp(C.radiusStart, C.radiusEnd, cs.power);
  const spin = C.swirlSpeed * (0.5 + 1.1 * cs.power);
  const positions = cs.positions;
  const depth = 0.06 * (1 - cs.power);

  for (let i = 0; i < cs.count; i++) {
    const angle = cs.baseAngle[i] + elapsed * spin * cs.angleDir[i];
    const r = radius * cs.radiusFactor[i];
    const ox = Math.cos(angle) * r;
    const oy = Math.sin(angle) * r;
    const oz = cs.wobble[i] * depth;
    positions[i * 3] = cs.anchor.x + cs.right.x * ox + cs.up.x * oy + cs.normal.x * oz;
    positions[i * 3 + 1] = cs.anchor.y + cs.right.y * ox + cs.up.y * oy + cs.normal.y * oz;
    positions[i * 3 + 2] = cs.anchor.z + cs.right.z * ox + cs.up.z * oy + cs.normal.z * oz;
  }

  cs.geometry.attributes.position.needsUpdate = true;
  cs.material.uniforms.uBrightness.value = C.brightnessMin +
    (C.brightnessMax - C.brightnessMin) * cs.power;
  cs.material.uniforms.uAlpha.value = C.alpha * (0.35 + 0.65 * cs.power);
  cs.points.visible = true;
}

function initFireworkPool() {
  const F = CONFIG.firework;
  const max = isMobileDevice() ? F.poolMobile : F.poolDesktop;
  const positions = new Float32Array(max * 3);
  const colors = new Float32Array(max * 3);
  const sizes = new Float32Array(max);
  const phases = new Float32Array(max);
  const alphas = new Float32Array(max);
  const life = new Float32Array(max);
  const maxLife = new Float32Array(max);
  const velocity = new Float32Array(max * 3);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));

  const material = createFireworkMaterial({
    size: F.pointSize,
    alpha: F.alpha,
    attenuation: F.attenuation
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 7;
  points.layers.set(WISH_LAYER_TEXT);
  points.visible = false;
  scene.add(points);

  fireworkState.pool = {
    max,
    positions,
    colors,
    sizes,
    phases,
    alphas,
    life,
    maxLife,
    velocity,
    geometry,
    points,
    cursor: 0,
    live: 0
  };
}

function createFireworkMaterial({ size, alpha, attenuation }) {
  // 独立材质：逐粒子 alpha + NormalBlending。粒子多、又叠在树顶时不会
  // 像 AdditiveBlending 那样把中心累加成白块；淡出也只降 alpha，不会留下黑点。
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: size },
      uAlpha: { value: alpha },
      uDpr: { value: renderer.getPixelRatio() },
      uAttenuation: { value: attenuation }
    },
    vertexShader: `
      attribute vec3 color;
      attribute float aSize;
      attribute float aPhase;
      attribute float aAlpha;

      uniform float uTime;
      uniform float uSize;
      uniform float uDpr;
      uniform float uAttenuation;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vTwinkle;

      void main() {
        vColor = color;
        vAlpha = aAlpha;
        float wave = 0.5 + 0.5 * sin(uTime * 4.2 + aPhase);
        vTwinkle = 0.78 + 0.22 * wave;

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uSize * aSize * uDpr * (uAttenuation / max(-mvPosition.z, 0.1));
        gl_PointSize = clamp(gl_PointSize, 1.0, 36.0);

        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uAlpha;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vTwinkle;

      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        float d = length(p);
        float soft = smoothstep(0.5, 0.05, d);
        float a = pow(soft, 1.6) * uAlpha * vAlpha * vTwinkle;

        if (a < 0.004) discard;

        gl_FragColor = vec4(vColor * (0.88 + 0.22 * vTwinkle), a);

        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending
  });

  glowMaterials.push(material);
  return material;
}

function spawnFirework(power) {
  const pool = fireworkState.pool;
  if (!pool) return;

  const F = CONFIG.firework;
  const now = performance.now();
  fireworkState.bursts = fireworkState.bursts.filter((end) => end > now);
  const maxConcurrent = isMobileDevice() ? 3 : 4;
  if (fireworkState.bursts.length >= maxConcurrent) return;

  // 世界坐标树尖：treeGroup 可能自转 / 带体感偏移，必须走 localToWorld
  fireworkState.tip.set(0, CONFIG.tree.height - F.tipOffset, 0);
  treeGroup.localToWorld(fireworkState.tip);
  const tip = fireworkState.tip;

  const p = THREE.MathUtils.clamp(power, 0, 1);
  const baseCount = isMobileDevice()
    ? F.particlesMobile
    : F.particlesDesktop;
  const count = Math.max(40, Math.round(baseCount * (0.55 + 0.45 * p)));

  const palette = F.colors;
  const primary = palette[(Math.random() * palette.length) | 0];
  const secondary = palette[(Math.random() * palette.length) | 0];
  const tmpColor = fireworkState.tmpColor;

  for (let n = 0; n < count; n++) {
    const i = pool.cursor;
    pool.cursor = (i + 1) % pool.max;
    if (pool.life[i] <= 0) pool.live++;

    let dx;
    let dy;
    let dz;
    if (Math.random() < F.ringRatio) {
      // 少量粒子走赤道环，形成烟花的花瓣层次
      const a = Math.random() * Math.PI * 2;
      dx = Math.cos(a);
      dy = (Math.random() - 0.5) * 0.22;
      dz = Math.sin(a);
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      dx /= len;
      dy /= len;
      dz /= len;
    } else {
      // 均匀球面方向
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      dx = s * Math.cos(a);
      dy = u;
      dz = s * Math.sin(a);
    }

    const speed = (F.speedMin + Math.random() * (F.speedMax - F.speedMin)) *
      (0.65 + 0.55 * p) * (0.72 + 0.28 * Math.random());

    const ix = i * 3;
    pool.positions[ix] = tip.x + dx * 0.04;
    pool.positions[ix + 1] = tip.y + dy * 0.04;
    pool.positions[ix + 2] = tip.z + dz * 0.04;
    pool.velocity[ix] = dx * speed;
    pool.velocity[ix + 1] = dy * speed;
    pool.velocity[ix + 2] = dz * speed;

    if (Math.random() < 0.18) {
      tmpColor.setHex(F.coreColor);
    } else if (Math.random() < 0.28) {
      tmpColor.setHex(secondary);
    } else {
      tmpColor.setHex(primary);
    }
    tmpColor.multiplyScalar(F.colorGain * (0.78 + Math.random() * 0.34));
    pool.baseColor[ix] = tmpColor.r;
    pool.baseColor[ix + 1] = tmpColor.g;
    pool.baseColor[ix + 2] = tmpColor.b;
    pool.colors[ix] = tmpColor.r;
    pool.colors[ix + 1] = tmpColor.g;
    pool.colors[ix + 2] = tmpColor.b;

    const l = F.lifeMin + Math.random() * (F.lifeMax - F.lifeMin);
    pool.life[i] = l;
    pool.maxLife[i] = l;
    pool.sizes[i] = F.sizeMin + Math.random() * (F.sizeMax - F.sizeMin);
    pool.phases[i] = Math.random() * Math.PI * 2;
  }

  pool.geometry.attributes.position.needsUpdate = true;
  pool.geometry.attributes.color.needsUpdate = true;
  pool.geometry.attributes.aSize.needsUpdate = true;
  pool.geometry.attributes.aPhase.needsUpdate = true;
  pool.points.visible = true;
  fireworkState.bursts.push(now + F.lifeMax * 1000);
}

function updateFirework(dt) {
  const pool = fireworkState.pool;
  if (!pool) return;
  if (pool.live <= 0) {
    if (pool.points.visible) pool.points.visible = false;
    return;
  }

  const F = CONFIG.firework;
  const drag = Math.max(0, 1 - F.drag * dt);
  const { life, maxLife, positions, velocity, colors, baseColor, max } = pool;

  for (let i = 0; i < max; i++) {
    const l = life[i];
    if (l <= 0) continue;

    const next = l - dt;
    if (next <= 0) {
      life[i] = 0;
      pool.live = Math.max(0, pool.live - 1);
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0;
      colors[i * 3 + 2] = 0;
      continue;
    }

    life[i] = next;
    const ix = i * 3;
    velocity[ix + 1] -= F.gravity * dt;
    positions[ix] += velocity[ix] * dt;
    positions[ix + 1] += velocity[ix + 1] * dt;
    positions[ix + 2] += velocity[ix + 2] * dt;
    velocity[ix] *= drag;
    velocity[ix + 1] *= drag;
    velocity[ix + 2] *= drag;

    const k = next / maxLife[i];
    const fade = k * k * (0.65 + 0.35 * k);
    colors[ix] = baseColor[ix] * fade;
    colors[ix + 1] = baseColor[ix + 1] * fade;
    colors[ix + 2] = baseColor[ix + 2] * fade;
  }

  pool.geometry.attributes.position.needsUpdate = true;
  pool.geometry.attributes.color.needsUpdate = true;

  if (pool.live <= 0) pool.points.visible = false;
}

function initChargeSystem() {
  initChargeGlow();
  initFireworkPool();
}

function initWishPointer() {
  let down = null;

  canvas.addEventListener('pointerdown', (event) => {
    if (event.isPrimary === false) {
      // 换指 / 多指：结束当前蓄力，避免误放烟花
      if (down) {
        down = null;
        cancelPointerCharge();
      }
      return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target !== canvas || isUiPointerTarget(event.target)) return;
    if (interactionLocked) return;

    down = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      moved: false
    };
    beginPointerCharge(event);
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!down || event.pointerId !== down.id) return;
    const dist = Math.hypot(event.clientX - down.x, event.clientY - down.y);
    if (dist > CONFIG.ui.tapMaxMovePx) {
      if (!down.moved) {
        down.moved = true;
        // 拖动旋转优先：取消蓄力，立即恢复 OrbitControls
        cancelPointerCharge();
      }
    } else if (!down.moved && chargeState.active) {
      // 阈值内的小幅移动：光点继续跟手
      updateChargeAnchor(event.clientX, event.clientY);
    }
  });

  function finish(event) {
    if (!down || event.pointerId !== down.id) return;

    const dx = event.clientX - down.x;
    const dy = event.clientY - down.y;
    const moved = down.moved || Math.hypot(dx, dy) > CONFIG.ui.tapMaxMovePx;
    const duration = performance.now() - down.time;
    const targetOk = event.target === canvas;
    const pointerId = down.id;
    down = null;

    // 长按释放：达到 holdMs 才放烟花；未达阈值松开绝不放
    let fired = false;
    if (chargeState.active && chargeState.pointerId === pointerId) {
      fired = releasePointerCharge(pointerId, moved, targetOk, duration);
    }
    if (fired) return;

    // 原有短点愿望灯：长按/拖动/锁定期间不触发
    if (interactionLocked) return;
    if (!targetOk || moved || duration > CONFIG.ui.tapMaxDurationMs) return;

    const wish = pickWishAt(event.clientX, event.clientY);
    if (wish) showWishResult(wish.text);
  }

  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', () => {
    down = null;
    cancelPointerCharge();
  });

  // 兜底：极少数情况下 setPointerCapture 不可用，指针在 UI 上松开时
  // canvas 收不到 pointerup；这里只清理残留状态，不会重复触发愿望 / 烟花。
  function releaseFallback(event) {
    if (!down) return;
    if (event && event.pointerId !== down.id) return;
    down = null;
    cancelPointerCharge();
  }
  window.addEventListener('pointerup', releaseFallback);
  window.addEventListener('pointercancel', releaseFallback);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    down = null;
    cancelPointerCharge();
  });
}

/* ---------------- 输入栏 / visualViewport ---------------- */

function getVisibleViewport() {
  const layoutW = Math.max(1, layoutWidth || window.innerWidth || 1);
  const layoutH = Math.max(1, layoutHeight || window.innerHeight || 1);
  const vv = window.visualViewport;
  let visLeft = 0;
  let visTop = 0;
  let visWidth = layoutW;
  let visHeight = layoutH;
  if (vv && vv.height > 0) {
    visLeft = vv.offsetLeft || 0;
    visTop = vv.offsetTop || 0;
    visWidth = vv.width;
    visHeight = vv.height;
  } else if (window.innerHeight > 0 && window.innerHeight < layoutH) {
    visHeight = window.innerHeight;
  }
  const inset = Math.max(0, layoutH - (visHeight + Math.max(0, visTop)));
  const reserve = CONFIG.ui.keyboardUiReserve + CONFIG.ui.keyboardBottomGap;
  const usableTop = visTop;
  const usableBottom = Math.max(usableTop + 80, visTop + visHeight - reserve);
  const usableHeight = Math.max(80, usableBottom - usableTop);
  return {
    layoutW,
    layoutH,
    visLeft,
    visTop,
    visWidth,
    visHeight,
    usableTop,
    usableBottom,
    usableHeight,
    inset
  };
}

function getKeyboardInset() {
  return getVisibleViewport().inset;
}

function syncWishViewport() {
  const vis = getVisibleViewport();
  kbInsetPx = vis.inset;
  document.documentElement.style.setProperty(
    '--wish-kb-offset',
    Math.round(kbInsetPx) + 'px'
  );
  return vis;
}

let kbFramingApplied = false;
const kbSavedCamPos = new THREE.Vector3();
const kbSavedTarget = new THREE.Vector3();

function isViewportCovered() {
  return getKeyboardInset() > CONFIG.ui.keyboardOpenThreshold;
}

function isWishKeyboardOpen() {
  // 只在输入框聚焦且可见区域明显变矮时当成键盘，避免把浏览器地址栏收起算进去
  return !!(wishInputEl && document.activeElement === wishInputEl && isViewportCovered());
}

function restoreKeyboardFraming() {
  if (!kbFramingApplied) return;
  camera.position.copy(kbSavedCamPos);
  controls.target.copy(kbSavedTarget);
  camera.lookAt(controls.target);
  kbFramingApplied = false;
}

function getTreeHeartBounds() {
  const heartR = 17 * CONFIG.heart.scale;
  const yMin = -0.45;
  const yMax = CONFIG.tree.height + CONFIG.heart.yOffset + heartR;
  const ringMax = CONFIG.rings.radii[CONFIG.rings.radii.length - 1] || CONFIG.tree.baseRadius;
  const halfW = Math.max(CONFIG.tree.baseRadius, ringMax) + 0.4;
  return {
    centerY: (yMin + yMax) * 0.5,
    halfH: (yMax - yMin) * 0.5,
    halfW,
    yMin,
    yMax
  };
}

function computeKeyboardFramedPose(restCam, restTarget, vis, outCam, outTarget) {
  outCam.copy(restCam);
  outTarget.copy(restTarget);
  if (!vis) return;

  const bounds = getTreeHeartBounds();
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5);
  const layoutW = vis.layoutW;
  const layoutH = vis.layoutH;
  const usableW = Math.max(80, vis.visWidth);
  const usableH = vis.usableHeight;
  const ndcW = 2 * usableW / layoutW;
  const ndcH = 2 * usableH / layoutH;
  const midX = vis.visLeft + vis.visWidth * 0.5;
  const midY = (vis.usableTop + vis.usableBottom) * 0.5;
  const ndcCenterX = -1 + 2 * (midX / layoutW);
  const ndcCenterY = 1 - 2 * (midY / layoutH);

  const pad = 1.16;
  const distH = (2 * bounds.halfH * pad) / Math.max(tanHalf * ndcH, 1e-4);
  const distW = (2 * bounds.halfW * pad) / Math.max(tanHalf * (layoutW / layoutH) * ndcW, 1e-4);

  kbTmpDir.copy(restCam).sub(restTarget);
  const restDist = Math.max(kbTmpDir.length(), 0.001);
  kbTmpDir.multiplyScalar(1 / restDist);
  const dist = Math.max(restDist, distH, distW);

  outTarget.copy(restTarget);
  outCam.copy(restTarget).addScaledVector(kbTmpDir, dist);

  kbTmpView.copy(outTarget).sub(outCam).normalize();
  kbTmpRight.crossVectors(kbTmpView, camera.up);
  if (kbTmpRight.lengthSq() < 1e-8) kbTmpRight.set(1, 0, 0);
  kbTmpRight.normalize();
  kbTmpUp.crossVectors(kbTmpRight, kbTmpView).normalize();

  const worldH = 2 * dist * tanHalf;
  const worldW = worldH * (layoutW / layoutH);
  // 相机和目标一起下移/横移，让树出现在可见区域中心（只移相机目标会仍盯着画面正中）
  const shiftUp = -ndcCenterY * (worldH * 0.5);
  const shiftRight = ndcCenterX * (worldW * 0.5);
  outCam.addScaledVector(kbTmpUp, shiftUp).addScaledVector(kbTmpRight, shiftRight);
  outTarget.addScaledVector(kbTmpUp, shiftUp).addScaledVector(kbTmpRight, shiftRight);
}

function logKeyboardDebug(vis) {
  if (!vis) return;
  const now = performance.now();
  const key = [
    Math.round(vis.visHeight),
    Math.round(vis.inset),
    kbComposeMix.toFixed(2),
    camera.position.x.toFixed(2),
    camera.position.y.toFixed(2),
    camera.position.z.toFixed(2)
  ].join(',');
  if (key === kbLastLogKey && now - kbLastLogAt < 400) return;
  kbLastLogKey = key;
  kbLastLogAt = now;
  console.log(
    '[wish-kb] visibleHeight=', Math.round(vis.visHeight),
    'usableHeight=', Math.round(vis.usableHeight),
    'inset=', Math.round(vis.inset),
    'mix=', kbComposeMix.toFixed(2),
    'cam=', {
      x: +camera.position.x.toFixed(2),
      y: +camera.position.y.toFixed(2),
      z: +camera.position.z.toFixed(2)
    },
    'target=', {
      x: +controls.target.x.toFixed(2),
      y: +controls.target.y.toFixed(2),
      z: +controls.target.z.toFixed(2)
    }
  );
}

function applyKeyboardFraming() {
  restoreKeyboardFraming();

  const width = layoutWidth || window.innerWidth;
  const height = layoutHeight || window.innerHeight;
  if (width <= 0 || height <= 0) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  if (kbComposeMix < 0.001 || !kbFrozenVis) return;

  kbSavedCamPos.copy(camera.position);
  kbSavedTarget.copy(controls.target);
  kbFramingApplied = true;

  computeKeyboardFramedPose(
    kbSavedCamPos,
    kbSavedTarget,
    kbFrozenVis,
    kbTmpCam,
    kbTmpTarget
  );
  camera.position.lerpVectors(kbSavedCamPos, kbTmpCam, kbComposeMix);
  controls.target.lerpVectors(kbSavedTarget, kbTmpTarget, kbComposeMix);
  camera.lookAt(controls.target);
  logKeyboardDebug(kbFrozenVis);
}

function updateKeyboardCamera(dt) {
  const vis = syncWishViewport();
  const want = isWishKeyboardOpen() ? 1 : 0;

  if (want === 1) kbFrozenVis = vis;

  if (want !== kbOpenWant) {
    kbAnimFrom = kbComposeMix;
    kbOpenWant = want;
    kbAnimT = 0;
  }

  const duration = Math.max(0.05, CONFIG.ui.keyboardRestoreTime);
  if (kbAnimT < 1) {
    kbAnimT = Math.min(1, kbAnimT + dt / duration);
    kbComposeMix = kbAnimFrom + (kbOpenWant - kbAnimFrom) * smooth01(kbAnimT);
  } else {
    kbComposeMix = kbOpenWant;
  }

  if (kbComposeMix < 0.001) {
    kbComposeMix = 0;
    if (want === 0) kbFrozenVis = null;
  }

  applyKeyboardFraming();
}

function scheduleViewportSync() {
  syncWishViewport();
  setTimeout(syncWishViewport, 60);
  setTimeout(syncWishViewport, 260);
}

function setWishBusy(on) {
  wishBusy = !!on;
  updateWishSendState();
}

function updateWishSendState() {
  if (!wishSendEl || !wishInputEl) return;
  const hasText = wishInputEl.value.trim().length > 0;
  wishSendEl.disabled = wishBusy || interactionLocked || !hasText;
  if (giftState.openButton) {
    giftState.openButton.disabled = interactionLocked || wishBusy;
  }
}

function onWishInputChanged() {
  if (!wishInputEl) return;
  const max = CONFIG.wish.maxChars;
  if (wishInputEl.value.length > max) {
    wishInputEl.value = wishInputEl.value.slice(0, max);
  }
  updateWishSendState();
}

function onWishKeyDown(event) {
  if (event.key !== 'Enter') return;
  if (event.isComposing || wishComposing || event.keyCode === 229) return;
  event.preventDefault();
  sendWish();
}

function waitForKeyboardSettled(maxMs) {
  return new Promise((resolve) => {
    const start = performance.now();
    function check() {
      syncWishViewport();
      const inset = getKeyboardInset();
      const closed = inset <= CONFIG.ui.keyboardOpenThreshold &&
        kbComposeMix <= 0.02 &&
        !isWishKeyboardOpen();
      if (closed || performance.now() - start >= maxMs) {
        resolve();
        return;
      }
      requestAnimationFrame(check);
    }
    check();
  });
}

async function sendWish() {
  if (!wishInputEl || wishBusy) return;

  const max = CONFIG.wish.maxChars;
  let raw = wishInputEl.value;
  if (raw.length > max) raw = raw.slice(0, max);
  const text = raw.trim();

  if (!text) {
    updateWishSendState();
    return;
  }

  wishInputEl.value = '';
  setWishBusy(true);
  wishInputEl.blur();
  scheduleViewportSync();

  try {
    await waitForKeyboardSettled(CONFIG.ui.sendWaitMaxMs);

    const fontFamilyList = await resolveWishFont(text);
    await playWishHtmlReveal(text, fontFamilyList);

    const colorIndex = Math.floor(Math.random() * CONFIG.wish.lampColors.length);
    const lampLocal = pickLampLocalPosition();
    const result = sampleWishTextWithFallback(text, fontFamilyList, wishOverlayEl);

    if (!result.sampled) {
      fadeWishOverlay();
      addWishRecord(text, colorIndex, lampLocal);
      triggerWishPulse();
      jumpHeart();
      setWishBusy(false);
      return;
    }

    fadeWishOverlay();
    spawnWishParticles(text, result.sampled, colorIndex, lampLocal);
  } catch (err) {
    clearWishOverlay();
    setWishBusy(false);
    if (window.__wishShowError) {
      window.__wishShowError('许愿流程出错：' + ((err && (err.stack || err.message)) || err));
    } else {
      throw err;
    }
  }
}

function initWishUI() {
  wishShellEl = document.getElementById('wish-input-shell');
  wishInputEl = document.getElementById('wish-input');
  wishSendEl = document.getElementById('wish-send');
  wishResultEl = document.getElementById('wish-result');
  wishOverlayEl = document.getElementById('wish-text-overlay');

  document.documentElement.style.setProperty(
    '--wish-bottom-gap',
    CONFIG.ui.keyboardBottomGap + 'px'
  );
  document.documentElement.style.setProperty(
    '--wish-hud-gap',
    CONFIG.ui.hudBottomGap + 'px'
  );
  document.documentElement.style.setProperty(
    '--wish-result-fade',
    (CONFIG.ui.resultFadeMs / 1000) + 's'
  );

  if (wishInputEl) {
    wishInputEl.maxLength = CONFIG.wish.maxChars;
    wishInputEl.addEventListener('input', onWishInputChanged);
    wishInputEl.addEventListener('keydown', onWishKeyDown);
    wishInputEl.addEventListener('compositionstart', () => {
      wishComposing = true;
    });
    wishInputEl.addEventListener('compositionend', () => {
      wishComposing = false;
    });
    wishInputEl.addEventListener('focus', scheduleViewportSync);
    wishInputEl.addEventListener('blur', () => {
      scheduleViewportSync();
      setTimeout(() => {
        if (deferredResize) {
          deferredResize = false;
          resize();
        }
      }, 90);
    });
  }

  if (wishSendEl) {
    wishSendEl.addEventListener('click', (event) => {
      event.preventDefault();
      sendWish();
    });
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncWishViewport);
    window.visualViewport.addEventListener('scroll', syncWishViewport);
  }

  initWishPointer();
  updateWishSendState();
  syncWishViewport();
}

/* ============================================================
 * GIFT：送给 TA（重做版）
 * - 底部卡片：给谁 / 想说的话（≤40 字）/ 署名（可选）
 * - 生成后只展示礼物卡片 + 复制 / 预览 / 二维码，不暴露长链接
 * - 分享链接的 base 见 CONFIG 顶部的 SHARE_BASE_URL
 * - 接收方：全黑开场 → 轻触 → 光环上扫 + 树自下而上 2.5s 点亮
 *   → 爱心跳一下 → 想说的话逐字出现在爱心上方 → 5s 后出现“我也要种一棵”
 * - 想说的话用 HTML 叠加层（与许愿文字同字体/同阴影），不再走粒子主路径
 * - 不写 localStorage，不覆盖已有愿望灯
 * ============================================================ */
const giftState = {
  mode: 'none', // none | intro | revealing | done
  preview: false,
  gift: null, // 正在播放的礼物 { name, message, signature }
  current: null, // 发送方已生成的礼物 { name, message, signature, url }
  introEl: null,
  introKickerEl: null,
  introNameEl: null,
  introTapEl: null,
  textEl: null,
  panelEl: null,
  nameEl: null,
  messageEl: null,
  signatureEl: null,
  createEl: null,
  closeEl: null,
  statusEl: null,
  cardEl: null,
  cardNameEl: null,
  cardMessageEl: null,
  cardSignEl: null,
  actionsEl: null,
  copyEl: null,
  previewEl: null,
  qrToggleEl: null,
  qrEl: null,
  qrCanvasEl: null,
  openButton: null,
  plantEl: null,
  sweep: null,
  t: 0,
  heartT: 0,
  heartStarted: false,
  plantTimer: 0,
  messageToken: 0
};

/* ---------------- UTF-8 安全的 #gift= 编码 ---------------- */

function bytesToBase64Url(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    const end = Math.min(i + chunk, bytes.length);
    let part = '';
    for (let j = i; j < end; j++) part += String.fromCharCode(bytes[j]);
    binary += part;
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(value) {
  let s = String(value).replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4 !== 0) s += '=';
  const binary = atob(s);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function trimGiftText(value, max) {
  if (typeof value !== 'string') return '';
  const chars = Array.from(value.replace(/\s+/g, ' ').trim());
  return chars.slice(0, max).join('');
}

/*
 * 分享链接的 base，优先级：
 * 1. CONFIG.SHARE_BASE_URL（非空 http(s) 地址，去掉末尾斜杠）
 * 2. 当前页面是 http(s)：origin + pathname + search（去掉 hash）
 * 3. file: / content: 等非 http(s)：返回空串，由调用方提示“请先部署成网址再分享”
 */
function resolveShareBase() {
  const configured = typeof CONFIG.SHARE_BASE_URL === 'string'
    ? CONFIG.SHARE_BASE_URL.trim()
    : '';
  if (/^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const loc = window.location;
  if (loc.protocol === 'http:' || loc.protocol === 'https:') {
    return loc.origin + loc.pathname + loc.search;
  }
  return '';
}

function buildGiftUrl(name, message, signature) {
  if (typeof TextEncoder === 'undefined' || typeof btoa !== 'function') {
    throw new Error('encoder unavailable');
  }
  const base = resolveShareBase();
  if (!base) throw new Error('no share base');
  const json = JSON.stringify({ n: name, m: message, s: signature || '' });
  const bytes = new TextEncoder().encode(json);
  const payload = bytesToBase64Url(bytes);
  return base + '#gift=' + payload;
}

function parseGiftHash() {
  const hash = window.location.hash || '';
  if (hash.indexOf('#gift=') !== 0) return null;
  const raw = hash.slice('#gift='.length);
  if (!raw || raw.length > 4096) return null;

  try {
    if (typeof TextDecoder === 'undefined' || typeof atob !== 'function') return null;
    const bytes = base64UrlToBytes(raw);
    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const data = JSON.parse(json);
    if (!data || typeof data !== 'object') return null;
    if (typeof data.n !== 'string' || typeof data.m !== 'string') return null;

    const name = trimGiftText(data.n, CONFIG.gift.maxNameChars);
    const message = trimGiftText(data.m, CONFIG.gift.maxMessageChars);
    // 旧链接没有 s：署名按空处理
    const signature = typeof data.s === 'string'
      ? trimGiftText(data.s, CONFIG.gift.maxSignatureChars)
      : '';
    if (!name || !message) return null;
    return { name, message, signature };
  } catch (err) {
    // hash 损坏：静默当普通开场
    return null;
  }
}

/* ---------------- 面板 ---------------- */

function initGiftUI() {
  giftState.panelEl = document.getElementById('gift-panel');
  giftState.nameEl = document.getElementById('gift-name');
  giftState.messageEl = document.getElementById('gift-message');
  giftState.signatureEl = document.getElementById('gift-signature');
  giftState.createEl = document.getElementById('gift-create');
  giftState.closeEl = document.getElementById('gift-close');
  giftState.statusEl = document.getElementById('gift-status');
  giftState.cardEl = document.getElementById('gift-card');
  giftState.cardNameEl = document.getElementById('gift-card-name');
  giftState.cardMessageEl = document.getElementById('gift-card-message');
  giftState.cardSignEl = document.getElementById('gift-card-sign');
  giftState.actionsEl = document.getElementById('gift-share-actions');
  giftState.copyEl = document.getElementById('gift-copy');
  giftState.previewEl = document.getElementById('gift-preview');
  giftState.qrToggleEl = document.getElementById('gift-qr-toggle');
  giftState.qrEl = document.getElementById('gift-qr');
  giftState.qrCanvasEl = document.getElementById('gift-qr-canvas');
  giftState.openButton = document.getElementById('wish-gift');

  // HTML 与 JS 双重限制：想说的话 ≤ 40 字
  if (giftState.nameEl) giftState.nameEl.maxLength = CONFIG.gift.maxNameChars;
  if (giftState.messageEl) giftState.messageEl.maxLength = CONFIG.gift.maxMessageChars;
  if (giftState.signatureEl) giftState.signatureEl.maxLength = CONFIG.gift.maxSignatureChars;

  if (giftState.openButton) {
    giftState.openButton.addEventListener('click', (event) => {
      event.preventDefault();
      if (giftState.panelEl && giftState.panelEl.classList.contains('is-open')) {
        closeGiftPanel();
      } else {
        openGiftPanel();
      }
    });
  }

  if (giftState.closeEl) {
    giftState.closeEl.addEventListener('click', (event) => {
      event.preventDefault();
      closeGiftPanel();
    });
  }

  if (giftState.createEl) {
    giftState.createEl.addEventListener('click', (event) => {
      event.preventDefault();
      createGift();
    });
  }

  if (giftState.copyEl) {
    giftState.copyEl.addEventListener('click', (event) => {
      event.preventDefault();
      copyGiftLink();
    });
  }

  if (giftState.previewEl) {
    giftState.previewEl.addEventListener('click', (event) => {
      event.preventDefault();
      startGiftPreview();
    });
  }

  if (giftState.qrToggleEl) {
    giftState.qrToggleEl.addEventListener('click', (event) => {
      event.preventDefault();
      toggleGiftQr();
    });
  }

  const fields = [giftState.nameEl, giftState.messageEl, giftState.signatureEl];
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i];
    if (!field) continue;
    field.addEventListener('focus', scheduleViewportSync);
    field.addEventListener('blur', scheduleViewportSync);
    field.addEventListener('input', () => {
      // HTML maxlength 之外的 JS 双重限制（按字符而非 UTF-16 单元）
      const max = field === giftState.messageEl
        ? CONFIG.gift.maxMessageChars
        : (field === giftState.nameEl
          ? CONFIG.gift.maxNameChars
          : CONFIG.gift.maxSignatureChars);
      const chars = Array.from(field.value);
      if (chars.length > max) field.value = chars.slice(0, max).join('');
      // 输入变化后旧卡片 / 二维码失效
      resetGiftResult();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (giftState.panelEl && giftState.panelEl.classList.contains('is-open')) {
      closeGiftPanel();
    }
  });
}

function openGiftPanel() {
  if (interactionLocked || wishBusy || !giftState.panelEl) return;
  giftState.panelEl.classList.add('is-open');
  giftState.panelEl.setAttribute('aria-hidden', 'false');
}

function closeGiftPanel() {
  if (!giftState.panelEl) return;
  giftState.panelEl.classList.remove('is-open');
  giftState.panelEl.setAttribute('aria-hidden', 'true');
  const active = document.activeElement;
  if (active && giftState.panelEl.contains(active) && typeof active.blur === 'function') {
    active.blur();
  }
  scheduleViewportSync();
}

function resetGiftResult() {
  giftState.current = null;
  if (giftState.statusEl) giftState.statusEl.textContent = '';
  if (giftState.cardEl) giftState.cardEl.hidden = true;
  if (giftState.actionsEl) giftState.actionsEl.hidden = true;
  if (giftState.qrEl) giftState.qrEl.hidden = true;
  if (giftState.qrToggleEl) {
    giftState.qrToggleEl.setAttribute('aria-expanded', 'false');
    giftState.qrToggleEl.textContent = '二维码';
  }
  if (giftState.qrCanvasEl) {
    const ctx = giftState.qrCanvasEl.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, giftState.qrCanvasEl.width, giftState.qrCanvasEl.height);
  }
}

function renderGiftCard(gift) {
  if (giftState.cardNameEl) giftState.cardNameEl.textContent = gift.name;
  if (giftState.cardMessageEl) giftState.cardMessageEl.textContent = gift.message;
  // 署名是用户文本：只用 textContent；没有署名则不渲染这一行
  if (giftState.cardSignEl) {
    giftState.cardSignEl.textContent = gift.signature ? '—— ' + gift.signature : '';
  }
  if (giftState.cardEl) giftState.cardEl.hidden = false;
  if (giftState.actionsEl) giftState.actionsEl.hidden = false;
}

function createGift() {
  const name = trimGiftText(
    giftState.nameEl ? giftState.nameEl.value : '',
    CONFIG.gift.maxNameChars
  );
  const message = trimGiftText(
    giftState.messageEl ? giftState.messageEl.value : '',
    CONFIG.gift.maxMessageChars
  );
  const signature = trimGiftText(
    giftState.signatureEl ? giftState.signatureEl.value : '',
    CONFIG.gift.maxSignatureChars
  );
  if (giftState.nameEl) giftState.nameEl.value = name;
  if (giftState.messageEl) giftState.messageEl.value = message;
  if (giftState.signatureEl) giftState.signatureEl.value = signature;

  if (!name || !message) {
    resetGiftResult();
    if (giftState.statusEl) {
      giftState.statusEl.textContent = '请写下给谁和想说的话';
    }
    return;
  }

  // file:// / content:// 且没有配置 SHARE_BASE_URL：不生成，也不假装复制成功
  if (!resolveShareBase()) {
    resetGiftResult();
    if (giftState.statusEl) giftState.statusEl.textContent = '请先部署成网址再分享';
    showToast('请先部署成网址再分享');
    return;
  }

  let url = '';
  try {
    url = buildGiftUrl(name, message, signature);
  } catch (err) {
    if (giftState.statusEl) giftState.statusEl.textContent = '链接生成失败，请重试';
    return;
  }

  giftState.current = { name, message, signature, url };
  renderGiftCard(giftState.current);
  if (giftState.qrEl) giftState.qrEl.hidden = true;
  if (giftState.qrToggleEl) {
    giftState.qrToggleEl.setAttribute('aria-expanded', 'false');
    giftState.qrToggleEl.textContent = '二维码';
  }
  if (giftState.statusEl) giftState.statusEl.textContent = '选择一种方式发给 TA 吧';
  showToast('礼物卡片已生成');
}

async function copyGiftLink() {
  const current = giftState.current;
  if (!current) return;

  let copied = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(current.url);
      copied = true;
    }
  } catch (err) {
    copied = false;
  }

  // 失败时不假装成功，也不把长链接铺到主界面
  if (copied) {
    if (giftState.statusEl) giftState.statusEl.textContent = '链接已复制，发给 TA 吧';
    showToast('链接已复制，发给 TA 吧');
  } else {
    if (giftState.statusEl) giftState.statusEl.textContent = '复制失败，请改用二维码';
    showToast('复制失败，请改用二维码');
  }
}

function drawGiftQr(url) {
  const canvasEl = giftState.qrCanvasEl;
  if (!canvasEl || typeof qrcode !== 'function') throw new Error('qr unavailable');

  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();

  const count = qr.getModuleCount();
  const quiet = 4;
  const total = count + quiet * 2;
  const size = Math.max(240, Math.min(640, total * 8));
  canvasEl.width = size;
  canvasEl.height = size;

  const ctx = canvasEl.getContext('2d');
  if (!ctx) throw new Error('no canvas context');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  const cell = size / total;
  ctx.fillStyle = '#05030a';
  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (!qr.isDark(row, col)) continue;
      const x = Math.floor((col + quiet) * cell);
      const y = Math.floor((row + quiet) * cell);
      const x2 = Math.floor((col + quiet + 1) * cell);
      const y2 = Math.floor((row + quiet + 1) * cell);
      ctx.fillRect(x, y, Math.max(1, x2 - x), Math.max(1, y2 - y));
    }
  }
}

function toggleGiftQr() {
  const current = giftState.current;
  if (!current || !giftState.qrEl) return;

  if (!giftState.qrEl.hidden) {
    giftState.qrEl.hidden = true;
    if (giftState.qrToggleEl) {
      giftState.qrToggleEl.setAttribute('aria-expanded', 'false');
      giftState.qrToggleEl.textContent = '二维码';
    }
    return;
  }

  try {
    drawGiftQr(current.url);
  } catch (err) {
    showToast('二维码生成失败，请改用复制链接');
    return;
  }
  giftState.qrEl.hidden = false;
  if (giftState.qrToggleEl) {
    giftState.qrToggleEl.setAttribute('aria-expanded', 'true');
    giftState.qrToggleEl.textContent = '收起二维码';
  }
}

/* ---------------- 开场 / 点亮 ---------------- */

function setGiftUiLocked(locked) {
  interactionLocked = !!locked;
  if (locked) {
    cancelPointerCharge();
    if (micState.active || micState.resumeOnVisible) stopMic(true);
    if (motionState.active) stopMotion();
    closeGiftPanel();
  }
  if (wishInputEl) wishInputEl.disabled = interactionLocked;
  updateMicButton();
  updateMotionButton();
  updateWishSendState();
}

function setGiftDimProgress(progress) {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  if (starMaterial) {
    starMaterial.uniforms.uBrightness.value =
      CONFIG.gift.starDim + (1 - CONFIG.gift.starDim) * t;
  }
  if (snowState.points) {
    snowState.points.material.uniforms.uBrightness.value =
      CONFIG.gift.snowDim + (1 - CONFIG.gift.snowDim) * t;
  }
  if (ringMaterial) ringMaterial.uniforms.uBrightness.value = t;
  if (wishState.lampCoreMaterial) wishState.lampCoreMaterial.uniforms.uBrightness.value = t;
  if (wishState.lampHaloMaterial) wishState.lampHaloMaterial.uniforms.uBrightness.value = t;
}

// 从树底向上扫过的光环：只在礼物开场发光，普通模式不可见
function createGiftSweep() {
  const G = CONFIG.gift;
  const count = isMobileDevice() ? G.sweepParticlesMobile : G.sweepParticlesDesktop;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const radius = CONFIG.tree.baseRadius + G.sweepRadiusExtra;
  const colorA = new THREE.Color(G.sweepColor);
  const colorB = new THREE.Color(G.sweepColorAlt);
  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.05;
    const r = radius * (0.98 + Math.random() * 0.08);
    positions[i * 3] = Math.cos(angle) * r;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = Math.sin(angle) * r;
    tmp.copy(Math.random() < 0.5 ? colorA : colorB);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
    sizes[i] = 0.7 + Math.random() * 0.9;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = createGlowMaterial({
    size: 2.0,
    alpha: 0.6,
    attenuation: 10.5,
    twinkleAmount: 0.5,
    twinkleSpeed: 3.2
  });
  material.uniforms.uAlpha.value = 0;

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 9;
  points.layers.set(WISH_LAYER_TEXT);
  points.visible = false;
  // 挂在 treeGroup 下：跟着树自转，位置用树的本地坐标
  treeGroup.add(points);

  giftState.sweep = { points, material, geometry };
}

function setGiftSceneDark() {
  if (treeMaterial) treeMaterial.uniforms.uRevealY.value = -10.0;
  if (heartMaterial) heartMaterial.uniforms.uRevealY.value = -10.0;
  if (giftState.sweep) {
    giftState.sweep.points.visible = false;
    giftState.sweep.material.uniforms.uAlpha.value = 0;
  }
  setGiftDimProgress(0);
}

function setGiftIntroText(gift) {
  // 用户文本只用 textContent
  if (giftState.introKickerEl) giftState.introKickerEl.textContent = '有人为你种了一棵树';
  if (giftState.introNameEl) giftState.introNameEl.textContent = '给 ' + gift.name;
  if (giftState.introTapEl) giftState.introTapEl.textContent = '轻触点亮';
}

function beginGiftReveal() {
  if (giftState.mode !== 'intro') return;
  giftState.mode = 'revealing';
  giftState.t = 0;
  giftState.heartT = 0;
  giftState.heartStarted = false;

  const intro = giftState.introEl;
  if (intro) {
    intro.classList.add('is-out');
    window.setTimeout(() => {
      intro.classList.remove('is-on', 'is-out');
      intro.setAttribute('aria-hidden', 'true');
    }, CONFIG.gift.introFadeMs);
  }

  // 接收方：点亮开始 5 秒后出现“我也要种一棵”
  if (!giftState.preview) {
    hidePlantButton();
    giftState.plantTimer = window.setTimeout(() => {
      giftState.plantTimer = 0;
      showPlantButton();
    }, CONFIG.gift.plantDelayMs);
  }
}

function finishGiftReveal() {
  if (giftState.mode === 'done') return;
  giftState.mode = 'done';
  if (treeMaterial) treeMaterial.uniforms.uRevealY.value = 1000.0;
  if (heartMaterial) heartMaterial.uniforms.uRevealY.value = 1000.0;
  if (giftState.sweep) {
    giftState.sweep.material.uniforms.uAlpha.value = 0;
    giftState.sweep.points.visible = false;
  }
  setGiftDimProgress(1);
  // 想说的话改用 HTML 叠加层逐字出现；不再走祝福粒子主路径
  playGiftMessage();
}

function updateGift(dt) {
  if (giftState.mode !== 'revealing') return;

  const G = CONFIG.gift;
  giftState.t += dt;
  const u = THREE.MathUtils.clamp(giftState.t / G.revealTime, 0, 1);

  // 树从底部向上逐层点亮
  if (treeMaterial) {
    treeMaterial.uniforms.uRevealY.value = THREE.MathUtils.lerp(
      -0.6,
      CONFIG.tree.height + 0.9,
      u
    );
  }

  // 光环随 uRevealY 一起上扫，前后各淡入 / 淡出
  if (giftState.sweep) {
    const sweep = giftState.sweep;
    sweep.points.visible = true;
    sweep.points.position.y = THREE.MathUtils.lerp(-0.4, CONFIG.tree.height + 0.8, u);
    const fadeIn = smooth01(Math.min(1, u / 0.12));
    const fadeOut = 1 - smooth01(THREE.MathUtils.clamp((u - 0.82) / 0.18, 0, 1));
    sweep.material.uniforms.uBrightness.value = 1.25;
    sweep.material.uniforms.uAlpha.value = 0.6 * fadeIn * fadeOut;
  }

  setGiftDimProgress(smooth01(u));

  if (u < 1) return;

  if (!giftState.heartStarted) {
    giftState.heartStarted = true;
    giftState.heartT = 0;
    jumpHeart();
    if (heartMaterial) {
      heartMaterial.uniforms.uRevealY.value = heartGroup.position.y - 1.1;
    }
  }

  giftState.heartT += dt;
  const hu = THREE.MathUtils.clamp(giftState.heartT / G.heartRevealTime, 0, 1);
  if (heartMaterial) {
    heartMaterial.uniforms.uRevealY.value = THREE.MathUtils.lerp(
      heartGroup.position.y - 1.1,
      heartGroup.position.y + 1.2,
      smooth01(hu)
    );
  }
  if (hu >= 1) finishGiftReveal();
}

/* ---------------- 想说的话：HTML 叠加层逐字浮现 ---------------- */

function positionGiftTextOverlay() {
  const el = giftState.textEl;
  if (!el) return;

  el.style.fontSize = '';
  // 过宽的文本整体缩小字号，保证完整落在屏幕内
  const width = layoutWidth || window.innerWidth || 390;
  const maxW = width * CONFIG.wish.overlayMaxWidthFrac;
  let contentW = Math.max(el.scrollWidth || 0, 1);
  let guard = 0;
  while (contentW > maxW && guard < 5) {
    const current = parseFloat(window.getComputedStyle(el).fontSize) || 40;
    el.style.fontSize = Math.max(8, current * maxW / contentW) + 'px';
    contentW = Math.max(el.scrollWidth || 0, 1);
    guard += 1;
  }
  positionOverlayLikeWish(el, { keepFontSize: true });

  // 多行祝福：按实际高度再往上抬，避免压到爱心
  const heartY = projectHeartScreenY();
  if (heartY != null) {
    const rect = el.getBoundingClientRect();
    const gap = Math.max(14, rect.height * 0.08);
    const overflow = rect.bottom - (heartY - gap);
    if (overflow > 0) {
      const top = (parseFloat(el.style.top) || rect.top) - overflow;
      el.style.top = Math.max(rect.height / 2 + 8, top) + 'px';
    }
  }
}

function cleanupGiftText() {
  if (giftState.textEl) {
    giftState.textEl.classList.remove('is-visible', 'is-out');
    giftState.textEl.textContent = '';
    giftState.textEl.style.fontSize = '';
  }
}

async function playGiftMessage() {
  const gift = giftState.gift;
  const el = giftState.textEl;
  if (!gift || !el) return;

  const token = ++giftState.messageToken;
  cleanupGiftText();
  el.style.fontFamily = CONFIG.wish.fontFallback;

  // 与许愿文字同一字体栈：先尝试霞鹜文楷，失败回退系统衬线
  let family = CONFIG.wish.fontFallback;
  try {
    family = await resolveWishFont(gift.message);
  } catch (err) {
    family = CONFIG.wish.fontFallback;
  }
  if (token !== giftState.messageToken || giftState.gift !== gift) return;

  el.style.fontFamily = family;
  el.classList.add('is-visible');

  const units = Array.from(gift.message);
  for (let i = 0; i < units.length; i++) {
    const span = document.createElement('span');
    span.className = 'ch';
    span.textContent = units[i] === ' ' ? ' ' : units[i];
    el.appendChild(span);
  }

  positionGiftTextOverlay();
  void el.offsetWidth;

  const spans = el.querySelectorAll('.ch');
  const stagger = CONFIG.wish.charStagger;
  const fade = CONFIG.wish.charFadeTime;
  for (let i = 0; i < spans.length; i++) {
    spans[i].style.transitionDelay = (i * stagger) + 's';
    spans[i].classList.add('is-in');
  }

  await waitMs((Math.max(0, units.length - 1) * stagger + fade) * 1000);
  if (token !== giftState.messageToken || giftState.gift !== gift) return;
  positionGiftTextOverlay();

  // 署名在下方淡入；没有署名则不渲染这一行
  if (gift.signature) {
    const sign = document.createElement('div');
    sign.className = 'gift-sign';
    sign.textContent = '—— ' + gift.signature;
    el.appendChild(sign);
    positionGiftTextOverlay();
    void el.offsetWidth;
    sign.classList.add('is-in');
    await waitMs(900);
    if (token !== giftState.messageToken || giftState.gift !== gift) return;
  }

  // 预览：完整播完后自动回到发送方界面
  if (giftState.preview) {
    await waitMs(CONFIG.gift.previewHoldMs);
    if (token !== giftState.messageToken || giftState.gift !== gift) return;
    finishGiftPreview();
  }
}

/* ---------------- “我也要种一棵” / 预览返回 ---------------- */

function showPlantButton() {
  if (!giftState.plantEl || giftState.preview || giftState.mode === 'none') return;
  giftState.plantEl.classList.add('is-on');
  giftState.plantEl.setAttribute('aria-hidden', 'false');
}

function hidePlantButton() {
  if (giftState.plantTimer) {
    window.clearTimeout(giftState.plantTimer);
    giftState.plantTimer = 0;
  }
  if (giftState.plantEl) {
    giftState.plantEl.classList.remove('is-on');
    giftState.plantEl.setAttribute('aria-hidden', 'true');
  }
}

function resetGiftSceneLit() {
  if (treeMaterial) treeMaterial.uniforms.uRevealY.value = 1000.0;
  if (heartMaterial) heartMaterial.uniforms.uRevealY.value = 1000.0;
  if (giftState.sweep) {
    giftState.sweep.points.visible = false;
    giftState.sweep.material.uniforms.uAlpha.value = 0;
  }
  setGiftDimProgress(1);
}

function exitGiftToNormal() {
  if (giftState.preview) {
    finishGiftPreview();
    return;
  }

  giftState.messageToken++;
  hidePlantButton();
  giftState.mode = 'none';
  giftState.gift = null;
  if (giftState.introEl) {
    giftState.introEl.classList.remove('is-on', 'is-out');
    giftState.introEl.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('gift-mode');
  cleanupGiftText();
  // 树保持已点亮，不再播一次全黑开场
  resetGiftSceneLit();

  // 清除 #gift=，进入正常模式
  try {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  } catch (err) {
    try {
      window.location.hash = '';
    } catch (hashErr) {
      // ignore
    }
  }

  setGiftUiLocked(false);
  updateWishSendState();
}

function startGiftPreview() {
  const current = giftState.current;
  if (!current || !giftState.introEl || interactionLocked) return;

  giftState.preview = true;
  giftState.gift = {
    name: current.name,
    message: current.message,
    signature: current.signature
  };
  giftState.mode = 'intro';
  giftState.messageToken++;
  cleanupGiftText();
  hidePlantButton();
  setGiftIntroText(giftState.gift);

  // 不改真实 URL hash，只走内部预览标记；播放期间隐藏常规 UI
  document.body.classList.add('gift-mode');
  giftState.introEl.classList.remove('is-out');
  giftState.introEl.classList.add('is-on');
  giftState.introEl.setAttribute('aria-hidden', 'false');

  setGiftSceneDark();
  // 锁定 SEND / 送给TA / 麦克风 / 体感 / 画布长按烟花
  setGiftUiLocked(true);
}

function finishGiftPreview() {
  if (!giftState.preview) return;

  giftState.messageToken++;
  giftState.preview = false;
  giftState.mode = 'none';
  giftState.gift = null;
  hidePlantButton();
  if (giftState.introEl) {
    giftState.introEl.classList.remove('is-on', 'is-out');
    giftState.introEl.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('gift-mode');
  cleanupGiftText();
  resetGiftSceneLit();
  setGiftUiLocked(false);

  // 回到原来的发送方界面：面板与礼物卡片预览仍在
  openGiftPanel();
  if (giftState.statusEl) giftState.statusEl.textContent = '预览结束，可以发给 TA 了';
}

function initGift() {
  giftState.introEl = document.getElementById('gift-intro');
  giftState.introKickerEl = document.getElementById('gift-intro-kicker');
  giftState.introNameEl = document.getElementById('gift-intro-name');
  giftState.introTapEl = document.getElementById('gift-intro-tap');
  giftState.textEl = document.getElementById('gift-text-overlay');
  giftState.plantEl = document.getElementById('gift-plant');

  initGiftUI();
  createGiftSweep();

  if (giftState.plantEl) {
    giftState.plantEl.addEventListener('click', (event) => {
      event.preventDefault();
      if (giftState.preview) {
        finishGiftPreview();
      } else {
        exitGiftToNormal();
      }
    });
  }

  if (giftState.introEl) {
    giftState.introEl.addEventListener('click', (event) => {
      event.preventDefault();
      beginGiftReveal();
    });
  }

  const gift = parseGiftHash();
  if (!gift) return;

  giftState.gift = gift;
  giftState.mode = 'intro';
  giftState.preview = false;
  setGiftIntroText(gift);

  // 第一帧可见之前就隐藏常规 UI 并压暗场景，避免先看到全亮树再闪黑
  document.body.classList.add('gift-mode');
  if (giftState.introEl) {
    giftState.introEl.classList.add('is-on');
    giftState.introEl.setAttribute('aria-hidden', 'false');
  }

  setGiftSceneDark();
  setGiftUiLocked(true);
}

/* ============================================================
 * 循环 / 尺寸 / 可见性
 * ============================================================ */
function resize() {
  restoreKeyboardFraming();
  // 只在非键盘状态下记下全屏布局尺寸；键盘弹起时绝不改 canvas / renderer 大小
  if (!isViewportCovered()) {
    const nextW = Math.max(1, window.innerWidth);
    const nextH = Math.max(1, window.innerHeight);
    const vv = window.visualViewport;
    const vvSpan = vv && vv.height > 0 ? Math.round(vv.height + Math.max(0, vv.offsetTop)) : nextH;
    layoutWidth = nextW;
    layoutHeight = Math.max(nextH, vvSpan);
  }
  if (!layoutWidth || !layoutHeight) {
    layoutWidth = Math.max(1, window.innerWidth);
    layoutHeight = Math.max(1, window.innerHeight);
  }

  sceneWidth = layoutWidth;
  sceneHeight = layoutHeight;
  const width = sceneWidth;
  const height = sceneHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  const dpr = getDpr();
  renderer.setPixelRatio(dpr);
  renderer.setSize(width, height, false);

  // 显式固定 CSS 尺寸：键盘弹起导致 layout viewport 缩小时画面只会被遮挡，不会变形
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';

  // composer 会按新的像素比重建内部目标，并把尺寸同步给所有 pass
  //（含 UnrealBloomPass），因此 bloom 分辨率也随之更新。
  composer.setPixelRatio(dpr);
  composer.setSize(width, height);

  for (const material of glowMaterials) {
    material.uniforms.uDpr.value = dpr;
  }

  // 竖屏窄画幅时把相机沿当前视线方向后移，保证整棵树横向不出画。
  // 不改变用户已经拖好的旋转角度；缩放本就禁用，因此重置距离是安全的。
  const halfWidth = CONFIG.tree.baseRadius + 1.1;
  const vTan = Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5);
  const requiredDistance = halfWidth / (vTan * camera.aspect);
  const desiredDistance = Math.max(CONFIG.scene.cameraDistance, requiredDistance);

  const offset = camera.position.clone().sub(controls.target);
  if (offset.lengthSq() > 0) {
    offset.setLength(desiredDistance);
    camera.position.copy(controls.target).add(offset);
  }

  controls.update();
}

let useComposer = true;
let firstFrameReported = false;

function renderBloomScene() {
  const prev = camera.layers.mask;
  camera.layers.set(0);
  try {
    if (useComposer) composer.render();
    else renderer.render(scene, camera);
  } finally {
    camera.layers.mask = prev;
  }
}

function renderTextOverlay() {
  const prevAutoClear = renderer.autoClear;
  const prevMask = camera.layers.mask;
  const prevBg = scene.background;
  const prevTarget = renderer.getRenderTarget();
  // scene.background 在 Three.js 里会 forceClear，必须先拿掉，否则会把 bloom 画好的树擦成黑屏
  renderer.setRenderTarget(null);
  renderer.autoClear = false;
  scene.background = null;
  camera.layers.set(WISH_LAYER_TEXT);
  renderer.clearDepth();
  renderer.render(scene, camera);
  scene.background = prevBg;
  renderer.autoClear = prevAutoClear;
  camera.layers.mask = prevMask;
  renderer.setRenderTarget(prevTarget);
}

function renderFrame() {
  try {
    renderBloomScene();
    renderTextOverlay();
  } catch (err) {
    if (useComposer) {
      useComposer = false;
      if (window.__wishShowError) {
        window.__wishShowError('辉光渲染失败，已改为直接渲染：' + ((err && err.message) || err));
      }
      const prev = camera.layers.mask;
      camera.layers.enable(0);
      camera.layers.enable(WISH_LAYER_TEXT);
      renderer.render(scene, camera);
      camera.layers.mask = prev;
    } else {
      throw err;
    }
  }

  if (!firstFrameReported) {
    firstFrameReported = true;
    const hud = document.getElementById('wish-hud');
    const prev = hud && hud.textContent ? hud.textContent.replace(/\s+$/, '') : '';
    window.__wishRenderOk = true;
    if (window.__wishClearWatchdogError) window.__wishClearWatchdogError();
    if (window.__wishHud) {
      window.__wishHud((prev ? prev + '\n' : '') + 'render ok');
    }
    if (window.__wishHideHud) window.__wishHideHud(3000);
  }
}

function animate() {
  if (!running) return;
  rafId = requestAnimationFrame(animate);

  try {
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // 树组缓慢自转，与 OrbitControls 的相机拖动共存
    treeGroup.rotation.y += dt * CONFIG.tree.selfRotationSpeed;

    // 第 4 步：麦克风音量 → 吹气强度 → 树 / 雪
    updateMic(dt);
    // 第 5 步：体感视差（只偏移树 / 雪 / 爱心，不碰相机）
    updateMotion(dt);
    updateTreeBlow(dt, elapsed);

    for (const material of glowMaterials) {
      material.uniforms.uTime.value = elapsed;
    }

    restoreKeyboardFraming();
    controls.update();
    updateKeyboardCamera(dt);

    updateHeart(elapsed);

    // 树底光环各自绕本地 Y 轴旋转（父组负责倾斜）
    for (const ring of ringSpinners) {
      ring.points.rotation.y += dt * ring.speed;
    }

    updateSnow(dt, elapsed);

    // 第 3 步：愿望文字粒子 / 拖尾 / 树亮度脉冲
    updateWishFx(dt);
    updateTreeBrightness(elapsed);

    // 第 7 步：长按蓄力光点 / 树顶烟花粒子
    updateCharge(elapsed);
    updateFirework(dt);

    // 第 6 步：礼物开场点亮 / 光环上扫 / 想说的话叠加层
    updateGift(dt);

    renderFrame();
    restoreKeyboardFraming();
  } catch (err) {
    stopLoop();
    if (window.__wishShowError) {
      window.__wishShowError('动画循环出错：' + ((err && (err.stack || err.message)) || err));
    } else {
      throw err;
    }
  }
}

function startLoop() {
  if (running) return;
  running = true;
  clock.getDelta(); // 丢弃暂停期间累积的时间
  rafId = requestAnimationFrame(animate);
}

function stopLoop() {
  running = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopLoop();
    // 页面隐藏时停掉麦克风轨道与分析；回前台若是监听态再尝试恢复
    pauseMicForHidden();
    handleMotionVisibility(true);
  } else {
    startLoop();
    resumeMicAfterHidden();
    handleMotionVisibility(false);
  }
});

window.addEventListener('resize', () => {
  syncWishViewport();

  // 键盘已升起时，不要按缩小后的 window 重设 canvas。
  if (isViewportCovered()) {
    deferredResize = true;
    return;
  }
  resize();
});
window.addEventListener('orientationchange', () => {
  deferredResize = false;
  resize();
  setTimeout(resize, 200);
});

/* ============================================================
 * 启动
 * ============================================================ */
try {
  createTree();
  createStars();
  createHeart();
  createRings();
  createSnow();
  initChargeSystem();
  initWishSystem();
  initWishUI();
  initSensorUI();
  // 礼物 hash 必须在第一帧之前把场景压暗，并用覆盖层挡住
  initGift();
  resize();
  try {
    renderer.compile(scene, camera);
  } catch (err) {
    if (window.__wishShowError) {
      window.__wishShowError('Shader 编译失败：' + ((err && (err.stack || err.message)) || err));
    }
  }
  startLoop();
} catch (err) {
  if (window.__wishShowError) {
    window.__wishShowError('场景初始化失败：' + ((err && (err.stack || err.message)) || err));
  } else {
    throw err;
  }
}
