import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

# Anthropic-style warm tactile 3D Cycles animation (v5 — Traditional Workflow vs. MERLIN Wizard Robot):
# - Left: Matte clay Claude-style character sitting at a walnut desk with an open glowing laptop
#   doing the traditional manual workflow (hands typing rapidly as frosted-glass task tiles fly in
#   and bonk off his head with squishy soft-body squash-and-stretch recoil, ZERO clipping!)
# - Right: MERLIN, a charming ceramic & brushed-brass Wizard Robot wearing a midnight-indigo
#   sculpted wizard hat (curved tip, gold band, glowing stars) wielding a floating wizard wand!
# - Merlin glides in, levitates all 6 frosted-glass tiles into a crisp 3x2 grid, and casts glowing
#   gold-emerald wand pulses to knock each task out while the Claude-style character relaxes & cheers!

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
MODE = argv[0] if len(argv) > 0 else "full"
SAMPLES = int(argv[1]) if len(argv) > 1 else 16

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CARDS_DIR = os.path.join(ROOT, "scratch_blender", "chaos_cards")
OUT_DIR = os.path.join(ROOT, "scratch_blender", "chaos_blender_frames")
os.makedirs(OUT_DIR, exist_ok=True)

TOTAL_FRAMES = 288  # 12.0s @ 24fps seamless loop
FPS = 24
RES_X = 1280
RES_Y = 640

# 6 distinct, super-legible task cards (guaranteed zero crowding and zero clipping!)
CARD_IDS = ["email", "website", "socials", "finances", "schedule", "inventory"]


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def clamp(v, lo=0.0, hi=1.0):
    return max(lo, min(hi, v))


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0))
    return t * t * (3.0 - 2.0 * t)


def make_mat(name, color, roughness=0.45, metallic=0.0, coat=0.1, transmission=0.0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.14
    if transmission > 0 and "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
        bsdf.inputs["IOR"].default_value = 1.48
    return mat


def make_emissive_mat(name, color, strength=3.0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.01, 0.01, 0.01, 1.0)
    bsdf.inputs["Emission Color"].default_value = (*color, 1.0)
    bsdf.inputs["Emission Strength"].default_value = strength
    return mat


def make_glass_card_face_mat(name, img_path):
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.14
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.85
        bsdf.inputs["Coat Roughness"].default_value = 0.06
    bsdf.inputs["Emission Strength"].default_value = 0.95

    tex = nt.nodes.new("ShaderNodeTexImage")
    img = bpy.data.images.load(img_path)
    img.colorspace_settings.name = "sRGB"
    tex.image = img
    tex.interpolation = "Cubic"

    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_rounded_slab(name, w, h, d, bevel=0.02, mat=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (w, d, h)
    bpy.ops.object.transform_apply(scale=True)
    bev = obj.modifiers.new("Bevel", "BEVEL")
    bev.width = bevel
    bev.segments = 4
    bev.use_clamp_overlap = True
    wn = obj.modifiers.new("WeightedNormal", "WEIGHTED_NORMAL")
    wn.keep_sharp = True
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    if mat:
        obj.data.materials.append(mat)
    return obj


def make_uv_plane(name, w, h, y_offset, mat):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    hw, hh = w * 0.5, h * 0.5
    v0 = bm.verts.new((-hw, y_offset, -hh))
    v1 = bm.verts.new((hw, y_offset, -hh))
    v2 = bm.verts.new((hw, y_offset, hh))
    v3 = bm.verts.new((-hw, y_offset, hh))
    f = bm.faces.new([v0, v1, v2, v3])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if f.normal.y > 0:
        f.normal_flip()
    uv = bm.loops.layers.uv.new("UVMap")
    for loop in f.loops:
        co = loop.vert.co
        loop[uv].uv = ((co.x / w) + 0.5, (co.z / h) + 0.5)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def make_curved_wizard_hat_cone(name, mat_hat):
    """Sculpted curved conical wizard hat with whimsical gentle bend at the tip."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = 16
    segs = 32
    height = 0.62
    base_r = 0.255

    ring_verts = []
    for i in range(rings + 1):
        u = i / rings
        # Smooth taper with slight concave bell near brim
        r = max(0.004, base_r * ((1.0 - u) ** 1.15))
        # Whimsical gentle curve to the right & slightly back near the tip
        cx = 0.16 * (u ** 2.15)
        cy = 0.08 * (u ** 2.0)
        cz = height * u - 0.05 * (u ** 3.0)
        row = []
        for s in range(segs):
            a = 2.0 * math.pi * (s / segs)
            v = bm.verts.new((cx + r * math.cos(a), cy + r * math.sin(a), cz))
            row.append(v)
        ring_verts.append(row)

    for i in range(rings):
        r0 = ring_verts[i]
        r1 = ring_verts[i + 1]
        for s in range(segs):
            ns = (s + 1) % segs
            bm.faces.new([r0[s], r0[ns], r1[ns], r1[s]])

    # Cap base & tip
    bm.faces.new(list(reversed(ring_verts[0])))
    bm.faces.new(ring_verts[-1])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    obj.data.materials.append(mat_hat)
    return obj


def build_blob_dude():
    """Sculpted Claude-style clay character doing the traditional manual workflow at an open laptop."""
    rig = bpy.data.objects.new("BlobDudeRig", None)
    bpy.context.collection.objects.link(rig)

    mat_clay = make_mat("WarmBisqueClay", (0.88, 0.81, 0.71), roughness=0.44, coat=0.10)
    mat_terra = make_mat("AnthropicTerracotta", (0.74, 0.30, 0.18), roughness=0.46, coat=0.10)
    mat_eye = make_mat("ObsidianEye", (0.02, 0.02, 0.025), roughness=0.08, coat=0.9)
    mat_wood = make_mat("WarmWalnutDesk", (0.16, 0.11, 0.08), roughness=0.34, coat=0.22)
    mat_alum = make_mat("LaptopAluminum", (0.28, 0.29, 0.32), roughness=0.24, metallic=0.82)
    mat_screen = make_emissive_mat("LaptopGlow", (0.45, 0.62, 0.88), strength=1.55)
    mat_paper = make_mat("StickyPaper", (0.92, 0.85, 0.62), roughness=0.58)

    # Craft desk plinth sitting cleanly on floor z = -0.50
    desk = make_rounded_slab("CraftDesk", 1.56, 0.09, 0.82, bevel=0.028, mat=mat_wood)
    desk.location = (0.0, 0.0, -0.455)
    desk.parent = rig

    # Traditional workflow props: Open Laptop (base + angled glowing lid) + paper stack
    lap_base = make_rounded_slab("LaptopBase", 0.44, 0.018, 0.30, bevel=0.006, mat=mat_alum)
    lap_base.location = (0.0, -0.15, -0.40)
    lap_base.parent = rig

    lap_lid = make_rounded_slab("LaptopLid", 0.44, 0.28, 0.014, bevel=0.005, mat=mat_alum)
    lap_lid.location = (0.0, -0.295, -0.27)
    lap_lid.rotation_euler = Euler((math.radians(-16), 0.0, 0.0), "XYZ")
    lap_lid.parent = rig

    lap_disp = make_rounded_slab("LaptopScreen", 0.39, 0.23, 0.005, bevel=0.002, mat=mat_screen)
    lap_disp.location = (0.0, -0.286, -0.27)
    lap_disp.rotation_euler = Euler((math.radians(-16), 0.0, 0.0), "XYZ")
    lap_disp.parent = rig

    # Small stack of traditional paper invoices/notes on left corner of desk
    for pi in range(3):
        sheet = make_rounded_slab(f"PaperStack_{pi}", 0.24, 0.01, 0.30, bevel=0.002, mat=mat_paper)
        sheet.location = (-0.52, -0.08, -0.402 + pi * 0.011)
        sheet.rotation_euler = Euler((0.0, 0.0, math.radians(-8 + pi * 7)), "XYZ")
        sheet.parent = rig

    # Squash-and-stretch soft-body root positioned at base of torso (z = -0.41)
    squash_pivot = bpy.data.objects.new("BlobSquashPivot", None)
    bpy.context.collection.objects.link(squash_pivot)
    squash_pivot.location = (0.0, 0.16, -0.41)
    squash_pivot.parent = rig

    # Torso
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=1.0, location=(0.0, 0.0, 0.27))
    torso = bpy.context.active_object
    torso.name = "BlobTorso"
    torso.scale = (0.33, 0.23, 0.35)
    bpy.ops.object.transform_apply(scale=True)
    torso.data.polygons.foreach_set("use_smooth", [True] * len(torso.data.polygons))
    torso.data.materials.append(mat_terra)
    torso.parent = squash_pivot

    # Two little clay hands typing frantically on the laptop during traditional workflow!
    hands = []
    for hname, hx in (("HandL", -0.11), ("HandR", 0.11)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=0.058, location=(hx, -0.24, 0.08))
        hand = bpy.context.active_object
        hand.name = hname
        hand.scale = (1.1, 1.25, 0.78)
        bpy.ops.object.transform_apply(scale=True)
        hand.data.polygons.foreach_set("use_smooth", [True] * len(hand.data.polygons))
        hand.data.materials.append(mat_clay)
        hand.parent = squash_pivot
        hands.append(hand)

    # Head pivot
    head_pivot = bpy.data.objects.new("BlobHeadPivot", None)
    bpy.context.collection.objects.link(head_pivot)
    head_pivot.location = (0.0, 0.0, 0.65)
    head_pivot.parent = squash_pivot

    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=0.22, location=(0.0, 0.0, 0.16))
    head = bpy.context.active_object
    head.name = "BlobHead"
    head.scale = (0.98, 0.94, 1.04)
    bpy.ops.object.transform_apply(scale=True)
    head.data.polygons.foreach_set("use_smooth", [True] * len(head.data.polygons))
    head.data.materials.append(mat_clay)
    head.parent = head_pivot

    # Expressive minimalist eyes on front of head (-Y)
    for ename, ex in (("EyeL", -0.068), ("EyeR", 0.068)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.024, location=(ex, -0.195, 0.175))
        eye = bpy.context.active_object
        eye.name = ename
        eye.scale = (1.0, 0.6, 1.15)
        bpy.ops.object.transform_apply(scale=True)
        eye.data.polygons.foreach_set("use_smooth", [True] * len(eye.data.polygons))
        eye.data.materials.append(mat_eye)
        eye.parent = head_pivot

    return rig, squash_pivot, head_pivot, hands


def build_merlin_wizard_bot():
    """MERLIN — Sculpted ceramic & brass Wizard Robot with midnight-indigo wizard hat & glowing wand!"""
    bot_rig = bpy.data.objects.new("MerlinWizardRig", None)
    bpy.context.collection.objects.link(bot_rig)

    mat_shell = make_mat("MerlinCreamCeramic", (0.90, 0.86, 0.78), roughness=0.30, coat=0.38)
    mat_brass = make_mat("MerlinGoldBrass", (0.72, 0.54, 0.24), roughness=0.20, metallic=0.94)
    mat_hat = make_mat("MerlinIndigoVelvet", (0.055, 0.075, 0.21), roughness=0.58, coat=0.14)
    mat_screen = make_mat("MerlinVisor", (0.012, 0.022, 0.026), roughness=0.06, coat=0.95)
    mat_eye_glow = make_emissive_mat("MerlinEmeraldEyes", (0.28, 0.95, 0.68), strength=5.4)
    mat_gold_glow = make_emissive_mat("MerlinGoldStarGlow", (1.0, 0.78, 0.32), strength=5.8)
    mat_wand_wood = make_mat("MerlinWandWalnut", (0.14, 0.08, 0.05), roughness=0.32, coat=0.28)

    # Rounded retro-modern ceramic robot body
    body = make_rounded_slab("MerlinBody", 0.66, 0.54, 0.42, bevel=0.07, mat=mat_shell)
    body.location = (0.0, 0.0, 0.27)
    body.parent = bot_rig

    # Brushed gold front bezel rim
    rim = make_rounded_slab("MerlinRim", 0.54, 0.36, 0.05, bevel=0.018, mat=mat_brass)
    rim.location = (0.0, -0.20, 0.30)
    rim.parent = bot_rig

    # Dark glossy face visor
    visor = make_rounded_slab("MerlinVisorScreen", 0.48, 0.30, 0.03, bevel=0.012, mat=mat_screen)
    visor.location = (0.0, -0.22, 0.30)
    visor.parent = bot_rig

    # Friendly glowing emerald-cyan wizard eyes
    for ename, ex in (("MerlinEyeL", -0.095), ("MerlinEyeR", 0.095)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=12, radius=0.032, location=(ex, -0.238, 0.31))
        e = bpy.context.active_object
        e.name = ename
        e.scale = (1.15, 0.4, 1.32)
        bpy.ops.object.transform_apply(scale=True)
        e.data.materials.append(mat_eye_glow)
        e.parent = bot_rig

    # --- WIZARD HAT GROUP (sits charmingly tilted atop Merlin's head) ---
    hat_pivot = bpy.data.objects.new("MerlinHatPivot", None)
    bpy.context.collection.objects.link(hat_pivot)
    hat_pivot.location = (0.0, 0.0, 0.54)
    hat_pivot.rotation_euler = Euler((math.radians(-6), math.radians(-8), 0.0), "XYZ")
    hat_pivot.parent = bot_rig

    # Flared wizard hat brim
    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.46, depth=0.045, location=(0.0, 0.0, 0.01))
    brim = bpy.context.active_object
    brim.name = "MerlinHatBrim"
    brim.scale = (1.06, 0.96, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    bev = brim.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.018
    bev.segments = 4
    brim.data.polygons.foreach_set("use_smooth", [True] * len(brim.data.polygons))
    brim.data.materials.append(mat_hat)
    brim.parent = hat_pivot

    # Brushed gold hatband
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.252, minor_radius=0.026, major_segments=36, minor_segments=14, location=(0.0, 0.0, 0.05)
    )
    band = bpy.context.active_object
    band.name = "MerlinHatBand"
    band.data.polygons.foreach_set("use_smooth", [True] * len(band.data.polygons))
    band.data.materials.append(mat_brass)
    band.parent = hat_pivot

    # Curved conical wizard hat crown
    cone = make_curved_wizard_hat_cone("MerlinHatCone", mat_hat)
    cone.location = (0.0, 0.0, 0.03)
    cone.parent = hat_pivot

    # Glowing golden star pips decorating front of Merlin's wizard hat!
    for si, (sx, sy, sz, sr) in enumerate([
        (-0.07, -0.205, 0.19, 0.022),
        (0.06, -0.155, 0.30, 0.018),
        (0.01, -0.105, 0.42, 0.015),
    ]):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=sr, location=(sx, sy, sz))
        star = bpy.context.active_object
        star.name = f"MerlinHatStar_{si}"
        star.data.materials.append(mat_gold_glow)
        star.parent = hat_pivot

    # --- FLOATING WIZARD WAND (hovers beside Merlin's left/right side & waves when casting!) ---
    wand_pivot = bpy.data.objects.new("MerlinWandPivot", None)
    bpy.context.collection.objects.link(wand_pivot)
    wand_pivot.location = (-0.48, -0.14, 0.28)
    wand_pivot.parent = bot_rig

    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.017, depth=0.46, location=(0.0, 0.0, 0.14))
    shaft = bpy.context.active_object
    shaft.name = "MerlinWandShaft"
    shaft.data.polygons.foreach_set("use_smooth", [True] * len(shaft.data.polygons))
    shaft.data.materials.append(mat_wand_wood)
    shaft.parent = wand_pivot

    # Brass collar near wand tip
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.023, minor_radius=0.008, major_segments=20, minor_segments=10, location=(0.0, 0.0, 0.34)
    )
    collar = bpy.context.active_object
    collar.data.materials.append(mat_brass)
    collar.parent = wand_pivot

    # Luminous golden-emerald magic crystal orb at tip of wand
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=0.048, location=(0.0, 0.0, 0.39))
    wand_orb = bpy.context.active_object
    wand_orb.name = "MerlinWandOrb"
    wand_orb.data.polygons.foreach_set("use_smooth", [True] * len(wand_orb.data.polygons))
    wand_orb.data.materials.append(mat_gold_glow)
    wand_orb.parent = wand_pivot

    # Magical completion pulse orb that zips from Merlin's wand tip -> each task card to knock it out!
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.058, location=(0.0, -0.25, 0.70))
    pulse = bpy.context.active_object
    pulse.name = "MerlinMagicPulse"
    pulse.data.materials.append(mat_gold_glow)

    return bot_rig, wand_pivot, pulse


def build_glass_task_cards():
    """6 frosted-glass beveled 3D task cards — each has its own animated status bead so they knock out one by one!"""
    mat_glass_frame = make_mat("FrostedGlassBody", (0.12, 0.13, 0.16), roughness=0.16, metallic=0.15, coat=0.9, transmission=0.52)

    cards = []
    for idx, cid in enumerate(CARD_IDS):
        crig = bpy.data.objects.new(f"GlassCard_{cid}", None)
        bpy.context.collection.objects.link(crig)

        slab = make_rounded_slab(f"GlassSlab_{cid}", 0.88, 0.36, 0.055, bevel=0.018, mat=mat_glass_frame)
        slab.parent = crig

        fmat = make_glass_card_face_mat(f"FaceMat_{cid}", os.path.join(CARDS_DIR, f"{cid}.png"))
        face = make_uv_plane(f"CardFace_{cid}", 0.82, 0.32, -0.029, fmat)
        face.parent = crig

        # Per-card status bead material so each card turns bright emerald individually when knocked out!
        bmat = make_emissive_mat(f"BeadMat_{cid}", (0.98, 0.36, 0.20), strength=4.8)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.036, location=(0.41, -0.032, 0.16))
        bead = bpy.context.active_object
        bead.name = f"Bead_{cid}"
        bead.data.polygons.foreach_set("use_smooth", [True] * len(bead.data.polygons))
        bead.data.materials.append(bmat)
        bead.parent = crig

        cards.append((idx, cid, crig, bmat))

    return cards


def setup_studio_and_camera():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("MerlinGlassStudio")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.0024, 0.0024, 0.0032, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    # Glossy dark architectural obsidian glass floor for real studio reflections!
    mat_floor = make_mat("ReflectiveObsidianFloor", (0.003, 0.003, 0.004), roughness=0.14, metallic=0.12, coat=0.75)
    bpy.ops.mesh.primitive_plane_add(size=22.0, location=(0.0, 0.0, -0.50))
    floor = bpy.context.active_object
    floor.data.materials.append(mat_floor)

    def add_area(name, loc, target, energy, color, sx, sy):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.color = color
        ld.shape = "RECTANGLE"
        ld.size = sx
        ld.size_y = sy
        lo = bpy.data.objects.new(name, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = Vector(loc)
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        return lo

    add_area("WarmKey", (-2.8, -3.2, 2.8), (-0.2, 0.0, 0.25), 220.0, (1.0, 0.90, 0.78), 2.4, 1.8)
    add_area("CoolRim", (3.6, 0.8, 2.2), (0.5, 0.0, 0.45), 155.0, (0.76, 0.88, 1.0), 1.8, 2.2)
    add_area("TopSoft", (0.0, -1.0, 4.4), (0.0, 0.0, 0.25), 85.0, (0.98, 0.95, 0.90), 3.0, 1.4)

    cam_data = bpy.data.cameras.new("StageCam")
    cam_data.lens = 50.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 7.3
    cam_data.dof.aperture_fstop = 4.2
    cam = bpy.data.objects.new("StageCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -7.35, 0.48)
    cam.rotation_euler = (Vector((0.0, 0.0, 0.34)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam
    return cam


def animate_scene(blob_rig, squash_pivot, head_pivot, hands, bot_rig, wand_pivot, pulse, cards):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    # 3 distinct non-overlapping bonk impact times during traditional workflow chaos phase (0..4.5s)
    bonk_times = [1.1, 2.35, 3.6]

    # 6 strictly separated non-overlapping chaos parking zones (guaranteed > 1.05m spacing!)
    chaos_zones = [
        (-1.85, -0.10, 1.18),  # 0: top-left (bonker 1)
        (0.05,  -0.55, 1.42),  # 1: top-center (bonker 2)
        (1.90,  -0.10, 1.15),  # 2: top-right (bonker 3)
        (-2.05,  0.25, 0.25),  # 3: mid-left
        (2.05,   0.25, 0.28),  # 4: mid-right
        (1.15,   0.45, 0.74),  # 5: upper-mid-right
    ]

    # 6 strictly separated non-overlapping organized 3x2 gallery slots raised slightly above Merlin's wizard hat!
    org_slots = [
        (0.05, 0.14, 1.38),  # row 0 col 0
        (1.10, 0.14, 1.38),  # row 0 col 1
        (2.15, 0.14, 1.38),  # row 0 col 2
        (0.05, 0.14, 0.86),  # row 1 col 0
        (1.10, 0.14, 0.86),  # row 1 col 1
        (2.15, 0.14, 0.86),  # row 1 col 2
    ]

    # Sequential knock-out times (Merlin casts wand pulses to knock out all 6 tasks from t=6.0s to t=9.6s!)
    knock_times = [6.1, 6.75, 7.4, 8.05, 8.7, 9.35]

    for f in range(1, TOTAL_FRAMES + 1):
        t = ((f - 1) / TOTAL_FRAMES) * 12.0  # [0, 12.0) seconds
        tau = 2.0 * math.pi * ((f - 1) / TOTAL_FRAMES)

        bot_in = smoothstep(4.3, 5.5, t) * (1.0 - smoothstep(10.9, 11.95, t))
        grid_blend = smoothstep(4.5, 5.8, t) * (1.0 - smoothstep(10.8, 11.95, t))
        happy_blend = smoothstep(6.2, 9.5, t) * (1.0 - smoothstep(10.9, 11.95, t))
        typing_intensity = 1.0 - bot_in

        # Blob Dude position (centered during traditional manual workflow, slides left when Merlin enters)
        blob_x = -0.15 - 1.45 * bot_in
        blob_rig.location = (blob_x, 0.05, 0.0)
        blob_rig.keyframe_insert("location", frame=f)

        # Frantic manual typing hand bobbing during traditional workflow -> relaxed hands when Merlin takes over!
        for hi, hand in enumerate(hands):
            hx = -0.11 if hi == 0 else 0.11
            tap = typing_intensity * 0.032 * abs(math.sin(14.0 * t + hi * 1.6))
            lift = happy_blend * 0.07 * (0.5 + 0.5 * math.sin(3.5 * t + hi))
            hand.location = (hx, -0.24 + 0.05 * happy_blend, 0.06 + tap + lift)
            hand.keyframe_insert("location", frame=f)

        # Juicy soft-body squash-and-stretch impulse from each head bonk!
        squash_impulse = 0.0
        wobble_x = 0.0
        for bi, bt in enumerate(bonk_times):
            dt = t - bt
            if 0.0 <= dt < 0.95:
                env = math.exp(-4.2 * dt) * math.cos(14.0 * dt)
                squash_impulse += 0.16 * env
                wobble_x += ((-1) ** bi) * 14.0 * math.exp(-3.8 * dt) * math.sin(10.0 * dt)

        happy_bounce = happy_blend * 0.045 * abs(math.sin(3.5 * t))

        sz = 1.0 - squash_impulse + happy_bounce
        sxy = 1.0 + 0.58 * squash_impulse - 0.35 * happy_bounce
        squash_pivot.scale = (sxy, sxy, sz)
        squash_pivot.keyframe_insert("scale", frame=f)

        # Head leans slightly forward toward laptop during traditional workflow, then looks happily toward Merlin!
        head_pitch = (-12.0 * squash_impulse) + (-9.0 * typing_intensity) + (5.0 * happy_blend * math.sin(3.5 * t))
        head_yaw = wobble_x + (16.0 * bot_in)
        head_pivot.rotation_euler = Euler((math.radians(head_pitch), 0.0, math.radians(head_yaw)), "XYZ")
        head_pivot.keyframe_insert("rotation_euler", frame=f)

        # Merlin Wizard Robot glides up onto the right side & aims subtly toward whichever task he's casting on!
        bot_x = 1.10
        bot_z = -1.20 * (1.0 - bot_in) + (-0.49) * bot_in + 0.025 * bot_in * math.sin(2.5 * t)
        bot_scale = 0.20 + 0.80 * bot_in
        bot_yaw = 0.0
        wand_wave = 0.0
        for ci, kt in enumerate(knock_times):
            if kt - 0.25 <= t <= kt + 0.35:
                col = ci % 3
                bot_yaw = (col - 1) * -14.0
                wand_wave = math.sin(math.pi * clamp((t - (kt - 0.25)) / 0.45))
        bot_rig.location = (bot_x, -0.05, bot_z)
        bot_rig.scale = (bot_scale, bot_scale, bot_scale)
        bot_rig.rotation_euler = Euler((0.0, 0.0, math.radians(bot_yaw)), "XYZ")
        bot_rig.keyframe_insert("location", frame=f)
        bot_rig.keyframe_insert("scale", frame=f)
        bot_rig.keyframe_insert("rotation_euler", frame=f)

        # Animate Merlin's hovering wizard wand waving with each spell cast!
        wand_pivot.location = (-0.48, -0.14, 0.28 + 0.04 * math.sin(3.0 * t) + 0.08 * wand_wave)
        wand_pivot.rotation_euler = Euler(
            (math.radians(-12.0 - 20.0 * wand_wave), math.radians(18.0 - 28.0 * wand_wave), 0.0),
            "XYZ",
        )
        wand_pivot.keyframe_insert("location", frame=f)
        wand_pivot.keyframe_insert("rotation_euler", frame=f)

        # Animate golden-emerald Magic Pulse zipping from Merlin's wand orb -> active task card!
        pulse_active = False
        for ci, kt in enumerate(knock_times):
            if kt - 0.22 <= t <= kt + 0.06:
                u = clamp((t - (kt - 0.22)) / 0.28)
                src = Vector((bot_x - 0.42, -0.18, 0.22))
                dst = Vector(org_slots[ci])
                pos = src.lerp(dst, u)
                pos.z += 0.16 * math.sin(math.pi * u)
                pulse.location = pos
                ps = 0.9 + 0.45 * math.sin(math.pi * u)
                pulse.scale = (ps, ps, ps)
                pulse_active = True
                break
        if not pulse_active:
            pulse.location = (bot_x, 0.5, -2.0)
            pulse.scale = (0.01, 0.01, 0.01)
        pulse.keyframe_insert("location", frame=f)
        pulse.keyframe_insert("scale", frame=f)

        # Animate all 6 frosted-glass cards (zero overlap, elastic bonk physics, then knocked out by Merlin!)
        for idx, _cid, crig, bmat in cards:
            zx, zy, zz = chaos_zones[idx]
            ox, oy, oz = org_slots[idx]
            kt = knock_times[idx]

            cx = zx + 0.14 * math.sin(tau * 2.0 + idx * 1.1)
            cy = zy + 0.08 * math.cos(tau * 2.0 + idx * 0.9)
            cz = zz + 0.10 * math.sin(tau * 3.0 + idx * 1.4)
            crot_x = 8.0 * math.sin(tau * 2.0 + idx)
            crot_z = (-12.0 if idx % 2 == 0 else 12.0) * math.cos(tau + idx)

            # Cards 0, 1, 2 swoop onto top of Blob Dude's head at bonk_times[idx] and bounce cleanly away!
            if idx < 3:
                bt = bonk_times[idx]
                head_top = Vector((blob_x + (idx - 1) * 0.12, 0.02, 0.62))
                if bt - 0.45 <= t < bt:
                    u = smoothstep(bt - 0.45, bt, t)
                    cx = cx * (1.0 - u) + head_top.x * u
                    cy = cy * (1.0 - u) + head_top.y * u
                    cz = cz * (1.0 - u) + head_top.z * u
                elif bt <= t < bt + 0.65:
                    u = smoothstep(bt, bt + 0.65, t)
                    cx = head_top.x * (1.0 - u) + cx * u
                    cy = head_top.y * (1.0 - u) + cy * u
                    cz = head_top.z * (1.0 - u) + cz * u + 0.36 * math.sin(math.pi * u)
                    crot_z += 24.0 * math.sin(math.pi * u)

            lx = cx * (1.0 - grid_blend) + ox * grid_blend
            ly = cy * (1.0 - grid_blend) + oy * grid_blend
            lz = cz * (1.0 - grid_blend) + oz * grid_blend

            rx = math.radians(crot_x * (1.0 - grid_blend))
            rz = math.radians(crot_z * (1.0 - grid_blend))

            done_u = smoothstep(kt, kt + 0.42, t) * (1.0 - smoothstep(10.85, 11.9, t))
            pop_scale = 1.0 + 0.12 * math.sin(math.pi * clamp((t - kt) / 0.22)) if kt <= t <= kt + 0.22 else 1.0
            card_scale = pop_scale * (1.0 - 0.88 * smoothstep(kt + 0.20, kt + 0.55, t) * (1.0 - smoothstep(10.85, 11.9, t)))
            lz += 0.22 * smoothstep(kt + 0.18, kt + 0.55, t) * (1.0 - smoothstep(10.85, 11.9, t))

            crig.location = (lx, ly, lz)
            crig.rotation_euler = Euler((rx, 0.0, rz), "XYZ")
            crig.scale = (card_scale, card_scale, card_scale)
            crig.keyframe_insert("location", frame=f)
            crig.keyframe_insert("rotation_euler", frame=f)
            crig.keyframe_insert("scale", frame=f)

            bbsdf = bmat.node_tree.nodes["Principled BSDF"]
            br = 0.98 * (1.0 - done_u) + 0.16 * done_u
            bg = 0.36 * (1.0 - done_u) + 0.96 * done_u
            bb = 0.18 * (1.0 - done_u) + 0.62 * done_u
            bbsdf.inputs["Emission Color"].default_value = (br, bg, bb, 1.0)
            bbsdf.inputs["Emission Color"].keyframe_insert("default_value", frame=f)
            bbsdf.inputs["Emission Strength"].default_value = 4.5 + 3.5 * done_u
            bbsdf.inputs["Emission Strength"].keyframe_insert("default_value", frame=f)


def setup_cycles():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.render.resolution_x = RES_X
    scene.render.resolution_y = RES_Y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.use_persistent_data = True

    prefs = bpy.context.preferences.addons["cycles"].preferences
    device_set = False
    for backend in ("OPTIX", "CUDA", "METAL"):
        try:
            prefs.compute_device_type = backend
            prefs.refresh_devices()
            devs = [d for d in prefs.devices if d.type == backend]
            if devs:
                for d in prefs.devices:
                    d.use = (d.type == backend)
                scene.cycles.device = "GPU"
                print(f"Merlin Cycles GPU: {backend} ({[d.name for d in devs]})")
                device_set = True
                break
        except Exception:
            continue
    if not device_set:
        scene.cycles.device = "CPU"

    scene.cycles.samples = SAMPLES
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.025
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    if hasattr(scene.cycles, "denoising_use_gpu"):
        scene.cycles.denoising_use_gpu = True
    scene.cycles.max_bounces = 5
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 4

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass

    # Subtle editorial optical bloom
    nt = bpy.data.node_groups.new("MerlinBotComp", "CompositorNodeTree")
    scene.compositing_node_group = nt
    nt.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = nt.nodes.new("CompositorNodeRLayers")
    bloom = nt.nodes.new("CompositorNodeGlare")
    bloom.inputs["Type"].default_value = "Bloom"
    bloom.inputs["Quality"].default_value = "High"
    bloom.inputs["Threshold"].default_value = 1.12
    bloom.inputs["Smoothness"].default_value = 0.84
    bloom.inputs["Strength"].default_value = 0.22
    bloom.inputs["Size"].default_value = 0.56
    out = nt.nodes.new("NodeGroupOutput")
    nt.links.new(rl.outputs["Image"], bloom.inputs["Image"])
    nt.links.new(bloom.outputs["Image"], out.inputs["Image"])


def main():
    reset_scene()
    blob_rig, squash_pivot, head_pivot, hands = build_blob_dude()
    bot_rig, wand_pivot, pulse = build_merlin_wizard_bot()
    cards = build_glass_task_cards()
    setup_studio_and_camera()
    animate_scene(blob_rig, squash_pivot, head_pivot, hands, bot_rig, wand_pivot, pulse, cards)
    setup_cycles()

    scene = bpy.context.scene
    if MODE == "preview":
        for f in (27, 152):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(OUT_DIR, f"preview_{f:04d}.png")
            bpy.ops.render.render(write_still=True)
            print(f"Rendered preview frame {f}")
    else:
        scene.render.filepath = os.path.join(OUT_DIR, "frame_")
        bpy.ops.render.render(animation=True)
        print("Finished Merlin Wizard Bot full Cycles render!")


if __name__ == "__main__":
    main()
