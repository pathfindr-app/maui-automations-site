import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

# Anthropic-style warm tactile editorial 3D animation:
# A sculpted person trying to focus at work while 9 business tasks disrupt their day,
# then smoothly gliding into an organized 3x3 wall wired into one calm Central Chat hub.
argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
MODE = argv[0] if len(argv) > 0 else "full"
SAMPLES = int(argv[1]) if len(argv) > 1 else 20

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CARDS_DIR = os.path.join(ROOT, "scratch_blender", "chaos_cards")
OUT_DIR = os.path.join(ROOT, "scratch_blender", "chaos_blender_frames")
os.makedirs(OUT_DIR, exist_ok=True)

TOTAL_FRAMES = 240  # 10.0s @ 24fps seamless loop
FPS = 24
RES_X = 1280
RES_Y = 640

CARD_IDS = [
    "email", "website", "webmaster",
    "payments", "socials", "marketing",
    "taxes", "schedule", "inventory",
]


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3.0 - 2.0 * t)


def make_matte_material(name, color, roughness=0.52, metallic=0.0, coat=0.08):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.25
    return mat


def make_textured_face_mat(name, img_path, emit_strength=0.95):
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.04, 0.04, 0.05, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.28
    bsdf.inputs["Emission Strength"].default_value = emit_strength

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


def build_person_sculpt():
    """Build an iconic Anthropic-style tactile matte ceramic person at a minimalist work desk."""
    rig = bpy.data.objects.new("PersonRig", None)
    bpy.context.collection.objects.link(rig)

    mat_clay = make_matte_material("WarmBisqueClay", (0.86, 0.79, 0.69), roughness=0.48, coat=0.06)
    mat_terra = make_matte_material("AnthropicTerracotta", (0.68, 0.27, 0.16), roughness=0.50, coat=0.08)
    mat_wood = make_matte_material("WarmWalnutDesk", (0.16, 0.11, 0.08), roughness=0.45, coat=0.12)
    mat_slate = make_matte_material("CharcoalSlate", (0.08, 0.085, 0.095), roughness=0.38, metallic=0.25)

    # Minimalist craft work desk plinth
    desk = make_rounded_slab("CraftDesk", 1.45, 0.08, 0.72, bevel=0.025, mat=mat_wood)
    desk.location = (0.0, 0.0, -0.44)
    desk.parent = rig

    # Subtle open notebook/craft board on desk
    laptop_base = make_rounded_slab("DeskBook", 0.42, 0.022, 0.28, bevel=0.008, mat=mat_slate)
    laptop_base.location = (0.08, -0.06, -0.388)
    laptop_base.rotation_euler = (0, 0, math.radians(-8))
    laptop_base.parent = rig

    # Sculpted Person Torso (matte terracotta tunic)
    torso_pivot = bpy.data.objects.new("TorsoPivot", None)
    bpy.context.collection.objects.link(torso_pivot)
    torso_pivot.location = (0.0, 0.12, -0.40)
    torso_pivot.parent = rig

    bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=20, radius=1.0, location=(0.0, 0.0, 0.26))
    torso = bpy.context.active_object
    torso.name = "PersonTorso"
    torso.scale = (0.31, 0.21, 0.36)
    bpy.ops.object.transform_apply(scale=True)
    torso.data.polygons.foreach_set("use_smooth", [True] * len(torso.data.polygons))
    torso.data.materials.append(mat_terra)
    torso.parent = torso_pivot

    # Sculpted Ceramic Head (warm bisque clay)
    head_pivot = bpy.data.objects.new("HeadPivot", None)
    bpy.context.collection.objects.link(head_pivot)
    head_pivot.location = (0.0, 0.0, 0.68)
    head_pivot.parent = torso_pivot

    bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=24, radius=0.21, location=(0.0, 0.0, 0.14))
    head = bpy.context.active_object
    head.name = "PersonHead"
    head.scale = (0.96, 0.94, 1.06)
    bpy.ops.object.transform_apply(scale=True)
    head.data.polygons.foreach_set("use_smooth", [True] * len(head.data.polygons))
    head.data.materials.append(mat_clay)
    head.parent = head_pivot

    return rig, torso_pivot, head_pivot


def build_task_cards():
    mat_body = make_matte_material("CardBody", (0.055, 0.055, 0.062), roughness=0.34, metallic=0.25, coat=0.14)

    # Shared animated emissive alert bead material (frantic warm coral-amber -> calm sage-emerald)
    mat_bead = bpy.data.materials.new("StatusBeadMat")
    bsdf = mat_bead.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.02, 0.02, 0.02, 1.0)
    bsdf.inputs["Emission Color"].default_value = (0.95, 0.36, 0.20, 1.0)
    bsdf.inputs["Emission Strength"].default_value = 4.2

    cards = []
    for idx, cid in enumerate(CARD_IDS):
        card_rig = bpy.data.objects.new(f"Card_{cid}", None)
        bpy.context.collection.objects.link(card_rig)

        slab = make_rounded_slab(f"CardSlab_{cid}", 0.82, 0.34, 0.042, bevel=0.015, mat=mat_body)
        slab.parent = card_rig

        face_mat = make_textured_face_mat(f"Face_{cid}", os.path.join(CARDS_DIR, f"{cid}.png"), emit_strength=0.92)
        face = make_uv_plane(f"CardFace_{cid}", 0.78, 0.31, -0.0225, face_mat)
        face.parent = card_rig

        # Tactile 3D status notification bead on upper-right corner
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.032, location=(0.39, -0.024, 0.15))
        bead = bpy.context.active_object
        bead.name = f"Bead_{cid}"
        bead.data.polygons.foreach_set("use_smooth", [True] * len(bead.data.polygons))
        bead.data.materials.append(mat_bead)
        bead.parent = card_rig

        cards.append((idx, cid, card_rig))

    return cards, mat_bead


def build_central_hub():
    hub_rig = bpy.data.objects.new("CentralHubRig", None)
    bpy.context.collection.objects.link(hub_rig)

    mat_brass = make_matte_material("WarmBrassFrame", (0.45, 0.34, 0.20), roughness=0.28, metallic=0.85, coat=0.2)
    slab = make_rounded_slab("HubSlab", 2.55, 0.54, 0.09, bevel=0.028, mat=mat_brass)
    slab.parent = hub_rig

    face_mat = make_textured_face_mat("HubFaceMat", os.path.join(CARDS_DIR, "central_hub.png"), emit_strength=1.15)
    face = make_uv_plane("HubFace", 2.46, 0.48, -0.047, face_mat)
    face.parent = hub_rig

    return hub_rig


def setup_studio_and_camera():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("AnthropicObsidian")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.0024, 0.0024, 0.0030, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    # Subtle matte dark studio floor catching warm bounce
    mat_floor = make_matte_material("DarkFloor", (0.004, 0.004, 0.005), roughness=0.38, metallic=0.04, coat=0.0)
    bpy.ops.mesh.primitive_plane_add(size=18.0, location=(0.0, 0.0, -0.50))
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

    # Warm tactile editorial key + subtle cool-slate rim
    add_area("WarmEditorialKey", (-2.6, -2.8, 2.6), (-0.2, 0.0, 0.2), 180.0, (1.0, 0.89, 0.76), 2.2, 1.8)
    add_area("SoftRightRim", (3.2, 0.6, 1.8), (0.4, 0.0, 0.3), 120.0, (0.76, 0.88, 1.0), 1.6, 2.2)
    add_area("TopSculpt", (0.2, -1.2, 3.8), (0.0, 0.0, 0.1), 70.0, (0.98, 0.94, 0.88), 2.8, 1.4)

    cam_data = bpy.data.cameras.new("StageCam")
    cam_data.lens = 52.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 7.1
    cam_data.dof.aperture_fstop = 4.5
    cam = bpy.data.objects.new("StageCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -7.15, 0.36)
    cam.rotation_euler = (Vector((0.0, 0.0, 0.32)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam
    return cam


def animate_scene(person_rig, torso_pivot, head_pivot, cards, mat_bead, hub_rig):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    # Chaotic disrupting orbits around the person (left-center)
    chaos_params = [
        (-1.65, -0.55, 0.95, 14, -18, 1.0, 0.0),
        (-0.55, -0.75, 1.25, -10, 12, 1.2, 0.8),
        (0.55, -0.60, 1.02, 12, 20, 0.9, 1.6),
        (-1.85, -0.25, 0.32, -14, -22, 1.1, 2.4),
        (0.62, -0.82, 0.48, 16, 15, 1.3, 3.1),
        (-0.72, -0.95, 0.65, -12, -10, 1.0, 3.9),
        (-1.52, -0.45, -0.15, 9, -15, 0.8, 4.7),
        (0.28, -0.70, 0.02, -15, 18, 1.1, 5.4),
        (1.25, -0.40, 0.72, 11, -14, 0.9, 6.0),
    ]

    bead_bsdf = mat_bead.node_tree.nodes["Principled BSDF"]

    for f in range(1, TOTAL_FRAMES + 1):
        t = ((f - 1) / TOTAL_FRAMES) * 10.0  # [0, 10.0) seconds
        tau = 2.0 * math.pi * ((f - 1) / TOTAL_FRAMES)

        # Order blend: 0 during chaos (0..3.6s), smoothly glides to 1 (3.6..5.6s), holds calm (5.6..8.7s), returns smoothly (8.7..10.0s)
        order_in = smoothstep(3.5, 5.5, t)
        order_out = 1.0 - smoothstep(8.7, 9.95, t)
        order = order_in * order_out
        chaos = 1.0 - order

        # Person moves slightly left when organized wall appears on right, calm vs disrupted posture
        px = -0.35 - 1.20 * order
        person_rig.location = (px, 0.10, 0.0)
        person_rig.keyframe_insert("location", frame=f)

        # During chaos: overwhelmed head turns / gentle wobble; during order: calm steady craft focus
        head_yaw = chaos * (18.0 * math.sin(2.0 * tau) + 10.0 * math.cos(3.0 * tau)) + order * 12.0
        head_pitch = chaos * (7.0 * math.sin(3.0 * tau)) - order * 6.0
        head_pivot.rotation_euler = Euler((math.radians(head_pitch), 0.0, math.radians(head_yaw)), "XYZ")
        head_pivot.keyframe_insert("rotation_euler", frame=f)

        torso_lean = chaos * (4.0 * math.sin(2.0 * tau)) + order * 2.5
        torso_pivot.rotation_euler = Euler((math.radians(torso_lean), 0.0, 0.0), "XYZ")
        torso_pivot.keyframe_insert("rotation_euler", frame=f)

        # Animate bead color: urgent warm coral-amber -> calm emerald-sage
        r = 0.96 * chaos + 0.18 * order
        g = 0.34 * chaos + 0.86 * order
        b = 0.18 * chaos + 0.56 * order
        bead_bsdf.inputs["Emission Color"].default_value = (r, g, b, 1.0)
        bead_bsdf.inputs["Emission Color"].keyframe_insert("default_value", frame=f)
        bead_bsdf.inputs["Emission Strength"].default_value = 4.6 * chaos + 2.8 * order
        bead_bsdf.inputs["Emission Strength"].keyframe_insert("default_value", frame=f)

        # Central Hub rises smoothly underneath the organized 3x3 wall
        hub_z = -1.25 * chaos + (-0.18) * order
        hub_y = 0.65 * chaos + (-0.18) * order
        hub_scale = 0.25 * chaos + 1.0 * order
        hub_rig.location = (0.72, hub_y, hub_z)
        hub_rig.scale = (hub_scale, hub_scale, hub_scale)
        hub_rig.keyframe_insert("location", frame=f)
        hub_rig.keyframe_insert("scale", frame=f)

        # Animate each of the 9 task cards from disrupting chaos -> crisp 3x3 organized shelf
        for idx, _cid, crig in cards:
            row = idx // 3
            col = idx % 3
            cx0, cy0, cz0, rx0, rz0, spd, ph = chaos_params[idx]

            # Jostling chaotic position right around the person
            cx = cx0 + 0.16 * math.sin(tau * 2.0 + ph)
            cy = cy0 + 0.14 * math.cos(tau * 2.0 + ph * 1.3)
            cz = cz0 + 0.12 * math.sin(tau * 3.0 + ph)

            # Organized 3x3 architectural shelf above Central Chat Hub
            ox = 0.72 + (col - 1) * 0.90
            oy = 0.08
            oz = 1.06 - row * 0.41

            # Staggered magnetic glide per card
            stagger = (idx / 9.0) * 0.55
            o_card = smoothstep(3.4 + stagger, 5.15 + stagger, t) * (1.0 - smoothstep(8.7, 9.95, t))
            c_card = 1.0 - o_card

            lx = cx * c_card + ox * o_card
            ly = cy * c_card + oy * o_card
            lz = cz * c_card + oz * o_card + 0.015 * o_card * math.sin(tau + idx * 0.5)

            rx = math.radians(rx0 * c_card)
            ry = math.radians((8.0 * math.sin(tau * 2.0 + ph)) * c_card)
            rz = math.radians(rz0 * c_card)

            crig.location = (lx, ly, lz)
            crig.rotation_euler = Euler((rx, ry, rz), "XYZ")
            crig.keyframe_insert("location", frame=f)
            crig.keyframe_insert("rotation_euler", frame=f)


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
                print(f"Chaos->Order Cycles GPU: {backend} ({[d.name for d in devs]})")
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
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass

    # Subtle editorial bloom
    nt = bpy.data.node_groups.new("ChaosComp", "CompositorNodeTree")
    scene.compositing_node_group = nt
    nt.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = nt.nodes.new("CompositorNodeRLayers")
    bloom = nt.nodes.new("CompositorNodeGlare")
    bloom.inputs["Type"].default_value = "Bloom"
    bloom.inputs["Quality"].default_value = "High"
    bloom.inputs["Threshold"].default_value = 1.15
    bloom.inputs["Smoothness"].default_value = 0.85
    bloom.inputs["Strength"].default_value = 0.18
    bloom.inputs["Size"].default_value = 0.55
    out = nt.nodes.new("NodeGroupOutput")
    nt.links.new(rl.outputs["Image"], bloom.inputs["Image"])
    nt.links.new(bloom.outputs["Image"], out.inputs["Image"])


def main():
    reset_scene()
    person_rig, torso_pivot, head_pivot = build_person_sculpt()
    cards, mat_bead = build_task_cards()
    hub_rig = build_central_hub()
    setup_studio_and_camera()
    animate_scene(person_rig, torso_pivot, head_pivot, cards, mat_bead, hub_rig)
    setup_cycles()

    scene = bpy.context.scene
    if MODE == "preview":
        for f in (45, 165):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(OUT_DIR, f"preview_{f:04d}.png")
            bpy.ops.render.render(write_still=True)
            print(f"Rendered Chaos->Order preview frame {f}")
    else:
        scene.render.filepath = os.path.join(OUT_DIR, "frame_")
        bpy.ops.render.render(animation=True)
        print("Finished Chaos->Order full Cycles render!")


if __name__ == "__main__":
    main()
