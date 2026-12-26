#!/usr/bin/env python3
"""黑粉科技 · 独立可运行 Blender 360° 实体 + 无毛刺青蓝线框验尸脚本（支持任意 FLiTo / Tripo / Meshy .glb）

用法示例（macOS / Linux / Windows 通用，零硬编码路径）：
  blender --background --python blender_360_autopsy_standalone.py -- \
    --glb ./your_model.glb --out-dir ./autopsy_out --name demo_model

附加 --render-video 可输出 60fps 序列帧（配合 ffmpeg 合成 1080p60 360° 转台视频）。
"""
import argparse
import json
import math
import os
import sys

try:
    import bpy
    import bmesh
    from mathutils import Vector
except ImportError:
    print("请在 Blender 内执行本脚本：blender --background --python blender_360_autopsy_standalone.py -- --glb <model.glb>")
    sys.exit(0 if "--help" in sys.argv or "-h" in sys.argv else 1)


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    ap = argparse.ArgumentParser(description="GLB 四视角 + 无毛刺线框拓扑验尸工具")
    ap.add_argument("--glb", required=True, help="待检 .glb 模型路径")
    ap.add_argument("--out-dir", default="./autopsy_out", help="输出目录")
    ap.add_argument("--name", default="model", help="输出文件名前缀")
    ap.add_argument("--flito-align", action="store_true", default=True, help="启用 FLiTo OpenCV->Blender 正立坐标对齐")
    ap.add_argument("--no-flito-align", dest="flito_align", action="store_false")
    ap.add_argument("--frames", type=int, default=360, help="旋转视频总帧数（默认 360 帧 = 6 秒 @ 60fps）")
    ap.add_argument("--render-video", action="store_true", help="同步渲染 360° 旋转序列帧")
    return ap.parse_args(argv)


def main():
    args = parse_args()
    os.makedirs(args.out_dir, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "CYCLES"):
        try:
            scene.render.engine = eng
            break
        except Exception:
            pass
    scene.render.resolution_x, scene.render.resolution_y, scene.render.fps = 1920, 1080, 60
    scene.render.image_settings.file_format = "PNG"
    try:
        scene.eevee.taa_render_samples = 16
    except Exception:
        pass

    world = bpy.data.worlds.new("DarkStudio")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.015, 0.025, 0.048, 1.0)
        bg.inputs[1].default_value = 0.85

    bpy.ops.import_scene.gltf(filepath=os.path.abspath(args.glb))
    imported = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not imported:
        raise RuntimeError(f"未在 {args.glb} 中找到网格对象")

    total_verts = total_faces = total_tris = non_manifold = 0
    min_co, max_co = Vector((1e9, 1e9, 1e9)), Vector((-1e9, -1e9, -1e9))
    for obj in imported:
        me = obj.data
        total_verts += len(me.vertices)
        total_faces += len(me.polygons)
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        total_tris += len(bm.faces)
        non_manifold += sum(1 for e in bm.edges if not e.is_manifold)
        bm.free()
        for v in me.vertices:
            w = obj.matrix_world @ v.co
            min_co.x, min_co.y, min_co.z = min(min_co.x, w.x), min(min_co.y, w.y), min(min_co.z, w.z)
            max_co.x, max_co.y, max_co.z = max(max_co.x, w.x), max(max_co.y, w.y), max(max_co.z, w.z)
        if me.color_attributes and not me.materials:
            mat = bpy.data.materials.new("VertexColorMat")
            mat.use_nodes = True
            nt = mat.node_tree
            vc = nt.nodes.new("ShaderNodeVertexColor")
            vc.layer_name = me.color_attributes[0].name
            bsdf = nt.nodes.get("Principled BSDF")
            nt.links.new(vc.outputs["Color"], bsdf.inputs["Base Color"])
            bsdf.inputs["Roughness"].default_value = 0.58
            me.materials.append(mat)

    size = max_co - min_co
    center = (min_co + max_co) * 0.5
    scale_f = 1.65 / max(size.x, size.y, size.z, 1e-4)

    pivot = bpy.data.objects.new("TurntablePivot", None)
    scene.collection.objects.link(pivot)
    align = bpy.data.objects.new("AlignNode", None)
    scene.collection.objects.link(align)
    align.parent = pivot
    if args.flito_align:
        align.rotation_mode = "XYZ"
        align.rotation_euler = (math.radians(-90.0), 0.0, math.radians(-90.0))
    for obj in imported:
        obj.parent = align
        obj.location = (obj.location - center) * scale_f
        obj.scale = obj.scale * scale_f

    def add_light(name, loc, rot_deg, energy, col, sz=3.0):
        ld = bpy.data.lights.new(name=name, type="AREA")
        ld.energy, ld.color, ld.size = energy, col, sz
        lo = bpy.data.objects.new(name=name, object_data=ld)
        scene.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = tuple(math.radians(a) for a in rot_deg)

    add_light("Key", (3.2, -3.5, 3.0), (55, 0, 42), 260, (1.0, 0.98, 0.95), 3.0)
    add_light("Fill", (-3.5, -2.2, 1.8), (68, 0, -56), 130, (0.72, 0.88, 1.0), 4.0)
    add_light("Rim", (0.0, 3.8, 2.5), (120, 0, 0), 210, (0.28, 0.76, 1.0), 3.5)

    cam_d = bpy.data.cameras.new("Cam")
    cam_d.lens = 52
    cam = bpy.data.objects.new("Cam", cam_d)
    scene.collection.objects.link(cam)
    cam.location = (0.0, -4.45, 0.72)
    cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    metrics = {
        "name": args.name, "vertices": total_verts, "faces": total_faces,
        "triangles": total_tris, "non_manifold_edges": non_manifold,
        "glb_mb": round(os.path.getsize(args.glb) / 1e6, 2),
    }
    with open(os.path.join(args.out_dir, f"{args.name}_metrics.json"), "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2, ensure_ascii=False)
    print("AUTOPSY_METRICS:", json.dumps(metrics, ensure_ascii=False))

    for lbl, deg in (("front_0deg", 0), ("side_65deg", 65), ("back_180deg", 180)):
        pivot.rotation_euler = (0.0, 0.0, math.radians(deg))
        scene.render.filepath = os.path.join(args.out_dir, f"{args.name}_{lbl}.png")
        bpy.ops.render.render(write_still=True)

    # 无毛刺线框（关键：关闭 use_even_offset 防止非流形锐角产生斜接飞线！）
    wire_mat = bpy.data.materials.new("WireCyan")
    wire_mat.use_nodes = True
    nt = wire_mat.node_tree
    nt.nodes.clear()
    out_n, em = nt.nodes.new("ShaderNodeOutputMaterial"), nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.22, 0.74, 0.98, 1.0)
    em.inputs["Strength"].default_value = 1.6
    nt.links.new(em.outputs["Emission"], out_n.inputs["Surface"])

    dark_clay = bpy.data.materials.new("DarkClay")
    dark_clay.use_nodes = True
    dark_clay.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (0.04, 0.07, 0.13, 1.0)

    orig_mats, wire_copies = {}, []
    for obj in imported:
        orig_mats[obj.name] = list(obj.data.materials)
        wc = obj.copy()
        wc.data = obj.data.copy()
        scene.collection.objects.link(wc)
        wc.parent = align
        if total_tris > 120000:
            dec = wc.modifiers.new("Dec", "DECIMATE")
            dec.ratio = min(1.0, 22000.0 / max(total_tris, 1))
            bpy.context.view_layer.objects.active = wc
            bpy.ops.object.modifier_apply(modifier=dec.name)
        wf = wc.modifiers.new("Wire", "WIREFRAME")
        wf.thickness = 0.0022
        wf.use_even_offset = False
        wf.use_relative_offset = False
        wf.use_boundary = True
        wf.use_replace = True
        wc.data.materials.clear()
        wc.data.materials.append(wire_mat)
        wire_copies.append(wc)
        obj.data.materials.clear()
        obj.data.materials.append(dark_clay)

    pivot.rotation_euler = (0.0, 0.0, math.radians(32))
    scene.render.filepath = os.path.join(args.out_dir, f"{args.name}_wireframe_32deg.png")
    bpy.ops.render.render(write_still=True)

    if args.render_video:
        for obj in imported:
            obj.data.materials.clear()
            for m in orig_mats[obj.name]:
                obj.data.materials.append(m)
        for wc in wire_copies:
            wc.hide_render = True
        fdir = os.path.join(args.out_dir, f"{args.name}_frames")
        os.makedirs(fdir, exist_ok=True)
        for i in range(args.frames):
            u = i / float(args.frames)
            pivot.rotation_euler = (0.0, 0.0, u * 2.0 * math.pi)
            if u >= 0.65:
                for wc in wire_copies:
                    wc.hide_render = False
                for obj in imported:
                    obj.data.materials.clear()
                    obj.data.materials.append(dark_clay)
            scene.render.filepath = os.path.join(fdir, f"frame_{i:04d}.png")
            bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
