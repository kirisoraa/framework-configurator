import FreeCAD, Import, MeshPart, time
d=FreeCAD.newDocument("x"); Import.insert("Framework_Laptop_13_CAD.stp","x")
for lin,ang in((0.1,0.35),(0.2,0.6)):
    t=time.time(); g={}; v=0
    for o in d.Objects:
        if o.TypeId!='Part::Feature' or o.Shape.isNull(): continue
        m=MeshPart.meshFromShape(Shape=o.Shape,LinearDeflection=lin,AngularDeflection=ang,Relative=False)
        k='KEYS' if 'KEYBOARD' in o.Label else o.Label
        g[k]=g.get(k,0)+m.CountFacets; v+=m.CountPoints
    print("RES",lin,ang,"total tris",sum(g.values()),"verts",v,"sec",round(time.time()-t,1),sorted(g.items(),key=lambda x:-x[1])[:6])
