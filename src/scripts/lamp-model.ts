import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function buildLamp() {
  const lamp = new T.Group();
  const grainSize = 64;
  const grainPixels = new Uint8Array(grainSize * grainSize * 4);
  let seed = 1729;
  for (let pixel = 0; pixel < grainPixels.length; pixel += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const gray = 208 + (seed >>> 27);
    grainPixels.set([gray, gray, gray, 255], pixel);
  }
  const grain = new T.DataTexture(grainPixels, grainSize, grainSize);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.repeat.set(5, 5);
  grain.generateMipmaps = true;
  grain.minFilter = T.LinearMipmapLinearFilter;
  grain.magFilter = T.LinearFilter;
  grain.needsUpdate = true;
  const body = new T.MeshStandardMaterial({
    metalness: .61, roughness: .56, roughnessMap: grain, bumpMap: grain, bumpScale: .012,
  });
  const edge = new T.MeshStandardMaterial({ color: "#bac0b8", metalness: .82, roughness: .42 });
  const joint = new T.MeshStandardMaterial({ color: "#343b34", metalness: .67, roughness: .34 });
  const brass = new T.MeshStandardMaterial({ color: "#aa884e", metalness: .8, roughness: .29 });
  const pad = new T.MeshStandardMaterial({ color: "#222620", roughness: .91 });
  const diffuser = new T.MeshStandardMaterial({ color: "#dadbd4", roughness: .49, emissive: "#fff5e5" });

  function add(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x,y,z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const baseX = -1.05;
  add(lamp, new T.CylinderGeometry(.68,.68,.055,80), pad, baseX,.031);
  add(lamp, new T.LatheGeometry([
    new T.Vector2(0,0), new T.Vector2(.66,0), new T.Vector2(.70,.024), new T.Vector2(.70,.125),
    new T.Vector2(.674,.155), new T.Vector2(0,.155),
  ], 80), body, baseX,.05);
  add(lamp, new T.CylinderGeometry(.675,.675,.012,80), edge, baseX,.131);
  add(lamp, new RoundedBoxGeometry(.35,.29,.34,4,.05), body, baseX,.30);
  const dial = add(lamp, new T.CylinderGeometry(.085,.091,.062,48), brass, 1.8,2.83,.251);
  dial.rotation.x = Math.PI / 2;
  const knurl = new T.InstancedMesh(new T.BoxGeometry(.009,.055,.01), brass, 36);
  const pin = new T.Object3D();
  for (let i=0;i<36;i++) {
    const angle=i*Math.PI/18;
    pin.position.set(Math.sin(angle)*.088,0,Math.cos(angle)*.088);
    pin.rotation.y=angle;
    pin.updateMatrix();
    knurl.setMatrixAt(i,pin.matrix);
  }
  dial.add(knurl);
  add(lamp,new T.CylinderGeometry(.011,.011,.006,16), pad,1.8,2.878,.284).rotation.x = Math.PI / 2;

  function link(a: T.Vector3, b: T.Vector3, z: number, width: number, material: T.Material) {
    const center=a.clone().lerp(b,.5);
    const bar=add(lamp,new RoundedBoxGeometry(width,a.distanceTo(b),.091,4,.018),material,center.x,center.y,z);
    bar.rotation.z=-Math.atan2(b.x-a.x,b.y-a.y);
  }
  function hinge(at: T.Vector3, radius: number) {
    add(lamp,new T.CylinderGeometry(radius,radius,.382,56),joint,at.x,at.y).rotation.x=Math.PI/2;
    for(const z of [-.212,.212]) {
      add(lamp,new T.CylinderGeometry(radius*.95,radius*.99,.042,56),edge,at.x,at.y,z).rotation.x=Math.PI/2;
      add(lamp,new T.CylinderGeometry(radius*.37,radius*.37,.01,6),joint,at.x,at.y,z+Math.sign(z)*.026).rotation.x=Math.PI/2;
    }
  }
  const shoulder=new T.Vector3(baseX,.48,0);
  const elbow=new T.Vector3(-1.73,2.65,0);
  const wrist=new T.Vector3(.49,2.86,0);
  for(const [a,b] of [[shoulder,elbow],[elbow,wrist]]) {
    link(a,b,-.151,.122,body);
    link(a,b,.151,.122,body);
  }
  hinge(shoulder,.184);
  hinge(elbow,.158);
  hinge(wrist,.128);
  add(lamp,new RoundedBoxGeometry(.36,.146,.225,4,.031),joint,.66,2.85);
  add(lamp,new RoundedBoxGeometry(1.62,.178,.46,5,.055),body,1.42,2.83);
  add(lamp,new RoundedBoxGeometry(1.55,.045,.421,4,.021),edge,1.42,2.746);
  add(lamp,new RoundedBoxGeometry(1.39,.038,.316,4,.017),diffuser,1.42,2.718).castShadow=false;
  for(let i=0;i<12;i++) add(lamp,new RoundedBoxGeometry(.055,.026,.365,3,.01),joint,.85+i*.102,2.927);
  return { lamp, body, diffuser, grain };
}
