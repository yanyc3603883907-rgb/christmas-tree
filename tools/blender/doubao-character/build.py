"""Run from repository root with Blender 4.5 -b --factory-startup -P .../build.py"""
import sys
from pathlib import Path
folder=Path(__file__).resolve().parent
sys.path.insert(0,str(folder))
sys.dont_write_bytecode=True
from mesh import *

joint('Hips',None,0,570,0)
joint('Chest','Hips',0,765,0)
joint('Head','Chest',0,1160,0)
joint('Wrap','Chest',0,1070,0)
joint('End','Wrap',54,1018,126)
joint('End2','End',63,894,141)
joint('Tassels','End2',70,768,146)
for s,side in [(-1,'R'),(1,'L')]:
    joint('Tip'+side,'Head',s*160,1260,0)
    joint('Arm'+side,'Chest',s*142,1000,0)
    joint('Elbow'+side,'Arm'+side,s*191,817,-9)
    joint('Wrist'+side,'Elbow'+side,s*216,625,14)
    joint('Leg'+side,'Hips',s*80,570,0)
    joint('Knee'+side,'Leg'+side,s*81,325,6)
    joint('Boot'+side,'Knee'+side,s*82,78,0)
import portrait
from tailor import panel,waist,sleeveFold,seams,trouser,bootDetail
def torso(x,y,z): return blend('Hips','Chest',(y-674)/208)
def hem(x,y,z,a,v): return x,y-7*cos(a),z
panel('Wool',[(605,0,0,148,103),(614,0,0,164,114),(624,0,0,169,121),
 (647,0,0,169,122),(756,0,0,157,114),(880,0,0,148,110),(959,0,0,151,112),
 (1007,0,0,158,102),(1045,0,0,140,85),(1062,0,0,94,69),(1065,0,0,54,55)],
 torso,lambda x,y,z: col('30302f')*(1-.32*(abs(x)/171)**6-.42*smooth((y-949)/78)),36,4,12,71,waist)
lathe('Rib',[(584,0,0,129,95),(586,0,0,156,110),(592,0,0,160,114),(618,0,0,160,116),(623,0,0,151,110)],torso,lambda x,y,z: col('2c2b2a')*(1-.58*smooth((y-596)/18)),36,1,(10,.55),hem)
lathe('Rib',[(1030,0,0,93,79),(1063,0,0,75,70),(1076,0,0,62,62),(1077,0,0,50,50)],'Chest','242224',24,1,(6,.68))
lathe('Twill',[(530,0,0,95,33),(548,0,0,124,63),(586,0,0,143,87),(638,0,0,145,97)],'Hips',lambda x,y,z:col('37373b')*(1-.42*bell((y-578)/32)-.22*bell(x/17)),32,2,(9,1.6))
for s,side in [(-1,'R'),(1,'L')]:
    upper,lower,hand=['Arm'+side,'Elbow'+side,'Wrist'+side]
    def sleeve(x,y,z):
        if y>936:return blend(upper,'Chest',(y-936)/124*sat((205-abs(x))/99))
        return blend(lower,upper,(y-753)/128)
    def cloth(x,y,z,a,v):
        return x,y+4*s*sin(a),z
    rows=[(658,213,13,37,42),(666,216,12,48,51),(684,218,10,55,55),
      (701,218,8,55,56),(750,207,1,53,55),(817,192,-9,53,56),(891,176,-5,53,61),
      (964,156,0,55,67),(1010,143,0,52,64),(1036,131,0,43,52),(1052,112,0,31,37),(1057,105,0,4,5)]
    sleeveAt=panel('Wool',[(y,s*x,z,w,d) for y,x,z,w,d in rows],sleeve,lambda x,y,z:col('2d2d2c')*(.7+.30*smooth((abs(x)-154)/55)),24,3,5,68,sleeveFold)
    seams(sleeveAt,s,sleeve)
    lathe('Rib',[(622,216*s,15,27,31),(625,216*s,15,43,45),(661,213*s,12,44,46),(669,213*s,12,42,43)],lower,lambda x,y,z:col('302e2d')*(1-.56*smooth((y-639)/23)),24,2,(3,.62),cloth)
    def palm(x,y,z):
        return mix(col('ef896f'),col('ffc2ad'),sat((y-504)/56))*(1-.42*smooth((y-597)/34))
    lathe('Skin',[(500,185*s,28,0,0),(505,189*s,27,19,22),(518,198*s,24,26,30),
        (538,220*s,21,26,33),(562,222*s,18,34,38),(600,218*s,15,35,37),(635,216*s,14,30,33),(649,216*s,13,26,28)],hand,palm,18,2)
    line('Skin',[(s*x,y,z,r) for x,y,z,r in [(212,600,23,24),(197,587,34,22),(183,562,44,16),(176,545,44,14),(174,535,44,.4)]],hand,palm,12,10)
    leg,knee,boot=['Leg'+side,'Knee'+side,'Boot'+side]
    def pants(x,y,z):
        if y>480:return blend(leg,'Hips',(y-480)/126)
        return blend(knee,leg,(y-261)/128)
    panel('Twill',[(y,s*x,z,r,d) for y,x,z,r,d in [(128,82,0,55,62),(163,82,0,57,64),
     (252,81,4,61,69),(325,81,6,64,72),(431,80,3,68,79),(530,80,0,72,90),(593,78,0,69,85),(628,77,0,64,79)]],
     pants,lambda x,y,z:col('39393c')*(1-.37*bell(x/42)-.53*bell((y-578)/46)-.28*bell((y-145)/26)),24,4,6,69,trouser)
    lathe('Twill',[(y,s*82,0,w,w+6) for y,w in [(113,46),(106,54),(106,61),(110,64),(146,65),(151,64),(152,53),(145,50)]],knee,lambda x,y,z:col('605e60')*(1-.36*bell((y-104)/6)),24,1,(6,.92))
    def shoe(x,y,z,a,v):
        return x+s*(z+20)*.29*(1-smooth((y-75)/33)),y,z
    bootDetail(s,boot,knee,shoe)

from scarf import knitted
knitted()
from motion import clips
export(folder.parents[2]/'public/assets/doubao-character/doubao.glb',clips)
