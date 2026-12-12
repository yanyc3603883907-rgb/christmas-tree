"""B22 / S42 exterior art model. Lengths m, azimuth degrees from windward.
V = https://new.spacex.com/vehicles/starship (rounded totals)
U = https://new.spacex.com/updates (Introducing Starship V3)
P = https://github.com/spacecraft-models/starship/blob/main/dimensions.md
    public photo estimates for V3, not measurements of this stack.
R = docs/spacex-reference.md §1, §4.1. A = artistic interpolation.
The small decorative profiles below are silhouette controls, not engineering data.
"""
from math import pi, sqrt

RADIUS = 9 / 2                 # V
HEIGHT_B, HEIGHT_S = 72.3, 52.1  # P, R §1.1 (outer nozzle plane to tip)
PITCH = 1.83                  # R §4.1, P Ship / barrel
SHIP_RINGS = 21               # P Ship / barrel
BASE = SHIP_RINGS * PITCH     # P tangent ogive start
TIP_CAP = .26                 # A rounding
TPS_LINE = (105, 128, 39.5, 51.1)  # P Heat shield, full cap start A
TILE = .25                    # P hinge photos, nominal flat to flat
TILE_ROW = TILE * sqrt(3)/2   # regular hex lattice
TILE_RISE = .031              # A edge relief
SKIRT, BAND = 2.75, 4.95       # P aft conduit band
DOME, BULGE = 69.3, 1.9       # P forward dome
B_RINGS = 35                  # A nearest integer between BAND and DOME
B_PITCH = (DOME-BAND)/B_RINGS
TANK_B = (5.8, 46, 68.3)      # A bounding zones from P, R §4.2 frost art
TANK_S = (5.4, 21.5, 32.9)    # P Ship dome sections, lower edge A
BEAD = (.009, .017, .046)     # A weld rise, shoulder and grind width
ENG_B = (                     # P lines 60–83, R §1.2
    (1.1, -.5, (0,108,252)),
    (2.5, -.2, tuple(18+i*36 for i in range(10))),
    (4.4, 0, tuple(9+i*18 for i in range(20))))
ENG_S = (                     # R §1.2, P Ship engines. Clocking/offset A
    (1.05, .32, (0,120,240)), (3.08, .04, (60,180,300)))
EXITS = (.65, 1.2)            # P Raptor engines, reported diameters / 2
LENGTHS = (2.9, 4.5)          # P Raptor engine photo estimates
BELL = (                      # A normalized shell silhouette (height, radius)
    (0,1),(.03,.991),(.15,.94),(.34,.84),(.51,.735),
    (.68,.599),(.82,.456),(.94,.291),(1,.245))
BELL_HEIGHT = (1.39, 2.99)   # A proportions in Raptor side views
# A decorative pump and piping relief, based on photos, external shells only
HEAD = ((.155,0),(.212,.12),(.21,.5),(.32,.57),(.32,.69),
        (.21,.74),(.21,1.24),(.29,1.29),(.29,1.51))
PUMPS = ((.285,.075,.91,.151),(-.215,-.16,1.04,.171))
SHIELD = (2.48,2.78,2.75,4.68)  # P thrust plate z centre/middle/skirt, A outer lip
PIPES = ((3.53,.07),(3.88,.05),(4,.025),(4.1,.025),(4.2,.025),
         (4.43,.048),(4.68,.045),(4.91,.04)) # P aft conduit band
CHINES = ((59,28.8),(-59,28.8),(160,36.8),(-160,36.8))  # P Chines
CHINE = (1.35,.85,1.28,2.2)  # P standoff, A width and chamfers
RACE_B = (180,.68,34,68)     # P Raceway, A width
RACE_S = ((167,193),.70,2.4,35) # P attic vents, raceways
TRUSS = (20,.22,.30,.60)     # P Hot staging truss, nodes, bar diameter, rims
FIN = ((0,90,-90),65.4,4.2,3.2,.5,.2) # P Grid fins and R §1.2
FIN_PLAN = ((0,-.18),(.34,-.50),(.87,-.50),(1,-.35),(1,.35),
            (.87,.50),(.34,.50),(0,.18)) # A normalized P octagon
POD = (.60,.27,.5)           # P bearing radius, pin drop, reach
# P flap table. Side sign applied in build. Thicknesses & segment counts P.
FWD = (98,43.3,48.6,3.7,42.4,44.4,.35,.35,3)
AFT = (90,.32,14.7,3.86,.32,8.6,.7,.35,4) # lower and root ends A
COVER = (.37,1.55)           # P static aero half width, cap length
PIN = (39,.44,.90,.55)       # P Catch pins
DOOR = (35.30,.86,8.8)       # P Pez dispenser, arc length
DOOR_TRACK = (.39,1.21,.115) # A sliding hinge travel inward, rise, tilt in radians
DOOR_WELL = (.68,.043,.11)  # A recessed backing, lip and jamb widths
GRID = (.40,.11,.035,.022)  # P tooth pitch, A outer web, raised rim and rivet
SHIELD_S = (3.23,4.42,4.50,RADIUS) # A fit to the two lengths of Ship bells
WING_TRIM = (.077,.027,.085,.021) # A root seam, gap, end margin and fasteners
SERIAL_H = (63.10,19.16)      # A inspection stencils, deliberately small
SEAM_AZ = (137.51,43)         # A stagger between courses and azimuth of first seam
CHRISTMAS = (5.,9.5,.29,32)  # A first coil, pitch, hull clearance, bulbs per turn
PORTS = (140,220,34.5)       # P docking ports
ANTENNA = (73,145,42.1,.49,.78) # P four nose dishes, A azimuth, height and footprint
RADOME = (.063,.102,.14) # A bezel, cover stand-off, mounting depth
QD = ((168,192,4.1),(176,184,3.0)) # P / R §1.3, B clocking A
# A secondary detailing profiles. Values below set highlights at inspection range.
HARDWARE = dict(rail=.055, strap=.036, boss=.115, rim=.021, stud=.026,
                nozzle_lip=.024, grid_web=.045, panel=.023)
# Trim ogive with a tangent sphere instead of a sharp mathematical vertex.
def radius(h):
    if h <= BASE:
        return RADIUS
    d, r = HEIGHT_S-BASE-TIP_CAP, RADIUS-TIP_CAP
    rho = (d*d + r*r)/(2*r) + TIP_CAP
    if h-BASE > d*rho/(rho-TIP_CAP):
        return sqrt(max(0, TIP_CAP**2-(h-HEIGHT_S+TIP_CAP)**2))
    return sqrt(max(0,rho*rho-(h-BASE)**2)) - rho + RADIUS
