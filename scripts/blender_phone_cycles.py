import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

# CLI args after "--":
#   mode: "preview" (2 benchmark frames) | "full" (all 240 frames)
#   samples: int (default 32)
argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
MODE = argv[0] if len(argv) > 0 else "preview"
SAMPLES = int(argv[1]) if len(argv) > 1 else 32

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SCREEN_DIR = os.environ.get("SCREEN_DIR", os.path.join(ROOT, "scratch_blender", "screen_frames_v2"))
OUT_DIR = os.environ.get("OUT_DIR", os.path.join(ROOT, "scratch_blender", "cycles_frames"))
os.makedirs(OUT_DIR, exist_ok=True)

TOTAL_FRAMES = 240
FPS = 24
RES_X = 1080
RES_Y = 1350


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_rounded_rect_points(w, h, r, segs=24):
    hw = w * 0.5
    hh = h * 0.5
    r = min(r, hw * 0.99, hh * 0.99)
    corners = [
        (hw - r, hh - r, 0.0, math.pi * 0.5),
        (-hw + r, hh - r, math.pi * 0.5, math.pi),
        (-hw + r, -hh + r, math.pi, math.pi * 1.5),
        (hw - r, -hh + r, math.pi * 1.5, math.pi * 2.0),
    ]
    pts = []
    for cx, cz, a0, a1 in corners:
        for i in range(segs):  # avoid duplicate corner start/end vertex
            a = a0 + (a1 - a0) * (i / segs)
            pts.append((cx + math.cos(a) * r, cz + math.sin(a) * r))
    return pts


def create_extruded_rounded_box(name, w, h, depth, radius, bevel_width=0.0, bevel_segs=5, segs=24):
    pts = make_rounded_rect_points(w, h, radius, segs=segs)
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    hy = depth * 0.5

    front_verts = [bm.verts.new((x, -hy, z)) for (x, z) in pts]
    back_verts = [bm.verts.new((x, hy, z)) for (x, z) in pts]

    bm.faces.new(front_verts)
    bm.faces.new(list(reversed(back_verts)))

    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([front_verts[i], back_verts[i], back_verts[j], front_verts[j]])

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    if bevel_width > 0:
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel_width
        bev.segments = bevel_segs
        bev.limit_method = "ANGLE"
        bev.angle_limit = math.radians(30)
        bev.use_clamp_overlap = True

    wn = obj.modifiers.new("WeightedNormal", "WEIGHTED_NORMAL")
    wn.keep_sharp = True

    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    mesh.update()
    return obj


def create_uv_rounded_plane(name, w, h, radius, y_offset, segs=24):
    pts = make_rounded_rect_points(w, h, radius, segs=segs)
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()

    center = bm.verts.new((0.0, y_offset, 0.0))
    ring = [bm.verts.new((x, y_offset, z)) for (x, z) in pts]
    n = len(ring)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([center, ring[i], ring[j]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for f in bm.faces:
        if f.normal.y > 0:
            f.normal_flip()

    uv_layer = bm.loops.layers.uv.new("UVMap")
    for f in bm.faces:
        for loop in f.loops:
            co = loop.vert.co
            u = (co.x / w) + 0.5
            v = (co.z / h) + 0.5
            loop[uv_layer].uv = (u, v)

    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    mesh.update()
    return obj


def create_materials():
    mats = {}

    # 1. Satin Space-Black CNC Titanium (quiet, dark, sculptural — zero blown-out white edges)
    mat_ti = bpy.data.materials.new("SpaceBlackTitanium")
    bsdf = mat_ti.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.075, 0.076, 0.080, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.94
    bsdf.inputs["Roughness"].default_value = 0.28
    if "Anisotropic" in bsdf.inputs:
        bsdf.inputs["Anisotropic"].default_value = 0.45
    mats["titanium"] = mat_ti

    # 2. Machined Side Buttons
    mat_btn = bpy.data.materials.new("TitaniumButtons")
    bsdf = mat_btn.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.11, 0.112, 0.118, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.96
    bsdf.inputs["Roughness"].default_value = 0.22
    mats["buttons"] = mat_btn

    # 3. True Jet-Black Ceramic Bezel & Dynamic Island
    mat_bezel = bpy.data.materials.new("CeramicBezel")
    bsdf = mat_bezel.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.001, 0.001, 0.0015, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Roughness"].default_value = 0.04
    bsdf.inputs["Specular IOR Level"].default_value = 0.35
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.8
        bsdf.inputs["Coat Roughness"].default_value = 0.015
    mats["bezel"] = mat_bezel

    # 4. Subtle Dark Optical Camera Lens
    mat_lens = bpy.data.materials.new("FrontLens")
    bsdf = mat_lens.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.006, 0.012, 0.025, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.2
    bsdf.inputs["Roughness"].default_value = 0.02
    mats["lens"] = mat_lens

    # 5. Crisp 3x Retina Emissive OLED Screen under anti-reflective sapphire coat
    mat_oled = bpy.data.materials.new("TelegramOLED")
    nt = mat_oled.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.0, 0.0, 0.0, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.02
    bsdf.inputs["Specular IOR Level"].default_value = 0.14
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.38
        bsdf.inputs["Coat Roughness"].default_value = 0.018
        bsdf.inputs["Coat IOR"].default_value = 1.48
    bsdf.inputs["Emission Strength"].default_value = 1.22

    tex = nt.nodes.new("ShaderNodeTexImage")
    first_frame = os.path.join(SCREEN_DIR, "frame_0001.png")
    img = bpy.data.images.load(first_frame)
    img.source = "SEQUENCE"
    img.colorspace_settings.name = "sRGB"
    tex.image = img
    tex.image_user.frame_duration = TOTAL_FRAMES
    tex.image_user.frame_start = 1
    tex.image_user.frame_offset = 0
    tex.image_user.use_auto_refresh = True
    tex.image_user.use_cyclic = True
    tex.extension = "EXTEND"
    tex.interpolation = "Cubic"

    nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["oled"] = mat_oled

    return mats


def build_phone(mats):
    rig = bpy.data.objects.new("PhoneRig", None)
    bpy.context.collection.objects.link(rig)

    W = 0.0725
    H = 0.1505
    D = 0.0085
    R = 0.0118

    # Titanium Chassis
    chassis = create_extruded_rounded_box(
        "TitaniumChassis", W, H, D, R, bevel_width=0.00095, bevel_segs=6, segs=24
    )
    chassis.data.materials.append(mats["titanium"])
    chassis.parent = rig

    # Front Ceramic Bezel (clean clearance, zero z-fighting)
    bezel = create_extruded_rounded_box(
        "FrontBezel", W - 0.0030, H - 0.0030, 0.00045, R - 0.0015, bevel_width=0.00015, bevel_segs=3, segs=24
    )
    bezel.location = (0.0, -(D * 0.5) - 0.00028, 0.0)
    bezel.data.materials.append(mats["bezel"])
    bezel.parent = rig

    # Exact 390:844 OLED Screen
    oled_w = 0.0650
    oled_h = oled_w * (844.0 / 390.0)
    oled_r = 0.0086
    oled_y = -(D * 0.5) - 0.00058
    oled = create_uv_rounded_plane("OLEDScreen", oled_w, oled_h, oled_r, oled_y, segs=24)
    oled.data.materials.append(mats["oled"])
    oled.parent = rig

    # Physical Dynamic Island
    island = create_extruded_rounded_box(
        "DynamicIsland", 0.0182, 0.0051, 0.00022, 0.0025, bevel_width=0.00008, bevel_segs=2, segs=16
    )
    island.location = (0.0, oled_y - 0.00012, (oled_h * 0.5) - 0.0044)
    island.data.materials.append(mats["bezel"])
    island.parent = rig

    bpy.ops.mesh.primitive_cylinder_add(
        vertices=24,
        radius=0.00105,
        depth=0.00024,
        location=(0.0050, oled_y - 0.00018, (oled_h * 0.5) - 0.0044),
        rotation=(math.pi * 0.5, 0, 0),
    )
    lens = bpy.context.active_object
    lens.name = "FrontCameraLens"
    lens.data.materials.append(mats["lens"])
    lens.parent = rig

    # Machined Side Buttons
    buttons = [
        ("ActionBtn", -(W * 0.5) - 0.00032, 0.0, 0.044, 0.0011, 0.0070, 0.0024),
        ("VolUpBtn", -(W * 0.5) - 0.00032, 0.0, 0.028, 0.0011, 0.0132, 0.0024),
        ("VolDownBtn", -(W * 0.5) - 0.00032, 0.0, 0.011, 0.0011, 0.0132, 0.0024),
        ("PowerBtn", (W * 0.5) + 0.00032, 0.0, 0.022, 0.0011, 0.0190, 0.0024),
    ]
    for bname, bx, by, bz, bw, bh, bd in buttons:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(bx, by, bz))
        b = bpy.context.active_object
        b.name = bname
        b.scale = (bw, bd, bh)
        bpy.ops.object.transform_apply(scale=True)
        bev = b.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.00038
        bev.segments = 3
        b.data.materials.append(mats["buttons"])
        b.parent = rig

    return rig


def build_quiet_studio_lights():
    scene = bpy.context.scene

    # Pure deep obsidian world matching webpage #09090B seamlessly (linear ~0.00243)
    world = bpy.data.worlds.new("ObsidianStudio")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.0024, 0.0024, 0.0030, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    def add_softbox(name, loc, target, energy, color, sx, sy, spread_deg=85):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.color = color
        ldata.shape = "RECTANGLE"
        ldata.size = sx
        ldata.size_y = sy
        if hasattr(ldata, "spread"):
            ldata.spread = math.radians(spread_deg)
        lobj = bpy.data.objects.new(name, ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = Vector(loc)
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        return lobj

    # Quiet, large, diffused 3-point Apple hardware lighting — zero harsh glare or gimmick blobs
    add_softbox("LeftSculptSoftbox", (-0.32, -0.05, 0.14), (0.0, 0.0, 0.0), 16.0, (1.0, 0.94, 0.86), 0.18, 0.48, 80)
    add_softbox("RightCoolEdge", (0.34, 0.08, 0.02), (0.0, 0.0, 0.0), 12.0, (0.84, 0.91, 1.0), 0.14, 0.44, 75)
    add_softbox("TopCrownSoftbox", (0.0, -0.08, 0.34), (0.0, 0.0, 0.05), 8.0, (0.98, 0.97, 0.95), 0.32, 0.12, 85)
    # Very restrained front glass reflection card (barely-there diagonal luxury sheen)
    add_softbox("GlassSheenCard", (0.28, -0.45, 0.24), (0.0, 0.0, 0.02), 2.2, (1.0, 0.98, 0.96), 0.09, 0.32, 60)


def setup_camera_and_calm_motion(phone_rig):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    # Focus locked precisely on the OLED glass center
    focus = bpy.data.objects.new("DoFFocus", None)
    bpy.context.collection.objects.link(focus)
    focus.location = (0.0, -0.005, 0.0)
    focus.parent = phone_rig

    cam_data = bpy.data.cameras.new("CinemaCamera")
    cam_data.lens = 95.0
    cam_data.sensor_width = 36.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_object = focus
    cam_data.dof.aperture_fstop = 2.8  # tack-sharp UI with subtle cinema edge falloff
    cam_data.dof.aperture_blades = 9

    cam = bpy.data.objects.new("CinemaCamera", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -0.50, 0.0)
    cam.rotation_euler = (Vector((0.0, 0.0, 0.0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    # Ultra-calm, stately, slow luxury breathing motion (effortless reading, zero seasickness!)
    for f in range(1, TOTAL_FRAMES + 1):
        u = (f - 1) / TOTAL_FRAMES
        tau = 2.0 * math.pi * u

        z_float = 0.0014 * math.sin(tau)
        yaw_deg = -6.8 + 2.4 * math.sin(tau)
        pitch_deg = 1.8 + 0.7 * math.cos(tau)
        roll_deg = -0.5 + 0.3 * math.sin(tau)

        phone_rig.location = (0.0, 0.0, z_float)
        phone_rig.rotation_euler = Euler(
            (math.radians(pitch_deg), math.radians(roll_deg), math.radians(yaw_deg)),
            "XYZ",
        )
        phone_rig.keyframe_insert(data_path="location", frame=f)
        phone_rig.keyframe_insert(data_path="rotation_euler", frame=f)


def setup_cycles_and_compositor():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.render.resolution_x = RES_X
    scene.render.resolution_y = RES_Y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.use_persistent_data = True

    # Auto-select best available GPU backend (OPTIX / CUDA for Colab, METAL for Apple Silicon)
    prefs = bpy.context.preferences.addons["cycles"].preferences
    device_set = False
    for backend in ("OPTIX", "CUDA", "METAL"):
        try:
            prefs.compute_device_type = backend
            prefs.refresh_devices()
            gpu_devs = [d for d in prefs.devices if d.type == backend]
            if gpu_devs:
                for d in prefs.devices:
                    d.use = (d.type == backend)
                scene.cycles.device = "GPU"
                print(f"Using Cycles GPU backend: {backend} ({[d.name for d in gpu_devs]})")
                device_set = True
                break
        except Exception:
            continue
    if not device_set:
        scene.cycles.device = "CPU"
        print("Falling back to Cycles CPU")

    scene.cycles.samples = SAMPLES
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.025
    scene.cycles.use_denoising = True
    scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    if device_set and prefs.compute_device_type == "OPTIX":
        try:
            scene.cycles.denoiser = "OPTIX"
        except Exception:
            pass
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 1
    scene.cycles.glossy_bounces = 2
    scene.cycles.transmission_bounces = 2
    scene.cycles.transparent_max_bounces = 2
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False

    # AgX Film Color Management
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Punchy"
    except Exception:
        try:
            scene.view_settings.look = "AgX - Medium High Contrast"
        except Exception:
            pass
    scene.view_settings.exposure = 0.0

    # Subtle, disciplined Compositor Bloom (only real specular highlights — zero washed haze)
    nt = bpy.data.node_groups.new("QuietCinemaComp", "CompositorNodeTree")
    scene.compositing_node_group = nt
    nt.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")

    rl = nt.nodes.new("CompositorNodeRLayers")
    bloom = nt.nodes.new("CompositorNodeGlare")
    bloom.inputs["Type"].default_value = "Bloom"
    bloom.inputs["Quality"].default_value = "High"
    bloom.inputs["Threshold"].default_value = 1.18
    bloom.inputs["Smoothness"].default_value = 0.85
    bloom.inputs["Strength"].default_value = 0.16
    bloom.inputs["Size"].default_value = 0.55

    out = nt.nodes.new("NodeGroupOutput")
    nt.links.new(rl.outputs["Image"], bloom.inputs["Image"])
    nt.links.new(bloom.outputs["Image"], out.inputs["Image"])


def main():
    reset_scene()
    mats = create_materials()
    rig = build_phone(mats)
    build_quiet_studio_lights()
    setup_camera_and_calm_motion(rig)
    setup_cycles_and_compositor()

    scene = bpy.context.scene
    if MODE == "preview":
        for f in (60, 145):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(OUT_DIR, f"preview_{f:04d}.png")
            bpy.ops.render.render(write_still=True)
            print(f"Rendered Cycles preview frame {f}")
    else:
        scene.render.filepath = os.path.join(OUT_DIR, "frame_")
        bpy.ops.render.render(animation=True)
        print("Finished full Cycles render!")


if __name__ == "__main__":
    main()
