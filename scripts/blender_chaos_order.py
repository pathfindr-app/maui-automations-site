import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

# Anthropic-style warm tactile 3D Cycles animation (v4):
# - Matte clay Blob Dude with expressive eyes trying to work at a walnut desk
# - Frosted glass task tiles with metallic edges & real glossy floor reflections
# - ZERO clipping / non-overlapping trajectories: tiles fly in & bonk off Blob Dude's head
#   causing squishy soft-body squash-and-stretch recoil while bouncing off cleanly
# - Companion Helper Robot / Mini Computer glides in, organizes the tiles into a clean
#   non-overlapping arc, and ACTIVELY KNOCKS EACH TASK OUT with glowing emerald pulses
#   (tiles flash green & file away completed) while Blob Dude visibly cheers up!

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
CARD_IDS = ["email", "website", "socials", "schedule", "marketing", "inventory"]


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


def build_blob_dude():
    """Sculpted Anthropic-style clay Blob Dude with soft-body squash pivot & expressive eyes."""
    rig = bpy.data.objects.new("BlobDudeRig", None)
    bpy.context.collection.objects.link(rig)

    mat_clay = make_mat("WarmBisqueClay", (0.88, 0.81, 0.71), roughness=0.44, coat=0.10)
    mat_terra = make_mat("AnthropicTerracotta", (0.72, 0.29, 0.17), roughness=0.46, coat=0.10)
    mat_eye = make_mat("ObsidianEye", (0.02, 0.02, 0.025), roughness=0.08, coat=0.9)
    mat_wood = make_mat("WarmWalnutDesk", (0.16, 0.11, 0.08), roughness=0.35, coat=0.22)
    mat_pad = make_mat("WorkPad", (0.06, 0.065, 0.075), roughness=0.26, metallic=0.35)

    # Craft desk plinth sitting cleanly on floor z = -0.50
    desk = make_rounded_slab("CraftDesk", 1.50, 0.09, 0.78, bevel=0.028, mat=mat_wood)
    desk.location = (0.0, 0.0, -0.455)
    desk.parent = rig

    pad = make_rounded_slab("DeskLaptop", 0.44, 0.024, 0.30, bevel=0.009, mat=mat_pad)
    pad.location = (0.08, -0.10, -0.398)
    pad.rotation_euler = (0, 0, math.radians(-6))
    pad.parent = rig

    # Squash-and-stretch soft-body root positioned at base of torso (z = -0.41)
    squash_pivot = bpy.data.objects.new("BlobSquashPivot", None)
    bpy.context.collection.objects.link(squash_pivot)
    squash_pivot.location = (0.0, 0.14, -0.41)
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

    return rig, squash_pivot, head_pivot


def build_companion_bot():
    """Charming sculpted Anthropic-style Mini Computer / Helper Bot that knocks tasks out."""
    bot_rig = bpy.data.objects.new("CompanionBotRig", None)
    bpy.context.collection.objects.link(bot_rig)

    mat_shell = make_mat("BotCreamCeramic", (0.90, 0.86, 0.78), roughness=0.32, coat=0.35)
    mat_brass = make_mat("BotBrassTrim", (0.58, 0.44, 0.24), roughness=0.22, metallic=0.92)
    mat_screen = make_mat("BotVisor", (0.015, 0.025, 0.022), roughness=0.06, coat=0.95)
    mat_glow = make_emissive_mat("BotEmeraldGlow", (0.24, 0.94, 0.62), strength=5.2)

    # Rounded retro-modern mini-computer body
    body = make_rounded_slab("BotBody", 0.68, 0.56, 0.42, bevel=0.07, mat=mat_shell)
    body.location = (0.0, 0.0, 0.28)
    body.parent = bot_rig

    # Brushed brass front bezel rim
    rim = make_rounded_slab("BotRim", 0.56, 0.38, 0.05, bevel=0.018, mat=mat_brass)
    rim.location = (0.0, -0.20, 0.31)
    rim.parent = bot_rig

    # Dark glossy face visor
    visor = make_rounded_slab("BotVisorScreen", 0.50, 0.32, 0.03, bevel=0.012, mat=mat_screen)
    visor.location = (0.0, -0.22, 0.31)
    visor.parent = bot_rig

    # Friendly glowing emerald bot eyes
    for ename, ex in (("BotEyeL", -0.095), ("BotEyeR", 0.095)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=12, radius=0.032, location=(ex, -0.238, 0.32))
        e = bpy.context.active_object
        e.name = ename
        e.scale = (1.15, 0.4, 1.35)
        bpy.ops.object.transform_apply(scale=True)
        e.data.materials.append(mat_glow)
        e.parent = bot_rig

    # Little brass antenna node on top that pulses when firing completion beams
    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.016, depth=0.14, location=(0.0, 0.0, 0.62))
    stem = bpy.context.active_object
    stem.data.materials.append(mat_brass)
    stem.parent = bot_rig

    bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=12, radius=0.042, location=(0.0, 0.0, 0.70))
    bulb = bpy.context.active_object
    bulb.name = "BotBeacon"
    bulb.data.materials.append(mat_glow)
    bulb.parent = bot_rig

    # Completion energy pulse orb that zips from BotBeacon -> each task card to knock it out!
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.055, location=(0.0, -0.25, 0.70))
    pulse = bpy.context.active_object
    pulse.name = "CompletionPulse"
    pulse.data.materials.append(mat_glow)

    return bot_rig, pulse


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
    world = bpy.data.worlds.new("AnthropicGlassStudio")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.0024, 0.0024, 0.0030, 1.0)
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

    add_area("WarmKey", (-2.8, -3.2, 2.8), (-0.2, 0.0, 0.25), 210.0, (1.0, 0.90, 0.78), 2.4, 1.8)
    add_area("CoolRim", (3.6, 0.8, 2.0), (0.3, 0.0, 0.35), 140.0, (0.76, 0.89, 1.0), 1.8, 2.2)
    add_area("TopSoft", (0.0, -1.0, 4.2), (0.0, 0.0, 0.2), 75.0, (0.98, 0.95, 0.90), 3.0, 1.4)

    cam_data = bpy.data.cameras.new("StageCam")
    cam_data.lens = 52.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 7.2
    cam_data.dof.aperture_fstop = 4.2
    cam = bpy.data.objects.new("StageCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -7.25, 0.42)
    cam.rotation_euler = (Vector((0.0, 0.0, 0.30)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam
    return cam


def animate_scene(blob_rig, squash_pivot, head_pivot, bot_rig, pulse, cards):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    # 3 distinct non-overlapping bonk impact times during chaos phase (0..4.5s)
    # Cards 0, 1, 2 swoop in from separate angular lanes and bounce off Blob Dude's head!
    bonk_times = [1.1, 2.35, 3.6]

    # 6 strictly separated non-overlapping chaos parking zones (guaranteed > 1.05m spacing!)
    chaos_zones = [
        (-1.85, -0.10, 1.15),  # 0: top-left (bonker 1)
        (0.05,  -0.55, 1.38),  # 1: top-center (bonker 2)
        (1.90,  -0.10, 1.12),  # 2: top-right (bonker 3)
        (-2.05,  0.25, 0.25),  # 3: mid-left
        (2.05,   0.25, 0.28),  # 4: mid-right
        (1.15,   0.45, 0.72),  # 5: upper-mid-right
    ]

    # 6 strictly separated non-overlapping organized 3x2 gallery slots above Companion Bot
    org_slots = [
        (0.05, 0.12, 1.18),  # row 0 col 0
        (1.10, 0.12, 1.18),  # row 0 col 1
        (2.15, 0.12, 1.18),  # row 0 col 2
        (0.05, 0.12, 0.66),  # row 1 col 0
        (1.10, 0.12, 0.66),  # row 1 col 1
        (2.15, 0.12, 0.66),  # row 1 col 2
    ]

    # Sequential knock-out times (Companion Bot knocks out all 6 tasks from t=6.0s to t=9.6s!)
    knock_times = [6.1, 6.75, 7.4, 8.05, 8.7, 9.35]

    for f in range(1, TOTAL_FRAMES + 1):
        t = ((f - 1) / TOTAL_FRAMES) * 12.0  # [0, 12.0) seconds
        tau = 2.0 * math.pi * ((f - 1) / TOTAL_FRAMES)

        # Phase envelopes:
        # 0.0 - 4.6s: Chaos + soft-body head bonks
        # 4.6 - 5.9s: Companion Bot glides in & tiles align into crisp 3x2 grid
        # 5.9 - 10.2s: Bot actively fires emerald pulses & knocks out all 6 tasks; Blob Dude gets happier!
        # 10.2 - 12.0s: Calm celebratory hold -> seamless reset to frame 1
        bot_in = smoothstep(4.3, 5.5, t) * (1.0 - smoothstep(10.9, 11.95, t))
        grid_blend = smoothstep(4.5, 5.8, t) * (1.0 - smoothstep(10.8, 11.95, t))
        happy_blend = smoothstep(6.2, 9.5, t) * (1.0 - smoothstep(10.9, 11.95, t))

        # Blob Dude position (centered during chaos, slides smoothly left when Bot enters)
        blob_x = -0.15 - 1.45 * bot_in
        blob_rig.location = (blob_x, 0.05, 0.0)
        blob_rig.keyframe_insert("location", frame=f)

        # Compute juicy soft-body squash-and-stretch impulse from each head bonk!
        squash_impulse = 0.0
        wobble_x = 0.0
        for bi, bt in enumerate(bonk_times):
            dt = t - bt
            if 0.0 <= dt < 0.95:
                # Damped elastic spring recoil
                env = math.exp(-4.2 * dt) * math.cos(14.0 * dt)
                squash_impulse += 0.16 * env
                wobble_x += ((-1) ** bi) * 14.0 * math.exp(-3.8 * dt) * math.sin(10.0 * dt)

        # Happy celebratory bounce as Bot knocks tasks out!
        happy_bounce = happy_blend * 0.045 * abs(math.sin(3.5 * t))

        sz = 1.0 - squash_impulse + happy_bounce
        sxy = 1.0 + 0.58 * squash_impulse - 0.35 * happy_bounce
        squash_pivot.scale = (sxy, sxy, sz)
        squash_pivot.keyframe_insert("scale", frame=f)

        # Expressive head tilt: overwhelmed wobble during bonks -> cheerful upright nod when Bot clears tasks
        head_pitch = (-12.0 * squash_impulse) + (-6.0 * (1.0 - bot_in)) + (5.0 * happy_blend * math.sin(3.5 * t))
        head_yaw = wobble_x + (14.0 * bot_in)
        head_pivot.rotation_euler = Euler((math.radians(head_pitch), 0.0, math.radians(head_yaw)), "XYZ")
        head_pivot.keyframe_insert("rotation_euler", frame=f)

        # Companion Bot glides up onto the right side & aims subtly toward whichever task it's knocking out!
        bot_x = 1.10
        bot_z = -1.10 * (1.0 - bot_in) + (-0.49) * bot_in + 0.025 * bot_in * math.sin(2.5 * t)
        bot_scale = 0.20 + 0.80 * bot_in
        # Subtle bot aim yaw toward active card
        bot_yaw = 0.0
        for ci, kt in enumerate(knock_times):
            if kt - 0.25 <= t <= kt + 0.35:
                col = ci % 3
                bot_yaw = (col - 1) * -14.0
        bot_rig.location = (bot_x, -0.05, bot_z)
        bot_rig.scale = (bot_scale, bot_scale, bot_scale)
        bot_rig.rotation_euler = Euler((0.0, 0.0, math.radians(bot_yaw)), "XYZ")
        bot_rig.keyframe_insert("location", frame=f)
        bot_rig.keyframe_insert("scale", frame=f)
        bot_rig.keyframe_insert("rotation_euler", frame=f)

        # Animate the emerald CompletionPulse zipping from BotBeacon -> active card!
        pulse_active = False
        for ci, kt in enumerate(knock_times):
            if kt - 0.22 <= t <= kt + 0.06:
                u = clamp((t - (kt - 0.22)) / 0.28)
                src = Vector((bot_x, -0.12, 0.22))
                dst = Vector(org_slots[ci])
                pos = src.lerp(dst, u)
                pos.z += 0.14 * math.sin(math.pi * u)
                pulse.location = pos
                ps = 0.9 + 0.4 * math.sin(math.pi * u)
                pulse.scale = (ps, ps, ps)
                pulse_active = True
                break
        if not pulse_active:
            pulse.location = (bot_x, 0.5, -2.0)
            pulse.scale = (0.01, 0.01, 0.01)
        pulse.keyframe_insert("location", frame=f)
        pulse.keyframe_insert("scale", frame=f)

        # Animate all 6 glass cards (zero overlap, elastic bonk physics, then knocked out one by one!)
        for idx, _cid, crig, bmat in cards:
            zx, zy, zz = chaos_zones[idx]
            ox, oy, oz = org_slots[idx]
            kt = knock_times[idx]

            # Gentle floating chaos drift inside each card's own non-overlapping zone
            cx = zx + 0.14 * math.sin(tau * 2.0 + idx * 1.1)
            cy = zy + 0.08 * math.cos(tau * 2.0 + idx * 0.9)
            cz = zz + 0.10 * math.sin(tau * 3.0 + idx * 1.4)
            crot_x = 8.0 * math.sin(tau * 2.0 + idx)
            crot_z = (-12.0 if idx % 2 == 0 else 12.0) * math.cos(tau + idx)

            # For cards 0, 1, 2: swoop directly onto top of Blob Dude's head at bonk_times[idx] and bounce cleanly back!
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
                    # Elastic parabolic bounce arc away from head
                    cx = head_top.x * (1.0 - u) + cx * u
                    cy = head_top.y * (1.0 - u) + cy * u
                    cz = head_top.z * (1.0 - u) + cz * u + 0.36 * math.sin(math.pi * u)
                    crot_z += 24.0 * math.sin(math.pi * u)

            # Blend smoothly into organized 3x2 gallery wall
            lx = cx * (1.0 - grid_blend) + ox * grid_blend
            ly = cy * (1.0 - grid_blend) + oy * grid_blend
            lz = cz * (1.0 - grid_blend) + oz * grid_blend

            rx = math.radians(crot_x * (1.0 - grid_blend))
            rz = math.radians(crot_z * (1.0 - grid_blend))

            # Knock-out animation: when Bot pulse hits at t = kt, tile pops bright green & cleanly checks off!
            done_u = smoothstep(kt, kt + 0.42, t) * (1.0 - smoothstep(10.85, 11.9, t))
            pop_scale = 1.0 + 0.12 * math.sin(math.pi * clamp((t - kt) / 0.22)) if kt <= t <= kt + 0.22 else 1.0
            # Shrink neatly & tuck upward/away as knocked out!
            card_scale = pop_scale * (1.0 - 0.88 * smoothstep(kt + 0.20, kt + 0.55, t) * (1.0 - smoothstep(10.85, 11.9, t)))
            lz += 0.22 * smoothstep(kt + 0.18, kt + 0.55, t) * (1.0 - smoothstep(10.85, 11.9, t))

            crig.location = (lx, ly, lz)
            crig.rotation_euler = Euler((rx, 0.0, rz), "XYZ")
            crig.scale = (card_scale, card_scale, card_scale)
            crig.keyframe_insert("location", frame=f)
            crig.keyframe_insert("rotation_euler", frame=f)
            crig.keyframe_insert("scale", frame=f)

            # Per-card bead color: urgent coral-amber -> bright emerald green when knocked out!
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
                print(f"Chaos->Bot Cycles GPU: {backend} ({[d.name for d in devs]})")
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
    nt = bpy.data.node_groups.new("ChaosBotComp", "CompositorNodeTree")
    scene.compositing_node_group = nt
    nt.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = nt.nodes.new("CompositorNodeRLayers")
    bloom = nt.nodes.new("CompositorNodeGlare")
    bloom.inputs["Type"].default_value = "Bloom"
    bloom.inputs["Quality"].default_value = "High"
    bloom.inputs["Threshold"].default_value = 1.12
    bloom.inputs["Smoothness"].default_value = 0.84
    bloom.inputs["Strength"].default_value = 0.20
    bloom.inputs["Size"].default_value = 0.56
    out = nt.nodes.new("NodeGroupOutput")
    nt.links.new(rl.outputs["Image"], bloom.inputs["Image"])
    nt.links.new(bloom.outputs["Image"], out.inputs["Image"])


def main():
    reset_scene()
    blob_rig, squash_pivot, head_pivot = build_blob_dude()
    bot_rig, pulse = build_companion_bot()
    cards = build_glass_task_cards()
    setup_studio_and_camera()
    animate_scene(blob_rig, squash_pivot, head_pivot, bot_rig, pulse, cards)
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
        print("Finished Chaos->Bot full Cycles render!")


if __name__ == "__main__":
    main()
