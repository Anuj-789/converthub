import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3D() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 7;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(3, 4, 5);
    scene.add(sun);
    const glow = new THREE.PointLight(0xc197ce, 30, 20);
    glow.position.set(-4, -2, 3);
    scene.add(glow);

    const group = new THREE.Group();
    scene.add(group);

    const knotGeo = new THREE.TorusKnotGeometry(1.3, 0.38, 160, 20);
    const knotMat = new THREE.MeshStandardMaterial({ color: 0xf2b134, metalness: 0.55, roughness: 0.25 });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    group.add(knot);

    const ringGeo = new THREE.TorusGeometry(2.5, 0.035, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe8d5ed });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.3;
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 2.6;
    ring2.scale.setScalar(0.85);
    group.add(ring1, ring2);

    const N = 140;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 3.4 + Math.random() * 2.2;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.8 });
    const pts = new THREE.Points(ptsGeo, ptsMat);
    scene.add(pts);

    function resize() {
      const w = el.clientWidth || 300;
      const h = el.clientHeight || 300;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    function onMove(e) {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.8;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.8;
    }
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    const clock = new THREE.Clock();
    function frame() {
      const t = clock.getElapsedTime();
      knot.rotation.x = t * 0.35;
      knot.rotation.y = t * 0.5;
      ring1.rotation.z = t * 0.25;
      ring2.rotation.x = t * 0.2;
      pts.rotation.y = t * 0.05;
      group.position.y = Math.sin(t * 0.9) * 0.2;
      group.rotation.y += (target.x - group.rotation.y) * 0.04;
      group.rotation.x += (target.y - group.rotation.x) * 0.04;
      renderer.render(scene, camera);
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      [knotGeo, knotMat, ringGeo, ringMat, ptsGeo, ptsMat].forEach((o) => o.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="h-full w-full" />;
}
