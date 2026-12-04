import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { LIGHT_RANGE } from "../data/site";
import { buildLamp } from "./lamp-model";

export interface LampState {
  kelvin: number;
  strength: number;
  finish: string;
  dark: boolean;
}

export function mountLamp(canvas: HTMLCanvasElement, painted: () => void, failed: () => void) {
  const context = canvas.getContext("webgl2",{antialias:true,alpha:false,powerPreference:"low-power"});
  if (!context || context.isContextLost()) throw new Error("WebGL 2 is unavailable");
  const renderer = new T.WebGLRenderer({canvas, context});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .94;
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(32,1,.1,60);
  const target=new T.Vector3(.13,1.26,0);
  const homeView={yaw:.48,pitch:.36};
  const pose={...homeView};
  const backdrop=new T.Color();
  scene.fog=new T.FogExp2(backdrop,.048);
  const lightColor=new T.Color();
  const warm=new T.Color("#ff9b45");
  const cool=new T.Color("#e5f1ff");
  let frame=0;
  let active=false;
  let disposed=false;
  let first=true;
  let oldSize="";
  let environment:T.WebGLRenderTarget|undefined;
  let surfaceGrain:T.DataTexture|undefined;

  function dispose() {
    if(disposed) return;
    disposed=true;
    cancelAnimationFrame(frame);
    const materials=new Set<T.Material>();
    scene.traverse(node=>{
      if(node instanceof T.Mesh) {
        node.geometry.dispose();
        for(const material of [node.material].flat()) materials.add(material);
      }
      if(node instanceof T.InstancedMesh) node.dispose();
      if(node instanceof T.DirectionalLight || node instanceof T.SpotLight) node.shadow.dispose();
    });
    materials.forEach(material=>material.dispose());
    surfaceGrain?.dispose();
    environment?.dispose();
    renderer.dispose();
  }

  try {
    const room=new RoomEnvironment();
    const pmrem=new T.PMREMGenerator(renderer);
    try { environment=pmrem.fromScene(room,.09); }
    finally { room.dispose(); pmrem.dispose(); }
    scene.environment=environment.texture;
    scene.environmentIntensity=.5;
    const {lamp,body,diffuser,grain}=buildLamp();
    surfaceGrain=grain;
    scene.add(lamp);
    const floorMaterial=new T.MeshStandardMaterial({color:"#fafbf8",roughness:.92});
    const floor=new T.Mesh(new T.PlaneGeometry(180,180),floorMaterial);
    floor.rotation.x=-Math.PI/2;
    floor.receiveShadow=true;
    scene.add(floor);
    const key=new T.DirectionalLight("#fffaf1",1.65);
    key.position.set(-2.7,8.5,4);
    key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.left=-5;
    key.shadow.camera.right=5;
    key.shadow.camera.top=5;
    key.shadow.camera.bottom=-5;
    key.shadow.normalBias=.012;
    key.shadow.blurSamples=8;
    key.shadow.radius=4;
    const fill=new T.DirectionalLight("#e6f2ff",.40);
    fill.position.set(4.5,3,-5);
    scene.add(key,fill,new T.HemisphereLight("#f5f7f4","#5a6054",.85));
    const workLight=new T.SpotLight("#ffe7c3",0,11,.56,.79,2);
    workLight.position.set(1.40,2.684,0);
    workLight.target.position.set(1.41,0,.06);
    scene.add(workLight,workLight.target);

    function queue() {
      if(active&&!disposed&&!frame) frame=requestAnimationFrame(draw);
    }
    function draw() {
      frame=0;
      if(!active||disposed||context?.isContextLost()) return;
      const width=canvas.clientWidth;
      const height=canvas.clientHeight;
      if(!width||!height) return;
      const dpr=Math.min(devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1.5:1.8);
      const size=`${width}/${height}/${dpr}`;
      if(size!==oldSize) {
        renderer.setPixelRatio(dpr);
        renderer.setSize(width,height,false);
        camera.aspect=width/height;
        camera.updateProjectionMatrix();
        oldSize=size;
      }
      const distance=Math.max(7.5,9.65/camera.aspect);
      camera.position.set(target.x+Math.sin(pose.yaw)*Math.cos(pose.pitch)*distance,
        target.y+Math.sin(pose.pitch)*distance,Math.cos(pose.yaw)*Math.cos(pose.pitch)*distance);
      camera.lookAt(target);
      try { renderer.render(scene,camera); }
      catch { failed(); return; }
      if(first) { first=false; painted(); }
    }

    return {
      set(state:LampState) {
        backdrop.set(state.dark?"#242822":"#dce0d6");
        scene.background=backdrop;
        scene.fog?.color.copy(backdrop);
        floorMaterial.color.set(state.dark?"#252923":"#d5d8ce");
        scene.environmentIntensity=state.dark?.36:.5;
        key.intensity=state.dark?.82:1.65;
        body.color.set(state.finish);
        lightColor.copy(warm).lerp(cool,Math.min(1,Math.max(0,(state.kelvin-LIGHT_RANGE.min)/(LIGHT_RANGE.max-LIGHT_RANGE.min))));
        const power=Math.min(1,Math.max(0,state.strength/100));
        workLight.color.copy(lightColor);
        workLight.intensity=power*66;
        diffuser.emissive.copy(lightColor);
        diffuser.emissiveIntensity=power*2.3;
        diffuser.color.set(power?"#f5f2e6":"#8f9388");
        queue();
      },
      turn(dx:number,dy:number) {
        pose.yaw=(pose.yaw+dx)%(Math.PI*2);
        pose.pitch=Math.min(.73,Math.max(.04,pose.pitch+dy));
        queue();
      },
      reset() {Object.assign(pose,homeView);queue();},
      active(value:boolean) {
        active=value;
        if(value) queue();
        else {cancelAnimationFrame(frame);frame=0;}
      },
      resize:queue,
      dispose,
    };
  } catch(error) {
    dispose();
    throw error;
  }
}
