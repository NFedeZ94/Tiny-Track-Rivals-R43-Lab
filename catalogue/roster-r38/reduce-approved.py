"""Blender-only, offline. Keep originals untouched and retain material slots and transforms."""
import bpy,sys,pathlib
src=pathlib.Path(sys.argv[-2]); dst=pathlib.Path(sys.argv[-1])
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(src))
for ob in list(bpy.context.scene.objects):
 if ob.type!='MESH':continue
 bpy.context.view_layer.objects.active=ob
 ob.select_set(True)
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=0.00001);bpy.ops.object.mode_set(mode='OBJECT')
 if len(ob.data.polygons)>250:
  mod=ob.modifiers.new('Staging geometry reduction','DECIMATE');mod.ratio=.30;mod.use_collapse_triangulate=True
  bpy.ops.object.modifier_apply(modifier=mod.name)
 ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=str(dst),export_format='GLB',export_normals=True,export_yup=True)
