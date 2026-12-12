// 星舰树入口。
//   ?tree=spacex&lab=vehicle   星舰模型实验台（TASK-spacex-vehicle）
//   ?tree=spacex&lab=starbase  发射场实验台（TASK-spacex-starbase）
//   ?tree=spacex&lab=vfx       特效实验台（TASK-spacex-vfx）
//   ?tree=spacex               正式流程（导演层 director.js，含夜间实况）
const labs = {
  vehicle: () => import('./vehicle/lab.js'),
  starbase: () => import('./starbase/lab.js'),
  vfx: () => import('./vfx/lab.js')
};

export default {
  id: 'spacex',
  supportsPreview: true,
  async mount(ctx) {
    const lab = ctx.params.get('lab');
    if (lab && labs[lab]) {
      const mod = await labs[lab]();
      return mod.mount(ctx);
    }
    const mod = await import('./director.js');
    return mod.mount(ctx);
  }
};
