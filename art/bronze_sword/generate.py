#!/usr/bin/env python3
"""Genera la Spada di Bronzo (AgentCraft) per Minecraft Java 26.2.

Output (percorsi relativi alla radice del repository):
  resourcepack/assets/agentcraft/textures/item/bronze_sword.png   texture 64x64
  resourcepack/assets/agentcraft/models/item/bronze_sword.json    modello Java a cuboidi
  resourcepack/assets/agentcraft/items/bronze_sword.json          definizione item (1.21.4+)
  art/bronze_sword/bronze_sword.bbmodel                           progetto Blockbench modificabile

Densita' texel: 2 texel per unita' di modello (texture 64x64, UV Minecraft 0..16 => 4 texel per unita' UV).
"""
import base64, io, json, random, uuid
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
NS = "agentcraft"
TEX = 64
TPU = 2                      # texel per unita' di modello
UVS = TEX / 16               # texel per unita' UV di Minecraft
ROT = {"angle": -45, "axis": "z", "origin": [8, 8, 8]}   # punta in alto a destra, come le spade vanilla

# ---------------------------------------------------------------- palette
H = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
BR = {  # rampa bronzo, dal piu' scuro al piu' chiaro (ombre calde, luci dorate)
    0: H("#3a2210"), 1: H("#5e3818"), 2: H("#84501f"), 3: H("#a86a2a"),
    4: H("#c88638"), 5: H("#e0a650"), 6: H("#f3c97c"), 7: H("#fff0c4"),
}
LE = {0: H("#24150c"), 1: H("#3b2416"), 2: H("#573722"), 3: H("#76502f")}  # cuoio
CORD = H("#b89a6a")                                                         # legatura in fibra

rnd = random.Random(26_2)
img = Image.new("RGBA", (TEX, TEX), (0, 0, 0, 0))
px = img.load()

def jitter(level, lo=1, hi=6, p=0.12):
    """Piccole irregolarita' di martellatura: sposta di +-1 sulla rampa."""
    if rnd.random() < p:
        level += rnd.choice((-1, 1))
    return BR[max(lo, min(hi, level))]

# ---------------------------------------------------------------- geometria
# from/to in unita' di modello; spada verticale (impugnatura in basso), spessore lungo Z centrato su 8.
# 'faces' = facce esposte (quelle interne sono omesse).
ALL = ["north", "east", "south", "west", "up", "down"]
SIDES = ["north", "east", "south", "west"]
ELEMENTS = [
    ("pomello",       [6.5, -2.0, 7.0], [9.5, -0.5, 9.0], ALL,            "impugnatura"),
    ("impugnatura",   [7.5, -0.5, 7.5], [8.5,  3.5, 8.5], SIDES,          "impugnatura"),
    ("spalle_elsa",   [5.5,  3.5, 7.0], [10.5, 4.5, 9.0], ALL,            "impugnatura"),
    ("lama_base",     [7.0,  4.5, 7.5], [9.0,  7.0, 8.5], SIDES,          "lama"),
    ("lama_gonfia",   [6.5,  7.0, 7.5], [9.5,  9.0, 8.5], SIDES + ["down"], "lama"),
    ("lama_ventre",   [6.0,  9.0, 7.5], [10.0, 12.5, 8.5], ALL,           "lama"),
    ("lama_spalla",   [6.5, 12.5, 7.5], [9.5, 14.5, 8.5], SIDES + ["up"], "lama"),
    ("lama_rastremata",[7.0, 14.5, 7.5], [9.0, 16.5, 8.5], SIDES + ["up"], "lama"),
    ("lama_punta",    [7.5, 16.5, 7.5], [8.5, 18.0, 8.5], SIDES + ["up"], "lama"),
]
X0, Y1 = 5.5, 18.0          # angolo alto-sinistro della vista frontale

# ---------------------------------------------------------------- layout atlante (in texel)
FRONT = (0, 0); BACK = (12, 0); EAST = (24, 0); WEST = (30, 0); TOPS = 42; BOTS = 48

def frect(f, t, origin=FRONT):
    x = origin[0] + (f[0] - X0) * TPU; y = origin[1] + (Y1 - t[1]) * TPU
    return [x, y, x + (t[0] - f[0]) * TPU, y + (t[1] - f[1]) * TPU]

def fill(r, fn):
    x1, y1, x2, y2 = map(int, r)
    for j in range(y1, y2):
        for i in range(x1, x2):
            px[i, j] = fn(i - x1, j - y1, x2 - x1, y2 - y1)

# ----- pittura vista frontale
BLADE_PROFILE = {  # livelli della rampa per colonna, da sinistra (filo in luce) a destra (filo in ombra)
    8: [6, 3, 4, 6, 2, 3, 2, 5],   # filo, smusso, piatto, nervatura luce/ombra, piatto, smusso, filo
    6: [6, 4, 6, 2, 3, 5],
    4: [5, 6, 2, 4],
}

def paint_blade(i, j, w, h):
    return jitter(BLADE_PROFILE[w][i], 2, 6, 0.06)

def paint_tip(i, j, w, h):
    if j == 0: return BR[7] if i == 0 else BR[4]  # riflesso sulla punta
    return BR[6] if i == 0 else BR[2]

def paint_guard(i, j, w, h):
    if (i in (2, w - 3)) and j == 0: return BR[7]           # rivetti
    if (i in (2, w - 3)) and j == 1: return BR[2]
    if i == 0 or i == w - 1: return BR[2]
    return BR[4] if j == 0 else BR[2]

def paint_grip(i, j, w, h):
    if j in (0, h - 1): return CORD                           # legature alle estremita'
    return LE[3 if (i + j) % 3 == 0 else (2 if (i + j) % 3 == 1 else 1)]  # avvolgimento a spirale

def paint_pommel(i, j, w, h):
    edge = (i in (0, w - 1)) and (j in (0, h - 1))
    if edge: return BR[1]
    if j == 0: return BR[6] if i < w // 2 else BR[4]
    if j == h - 1: return BR[2]
    return BR[5] if i < w // 2 else BR[3]

PAINT = {"pomello": paint_pommel, "impugnatura": paint_grip, "spalle_elsa": paint_guard,
         "lama_base": paint_blade, "lama_gonfia": paint_blade, "lama_ventre": paint_blade, "lama_spalla": paint_blade, "lama_rastremata": paint_blade,
         "lama_punta": paint_tip}

for name, f, t, _, _ in ELEMENTS:
    fill(frect(f, t), PAINT[name])

# retro = specchio orizzontale del fronte (la lama e' simmetrica)
for j in range(40):
    for i in range(10):
        px[BACK[0] + 9 - i, j] = px[FRONT[0] + i, j]

# ----- fianchi (strisce verticali) e facce sopra/sotto
SIDE_COL = {"pomello": (2, 1), "impugnatura": (LE[1], LE[0]), "spalle_elsa": (3, 2),
            "lama_base": (4, 3), "lama_gonfia": (5, 4), "lama_ventre": (5, 4), "lama_spalla": (5, 4),
            "lama_rastremata": (5, 4), "lama_punta": (6, 4)}
TOP_COL = {"pomello": 3, "spalle_elsa": 4, "lama_ventre": 4, "lama_spalla": 4, "lama_rastremata": 5, "lama_punta": 7}
BOT_COL = {"pomello": 1, "spalle_elsa": 2, "lama_gonfia": 2, "lama_ventre": 2}

uv = {}
cx_top = cx_bot = 0
for name, f, t, faces, _ in ELEMENTS:
    w, hgt, d = (t[0] - f[0]) * TPU, (t[1] - f[1]) * TPU, (t[2] - f[2]) * TPU
    r = {"south": frect(f, t, FRONT)}
    b = frect(f, t, BACK)                       # nel retro le x sono specchiate
    r["north"] = [BACK[0] + 10 - (b[2] - BACK[0]), b[1], BACK[0] + 10 - (b[0] - BACK[0]), b[3]]
    y = (Y1 - t[1]) * TPU
    r["east"] = [EAST[0], y, EAST[0] + d, y + hgt]
    r["west"] = [WEST[0], y, WEST[0] + d, y + hgt]
    a, bcol = SIDE_COL[name]
    for key, col in (("east", bcol), ("west", a)):          # lato ovest piu' in luce
        cc = col if isinstance(col, tuple) else None
        fill(r[key], lambda i, j, ww, hh, cc=cc, col=col: cc or jitter(col, 1, 7, 0.08))
    if "up" in faces:
        r["up"] = [cx_top, TOPS, cx_top + w, TOPS + d]; cx_top += w
        lv = TOP_COL[name]; fill(r["up"], lambda i, j, ww, hh, lv=lv: BR[lv])
    if "down" in faces:
        r["down"] = [cx_bot, BOTS, cx_bot + w, BOTS + d]; cx_bot += w
        lv = BOT_COL[name]; fill(r["down"], lambda i, j, ww, hh, lv=lv: BR[lv])
    uv[name] = {k: r[k] for k in faces}

# ---------------------------------------------------------------- scrittura file
RP = ROOT / "resourcepack"
tex_path = RP / "assets" / NS / "textures" / "item" / "bronze_sword.png"
mdl_path = RP / "assets" / NS / "models" / "item" / "bronze_sword.json"
itm_path = RP / "assets" / NS / "items" / "bronze_sword.json"
bb_path = ROOT / "art" / "bronze_sword" / "bronze_sword.bbmodel"
for p in (tex_path, mdl_path, itm_path, bb_path):
    p.parent.mkdir(parents=True, exist_ok=True)
img.save(tex_path)

# trasformazioni di visualizzazione = quelle vanilla di item/generated + item/handheld
DISPLAY = {
    "thirdperson_righthand": {"rotation": [0, -90, 55], "translation": [0, 4, 0.5], "scale": [0.85, 0.85, 0.85]},
    "thirdperson_lefthand":  {"rotation": [0, 90, -55], "translation": [0, 4, 0.5], "scale": [0.85, 0.85, 0.85]},
    "firstperson_righthand": {"rotation": [0, -90, 25], "translation": [1.13, 3.2, 1.13], "scale": [0.68, 0.68, 0.68]},
    "firstperson_lefthand":  {"rotation": [0, 90, -25], "translation": [1.13, 3.2, 1.13], "scale": [0.68, 0.68, 0.68]},
    "ground": {"translation": [0, 2, 0], "scale": [0.5, 0.5, 0.5]},
    "head":   {"rotation": [0, 180, 0], "translation": [0, 13, 7]},
    "fixed":  {"rotation": [0, 180, 0]},
}

def mc_uv(r):
    return [round(v / UVS, 4) for v in r]

model = {
    "credit": "AgentCraft - Spada di Bronzo (modello originale)",
    "texture_size": [TEX, TEX],
    "gui_light": "front",
    "textures": {"0": f"{NS}:item/bronze_sword", "particle": f"{NS}:item/bronze_sword"},
    "elements": [
        {"name": n, "from": f, "to": t, "rotation": ROT,
         "faces": {k: {"uv": mc_uv(uv[n][k]), "texture": "#0"} for k in faces}}
        for n, f, t, faces, _ in ELEMENTS
    ],
    "display": DISPLAY,
}
mdl_path.write_text(json.dumps(model, indent=2) + "\n")
itm_path.write_text(json.dumps({"model": {"type": "minecraft:model", "model": f"{NS}:item/bronze_sword"}}, indent=2) + "\n")

# ----- progetto Blockbench (.bbmodel, formato Java Block/Item; UV in pixel della risoluzione di progetto)
buf = io.BytesIO(); img.save(buf, "PNG")
uid = lambda s: str(uuid.uuid5(uuid.NAMESPACE_URL, f"agentcraft/bronze_sword/{s}"))
bb_elements, groups = [], {}
for n, f, t, faces, grp in ELEMENTS:
    bb_elements.append({
        "name": n, "box_uv": False, "rescale": False, "locked": False, "render_order": "default",
        "allow_mirror_modeling": True, "from": f, "to": t, "autouv": 0, "color": 1,
        "origin": ROT["origin"], "rotation": [0, 0, ROT["angle"]],
        "faces": {k: ({"uv": uv[n][k], "texture": 0} if k in faces else {"uv": [0, 0, 0, 0], "texture": None})
                  for k in ALL},
        "type": "cube", "uuid": uid(n),
    })
    groups.setdefault(grp, []).append(uid(n))
outliner = [{"name": "spada_bronzo", "origin": [8, 8, 8], "color": 0, "uuid": uid("root"), "export": True,
             "isOpen": True, "locked": False, "visibility": True, "autouv": 0,
             "children": [{"name": g, "origin": [8, 8, 8], "color": 0, "uuid": uid(g), "export": True,
                           "isOpen": True, "locked": False, "visibility": True, "autouv": 0, "children": c}
                          for g, c in groups.items()]}]
bbmodel = {
    "meta": {"format_version": "4.10", "model_format": "java_block", "box_uv": False},
    "name": "bronze_sword", "model_identifier": "", "parent": "", "ambientocclusion": True,
    "front_gui_light": True, "visible_box": [1, 1, 0],
    "resolution": {"width": TEX, "height": TEX},
    "elements": bb_elements, "outliner": outliner,
    "textures": [{
        "path": "", "name": "bronze_sword.png", "folder": "item", "namespace": NS, "id": "0",
        "width": TEX, "height": TEX, "uv_width": TEX, "uv_height": TEX, "particle": True,
        "render_mode": "default", "render_sides": "auto", "frame_time": 1, "frame_order_type": "loop",
        "frame_order": "", "frame_interpolate": False, "visible": True, "internal": True, "saved": True,
        "uuid": uid("texture"), "relative_path": "../../resourcepack/assets/agentcraft/textures/item/bronze_sword.png",
        "source": "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode(),
    }],
    "display": DISPLAY,
}
bb_path.write_text(json.dumps(bbmodel, indent=1) + "\n")
print("ok:", tex_path.relative_to(ROOT), mdl_path.relative_to(ROOT), itm_path.relative_to(ROOT), bb_path.relative_to(ROOT))
