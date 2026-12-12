const topics={
  sol:['给它一个月亮','把地轴扶正','让地球稍稍倾斜。\n同一个地方，一年里便有了长夜和短夜。'],
  luna:['在地球上下雪','看看月全食','月亮自己不发光。\n当它走进地球的影子，有些红光仍能抵达。\n这里的月食是演示，日期标的是满月。'],
  terra:['点亮所有的星星','再下一场雪','在地球上找一片云。\n降到零下十五度。\n六条手臂，听同一阵风。'],
  astra:['把星星收成一棵树','重新连线','从冬夜的星表里取出坐标。\n给眼睛一点适应黑暗的时间。\n连线留给你。'],
  tree:['写一句祝福','挂一颗草莓','大熊座 τ 离我们约 118 光年。\n把它的光想成一封信，寄出的日子，\n就借用里尔克写完第十封信的那天。'],
  end:['把它变成真的','回到星空','把一颗星，放回输入框。\n圣诞快乐。']
}
export function parse(q){
  return [
    [/strawberr(?:y|ies)|草莓/i,'berry'],[/1979|倒带|archive/i,'archive'],[/1908|里尔克|rilke|大熊座|118/i,'star'],
    [/sora|视频|电影|video/i,'sora'],[/月全食|月食|eclipse/i,'eclipse'],[/地照|月牙|earthshine|crescent/i,'crescent'],
    [/扶正|零倾角|0°|0度|零度|zero|no winter/i,'zero'],[/变成真|变成现实|make it real|real/i,'real'],[/祝福|圣诞快乐|christmas|end|finish|结尾/i,'end'],
    [/三角|树|聚|收拢|tree|gather|triangle/i,'tree'],[/星|连线|astra|star|sky/i,'astra'],
    [/月|luna|moon/i,'luna'],[/太阳|夏至|冬至|公转|sun|sol|倾角/i,'sol'],[/雪|地球|第三|snow|terra|earth|冰/i,'terra'],
    [/黄|圆|circle|dot|重新|重来|reset|home|2026/i,'intro']
  ].find(([re])=>re.test(q))?.[1]||'unknown'
}
export function controls(ctx,send,sound){
  const root=document.createElement('div')
  root.className='gpt-stage'
  root.innerHTML=`
    <section class="hide-in-immersive" hidden>
      <div class="suggest"><button type="button"></button><button type="button"></button></div>
      <form><span class="cursor"></span><input aria-label="输入一句话" maxlength="90" autocomplete="off" enterkeyhint="send">
        <button class="submit" aria-label="发送"><svg viewBox="0 0 24 24"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button>
      </form>
      <button class="thought" type="button" aria-expanded="false">思考了 3 秒</button><article hidden></article>
      <output hidden></output>
    </section>
    <aside hidden><img alt="光在路上"><a download="光在路上.png">保存图片</a><button aria-label="关闭照片">×</button></aside>`
  ctx.ui.append(root)
  const el=q=>root.querySelector(q),input=el('input'),form=el('form'),sec=el('section')
  const thought=el('.thought'),poem=el('article'),photo=el('aside'),reply=el('output')
  const buttons=root.querySelectorAll('.suggest button')
  let active
  function sync(){form.classList.toggle('typed',!!input.value)}
  input.oninput=()=>{sync();sound.type()}
  form.onsubmit=e=>{
    e.preventDefault()
    const q=input.value.trim()
    if(!q&&active==='end')return send('圣诞快乐')
    if(!q)return input.focus()
    input.value='';sync();input.blur();send(q)
  }
  for(const b of buttons)b.onclick=()=>{input.blur();send(b.textContent)}
  thought.onclick=()=>{
    poem.hidden=!poem.hidden;root.classList.toggle('reading',!poem.hidden)
    thought.setAttribute('aria-expanded',!poem.hidden)
    sound.type()
  }
  el('aside button').onclick=()=>{photo.hidden=true;el('img').removeAttribute('src');el('a').removeAttribute('href')}
  function capture(canvas){
    const img=canvas.toDataURL('image/png')
    el('img').src=el('a').href=img
    photo.hidden=false
  }
  function choose(act){
    active=act;root.classList.remove('reading')
    root.classList.toggle('preview',act==='preview')
    sec.hidden=!topics[act]
    root.classList.toggle('dark',['astra','tree'].includes(act))
    if(sec.hidden)return
    buttons.forEach((b,i)=>b.textContent=topics[act][i])
    poem.textContent=topics[act][2]
    poem.hidden=true;reply.hidden=true
    thought.setAttribute('aria-expanded','false')
    thought.hidden=act==='end'
    input.placeholder=act==='end'?'':'想画些什么？'
    form.classList.toggle('greeting',act==='end')
  }
  function resize(l){
    root.style.setProperty('--u',l.u+'px')
    root.style.setProperty('--cap',l.cap+'px')
    root.style.setProperty('--y',(l.h-l.promptY)+'px')
    root.style.setProperty('--edge',l.margin+'px')
    root.classList.toggle('narrow',l.portrait)
  }
  function update(s){
    if(active!==s.act)choose(s.act)
    if(active==='end'){
      const str='Merry Christmas.'.slice(0,Math.floor(Math.min(16,Math.max(0,(s.age-1)*11))))
      if(str!==el('.cursor').textContent){el('.cursor').textContent=str;sound.type()}
    }else if(el('.cursor').textContent)el('.cursor').textContent=''
    if(!sec.hidden){
      const message=s.clock<s.until?s.message:''
      if(reply.textContent!==message)reply.textContent=message
      reply.hidden=!message
    }
  }
  const vp=window.visualViewport
  function keyboard(){
    const off=vp&&document.activeElement===input?Math.max(0,innerHeight-vp.height-vp.offsetTop):0
    root.style.bottom=off+'px';root.classList.toggle('typing',off>45)
  }
  vp?.addEventListener('resize',keyboard);vp?.addEventListener('scroll',keyboard)
  input.onblur=keyboard
  input.onfocus=()=>{poem.hidden=true;root.classList.remove('reading');thought.setAttribute('aria-expanded','false');keyboard()}
  return {root,update,resize,capture,photo,dispose(){
    vp?.removeEventListener('resize',keyboard);vp?.removeEventListener('scroll',keyboard);root.remove()
  }}
}