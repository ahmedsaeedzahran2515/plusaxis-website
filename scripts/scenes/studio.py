"""Building blocks for the 3D pictures, made with Blender (`pip install bpy`). The scenes are in scenes.py; see README."""
import bpy  # must come before bmesh
import bmesh, math, os
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
WORK = f"{ROOT}/public/work"
mats, images = {}, {}


def rgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def mat(color, rough=.45, metal=0, coat=0, glow=0):
    key = (color, rough, metal, coat, glow)
    if key not in mats:
        m = bpy.data.materials.new(str(key)); m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = rgb(color); b.inputs["Roughness"].default_value = rough
        b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat
        if glow: b.inputs["Emission Color"].default_value = rgb(color); b.inputs["Emission Strength"].default_value = glow
        mats[key] = m
    return mats[key]


def picture(path, glow=1.0):
    """The screen: shows the image at its own colours, under a thin layer of glass."""
    m = bpy.data.materials.new(path); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    if path not in images:
        import numpy  # noqa: F401  (bpy ships with it)
        images[path] = bpy.data.images.load(path)
    t = n.new("ShaderNodeTexImage"); t.image = images[path]; t.interpolation = "Cubic"; t.extension = "EXTEND"
    e = n.new("ShaderNodeEmission"); e.inputs[1].default_value = glow; l.new(t.outputs[0], e.inputs[0])
    g = n.new("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .12; g.inputs[0].default_value = (.022, .022, .022, 1)
    a = n.new("ShaderNodeAddShader"); l.new(e.outputs[0], a.inputs[0]); l.new(g.outputs[0], a.inputs[1])
    o = n.new("ShaderNodeOutputMaterial"); l.new(a.outputs[0], o.inputs[0])
    return m


def outline(w, h, r, seg=14):
    pts = []
    for cx, cy, a in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(seg + 1):
            t = math.radians(a + 90 * i / seg); pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return pts


def slab(w, h, d, r, material, at=(0, 0, 0), parent=None, bevel=0, rot=(0, 0, 0), name="slab"):
    """A rounded slab lying on XY, with its lower face at z = 0."""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in outline(w, h, min(r, w / 2 - 1e-4, h / 2 - 1e-4))])
    e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, d), verts=[v for v in e["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(material)
    o.location = at; o.rotation_euler = rot; o.parent = parent
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 4; b.limit_method = "ANGLE"; b.angle_limit = math.radians(60)
        for p in me.polygons: p.use_smooth = True
        o.modifiers.new("n", "WEIGHTED_NORMAL")
    return o


def face(w, h, r, material, at, parent=None, rot=(0, 0, 0)):
    """A flat picture with rounded corners, facing up."""
    me = bpy.data.meshes.new("face"); pts = outline(w, h, r); me.from_pydata([(x, y, 0) for x, y in pts], [], [list(range(len(pts)))])
    uv = me.uv_layers.new()
    for i, (x, y) in enumerate(pts): uv.data[i].uv = (x / w + .5, y / h + .5)
    o = bpy.data.objects.new("face", me); bpy.context.collection.objects.link(o); me.materials.append(material); o.location = at; o.parent = parent; o.rotation_euler = rot
    return o


def empty(at=(0, 0, 0), rot=(0, 0, 0), parent=None, scale=1):
    o = bpy.data.objects.new("e", None); bpy.context.collection.objects.link(o)
    o.location = at; o.rotation_euler = [math.radians(a) for a in rot]; o.parent = parent; o.scale = (scale,) * 3
    return o


def ball(r, material, at, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=at, segments=64, ring_count=32); o = bpy.context.object; o.parent = parent; o.data.materials.append(material)
    for p in o.data.polygons: p.use_smooth = True
    return o


def tube(points, r, material, parent=None):
    c = bpy.data.curves.new("t", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 8; c.resolution_u = 32
    s = c.splines.new("BEZIER"); s.bezier_points.add(len(points) - 1)
    for p, q in zip(s.bezier_points, points): p.co = q; p.handle_left_type = p.handle_right_type = "AUTO"
    o = bpy.data.objects.new("t", c); bpy.context.collection.objects.link(o); c.materials.append(material); o.parent = parent
    return o


def laptop(shot, root, angle=108, body="#2b2e33"):
    """Returns the hinge, so the lid can be animated."""
    metal, key, dark = mat(body, .34, .9), mat("#0b0c0e", .5), mat("#050506", .3)
    slab(3.1, 2.15, .085, .13, metal, parent=root, bevel=.018)
    slab(2.72, .98, .004, .05, dark, (0, .38, .0835), root)
    for r, n in enumerate((14, 14, 13, 12, 11)):
        w = 2.66 / n
        for i in range(n): slab(w - .028, .158, .016, .022, key, (-1.33 + w * (i + .5), .76 - r * .19, .086), root, .004)
    slab(1.05, .62, .003, .05, mat(body, .26, .85), (0, -.6, .0845), root)
    hinge = empty((0, 1.045, .075), (0, 0, 0), root)
    lid = empty((0, 0, 0), (0, 0, 0), hinge)
    slab(3.1, 2.06, .045, .13, metal, (0, -1.05, .02), lid, bevel=.014)
    slab(3.06, 2.02, .003, .115, dark, (0, -1.05, .0175), lid)
    face(2.94, 1.8375, .045, picture(shot), (0, -1.03, .0168), lid, (math.pi, 0, 0))
    slab(.05, .05, .002, .025, mat("#16181c", .1), (0, -2.0, .0155), lid)
    hinge.rotation_euler = (-math.radians(angle), 0, 0)
    return hinge


def phone(shot, root, body="#26282c", h=1.677):
    """`h` is the height of the screen, for apps whose pictures are not the usual shape."""
    slab(.84, h + .083, .085, .135, mat(body, .3, .95), parent=root, bevel=.02)
    slab(.815, h + .058, .003, .124, mat("#030304", .15, 0, 1), (0, 0, .0835), root)
    face(.775, h, .105, picture(shot), (0, 0, .0872), root)
    slab(.2, .055, .0015, .027, mat("#020202", .2), (0, h / 2 - .0635, .0875), root)
    for y, k in ((.36, .2), (.1, .13), (-.1, .13)): slab(.018, k, .03, .008, mat(body, .3, .95), (.424 if k == .2 else -.424, y, .028), root)


def area(at, look, size, power, color="#ffffff"):
    d = bpy.data.lights.new("a", "AREA"); d.energy = power; d.shape = "RECTANGLE"; d.size, d.size_y = size; d.color = rgb(color)[:3]
    o = bpy.data.objects.new("a", d); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat("-Z", "Y").to_euler(); return o


def camera(at, look, lens=60):
    s = bpy.context.scene
    if not s.camera: c = bpy.data.objects.new("c", bpy.data.cameras.new("c")); bpy.context.collection.objects.link(c); s.camera = c
    c = s.camera; c.data.lens = lens; c.location = at; c.rotation_euler = (Vector(look) - Vector(at)).to_track_quat("-Z", "Y").to_euler()


def start(w, h, samples=64, world="#000000", strength=1.0):
    bpy.ops.wm.read_factory_settings(use_empty=True); mats.clear(); images.clear()
    s = bpy.context.scene; s.render.engine = "CYCLES"; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .04
    s.cycles.max_bounces = 4; s.render.resolution_x, s.render.resolution_y = w, h; s.view_settings.view_transform = "Standard"; s.render.image_settings.file_format = "PNG"; s.render.use_persistent_data = True
    s.world = bpy.data.worlds.new("w"); s.world.use_nodes = True; b = s.world.node_tree.nodes["Background"]; b.inputs[0].default_value = rgb(world); b.inputs[1].default_value = strength


def room(color, light=1.0, rough=.6):
    """A seamless coloured studio."""
    slab(60, 60, .01, .1, mat(color, rough), (0, 0, -.012)); w = slab(60, 30, .01, .1, mat(color, rough), (0, 9, 0)); w.rotation_euler = (math.pi / 2, 0, 0)
    area((-4.5, -3, 7), (0, 0, .5), (5, 5), 420 * light); area((6, -4, 4), (0, 0, .5), (3, 5), 130 * light); area((0, 5, 6), (0, 0, .5), (7, 2), 150 * light)


def save(path):
    bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)


def ease(t): t = max(0, min(1, t)); return t * t * (3 - 2 * t)
def mix(a, b, t): return tuple(x + (y - x) * t for x, y in zip(a, b)) if isinstance(a, tuple) else a + (b - a) * t
def png(slug, name, lang): return f"{WORK}/{slug}-concept/{name}-{lang}.webp"
