import * as T from "three";
export function render(host: HTMLElement, mode: number) {
  const canvas = document.createElement("canvas");
  if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const lab = mode >= 0,
    small = innerWidth < 800,
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 12);
  camera.position.z = 5;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.5));
  // Allocate mip levels from the decoded file, independent of CSS sizing.
  const source = host.querySelector("img")!;
  const image = new Image();
  const map = new T.Texture(image);
  const selectTexture = () => {
    const url = source.currentSrc || source.src;
    if (image.src !== url) image.src = url;
  };
  const ready = () => {
    map.needsUpdate = true;
  };
  image.addEventListener("load", ready);
  source.addEventListener("load", selectTexture);
  if (source.complete) selectTexture();
  const u = {
    plate: { value: map },
    time: { value: 0 },
    ratio: { value: 1 },
    mouse: { value: new T.Vector2() },
    mode: { value: mode },
    scroll: { value: 0 },
  };
  const shared = `
uniform sampler2D plate;
uniform float ratio,time,mode,scroll;
uniform vec2 mouse;
vec2 cloth(vec2 p){
 vec2 crop=min(vec2(1.),vec2(ratio/1.777,1.777/ratio));
 vec2 q=(p-.5)*crop+.5;
 float w=smoothstep(.19,.63,q.x);
 q.x+=w*(.014*sin(6.*q.y+time)+.009*cos(time*.72+q.x*9.)+.012*mouse.x+.03*scroll);
 q.y+=w*(.018*sin(time*.8+q.x*8.+q.y*3.)+.012*mouse.y);
 return clamp(q,.001,.999);
}`;
  const cloth = new T.Mesh(
    new T.PlaneGeometry(2, 2, small ? 40 : 96, 56),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader:
        shared +
        `
varying vec2 coord;
void main(){
 coord=cloth(uv);
 vec3 p=position;
 p.z=.16*sin(uv.x*13.+uv.y*5.+time)*sin(uv.y*7.-time);
 p.xy+=.045*p.z*sin(uv*3.14159);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,
      fragmentShader: `uniform sampler2D plate;varying vec2 coord;
void main(){gl_FragColor=texture2D(plate,coord);}`,
    }),
  );
  if (!lab) scene.add(cloth);
  const ribbon = new T.Mesh(
    new T.PlaneGeometry(1, 1, small ? 80 : 170, small ? 24 : 56),
    new T.ShaderMaterial({
      uniforms: u,
      side: T.DoubleSide,
      transparent: true,
      vertexShader:
        shared +
        `
varying vec3 point;
varying vec2 st;
void main(){
 st=uv;
 float a=uv.x*6.2831853,b=uv.y*2.-1.,t=time*.55;
 vec3 p;
 if(mode<0.){
 float y=uv.x*2.6-1.3;
 float width=.045+.03*cos(y*5.+t);
 p=vec3(.40+.31*y+.145*sin(5.*y+.65+.35*sin(t))+b*width+.026*mouse.x+.045*scroll,y+.022*mouse.y,1.+.08*cos(y*5.+t)+width*sqrt(max(0.,1.-b*b)));
 }else{
 float fold=sin(3.*a+t+mouse.x)*.13+.065*cos(5.*a-t);
 float twist=2.*a+.7*sin(t)+.35*mouse.y;
 float r=.54+fold+.30*b*cos(twist)+.055*sin(b*5.+4.*a+t);
 p=vec3(r*cos(a)/ratio,r*sin(a),.34*sin(3.*a+t)+.29*b*sin(twist)+.04*sin(7.*b+4.*a+t));
 p.xy+=mouse*.04;
 }
 point=p;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,
      fragmentShader:
        shared +
        `
varying vec3 point;
varying vec2 st;
void main(){
 vec3 n=normalize(cross(dFdx(point),dFdy(point)));
 vec3 ray=refract(vec3(0.,0.,-1.),n,.68);
 vec2 uv=point.xy*.5+.5;
 vec3 base=texture2D(plate,cloth(uv+ray.xy*(mode<0.?.08:.42))).rgb;
 vec3 reflected=reflect(vec3(0.,0.,-1.),n);
 float fres=pow(1.-abs(n.z),2.);
 float gloss=pow(max(0.,dot(reflected,normalize(vec3(-.5,.65,.6)))),mode==1.?12.:38.);
 float edge=smoothstep(.46,.5,abs(st.y-.5));
 vec3 metal=mix(vec3(.16,.064,.026),vec3(1.,.88,.66),.5+.5*sin(reflected.y*7.+reflected.x*3.));
 float tint=mode<0.?.13:mode==4.?1.:mode==3.?.15:.56;
 vec3 col=mix(base,metal,min(1.,tint+fres*.7))+gloss+.32*edge;
 if(mode==5.)col+=.22;
 gl_FragColor=vec4(col,mode<0.?.64:mode==2.?.49:.96);
}`,
    }),
  );
  scene.add(ribbon);
  const pointer = new T.Vector2();
  function move(e: PointerEvent) {
    const r = host.getBoundingClientRect();
    pointer.set(
      (e.clientX - r.left) / r.width - 0.5,
      0.5 - (e.clientY - r.top) / r.height,
    );
  }
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (h && w) {
      u.ratio.value = w / h;
      renderer.setSize(w, h, false);
    }
  });
  resize.observe(host);
  window.addEventListener("pointermove", move);
  let frame = 0,
    last = 0;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < (small ? 40 : 25) || !image.complete || !image.naturalWidth || !map.version) return;
    u.time.value += Math.min(now - last, 90) * 0.00055;
    last = now;
    u.mouse.value.lerp(pointer, 0.055);
    u.scroll.value = -host.getBoundingClientRect().top / innerHeight;
    renderer.render(scene, camera);
    if (!canvas.parentNode) host.append(canvas);
  }
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    source.removeEventListener("load", selectTexture);
    image.removeEventListener("load", ready);
    window.removeEventListener("pointermove", move);
    canvas.remove();
    for (const mesh of [cloth, ribbon]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    map.dispose();
    renderer.dispose();
  };
}
