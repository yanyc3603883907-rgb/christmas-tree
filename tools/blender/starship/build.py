"""Blender 4.5 LTS background export. No addons or external Python environment."""
import sys
import argparse
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from machinery import *
from skin import *
from weather import maps

args=argparse.ArgumentParser()
args.add_argument('--out',required=True,type=Path)
args.add_argument('--mesh-only',action='store_true')
opts=args.parse_args(sys.argv[sys.argv.index('--')+1:])
target=opts.out.resolve()
target.parent.mkdir(parents=True,exist_ok=True)
for low in (False,True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    for ship in (False,True):
        root=link('ship' if ship else 'booster',None,Z*(HEIGHT_B if ship else 0),
                  pitch=PITCH if ship else B_PITCH,ogive=BASE,radius=RADIUS,tile=TILE,limits=list(TPS_LINE),
                  tank=list(TANK_S if ship else TANK_B),height=HEIGHT_S if ship else HEIGHT_B,
                  stencilHeight=SERIAL_H[ship],strand=list(CHRISTMAS),tileRise=TILE_RISE)
        shell(root,low,ship)
        propulsion(root,low,ship)
        spines(root,low,ship)
        if ship:
            payload(root,low)
            flaps(root,low)
        else:
            aft(root,low)
            truss(root,low)
            fins(root,low)
    out=target.with_stem(target.stem+'-lod') if low else target
    stats={}
    for ob in bpy.context.scene.objects:
        if ob.type=='MESH':
            k=ob['kind']
            stats[k]=stats.get(k,0)+len(ob.data.loop_triangles)
    total=sum(stats.values())
    print(out.name,total,stats,flush=True)
    assert total<=(60000 if low else 600000), 'LOD budget exceeded'
    bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_extras=True,
        export_yup=True,export_vertex_color='ACTIVE',export_attributes=False,
        export_cameras=False,export_lights=False,export_animations=False)
if not opts.mesh_only:
    maps(target.parent)
