// Fast logic-only replay without browser compositing. Keep the same item geometry,
// controls, navigation, action state, Three camera, pointer rays and Rapier solver.
import {registerHooks} from 'node:module'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const empty=()=>{}
const fake=()=>new Proxy(empty,{get:(t,k)=>t[k]||fake(),apply:()=>fake()})
class Element extends EventTarget {
  constructor(tag){super();this.tag=tag;this.children=[];this.style={};this.offsetWidth=540;this.offsetHeight=300}
  getContext(){return fake()}
  append(e){this.children.push(e);e.parent=this;this.lastElementChild=e}
  appendChild(e){this.append(e)}
  replaceChildren(){this.children=[]}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(e=>e!==this)}
  querySelectorAll(){return []}
  hasPointerCapture(){return false}
  get innerText(){return this.textContent}
  click(){this.onclick()}
  animate(){return {}}
  getAnimations(){return []}
  get classList(){return {add:empty,remove:empty}}
}
const canvas=new Element('canvas'),ui=new Element('div')
const buttons=e=>e.tag==='button'?[e]:(e.children||[]).flatMap(buttons)
globalThis.window=new Element()
globalThis.document={head:new Element(),createElement:tag=>new Element(tag),querySelector:()=>canvas,querySelectorAll:()=>buttons(ui)}
globalThis.innerWidth=844;globalThis.innerHeight=390
globalThis.PointerEvent=class extends Event{constructor(type,args){super(type);Object.assign(this,{button:0,pointerType:args.pointerType,pointerId:args.pointerId,clientX:args.clientX,clientY:args.clientY})}}
globalThis.requestAnimationFrame=fn=>{game?.update(0);fn()}
const mocks={
  'room.js':'export function room(){return {fire:{}}} export const outdoors=()=>()=>{},probe=()=>{}',
  'pine.js':'export const pine=()=>({update(){},scarf:{}})',
  'furnishing.js':'export const furnishing=()=>()=>{}',
  'materials.js':'export const materials=S=>({wrap:S.mat,glass:S.mat,cloth:S.mat})',
  'lens.js':'export const lens=(ctx,scene)=>({draw(){scene.updateMatrixWorld()},resize(){},dispose(){}})',
  'sound.js':'export const soundscape=()=>({play(){},update(){},dispose(){}})',
  'surfaces.js':'export const dress=()=>({face(){},dispose(){}})'
}
registerHooks({load(url,ctx,next){
  const source=mocks[url.split('/').pop()]
  if(source&&url.includes('/src/trees/doubao'))return {format:'module',source,shortCircuit:true}
  return next(url,ctx)
}})
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
GLTFLoader.prototype.loadAsync=async function(p){
  if(!p.includes('character'))return {scene:new T.Scene()}
  const bytes=readFileSync('public/assets/doubao-character/doubao.glb')
  return this.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
}
const {default:tree}=await import('../../../src/trees/doubao/index.js')
const game=await tree.mount({params:new URLSearchParams(),settings:()=>({subtitles:false,reducedMotion:true}),ui,canvas,asset:s=>s,profile:{},progress:empty,complete:empty,haptic:empty,reserved:{r:72},renderer:{info:{reset(){},render:{},memory:{}}},size:{width:844,height:390}})
game.resize(844,390,1);game.update(.03)
const key=type=>async code=>window.dispatchEvent(Object.assign(new Event(type),{code:'Key'+code.toUpperCase()}))
const page={evaluate:(fn,arg)=>fn(arg),keyboard:{down:key('keydown'),up:key('keyup')},setViewport:empty}
const {run}=await import('./r3.mjs')
for(const stage of process.argv.length>2?process.argv.slice(2):['final'])await run(page,empty,stage)
game.dispose()
