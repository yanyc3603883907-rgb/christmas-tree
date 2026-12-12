import { Euler, Quaternion, Vector3 } from 'three';
import { onSettings } from '../../core/settings.js';
import { clamp, mix, rad, smooth } from './math.js';

export function lookout(ctx, camera, tap, locked, shutter) {
  const { canvas } = ctx;
  let w=0,h=0, base, yaw, pitch, targetX, targetY, drag;
  let origin, tiltX=0, tiltY=0, enabled=false, asked=false, disposed=false;
  let follow=null;
  const axis = new Vector3(0,0,1);
  const direction = new Quaternion();
  const pose = new Euler();
  function orient(e) {
    if(e.beta==null || e.gamma==null) return;
    // Compare screen-relative attitudes, even when the handset starts nearly flat.
    const roll = screen.orientation?.angle ?? window.orientation ?? 0;
    direction.setFromEuler(pose.set(e.beta*rad,(e.alpha||0)*rad,-e.gamma*rad,'YXZ'));
    direction.multiply(new Quaternion().setFromAxisAngle(axis,-roll*rad));
    if(!origin) origin=direction.clone().invert();
    pose.setFromQuaternion(direction.premultiply(origin),'YXZ');
    tiltX=clamp(-pose.y/rad,-45,45);
    tiltY=clamp(pose.x/rad,-30,58);
  }
  function enable() {
    if(!disposed && ctx.settings().gyro && !enabled) {
      window.addEventListener('deviceorientation',orient);
      enabled=true;
    }
  }
  function disable() {
    window.removeEventListener('deviceorientation',orient);
    enabled=false;
    origin=null;
    tiltX=tiltY=0;
  }
  function configure(userGesture) {
    const api=window.DeviceOrientationEvent;
    if(!api || !ctx.settings().gyro) {disable();asked=false;return;}
    if(enabled || asked) return;
    if(!api.requestPermission) {enable();return;}
    if(!userGesture) return;
    asked=true;
    try {
      api.requestPermission().then(s=>{if(s==='granted') enable();}).catch(()=>{asked=false;});
    } catch {asked=false;}
  }
  let unsubscribe;
  const fingers=new Map();
  let timer,pinch,zoom=1,goal=1;
  const distance=()=>Math.max(12,Math.hypot(...['x','y'].map(k=>{
    const [a,b]=fingers.values();
    return a[k]-b[k];
  })));
  function cancel(){
    clearTimeout(timer);
    fingers.clear();
    drag=pinch=null;
    shutter.abort();
  }
  function down(e){
    const x=e.clientX,y=e.clientY;
    if(locked() || (x>w-ctx.reserved.r && y>h-ctx.reserved.r) || fingers.size>=2) return;
    if(e.isTrusted) canvas.setPointerCapture?.(e.pointerId);
    fingers.set(e.pointerId,{x,y});
    clearTimeout(timer);
    if(fingers.size===2){
      shutter.abort();
      drag=null;
      pinch={span:distance(),zoom:goal,assist:shutter.assist(...fingers.values())};
      return;
    }
    if(follow){follow=null; targetX=yaw;targetY=pitch;}
    drag={x,y,id:e.pointerId,yaw:targetX,pitch:targetY,time:e.timeStamp,points:[[x,y]]};
    const ray=new Vector3(x*2/w-1,1-y*2/h,.5).unproject(camera).sub(camera.position).normalize();
    if(goal===1 && zoom===1 && ray.y>.105) timer=setTimeout(()=>{
      if(drag && !drag.moved && !locked()) shutter.start();
    },800);
  }
  function move(e){
    if(!fingers.has(e.pointerId) || locked()) return;
    const x=e.clientX,y=e.clientY;
    fingers.set(e.pointerId,{x,y});
    if(pinch && fingers.size===2){
      goal=clamp(pinch.zoom*(distance()/pinch.span)**1.65,1,60);
      if(goal<1.06) goal=1;
      if(!pinch.aim && goal>pinch.zoom*1.02){
        const [a,b]=fingers.values();
        const v=new Vector3((a.x+b.x)/w-1,1-(a.y+b.y)/h,.5).unproject(camera).sub(camera.position).normalize();
        pinch.aim=pinch.assist||v;
        pinch.x=yaw; pinch.y=pitch;
      }
      if(pinch.aim){
        const v=pinch.aim,k=smooth(1,pinch.assist?1.7:2.7,goal/pinch.zoom);
        const delta=Math.atan2(v.x,-v.z)-pinch.x*rad;
        targetX=pinch.x+k*Math.atan2(Math.sin(delta),Math.cos(delta))/rad;
        targetY=mix(pinch.y,Math.asin(v.y)/rad,k);
      }
      return;
    }
    if(drag?.id!==e.pointerId || shutter.active) return;
    if(!drag.moved && Math.hypot(x-drag.x,y-drag.y)<(zoom>1?1:12)) return;
    clearTimeout(timer);
    drag.moved=true;
    if(drag.points.length<40) drag.points.push([x,y]);
    const k=camera.fov/h;
    targetX=drag.yaw+(drag.x-x)*k/Math.max(.17,Math.cos(pitch*rad));
    targetY=clamp(drag.pitch+(y-drag.y)*k,6,89.8);
  }
  function up(e){
    if(!fingers.delete(e.pointerId)) return;
    clearTimeout(timer);
    if(e.type!=='pointerup' || locked()){cancel();return;}
    configure(true);
    if(shutter.active) shutter.finish();
    else if(!pinch && drag && goal===1 && zoom===1 && e.timeStamp-drag.time<(drag.moved?330:800)){
      drag.points.push([e.clientX,e.clientY]);
      const {points}=drag;
      // Sparse pointer events may bracket the whole luminous track.
      scan: for(let i=1;i<points.length;i++){
        const [x,y]=points[i-1], [a,b]=points[i];
        const n=Math.max(1,Math.ceil(Math.hypot(a-x,b-y)/16));
        for(let j=0;j<=n;j++) if(tap(mix(x,a,j/n),mix(y,b,j/n))) break scan;
      }
    }
    if(!fingers.size) pinch=null;
    drag=null;
  }
  const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
  function home() {
    origin=null;
    tiltX=tiltY=0;
    targetX=base.x;
    targetY=base.y;
  }
  let start;
  return {
    cancel,
    aim(v,z){
      targetX=yaw=Math.atan2(v.x,-v.z)/rad;
      targetY=pitch=clamp(Math.asin(v.y)/rad,6,89.8);
      goal=zoom=clamp(z,1,60);
      follow=null;
    },
    get zoom(){return zoom;},
    get busy(){return !!pinch || zoom>1 || goal>1;},
    enableControls() {
      if(unsubscribe || disposed) return;
      unsubscribe=onSettings((settings,key)=>{if(key==='gyro') configure(true);});
      configure(false);
      for(const [event,fn] of Object.entries(events)) canvas.addEventListener(event,fn);
    },
    followDrop() {
      if(follow) return;
      home();
      drag=null;
      follow={age:0, yaw, pitch};
    },
    resize(width,height,dpr) {
      cancel();
      w=width;h=height;
      const portrait=w<h;
      base={x:portrait?12:0, y:portrait?14:10.85};
      follow=null;
      camera.aspect=w/h;
      home();
      if(ctx.mode!=='preview' && ctx.params.get('view')==='sky') {targetY=69;targetX=0;}
      yaw=targetX;pitch=targetY;
      drag=null;
    },
    settle() {
      if(!base) return;
      zoom=goal=1;
      home();
      yaw=targetX;
      pitch=targetY;
      drag=null;
      start=null;
      follow=null;
    },
    update(dt, finale, wide=0) {
      if(shutter.active) return;
      zoom=mix(zoom,goal,1-Math.exp(-dt*13));
      if(Math.abs(zoom-goal)<.002) zoom=goal;
      const k=1-Math.exp(-dt*(ctx.settings().reducedMotion?16:6.3));
      if(finale>=0 && finale<8.6) {
        follow=null;
        if(!start) start={yaw,pitch};
        const lift=smooth(0,2.35,finale), back=smooth(5.32,8.23,finale);
        yaw=mix(mix(start.yaw,2,lift),base.x,back);
        pitch=mix(mix(start.pitch,74,lift),base.y,back);
        home();
      } else if(follow) {
        // Match the flight envelope, including its initial pause. Returning
        // immediately would pan past the ember before it starts to fall.
        follow.age+=dt;
        const t=smooth(.28,1.86,follow.age);
        const from=follow.pitch*rad, to=base.y*rad, angle=(follow.yaw-base.x)*rad;
        const span=Math.acos(clamp(Math.cos(from)*Math.cos(to)*Math.cos(angle)
          +Math.sin(from)*Math.sin(to),-1,1));
        const a=Math.sin((1-t)*span), b=Math.sin(t*span);
        const x=a*Math.cos(from)*Math.sin(angle);
        const z=a*Math.cos(from)*Math.cos(angle)+b*Math.cos(to);
        yaw=base.x+Math.atan2(x,z)/rad;
        pitch=Math.atan2(a*Math.sin(from)+b*Math.sin(to),Math.hypot(x,z))/rad;
        home();
        if(t===1) follow=null;
      } else {
        start=null;
        yaw=mix(yaw,targetX+tiltX/zoom,k);
        pitch=mix(pitch,clamp(targetY+tiltY/zoom,6,89.8),k);
      }
      // 33 mm over a 24 mm frame height. Open up gradually for the zenith.
      const fov=mix(w<h?56:39.8,w<h?82:67,smooth(17,64,pitch));
      camera.fov=mix(2*Math.atan(Math.tan(fov*rad/2)/zoom)/rad,w<h?68:53.5,wide);
      camera.position.set(-.86*wide,.14*wide,2.35*wide);
      camera.rotation.set(mix(pitch,w<h?21:17.8,wide)*rad,-yaw*rad,0,'YXZ');
      if(zoom>4 && !ctx.settings().reducedMotion && ctx.quality!=='low'){
        const t=performance.now()*.001,amp=camera.fov*rad/h*.34;
        camera.rotation.x+=amp*(Math.sin(t*12)+.4*Math.sin(t*37));
        camera.rotation.y+=amp*Math.sin(t*17);
      }
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    },
    dispose(){
      cancel();
      disposed=true;
      unsubscribe?.();
      disable();
      for(const [event,fn] of Object.entries(events)) canvas.removeEventListener(event,fn);
    }
  };
}
