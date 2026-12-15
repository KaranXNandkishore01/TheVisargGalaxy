import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { useDeviceProfile } from '@/hooks/useDeviceProfile';

interface WebGLSplineUniverseProps {
  /** Normalized scroll progress [0..1] for opening/flying through the 3D spline scene */
  scrollProgress?: number;
}

/**
 * Interactive WebGL + 3D Spline Universe powered by Three.js.
 * Automatically scales particle count, tube geometry detail, and pixel ratio
 * across mobile, tablet, and desktop devices.
 */
export function WebGLSplineUniverse({ scrollProgress = 0 }: WebGLSplineUniverseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const { webglQuality, pixelRatioCap, isTouch } = useDeviceProfile();
  const { theme } = useTheme();

  scrollRef.current = scrollProgress;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglQuality === 'off') return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: webglQuality !== 'light',
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, pixelRatioCap));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const isLight = theme === 'light';
    scene.fog = new THREE.FogExp2(isLight ? 0xf4f7fc : 0x050505, 0.045);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x087bfa, 3.5, 30);
    blueLight.position.set(-5, 4, 6);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x06bbd9, 3.5, 30);
    cyanLight.position.set(5, -3, 6);
    scene.add(cyanLight);

    const tubeSegments = webglQuality === 'light' ? 48 : webglQuality === 'medium' ? 72 : 96;

    // 3D Spline Curves (Left & Right Ribbons that part open on scroll)
    const createSplineRibbon = (mirror: number, colorHex: number) => {
      const points = [
        new THREE.Vector3(mirror * 1.4, -5.5, -4),
        new THREE.Vector3(mirror * 3.8, -2.2, -1),
        new THREE.Vector3(mirror * 2.2, 0.5, 1.8),
        new THREE.Vector3(mirror * 4.5, 3.2, -0.5),
        new THREE.Vector3(mirror * 1.8, 6.0, -3.5),
      ];
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, tubeSegments, 0.055, 10, false);
      const material = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        metalness: 0.8,
        transparent: true,
        opacity: 0.85,
      });
      return new THREE.Mesh(geometry, material);
    };

    const leftSpline = createSplineRibbon(-1, 0x087bfa);
    const rightSpline = createSplineRibbon(1, 0x06bbd9);
    scene.add(leftSpline);
    scene.add(rightSpline);

    // Outer Orbital Spline Ring
    const ringPoints: THREE.Vector3[] = [];
    const segments = 32;
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const radius = 4.2 + Math.sin(angle * 3) * 0.35;
      ringPoints.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.72,
          Math.cos(angle * 2) * 0.9
        )
      );
    }
    const orbitalCurve = new THREE.CatmullRomCurve3(ringPoints, true);
    const orbitalGeo = new THREE.TubeGeometry(orbitalCurve, 128, 0.025, 8, true);
    const orbitalMat = new THREE.MeshBasicMaterial({
      color: 0x06bbd9,
      transparent: true,
      opacity: 0.32,
    });
    const orbitalMesh = new THREE.Mesh(orbitalGeo, orbitalMat);
    scene.add(orbitalMesh);

    // Cosmic Particle Field (auto-scaled by device tier)
    const particleCount =
      webglQuality === 'light' ? 180 : webglQuality === 'medium' ? 420 : 750;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorBlue = new THREE.Color(0x087bfa);
    const colorCyan = new THREE.Color(0x06bbd9);
    const colorWhite = new THREE.Color(isLight ? 0x0f172a : 0xffffff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24;

      const pick = Math.random();
      const chosen = pick < 0.4 ? colorBlue : pick < 0.8 ? colorCyan : colorWhite;
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.52 : 0.78,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleCloud);

    // Mouse cursor tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (isTouch) return;
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scroll = scrollRef.current;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      // Camera reacts to mouse cursor and flies forward as user scrolls down
      camera.position.x = currentMouse.x * 1.4;
      camera.position.y = -currentMouse.y * 0.9;
      camera.position.z = 12 - scroll * 6.5;
      camera.lookAt(0, 0, 0);

      // Spline ribbons gently breathe and part open as user scrolls
      leftSpline.position.x = -scroll * 3.8;
      rightSpline.position.x = scroll * 3.8;
      leftSpline.rotation.y = elapsed * 0.15 + currentMouse.x * 0.25;
      rightSpline.rotation.y = -elapsed * 0.15 + currentMouse.x * 0.25;

      // Orbital ring reacts to cursor & opens outward
      orbitalMesh.rotation.z = elapsed * 0.08 + scroll * 1.2;
      orbitalMesh.rotation.x = currentMouse.y * 0.35;
      orbitalMesh.rotation.y = currentMouse.x * 0.35;
      const ringScale = 1 + scroll * 0.9;
      orbitalMesh.scale.set(ringScale, ringScale, ringScale);

      // Cosmic starfield drift
      particleCloud.rotation.y = elapsed * 0.025 + currentMouse.x * 0.12;
      particleCloud.rotation.x = currentMouse.y * 0.08;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameId);
      leftSpline.geometry.dispose();
      rightSpline.geometry.dispose();
      orbitalGeo.dispose();
      particlesGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglQuality, pixelRatioCap, isTouch, theme]);

  if (webglQuality === 'off') return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
