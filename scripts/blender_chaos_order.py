import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

# Stay Automatic 3D Cycles Animation (v6 — Upgraded Fidelity, Pixel-Matched Limbed Merlin,
# Live 3D Productivity Graph, Frustration Particles, Red Pre-Hit Shake -> Strong Green Resolution,
# Fixed Worker Hands Behind Laptop, Exact Aim Rotation, and High-Five Finale!)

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
    bsdf.inputs["Emission Strength"].default_value = 0.92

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
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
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


def make_sphere_centered(name, radius, scale_xyz=(1.0, 1.0, 1.0), mat=None, segs=28, rings=18):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=radius, location=(0.0, 0.0, 0.0))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale_xyz
    bpy.ops.object.transform_apply(scale=True)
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
    """Sculpted S-curved wizard hat cone matching the pixel-art Merlin silhouette."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = 18
    segs = 32
    height = 0.54
    base_r = 0.255

    ring_verts = []
    for i in range(rings + 1):
        u = i / rings
        r = max(0.005, base_r * ((1.0 - u) ** 1.18))
        # Swoop gently to the left/back then flick upward at the tip (matching merlin_limbed_ref_frame1)
        cx = -0.19 * (u ** 1.85) + 0.05 * math.sin(math.pi * u)
        cy = 0.09 * (u ** 2.0)
        cz = height * u - 0.04 * (u ** 2.6) + 0.03 * max(0.0, u - 0.72)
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


def build_office_worker():
    """Higher-fidelity stylized office worker at walnut desk:
    - Hands & arms strictly BEHIND the laptop screen resting over the keyboard (zero clipping!)
    - Collar detail, expressive furrowed/happy eyebrows, coffee mug, paper stack
    - Right arm raises cleanly to high-five Merlin at the finale!
    - 6 stylized crimson/coral frustration particles that burst on head bonks!
    """
    rig = bpy.data.objects.new("WorkerRig", None)
    bpy.context.collection.objects.link(rig)

    mat_clay = make_mat("WarmBisqueClay", (0.89, 0.81, 0.71), roughness=0.42, coat=0.12)
    mat_sweater = make_mat("TerracottaSweater", (0.76, 0.30, 0.18), roughness=0.52, coat=0.06)
    mat_collar = make_mat("CreamCollar", (0.94, 0.91, 0.85), roughness=0.45)
    mat_eye = make_mat("ObsidianEye", (0.018, 0.018, 0.022), roughness=0.06, coat=0.92)
    mat_brow = make_mat("DarkBrow", (0.12, 0.08, 0.06), roughness=0.35)
    mat_wood = make_mat("WarmWalnutDesk", (0.16, 0.11, 0.08), roughness=0.32, coat=0.25)
    mat_alum = make_mat("LaptopAluminum", (0.34, 0.35, 0.38), roughness=0.22, metallic=0.86)
    mat_keys = make_mat("LaptopKeys", (0.05, 0.055, 0.06), roughness=0.42)
    mat_screen = make_emissive_mat("LaptopGlow", (0.48, 0.65, 0.92), strength=1.45)
    mat_paper = make_mat("StickyPaper", (0.93, 0.86, 0.64), roughness=0.55)
    mat_mug = make_mat("CeramicMug", (0.92, 0.90, 0.86), roughness=0.24, coat=0.55)
    mat_coffee = make_mat("DarkCoffee", (0.06, 0.03, 0.015), roughness=0.10, coat=0.8)
    mat_frust = make_emissive_mat("FrustrationSpark", (1.0, 0.22, 0.14), strength=6.5)

    # Walnut desk sitting cleanly on obsidian studio floor (z = -0.50)
    desk = make_rounded_slab("CraftDesk", 1.54, 0.085, 0.84, bevel=0.026, mat=mat_wood)
    desk.location = (0.0, 0.0, -0.457)
    desk.parent = rig

    # Laptop placed cleanly IN FRONT OF worker (lid at y = -0.32, base keyboard at y = -0.18)
    # Worker sits behind at y = +0.20 so hands reach forward to y = -0.06 (STRICTLY BEHIND the lid!)
    lap_base = make_rounded_slab("LaptopBase", 0.44, 0.018, 0.28, bevel=0.005, mat=mat_alum)
    lap_base.location = (0.0, -0.18, -0.404)
    lap_base.parent = rig

    lap_keys = make_rounded_slab("LaptopKeyboard", 0.38, 0.008, 0.18, bevel=0.002, mat=mat_keys)
    lap_keys.location = (0.0, -0.16, -0.394)
    lap_keys.parent = rig

    lap_lid = make_rounded_slab("LaptopLid", 0.44, 0.27, 0.014, bevel=0.004, mat=mat_alum)
    lap_lid.location = (0.0, -0.325, -0.275)
    lap_lid.rotation_euler = Euler((math.radians(-14), 0.0, 0.0), "XYZ")
    lap_lid.parent = rig

    # Glowing inner display faces +Y (toward worker)
    lap_disp = make_rounded_slab("LaptopScreen", 0.39, 0.225, 0.005, bevel=0.002, mat=mat_screen)
    lap_disp.location = (0.0, -0.316, -0.275)
    lap_disp.rotation_euler = Euler((math.radians(-14), 0.0, 0.0), "XYZ")
    lap_disp.parent = rig

    # Paper stack on left corner of desk
    for pi in range(3):
        sheet = make_rounded_slab(f"PaperStack_{pi}", 0.23, 0.01, 0.28, bevel=0.002, mat=mat_paper)
        sheet.location = (-0.52, -0.10, -0.408 + pi * 0.011)
        sheet.rotation_euler = Euler((0.0, 0.0, math.radians(-10 + pi * 8)), "XYZ")
        sheet.parent = rig

    # Ceramic coffee mug on desk right
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.055, depth=0.11, location=(0.50, -0.12, -0.36))
    mug = bpy.context.active_object
    mug.name = "CoffeeMug"
    mug.data.polygons.foreach_set("use_smooth", [True] * len(mug.data.polygons))
    mug.data.materials.append(mat_mug)
    mug.parent = rig

    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.046, depth=0.01, location=(0.50, -0.12, -0.312))
    coffee = bpy.context.active_object
    coffee.data.materials.append(mat_coffee)
    coffee.parent = rig

    # Squash-and-stretch soft-body root positioned behind desk at y = +0.20, z = -0.415
    squash_pivot = bpy.data.objects.new("WorkerSquashPivot", None)
    bpy.context.collection.objects.link(squash_pivot)
    squash_pivot.location = (0.0, 0.20, -0.415)
    squash_pivot.parent = rig

    # Higher-fidelity torso + knitted collar rim
    torso = make_sphere_centered("WorkerTorso", 1.0, (0.32, 0.23, 0.35), mat_sweater, segs=40, rings=24)
    torso.location = (0.0, 0.0, 0.28)
    torso.parent = squash_pivot

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.145, minor_radius=0.036, major_segments=32, minor_segments=14, location=(0.0, 0.0, 0.59)
    )
    collar = bpy.context.active_object
    collar.name = "WorkerCollar"
    collar.data.polygons.foreach_set("use_smooth", [True] * len(collar.data.polygons))
    collar.data.materials.append(mat_collar)
    collar.parent = squash_pivot

    # Two articulated shoulder pivots + sculpted arms + hands (STRICTLY behind laptop lid!)
    arm_pivots = []
    for side, sx in (("ArmL", -0.30), ("ArmR", 0.30)):
        ap = bpy.data.objects.new(f"Worker{side}Pivot", None)
        bpy.context.collection.objects.link(ap)
        ap.location = (sx, -0.02, 0.44)
        ap.parent = squash_pivot

        # Upper/forearm capsule reaching down-forward toward keyboard
        arm_mesh = make_sphere_centered(f"Worker{side}Limb", 0.085, (0.72, 1.55, 0.72), mat_sweater, segs=22, rings=14)
        arm_mesh.location = (0.0 if side == "ArmL" else 0.0, -0.10, -0.10)
        arm_mesh.rotation_euler = Euler((math.radians(38), 0.0, math.radians(-16 if sx < 0 else 16)), "XYZ")
        arm_mesh.parent = ap

        hand_mesh = make_sphere_centered(f"Worker{side}Hand", 0.056, (1.05, 1.18, 0.80), mat_clay, segs=20, rings=14)
        hand_mesh.location = (0.09 if sx < 0 else -0.09, -0.23, -0.22)
        hand_mesh.parent = ap

        arm_pivots.append(ap)

    # Head pivot
    head_pivot = bpy.data.objects.new("WorkerHeadPivot", None)
    bpy.context.collection.objects.link(head_pivot)
    head_pivot.location = (0.0, 0.0, 0.64)
    head_pivot.parent = squash_pivot

    head = make_sphere_centered("WorkerHead", 0.225, (0.98, 0.94, 1.05), mat_clay, segs=40, rings=24)
    head.location = (0.0, 0.0, 0.165)
    head.parent = head_pivot

    # Expressive eyes + animated eyebrows
    for ename, ex in (("EyeL", -0.068), ("EyeR", 0.068)):
        eye = make_sphere_centered(ename, 0.024, (1.0, 0.62, 1.18), mat_eye, segs=18, rings=12)
        eye.location = (ex, -0.20, 0.175)
        eye.parent = head_pivot

    brows = []
    for bname, bx in (("BrowL", -0.072), ("BrowR", 0.072)):
        brow = make_rounded_slab(bname, 0.068, 0.018, 0.018, bevel=0.005, mat=mat_brow)
        brow.location = (bx, -0.205, 0.235)
        brow.parent = head_pivot
        brows.append(brow)

    # 6 Stylized Frustration Sparks bursting above worker's head on head bonks!
    frust_sparks = []
    for fi in range(6):
        sp = make_rounded_slab(f"FrustSpark_{fi}", 0.032, 0.095, 0.022, bevel=0.006, mat=mat_frust)
        sp.location = (0.0, 0.0, -5.0)
        sp.scale = (0.01, 0.01, 0.01)
        frust_sparks.append(sp)

    return rig, squash_pivot, head_pivot, arm_pivots, brows, frust_sparks


def build_merlin_pixel_matched_bot():
    """3D Cycles MERLIN Wizard Robot faithfully matched to merlin_limbed_ref_frame1.png:
    - Stacked ceramic rounded-box head + dark neck collar + ceramic torso with gold chest bar & button
    - Gold circular side earpieces + chunky brushed-gold front visor bezel + glowing mint-cyan pill eyes
    - Articulated stubby legs/feet + articulated arms (left arm high-fives worker, right arm casts wand!)
    - Midnight-indigo S-curved wizard hat with wide brim, gold band, and glowing gold stars!
    """
    bot_rig = bpy.data.objects.new("MerlinWizardRig", None)
    bpy.context.collection.objects.link(bot_rig)

    mat_shell = make_mat("MerlinCreamCeramic", (0.91, 0.87, 0.79), roughness=0.28, coat=0.40)
    mat_dark = make_mat("MerlinDarkJoint", (0.11, 0.12, 0.15), roughness=0.35, metallic=0.3)
    mat_gold = make_mat("MerlinBrushedGold", (0.78, 0.56, 0.20), roughness=0.20, metallic=0.94)
    mat_hat = make_mat("MerlinIndigoHat", (0.075, 0.095, 0.27), roughness=0.52, coat=0.14)
    mat_screen = make_mat("MerlinVisor", (0.012, 0.024, 0.028), roughness=0.05, coat=0.96)
    mat_eye_glow = make_emissive_mat("MerlinMintEyes", (0.28, 0.96, 0.74), strength=5.4)
    mat_gold_glow = make_emissive_mat("MerlinGoldOrb", (1.0, 0.80, 0.30), strength=6.2)
    mat_emerald_glow = make_emissive_mat("MerlinEmeraldSpell", (0.18, 0.96, 0.58), strength=6.8)
    mat_wand_wood = make_mat("MerlinWandWood", (0.15, 0.08, 0.045), roughness=0.32, coat=0.25)

    # Stubby rounded feet/legs resting cleanly on z = 0 in bot_rig local space
    for fname, fx in (("MerlinFootL", -0.14), ("MerlinFootR", 0.14)):
        foot = make_rounded_slab(fname, 0.15, 0.11, 0.19, bevel=0.04, mat=mat_shell)
        foot.location = (fx, -0.01, 0.055)
        foot.parent = bot_rig

    # Compact boxy ceramic TORSO (matches pixel art proportions)
    torso = make_rounded_slab("MerlinTorso", 0.48, 0.29, 0.32, bevel=0.045, mat=mat_shell)
    torso.location = (0.0, 0.0, 0.24)
    torso.parent = bot_rig

    # Gold chest bar + tiny gold chest square button (straight from pixel art!)
    chest_bar = make_rounded_slab("MerlinChestBar", 0.12, 0.036, 0.03, bevel=0.008, mat=mat_gold)
    chest_bar.location = (0.0, -0.155, 0.30)
    chest_bar.parent = bot_rig

    chest_btn = make_rounded_slab("MerlinChestBtn", 0.042, 0.042, 0.03, bevel=0.008, mat=mat_gold)
    chest_btn.location = (0.135, -0.155, 0.30)
    chest_btn.parent = bot_rig

    # Dark neck collar ring
    neck = make_rounded_slab("MerlinNeck", 0.36, 0.06, 0.24, bevel=0.018, mat=mat_dark)
    neck.location = (0.0, 0.0, 0.405)
    neck.parent = bot_rig

    # Articulated LEFT ARM (faces worker -> raises to HIGH-FIVE!)
    arm_l_pivot = bpy.data.objects.new("MerlinArmLPivot", None)
    bpy.context.collection.objects.link(arm_l_pivot)
    arm_l_pivot.location = (-0.27, 0.0, 0.31)
    arm_l_pivot.parent = bot_rig

    sh_l = make_sphere_centered("MerlinShoulderL", 0.055, (1.0, 1.0, 1.0), mat_dark, segs=16, rings=12)
    sh_l.parent = arm_l_pivot
    limb_l = make_rounded_slab("MerlinArmL", 0.095, 0.21, 0.095, bevel=0.035, mat=mat_shell)
    limb_l.location = (-0.045, -0.02, -0.09)
    limb_l.rotation_euler = Euler((0.0, math.radians(16), 0.0), "XYZ")
    limb_l.parent = arm_l_pivot

    # Articulated RIGHT ARM (casts the wand on +X side, matching pixel art!)
    arm_r_pivot = bpy.data.objects.new("MerlinArmRPivot", None)
    bpy.context.collection.objects.link(arm_r_pivot)
    arm_r_pivot.location = (0.27, 0.0, 0.31)
    arm_r_pivot.parent = bot_rig

    sh_r = make_sphere_centered("MerlinShoulderR", 0.055, (1.0, 1.0, 1.0), mat_dark, segs=16, rings=12)
    sh_r.parent = arm_r_pivot
    limb_r = make_rounded_slab("MerlinArmR", 0.095, 0.21, 0.095, bevel=0.035, mat=mat_shell)
    limb_r.location = (0.045, -0.02, -0.09)
    limb_r.rotation_euler = Euler((0.0, math.radians(-16), 0.0), "XYZ")
    limb_r.parent = arm_r_pivot

    # Rounded boxy ceramic HEAD
    head = make_rounded_slab("MerlinHead", 0.56, 0.37, 0.38, bevel=0.065, mat=mat_shell)
    head.location = (0.0, 0.0, 0.61)
    head.parent = bot_rig

    # Gold circular side ear-discs (straight from pixel art!)
    for edname, ex in (("MerlinEarL", -0.285), ("MerlinEarR", 0.285)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.078, depth=0.045, location=(ex, 0.0, 0.61))
        ear = bpy.context.active_object
        ear.name = edname
        ear.rotation_euler = Euler((0.0, math.radians(90), 0.0), "XYZ")
        ear.data.polygons.foreach_set("use_smooth", [True] * len(ear.data.polygons))
        ear.data.materials.append(mat_gold)
        ear.parent = bot_rig

    # Chunky brushed-gold visor bezel rim + obsidian screen
    rim = make_rounded_slab("MerlinRim", 0.45, 0.28, 0.055, bevel=0.022, mat=mat_gold)
    rim.location = (0.0, -0.185, 0.61)
    rim.parent = bot_rig

    visor = make_rounded_slab("MerlinVisorScreen", 0.37, 0.21, 0.03, bevel=0.014, mat=mat_screen)
    visor.location = (0.0, -0.205, 0.61)
    visor.parent = bot_rig

    # Tall glowing mint-cyan rounded pill eyes (exact pixel art shape!)
    for ename, ex in (("MerlinEyeL", -0.082), ("MerlinEyeR", 0.082)):
        eye = make_rounded_slab(ename, 0.054, 0.098, 0.02, bevel=0.022, mat=mat_eye_glow)
        eye.location = (ex, -0.222, 0.612)
        eye.parent = bot_rig

    # --- WIZARD HAT GROUP (sits charmingly atop Merlin's boxy head) ---
    hat_pivot = bpy.data.objects.new("MerlinHatPivot", None)
    bpy.context.collection.objects.link(hat_pivot)
    hat_pivot.location = (0.0, 0.0, 0.795)
    hat_pivot.rotation_euler = Euler((math.radians(-4), math.radians(5), 0.0), "XYZ")
    hat_pivot.parent = bot_rig

    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.46, depth=0.042, location=(0.0, 0.0, 0.01))
    brim = bpy.context.active_object
    brim.name = "MerlinHatBrim"
    brim.scale = (1.08, 0.96, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    bev = brim.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.016
    bev.segments = 4
    brim.data.polygons.foreach_set("use_smooth", [True] * len(brim.data.polygons))
    brim.data.materials.append(mat_hat)
    brim.parent = hat_pivot

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.252, minor_radius=0.032, major_segments=36, minor_segments=14, location=(0.0, 0.0, 0.052)
    )
    band = bpy.context.active_object
    band.name = "MerlinHatBand"
    band.data.polygons.foreach_set("use_smooth", [True] * len(band.data.polygons))
    band.data.materials.append(mat_gold)
    band.parent = hat_pivot

    cone = make_curved_wizard_hat_cone("MerlinHatCone", mat_hat)
    cone.location = (0.0, 0.0, 0.032)
    cone.parent = hat_pivot

    for si, (sx, sy, sz, sr) in enumerate([
        (-0.02, -0.20, 0.19, 0.026),
        (-0.10, -0.15, 0.30, 0.020),
        (0.05, -0.13, 0.36, 0.016),
    ]):
        star = make_sphere_centered(f"MerlinHatStar_{si}", sr, (1.0, 0.7, 1.0), mat_gold_glow, segs=14, rings=10)
        star.location = (sx, sy, sz)
        star.parent = hat_pivot

    # --- FLOATING WIZARD WAND on +X right side (matches pixel art!) ---
    wand_pivot = bpy.data.objects.new("MerlinWandPivot", None)
    bpy.context.collection.objects.link(wand_pivot)
    wand_pivot.location = (0.48, -0.10, 0.24)
    wand_pivot.parent = bot_rig

    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.017, depth=0.44, location=(0.0, 0.0, 0.14))
    shaft = bpy.context.active_object
    shaft.name = "MerlinWandShaft"
    shaft.data.polygons.foreach_set("use_smooth", [True] * len(shaft.data.polygons))
    shaft.data.materials.append(mat_wand_wood)
    shaft.parent = wand_pivot

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.026, minor_radius=0.009, major_segments=20, minor_segments=10, location=(0.0, 0.0, 0.33)
    )
    collar = bpy.context.active_object
    collar.data.materials.append(mat_gold)
    collar.parent = wand_pivot

    wand_orb = make_sphere_centered("MerlinWandOrb", 0.052, (1.0, 1.0, 1.0), mat_gold_glow, segs=20, rings=14)
    wand_orb.location = (0.0, 0.0, 0.385)
    wand_orb.parent = wand_pivot

    # Spell orb zipping from wand -> active task card
    pulse = make_sphere_centered("MerlinSpellPulse", 0.062, (1.0, 1.0, 1.0), mat_emerald_glow, segs=20, rings=12)
    pulse.location = (0.0, 0.5, -3.0)

    # High-five celebratory starburst orb that pops between hands at finale!
    hf_burst = make_sphere_centered("HighFiveStarBurst", 0.052, (1.0, 1.0, 1.0), mat_gold_glow, segs=20, rings=14)
    hf_burst.location = (0.0, 0.5, -3.0)

    return bot_rig, arm_l_pivot, arm_r_pivot, wand_pivot, pulse, hf_burst


def build_productivity_graph():
    """Floating 3D Productivity Graph Panel above-left: drops red on worker bonks, climbs green with Merlin!"""
    graph_rig = bpy.data.objects.new("ProductivityGraphRig", None)
    bpy.context.collection.objects.link(graph_rig)
    graph_rig.location = (-1.62, 0.32, 1.24)

    mat_frame = make_mat("GraphGlassBody", (0.10, 0.11, 0.14), roughness=0.18, metallic=0.20, coat=0.85)
    slab = make_rounded_slab("GraphSlab", 1.28, 0.68, 0.045, bevel=0.015, mat=mat_frame)
    slab.parent = graph_rig

    fmat = make_glass_card_face_mat("GraphFaceMat", os.path.join(CARDS_DIR, "productivity_panel.png"))
    face = make_uv_plane("GraphFace", 1.22, 0.62, -0.025, fmat)
    face.parent = graph_rig

    # 6 glowing vertical bars anchored cleanly from bottom of chart (z = -0.23)
    bars = []
    for bi in range(6):
        bmat = make_emissive_mat(f"ProdBarMat_{bi}", (0.95, 0.32, 0.20), strength=2.8)
        bx = -0.45 + bi * 0.18
        bp = bpy.data.objects.new(f"ProdBarPivot_{bi}", None)
        bpy.context.collection.objects.link(bp)
        bp.location = (bx, -0.038, -0.235)
        bp.parent = graph_rig

        # Unit height cube shifted up by +0.5 so scaling Z grows upward from bottom!
        bar = make_rounded_slab(f"ProdBar_{bi}", 0.11, 0.38, 0.024, bevel=0.005, mat=bmat)
        bar.location = (0.0, 0.0, 0.19)
        bar.parent = bp
        bars.append((bi, bp, bmat))

    return graph_rig, bars


def build_glass_task_cards():
    """6 frosted-glass beveled 3D task cards with glowing red-to-emerald rims & 3D green completion checkmark!"""
    mat_glass_frame = make_mat("FrostedGlassBody", (0.12, 0.13, 0.16), roughness=0.16, metallic=0.15, coat=0.9, transmission=0.48)
    mat_check = make_emissive_mat("CheckEmeraldGlow", (0.14, 1.0, 0.56), strength=7.2)

    cards = []
    for idx, cid in enumerate(CARD_IDS):
        crig = bpy.data.objects.new(f"GlassCard_{cid}", None)
        bpy.context.collection.objects.link(crig)

        slab = make_rounded_slab(f"GlassSlab_{cid}", 0.88, 0.36, 0.055, bevel=0.018, mat=mat_glass_frame)
        slab.parent = crig

        fmat = make_glass_card_face_mat(f"FaceMat_{cid}", os.path.join(CARDS_DIR, f"{cid}.png"))
        face = make_uv_plane(f"CardFace_{cid}", 0.82, 0.32, -0.029, fmat)
        face.parent = crig

        # Glowing perimeter status bar along top edge + corner bead (flashes urgent RED -> vivid EMERALD GREEN!)
        bmat = make_emissive_mat(f"BeadMat_{cid}", (0.98, 0.24, 0.16), strength=4.2)

        bead = make_sphere_centered(f"Bead_{cid}", 0.042, (1.0, 1.0, 1.0), bmat, segs=16, rings=10)
        bead.location = (0.41, -0.034, 0.16)
        bead.parent = crig

        # Top edge status strip that lights up intensely red on shake and bursts bright green on Merlin resolution!
        strip = make_rounded_slab(f"StatusStrip_{cid}", 0.82, 0.022, 0.018, bevel=0.004, mat=bmat)
        strip.location = (0.0, -0.032, 0.172)
        strip.parent = crig

        # 3D Emerald Checkmark burst right in front of card when Merlin zaps it!
        chk_rig = bpy.data.objects.new(f"CheckBurst_{cid}", None)
        bpy.context.collection.objects.link(chk_rig)
        chk_rig.location = (0.0, -0.06, 0.0)
        chk_rig.scale = (0.01, 0.01, 0.01)
        chk_rig.parent = crig

        c1 = make_rounded_slab(f"ChkA_{cid}", 0.11, 0.034, 0.024, bevel=0.006, mat=mat_check)
        c1.location = (-0.070, 0.0, -0.022)
        c1.rotation_euler = Euler((0.0, math.radians(45), 0.0), "XYZ")
        c1.parent = chk_rig

        c2 = make_rounded_slab(f"ChkB_{cid}", 0.22, 0.034, 0.024, bevel=0.006, mat=mat_check)
        c2.location = (0.032, 0.0, 0.018)
        c2.rotation_euler = Euler((0.0, math.radians(-45), 0.0), "XYZ")
        c2.parent = chk_rig

        cards.append((idx, cid, crig, bmat, chk_rig))

    return cards


def setup_studio_and_camera():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("MerlinStudioV6")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.0024, 0.0024, 0.0030, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    mat_floor = make_mat("ReflectiveObsidianFloor", (0.003, 0.003, 0.004), roughness=0.14, metallic=0.12, coat=0.75)
    bpy.ops.mesh.primitive_plane_add(size=24.0, location=(0.0, 0.0, -0.50))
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

    add_area("WarmKey", (-2.8, -3.4, 2.9), (-0.2, 0.0, 0.30), 230.0, (1.0, 0.91, 0.80), 2.5, 1.8)
    add_area("CoolRim", (3.8, 0.8, 2.3), (0.4, 0.0, 0.45), 165.0, (0.76, 0.89, 1.0), 1.8, 2.2)
    add_area("TopSoft", (0.0, -1.0, 4.5), (0.0, 0.0, 0.30), 90.0, (0.98, 0.96, 0.92), 3.2, 1.5)

    cam_data = bpy.data.cameras.new("StageCam")
    cam_data.lens = 48.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 7.45
    cam_data.dof.aperture_fstop = 4.5
    cam = bpy.data.objects.new("StageCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -7.55, 0.50)
    cam.rotation_euler = (Vector((0.0, 0.0, 0.36)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam
    return cam


def animate_scene(
    worker_rig,
    squash_pivot,
    head_pivot,
    worker_arms,
    brows,
    frust_sparks,
    bot_rig,
    bot_arm_l,
    bot_arm_r,
    wand_pivot,
    pulse,
    hf_burst,
    prod_bars,
    cards,
):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    # 3 distinct head bonks with pre-impact urgent red shake!
    bonk_times = [1.15, 2.35, 3.55]

    # 6 non-overlapping chaos zones (keeping (-1.62, 0.32, 1.24) clear for Productivity Graph!)
    chaos_zones = [
        (-0.20, -0.45, 1.48),  # 0: top-center (bonker 1)
        (1.65,  -0.12, 1.38),  # 1: top-right (bonker 2)
        (1.95,   0.18, 0.55),  # 2: mid-right (bonker 3)
        (-2.05,  0.22, 0.25),  # 3: low-left below graph
        (0.95,   0.35, 0.88),  # 4: mid-upper-right
        (1.85,   0.32, -0.02), # 5: lower-right
    ]

    # 6 crisp non-overlapping organized 3x2 slots above & right of Merlin (x: 0.10..2.20, z: 0.94..1.46)
    org_slots = [
        (0.10, 0.14, 1.46),
        (1.12, 0.14, 1.46),
        (2.14, 0.14, 1.46),
        (0.10, 0.14, 0.94),
        (1.12, 0.14, 0.94),
        (2.14, 0.14, 0.94),
    ]

    # Sequential knock-out times (Merlin casually zaps all 6 tasks from t=5.75s to t=8.75s)
    knock_times = [5.75, 6.35, 6.95, 7.55, 8.15, 8.75]

    for f in range(1, TOTAL_FRAMES + 1):
        t = ((f - 1) / TOTAL_FRAMES) * 12.0
        tau = 2.0 * math.pi * ((f - 1) / TOTAL_FRAMES)

        bot_in = smoothstep(4.2, 5.25, t) * (1.0 - smoothstep(11.15, 11.95, t))
        grid_blend = smoothstep(4.35, 5.45, t) * (1.0 - smoothstep(11.10, 11.95, t))
        happy_blend = smoothstep(6.2, 9.0, t) * (1.0 - smoothstep(11.15, 11.95, t))
        # High-five window: t = 9.4s -> 11.0s (peak clap at t = 10.2s!)
        hf_blend = smoothstep(9.35, 9.95, t) * (1.0 - smoothstep(10.65, 11.20, t))
        hf_clap = math.exp(-((t - 10.22) / 0.16) ** 2)
        typing_intensity = (1.0 - bot_in) * (1.0 - hf_blend)

        # Worker position: centered during chaos -> slides left -> steps slightly right to high-five Merlin!
        worker_x = -0.15 - 1.38 * bot_in + 0.78 * hf_blend
        worker_rig.location = (worker_x, 0.05, 0.0)
        worker_rig.keyframe_insert("location", frame=f)

        # Soft-body squash-and-stretch + frustration energy on head bonks!
        squash_impulse = 0.0
        wobble_x = 0.0
        frust_level = 0.0
        active_bonk_dt = -1.0
        for bi, bt in enumerate(bonk_times):
            dt = t - bt
            if 0.0 <= dt < 0.95:
                env = math.exp(-4.2 * dt) * math.cos(14.0 * dt)
                squash_impulse += 0.16 * env
                wobble_x += ((-1) ** bi) * 14.0 * math.exp(-3.8 * dt) * math.sin(10.0 * dt)
                frust_level = max(frust_level, math.exp(-2.6 * dt))
                if dt < 0.65:
                    active_bonk_dt = dt

        # Sustained rising frustration during old way until Merlin arrives
        chronic_frust = clamp(sum(smoothstep(bt, bt + 0.2, t) * 0.35 for bt in bonk_times)) * (1.0 - bot_in)
        total_frust = clamp(max(frust_level, chronic_frust))

        happy_bounce = happy_blend * 0.045 * abs(math.sin(3.8 * t)) + 0.05 * hf_clap
        sz = 1.0 - squash_impulse + happy_bounce
        sxy = 1.0 + 0.56 * squash_impulse - 0.32 * happy_bounce
        squash_pivot.scale = (sxy, sxy, sz)
        squash_pivot.keyframe_insert("scale", frame=f)

        # Worker head tilt & expressive eyebrows (furrowed on bonk -> lifted happy!)
        head_pitch = (-12.0 * squash_impulse) + (-8.0 * typing_intensity) + (6.0 * happy_blend * math.sin(3.5 * t))
        head_yaw = wobble_x + (16.0 * bot_in) + (10.0 * hf_blend)
        head_pivot.rotation_euler = Euler((math.radians(head_pitch), 0.0, math.radians(head_yaw)), "XYZ")
        head_pivot.keyframe_insert("rotation_euler", frame=f)

        for bi, brow in enumerate(brows):
            # Inner down = frustrated/furrowed during bonks; lifted flat/happy when Merlin clears tasks!
            sign = -1.0 if bi == 0 else 1.0
            brow_angle = sign * (-24.0 * total_frust + 6.0 * happy_blend)
            brow.rotation_euler = Euler((0.0, math.radians(brow_angle), 0.0), "XYZ")
            brow.location = (-0.072 if bi == 0 else 0.072, -0.205, 0.232 - 0.014 * total_frust + 0.018 * happy_blend)
            brow.keyframe_insert("rotation_euler", frame=f)
            brow.keyframe_insert("location", frame=f)

        # Worker arms: typing behind laptop -> relaxed -> Right Arm raises for HIGH-FIVE!
        for ai, ap in enumerate(worker_arms):
            tap_pitch = typing_intensity * 9.0 * math.sin(15.0 * t + ai * 1.8)
            if ai == 1:  # Right arm (+X, faces Merlin) raises high for high-five!
                arm_pitch = tap_pitch + 128.0 * hf_blend + 10.0 * hf_clap
                arm_roll = -18.0 * hf_blend
            else:
                arm_pitch = tap_pitch + 24.0 * happy_blend
                arm_roll = 10.0 * happy_blend
            ap.rotation_euler = Euler((math.radians(arm_pitch), math.radians(arm_roll), 0.0), "XYZ")
            ap.keyframe_insert("rotation_euler", frame=f)

        # Frustration spark particles bursting out of worker's head on bonk!
        for fi, sp in enumerate(frust_sparks):
            if active_bonk_dt >= 0.0:
                u = clamp(active_bonk_dt / 0.62)
                ang = math.radians(-75 + fi * 30)
                dist = 0.22 + 0.42 * u
                sx = worker_x + math.sin(ang) * dist
                sy = 0.05
                sz_p = 0.56 + math.cos(ang) * dist * 0.85
                sc = (1.0 - u) * 1.15
                sp.location = (sx, sy, sz_p)
                sp.rotation_euler = Euler((0.0, ang, 0.0), "XYZ")
                sp.scale = (sc, sc, sc)
            else:
                sp.location = (worker_x, 0.5, -4.0)
                sp.scale = (0.01, 0.01, 0.01)
            sp.keyframe_insert("location", frame=f)
            sp.keyframe_insert("rotation_euler", frame=f)
            sp.keyframe_insert("scale", frame=f)

        # --- MERLIN WIZARD ROBOT ---
        # Slides left slightly during high-five so palms meet cleanly!
        bot_x = 1.05 - 0.64 * hf_blend
        bot_z = -1.25 * (1.0 - bot_in) + (-0.50) * bot_in + 0.022 * bot_in * math.sin(2.8 * t) + 0.05 * hf_clap
        bot_scale = 0.18 + 0.82 * bot_in

        # EXACT AIM ROTATION TOWARD TARGET TILE (Fixed sign: +yaw turns toward +X, -yaw turns toward -X!)
        bot_yaw = -18.0 * hf_blend  # Turn toward worker during high-five!
        wand_wave = 0.0
        for ci, kt in enumerate(knock_times):
            if kt - 0.26 <= t <= kt + 0.28:
                target_x = org_slots[ci][0]
                dx = target_x - bot_x
                # +yaw turns -Y forward vector toward +X
                bot_yaw = clamp(dx * 14.0, -24.0, 24.0)
                wand_wave = math.sin(math.pi * clamp((t - (kt - 0.26)) / 0.44))
                break

        bot_rig.location = (bot_x, -0.04, bot_z)
        bot_rig.scale = (bot_scale, bot_scale, bot_scale)
        bot_rig.rotation_euler = Euler((0.0, 0.0, math.radians(bot_yaw)), "XYZ")
        bot_rig.keyframe_insert("location", frame=f)
        bot_rig.keyframe_insert("scale", frame=f)
        bot_rig.keyframe_insert("rotation_euler", frame=f)

        # Merlin left arm raises for HIGH-FIVE with worker! Right arm flicks casually with wand!
        bot_arm_l.rotation_euler = Euler(
            (math.radians(135.0 * hf_blend + 12.0 * hf_clap), math.radians(22.0 * hf_blend), 0.0), "XYZ"
        )
        bot_arm_l.keyframe_insert("rotation_euler", frame=f)

        bot_arm_r.rotation_euler = Euler(
            (math.radians(22.0 * bot_in + 46.0 * wand_wave), math.radians(-10.0 * wand_wave), 0.0), "XYZ"
        )
        bot_arm_r.keyframe_insert("rotation_euler", frame=f)

        # Floating wizard wand on +X right side waves casually on each spell cast!
        wand_pivot.location = (0.48, -0.10, 0.24 + 0.035 * math.sin(3.0 * t) + 0.09 * wand_wave)
        wand_pivot.rotation_euler = Euler(
            (math.radians(-10.0 - 26.0 * wand_wave), math.radians(-16.0 + 24.0 * wand_wave), 0.0), "XYZ"
        )
        wand_pivot.keyframe_insert("location", frame=f)
        wand_pivot.keyframe_insert("rotation_euler", frame=f)

        # High-five golden spark burst right between their palms at t = 10.22s!
        if hf_clap > 0.04:
            hf_burst.location = ((worker_x + bot_x) * 0.5 + 0.04, -0.02, 0.22)
            sc = 0.25 + 1.45 * hf_clap
            hf_burst.scale = (sc, sc, sc)
        else:
            hf_burst.location = (0.0, 0.5, -4.0)
            hf_burst.scale = (0.01, 0.01, 0.01)
        hf_burst.keyframe_insert("location", frame=f)
        hf_burst.keyframe_insert("scale", frame=f)

        # Emerald magic spell orb zipping from Merlin's wand orb -> active task card!
        pulse_active = False
        for ci, kt in enumerate(knock_times):
            if kt - 0.22 <= t <= kt + 0.05:
                u = clamp((t - (kt - 0.22)) / 0.27)
                src = Vector((bot_x + 0.44, -0.14, 0.22))
                dst = Vector(org_slots[ci])
                pos = src.lerp(dst, u)
                pos.z += 0.16 * math.sin(math.pi * u)
                pulse.location = pos
                ps = 0.95 + 0.5 * math.sin(math.pi * u)
                pulse.scale = (ps, ps, ps)
                pulse_active = True
                break
        if not pulse_active:
            pulse.location = (bot_x, 0.5, -3.0)
            pulse.scale = (0.01, 0.01, 0.01)
        pulse.keyframe_insert("location", frame=f)
        pulse.keyframe_insert("scale", frame=f)

        # --- LIVE 3D PRODUCTIVITY GRAPH (Drops red on bonks -> Climbs emerald green as Merlin clears tasks!) ---
        drop = (
            0.20 * smoothstep(bonk_times[0], bonk_times[0] + 0.25, t)
            + 0.20 * smoothstep(bonk_times[1], bonk_times[1] + 0.25, t)
            + 0.18 * smoothstep(bonk_times[2], bonk_times[2] + 0.25, t)
        )
        cleared_frac = sum(smoothstep(kt, kt + 0.35, t) for kt in knock_times) / len(knock_times)
        reset_fade = smoothstep(11.15, 11.95, t)
        prod_level = clamp((0.72 - drop) * (1.0 - cleared_frac) + (0.28 + 0.72 * cleared_frac) * cleared_frac, 0.14, 1.0)
        # Smooth ramp from current dropped level up to 98% as Merlin knocks tasks out
        if cleared_frac > 0.0:
            prod_level = (0.72 - drop) * (1.0 - cleared_frac) + 0.98 * cleared_frac
        prod_level = prod_level * (1.0 - reset_fade) + 0.72 * reset_fade

        green_mix = cleared_frac * (1.0 - reset_fade)
        for bi, bp, bmat in prod_bars:
            # Staggered bar trend: slopes DOWN during chaos, slopes UP strongly during Merlin phase!
            slope_chaos = 0.72 - (bi / 5.0) * drop * 1.15
            slope_merlin = 0.34 + (bi / 5.0) * (0.64 * cleared_frac)
            h = clamp(slope_chaos * (1.0 - green_mix) + slope_merlin * green_mix, 0.14, 1.0)
            h = h * (1.0 - reset_fade) + (0.72 - bi * 0.02) * reset_fade
            bp.scale = (1.0, 1.0, h)
            bp.keyframe_insert("scale", frame=f)

            bbsdf = bmat.node_tree.nodes["Principled BSDF"]
            # Red-orange when dropping -> bright emerald green when rising!
            r = 0.96 * (1.0 - green_mix) + 0.16 * green_mix
            g = 0.24 * (1.0 - green_mix) + 0.96 * green_mix
            b = 0.16 * (1.0 - green_mix) + 0.58 * green_mix
            bbsdf.inputs["Emission Color"].default_value = (r, g, b, 1.0)
            bbsdf.inputs["Emission Color"].keyframe_insert("default_value", frame=f)

        # --- ANIMATE ALL 6 FROSTED-GLASS TASK CARDS ---
        for idx, _cid, crig, bmat, chk_rig in cards:
            zx, zy, zz = chaos_zones[idx]
            ox, oy, oz = org_slots[idx]
            kt = knock_times[idx]

            cx = zx + 0.12 * math.sin(tau * 2.0 + idx * 1.1)
            cy = zy + 0.07 * math.cos(tau * 2.0 + idx * 0.9)
            cz = zz + 0.09 * math.sin(tau * 3.0 + idx * 1.4)
            crot_x = 7.0 * math.sin(tau * 2.0 + idx)
            crot_z = (-10.0 if idx % 2 == 0 else 10.0) * math.cos(tau + idx)
            shake_red = 0.0

            # Pre-impact urgent RED SHAKE before swooping to bonk the worker's head!
            if idx < 3:
                bt = bonk_times[idx]
                head_top = Vector((worker_x + (idx - 1) * 0.10, 0.08, 0.60))
                if bt - 0.85 <= t < bt - 0.35:
                    # Urgent angry shake + bright red flash before lunging!
                    shake_u = smoothstep(bt - 0.85, bt - 0.65, t)
                    shake_red = shake_u
                    cx += 0.055 * shake_u * math.sin(62.0 * t)
                    cz += 0.025 * shake_u * math.cos(48.0 * t)
                    crot_z += 12.0 * shake_u * math.sin(54.0 * t)
                elif bt - 0.35 <= t < bt:
                    shake_red = 1.0
                    u = smoothstep(bt - 0.35, bt, t)
                    cx = cx * (1.0 - u) + head_top.x * u
                    cy = cy * (1.0 - u) + head_top.y * u
                    cz = cz * (1.0 - u) + head_top.z * u
                elif bt <= t < bt + 0.65:
                    u = smoothstep(bt, bt + 0.65, t)
                    cx = head_top.x * (1.0 - u) + cx * u
                    cy = head_top.y * (1.0 - u) + cy * u
                    cz = head_top.z * (1.0 - u) + cz * u + 0.36 * math.sin(math.pi * u)
                    crot_z += 22.0 * math.sin(math.pi * u)

            lx = cx * (1.0 - grid_blend) + ox * grid_blend
            ly = cy * (1.0 - grid_blend) + oy * grid_blend
            lz = cz * (1.0 - grid_blend) + oz * grid_blend

            rx = math.radians(crot_x * (1.0 - grid_blend))
            rz = math.radians(crot_z * (1.0 - grid_blend))

            # Strong Green Resolution: pops bright green + shows 3D green ✓ checkmark, then vanishes 100% cleanly!
            done_u = smoothstep(kt, kt + 0.18, t) * (1.0 - smoothstep(11.10, 11.90, t))
            pop_scale = 1.0 + 0.16 * math.sin(math.pi * clamp((t - kt) / 0.26)) if kt <= t <= kt + 0.26 else 1.0
            clear_u = smoothstep(kt + 0.36, kt + 0.72, t) * (1.0 - smoothstep(11.10, 11.90, t))
            card_scale = pop_scale * (1.0 - clear_u)
            lz += 0.26 * clear_u
            if clear_u >= 0.985:
                lz = -8.0
                card_scale = 0.001

            crig.location = (lx, ly, lz)
            crig.rotation_euler = Euler((rx, 0.0, rz), "XYZ")
            crig.scale = (card_scale, card_scale, card_scale)
            crig.keyframe_insert("location", frame=f)
            crig.keyframe_insert("rotation_euler", frame=f)
            crig.keyframe_insert("scale", frame=f)

            # 3D Emerald Checkmark pops boldly right in front of card on resolution!
            chk_u = smoothstep(kt, kt + 0.12, t) * (1.0 - smoothstep(kt + 0.34, kt + 0.62, t))
            chk_s = 0.01 + 1.35 * chk_u
            chk_rig.scale = (chk_s, chk_s, chk_s)
            chk_rig.keyframe_insert("scale", frame=f)

            # Status bead + top edge strip: urgent RED (boosted during shake!) -> VIVID EMERALD GREEN on Merlin hit!
            bbsdf = bmat.node_tree.nodes["Principled BSDF"]
            br = 0.99 * (1.0 - done_u) + 0.10 * done_u
            bg = (0.24 - 0.14 * shake_red) * (1.0 - done_u) + 1.00 * done_u
            bb = (0.16 - 0.08 * shake_red) * (1.0 - done_u) + 0.56 * done_u
            bbsdf.inputs["Emission Color"].default_value = (br, bg, bb, 1.0)
            bbsdf.inputs["Emission Color"].keyframe_insert("default_value", frame=f)
            bbsdf.inputs["Emission Strength"].default_value = 4.2 + 4.5 * shake_red + 6.0 * done_u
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
                print(f"Merlin v6 Cycles GPU: {backend} ({[d.name for d in devs]})")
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

    nt = bpy.data.node_groups.new("MerlinV6Comp", "CompositorNodeTree")
    scene.compositing_node_group = nt
    nt.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = nt.nodes.new("CompositorNodeRLayers")
    bloom = nt.nodes.new("CompositorNodeGlare")
    bloom.inputs["Type"].default_value = "Bloom"
    bloom.inputs["Quality"].default_value = "High"
    bloom.inputs["Threshold"].default_value = 1.15
    bloom.inputs["Smoothness"].default_value = 0.85
    bloom.inputs["Strength"].default_value = 0.22
    bloom.inputs["Size"].default_value = 0.56
    out = nt.nodes.new("NodeGroupOutput")
    nt.links.new(rl.outputs["Image"], bloom.inputs["Image"])
    nt.links.new(bloom.outputs["Image"], out.inputs["Image"])


def main():
    reset_scene()
    worker_rig, squash_pivot, head_pivot, worker_arms, brows, frust_sparks = build_office_worker()
    bot_rig, bot_arm_l, bot_arm_r, wand_pivot, pulse, hf_burst = build_merlin_pixel_matched_bot()
    _graph_rig, prod_bars = build_productivity_graph()
    cards = build_glass_task_cards()
    setup_studio_and_camera()
    animate_scene(
        worker_rig,
        squash_pivot,
        head_pivot,
        worker_arms,
        brows,
        frust_sparks,
        bot_rig,
        bot_arm_l,
        bot_arm_r,
        wand_pivot,
        pulse,
        hf_burst,
        prod_bars,
        cards,
    )
    setup_cycles()

    scene = bpy.context.scene
    if MODE == "preview":
        for f in (28, 152, 245):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(OUT_DIR, f"preview_{f:04d}.png")
            bpy.ops.render.render(write_still=True)
            print(f"Rendered preview frame {f}")
    else:
        scene.render.filepath = os.path.join(OUT_DIR, "frame_")
        bpy.ops.render.render(animation=True)
        print("Finished Merlin v6 full Cycles render!")


if __name__ == "__main__":
    main()
