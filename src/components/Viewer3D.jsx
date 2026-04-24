import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function rgMat(hex, roughness = 0.06) {
  return new THREE.MeshStandardMaterial({ color: new THREE.Color(hex), metalness: 1.0, roughness, envMapIntensity: 3.0 });
}
function blackMat() {
  return new THREE.MeshStandardMaterial({ color: 0x080808, metalness: 0.08, roughness: 0.9 });
}
function addMesh(geo, mat, parent, pos) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  if (pos) m.position.set(...pos);
  parent.add(m);
  return m;
}
function buildTray(parent, acc, ox = 0, oy = 0, oz = 0) {
  const g = new THREE.Group(); g.position.set(ox, oy, oz);
  addMesh(new THREE.BoxGeometry(3.6, 0.08, 2.8), rgMat(acc, 0.04), g);
  addMesh(new THREE.BoxGeometry(2.9, 0.05, 2.1), rgMat(acc, 0.09), g, [0, 0.03, 0]);
  [[-1.55,0.055,1.15],[1.55,0.055,1.15],[-1.55,0.055,-1.15],[1.55,0.055,-1.15]].forEach(p => addMesh(new THREE.BoxGeometry(0.7,0.06,0.6), rgMat(acc,0.03), g, p));
  [[-1.76,0.04,0],[1.76,0.04,0]].forEach(p => addMesh(new THREE.BoxGeometry(0.08,0.12,2.8), rgMat(acc,0.05), g, p));
  [[0,0.04,1.36],[0,0.04,-1.36]].forEach(p => addMesh(new THREE.BoxGeometry(3.6,0.12,0.08), rgMat(acc,0.05), g, p));
  parent.add(g); return g;
}
function buildBowl(parent, acc, ox, oy, oz) {
  const g = new THREE.Group(); g.position.set(ox, oy, oz);
  addMesh(new THREE.BoxGeometry(0.9,0.06,0.9), rgMat(acc), g);
  [[-0.42,0.16,0],[0.42,0.16,0]].forEach(p => addMesh(new THREE.BoxGeometry(0.06,0.32,0.9), rgMat(acc), g, p));
  [[0,0.16,0.42],[0,0.16,-0.42]].forEach(p => addMesh(new THREE.BoxGeometry(0.9,0.32,0.06), rgMat(acc), g, p));
  parent.add(g);
}
function buildNormalScene(acc) {
  const g = new THREE.Group();
  addMesh(new THREE.BoxGeometry(5.8,0.06,4.2), blackMat(), g, [0,-0.28,0]);
  [[-2.87,0.22,0],[2.87,0.22,0]].forEach(p => addMesh(new THREE.BoxGeometry(0.06,0.44,4.2), blackMat(), g, p));
  [[0,0.22,2.07],[0,0.22,-2.07]].forEach(p => addMesh(new THREE.BoxGeometry(5.8,0.44,0.06), blackMat(), g, p));
  buildTray(g, acc, -0.55, 0, 0);
  buildBowl(g, acc, 1.6, 0, -0.7);
  buildBowl(g, acc, 1.6, 0, 0.6);
  return g;
}

export default function Viewer3D({ accentColor = '#c8824a', mode = '360' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020202);

    const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 2.2, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6;

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const dir = new THREE.DirectionalLight(0xfff6ee, 1.8);
    dir.position.set(0, 10, 6); dir.castShadow = true;
    scene.add(dir);
    const p1 = new THREE.PointLight(new THREE.Color(accentColor), 4, 18);
    p1.position.set(-5, 5, 3); scene.add(p1);
    const sweep = new THREE.PointLight(new THREE.Color(accentColor), 3, 12, 2);
    scene.add(sweep);

    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.35; shadow.receiveShadow = true;
    scene.add(shadow);

    const group = buildNormalScene(accentColor);
    scene.add(group);

    let sweepAngle = 0, rotY = 0, rotX = 0.18, isDragging = false, prevMouse = { x: 0, y: 0 };
    let animId;
    const clock = Date.now;
    const start = clock();

    function animate() {
      animId = requestAnimationFrame(animate);
      const t = (clock() - start) / 1000;
      sweepAngle += 0.008;
      sweep.position.set(Math.sin(sweepAngle) * 6, 3, Math.cos(sweepAngle) * 5);
      if (mode === '360') group.rotation.y += 0.005;
      group.position.y = Math.sin(t * 0.6) * 0.07;
      camera.position.x += (Math.sin(rotY) * 10 - camera.position.x) * 0.05;
      camera.position.y += (2 + rotX * 3 - camera.position.y) * 0.05;
      camera.position.z += (Math.cos(rotY) * 10 - camera.position.z) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();

    const onDown = e => { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onUp = () => { isDragging = false; };
    const onMove = e => {
      if (!isDragging) return;
      rotY += (e.clientX - prevMouse.x) * 0.008;
      rotX = Math.max(-0.4, Math.min(0.6, rotX + (e.clientY - prevMouse.y) * 0.005));
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onWheel = e => { camera.position.z = Math.max(5, Math.min(18, camera.position.z + e.deltaY * 0.02)); };
    canvas.addEventListener('mousedown', onDown);
    canvas.addEventListener('mouseup', onUp);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      canvas.removeEventListener('mousedown', onDown);
      canvas.removeEventListener('mouseup', onUp);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('wheel', onWheel);
    };
  }, [accentColor, mode]);

  return <canvas ref={canvasRef} className="viewer3d-canvas" />;
}
