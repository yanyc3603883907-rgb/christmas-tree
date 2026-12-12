// 房间：GPT 树的开场与结尾。
// 像 GPT-6 Astra 宣传片那样，从一间温暖的房间开始，镜头缓缓推进墙上的投影屏，
// 推到屏幕铺满手机时，屏幕里的平面画面就是 1:1 的游戏画面——无需切换。结尾反向退出房间，
// 屏幕里的圆点飘出来，点亮窗边那棵真的松树。
//
// 房间是 Blender 固定机位烘焙的两张图（tools/blender/gpt/studio.py）：
//   lit = 投影光开着，dim = 投影光关着。lit − dim 就是投影光在房间里的分布（含椅子、绿植的遮挡），
//   运行时按屏幕当前画面的平均颜色重新着色，所以屏幕变橙，墙和地板就泛橙光。
// mask：R = 投影屏，G = 窗玻璃（不含树），B = 树冠。

import * as T from 'three'

const VERT = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D sheet, lit, dim, mask;
uniform vec2 view, img;
uniform vec4 screenRect;
uniform float zoom, time, frost, gain, treeGlow;
uniform vec2 treeC;
uniform vec3 spill;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
// 三层落雪：近大远小、近快远慢
float snow(vec2 uv,float t){
  float a=0.;
  for(int i=0;i<3;i++){
    float k=float(i);
    vec2 sc=vec2(26.,16.)*(1.+k*1.15);
    vec2 p=uv*sc; p.y-=t*(.16+.1*(2.-k))*sc.y*.12; p.x+=sin(t*.3+k)*.35;
    vec2 c=floor(p), f=fract(p)-.5;
    float h=hash(c+k*17.);
    vec2 o=vec2(hash(c+3.1)-.5,hash(c+7.7)-.5)*.6;
    float r=mix(.035,.09,h)*(1.-k*.25);
    a+=smoothstep(r,r*.35,length(f-o))*step(.55,h)*(.55+.45*(1.-k*.4));
  }
  return a;
}
void main(){
  vec2 px=vec2(v.x,1.-v.y)*view;
  float s0=max(view.x/img.x,view.y/img.y);
  vec2 D=img*s0, off=(view-D)*.5;
  vec2 r0a=off+screenRect.xy*D, r0b=off+screenRect.zw*D, c0=(r0a+r0b)*.5, rs=r0b-r0a;
  float S=max(view.x/rs.x,view.y/rs.y);
  float k=pow(S,zoom);
  vec2 C=mix(c0,view*.5,zoom);
  vec2 q=(px-C)/k+c0;
  vec2 iuv=(q-off)/D;
  vec2 g0=c0-view*.5/S;
  vec2 guv=(q-g0)/(view/S);
  bool inScreen=iuv.x>=screenRect.x&&iuv.x<=screenRect.z&&iuv.y>=screenRect.y&&iuv.y<=screenRect.w;
  vec3 col;
  vec2 sc=(screenRect.xy+screenRect.zw)*.5, ss=screenRect.zw-screenRect.xy;
  // 到投影屏边缘的距离（以屏幕高度为单位），用于屏幕边缘的柔化和溢光
  vec2 dd=max(abs(iuv-sc)-ss*.5,0.)/ss.y;
  float edge=length(dd);
  if(inScreen){
    bool inGame=guv.x>=0.&&guv.x<=1.&&guv.y>=0.&&guv.y<=1.;
    // 屏幕上下留空处用画面顶边中央的颜色填（白底就是白，色块章节就是色块）
    col=inGame?texture2D(sheet,vec2(guv.x,1.-guv.y)).rgb:texture2D(sheet,vec2(.5,.997)).rgb;
    // 房间视角下：投影在暗房间里没那么亮，中心略亮、四周略暗，边缘一圈柔化
    vec2 e2=abs(iuv-sc)/(ss*.5);
    float hot=1.-.12*dot(e2,e2);
    float soft=smoothstep(1.,.985,max(e2.x,e2.y));
    float room=1.-smoothstep(.55,1.,zoom);
    col*=mix(1.,.9*hot*gain,room);
    col=mix(col,col*.55,room*(1.-soft));
  }else{
    vec2 t=vec2(iuv.x,1.-iuv.y);
    vec3 L=pow(texture2D(lit,t).rgb,vec3(2.2)), Dm=pow(texture2D(dim,t).rgb,vec3(2.2));
    float amt=dot(max(L-Dm,0.),vec3(.299,.587,.114));
    vec3 c=Dm*1.18+amt*spill*3.2;
    // 投影屏周围墙面的溢光
    c+=spill*gain*(.2*exp(-edge*11.)+.05*exp(-edge*2.5))*(1.-zoom*.6);
    // 松树的灯照亮周围（窗框、墙、地板），灯越多越暖
    vec2 tq=(iuv-treeC)/vec2(.11,.19);
    c+=vec3(1.,.6,.3)*treeGlow*(.16*exp(-dot(tq,tq)*.9)+.035*exp(-length(tq)*.7));
    vec3 m=texture2D(mask,t).rgb;
    c+=m.g*snow(iuv,time)*vec3(.55,.6,.72)*.32;
    c+=m.g*frost*vec3(.04,.05,.07);
    col=pow(max(c,0.),vec3(1./2.2));
    vec2 d=v-.5; col*=mix(1.-dot(d,d)*.55,1.,zoom);
  }
  // 共同的「摄影机」：同一层颗粒、同一个暖调、同一个暗角，推进到屏幕里时逐渐退掉
  float cam=1.-smoothstep(.6,1.,zoom);
  vec3 graded=col*vec3(1.03,1.,.95)*.96+vec3(.018,.014,.01);
  col=mix(col,graded,cam);
  col+=(hash(floor(px*.75)+fract(time*7.)*61.)-.5)*.03*cam;
  gl_FragColor=vec4(col,1.);
}`

export async function createRoom(ctx, sheet) {
  const res = ctx.quality === 'low' ? 1024 : 2048
  const loader = new T.TextureLoader()
  const load = (f) => loader.loadAsync(ctx.asset('gpt/room/' + f)).then((tx) => {
    tx.generateMipmaps = false
    tx.minFilter = T.LinearFilter
    return tx
  })
  const [data, lit, dim, mask] = await Promise.all([
    fetch(ctx.asset('gpt/room/room.json')).then((r) => r.json()),
    load(`lit-${res}.webp`), load(`dim-${res}.webp`), load('mask-1024.png')
  ])
  const uniforms = {
    sheet: { value: sheet }, lit: { value: lit }, dim: { value: dim }, mask: { value: mask },
    view: { value: new T.Vector2(1, 1) }, img: { value: new T.Vector2(data.image[0], data.image[1]) },
    screenRect: { value: new T.Vector4(...data.screen) },
    zoom: { value: 0 }, time: { value: 0 }, frost: { value: 1 }, gain: { value: 1 }, treeGlow: { value: 0 },
    treeC: { value: new T.Vector2(data.star[0], (data.star[1] + .66) / 2) },
    spill: { value: new T.Vector3(.8, .8, .8) }
  }
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, uniforms, depthTest: false, depthWrite: false, toneMapped: false
  }))
  quad.frustumCulled = false
  scene.add(quad)

  // 屏幕平均色（屏幕的光照进房间）：每 0.2 秒把画布缩成 6×4 取平均
  const probe = document.createElement('canvas')
  probe.width = 6; probe.height = 4
  const pg = probe.getContext('2d', { willReadFrequently: true })
  let probeAt = -1
  function sample(canvas, t) {
    if (t - probeAt < .2) return
    probeAt = t
    try {
      pg.drawImage(canvas, 0, 0, 6, 4)
      const d = pg.getImageData(0, 0, 6, 4).data
      let r = 0, g = 0, b = 0
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2] }
      const n = d.length / 4
      const lin = (x) => Math.pow(x / n / 255, 2.2)
      const target = new T.Vector3(lin(r), lin(g), lin(b))
      uniforms.spill.value.lerp(target, .35)
    } catch (_) { /* 忽略 */ }
  }

  let W = 1, H = 1
  // 与着色器相同的几何：返回某个缩放进度下，图像坐标 → 视口像素的变换，以及游戏画面所在矩形
  function frame(z = uniforms.zoom.value) {
    const [IW, IH] = data.image
    const s0 = Math.max(W / IW, H / IH)
    const Dw = IW * s0, Dh = IH * s0
    const ox = (W - Dw) / 2, oy = (H - Dh) / 2
    const [a, b, c, d] = data.screen
    const r0a = [ox + a * Dw, oy + b * Dh], r0b = [ox + c * Dw, oy + d * Dh]
    const c0 = [(r0a[0] + r0b[0]) / 2, (r0a[1] + r0b[1]) / 2]
    const S = Math.max(W / (r0b[0] - r0a[0]), H / (r0b[1] - r0a[1]))
    const k = Math.pow(S, z)
    const C = [c0[0] + (W / 2 - c0[0]) * z, c0[1] + (H / 2 - c0[1]) * z]
    const map = (ix, iy) => {
      const qx = ox + ix * Dw, qy = oy + iy * Dh
      return [(qx - c0[0]) * k + C[0], (qy - c0[1]) * k + C[1]]
    }
    const g0 = [c0[0] - W / 2 / S, c0[1] - H / 2 / S]
    const game = { x: (g0[0] - c0[0]) * k + C[0], y: (g0[1] - c0[1]) * k + C[1], scale: k / S }
    return { map, game, scale: k * s0 }
  }

  return {
    data,
    get zoom() { return uniforms.zoom.value },
    set zoom(z) { uniforms.zoom.value = Math.max(0, Math.min(1, z)) },
    set frost(f) { uniforms.frost.value = f },
    set gain(g) { uniforms.gain.value = g },
    set treeGlow(g) { uniforms.treeGlow.value = g },
    resize(w, h) { W = w; H = h; uniforms.view.value.set(w, h) },
    frame,
    present(canvas, t) {
      uniforms.time.value = t
      if (uniforms.zoom.value < .999) sample(canvas, t)
      ctx.renderer.render(scene, camera)
    },
    dispose() {
      lit.dispose(); dim.dispose(); mask.dispose()
      quad.geometry.dispose(); quad.material.dispose()
    }
  }
}
