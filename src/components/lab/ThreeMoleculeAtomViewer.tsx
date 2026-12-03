import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Molecule3DDef } from '../../data/molecules3d';
import { PeriodicElement } from '../../data/periodicTable118';

export type AtomVisualMode = 'bohr' | 'orbital' | 'config' | 'lewis';

interface ThreeMoleculeAtomViewerProps {
  mode: 'molecule' | 'atom';
  molecule?: Molecule3DDef;
  showLonePairs?: boolean;
  showDipole?: boolean;
  showElectronDensity?: boolean;
  element?: PeriodicElement;
  atomMode?: AtomVisualMode;
  isotopeA?: number;
  heightClass?: string;
}

export const ThreeMoleculeAtomViewer: React.FC<ThreeMoleculeAtomViewerProps> = ({
  mode,
  molecule,
  showLonePairs = true,
  showDipole = true,
  showElectronDensity = false,
  element,
  atomMode = 'bohr',
  isotopeA,
  heightClass = 'h-72 md:h-80',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 240);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const glRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /swiftshader|llvmpipe/i.test(glRenderer);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090B12');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.2;
    controls.maxDistance = 12;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: { dispose: () => void }[] = [envTex, roomEnv, pmrem];
    const registerMesh = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      disposables.push(geo, mat);
      return new THREE.Mesh(geo, mat);
    };

    const orbitingElectrons: { mesh: THREE.Mesh; radius: number; speed: number; angle: number; tiltX: number; tiltZ: number }[] = [];

    if (mode === 'molecule' && molecule) {
      // Atoms
      molecule.atoms.forEach((a) => {
        const geo = new THREE.SphereGeometry(a.radius, 28, 28);
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(a.color),
          roughness: 0.25,
          metalness: 0.15,
        });
        const mesh = registerMesh(geo, mat);
        mesh.position.set(a.position[0], a.position[1], a.position[2]);
        rootGroup.add(mesh);

        if (showElectronDensity) {
          const cloudGeo = new THREE.SphereGeometry(a.radius * 2.0, 20, 20);
          const cloudMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(a.color),
            transparent: true,
            opacity: 0.14,
            roughness: 0.6,
            depthWrite: false,
          });
          const cloud = registerMesh(cloudGeo, cloudMat);
          cloud.position.copy(mesh.position);
          rootGroup.add(cloud);
        }
      });

      // Bonds (single, double, triple)
      molecule.bonds.forEach((b) => {
        const p1 = new THREE.Vector3(...molecule.atoms[b.from].position);
        const p2 = new THREE.Vector3(...molecule.atoms[b.to].position);
        const dir = new THREE.Vector3().subVectors(p2, p1);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);

        const up = new THREE.Vector3(0, 1, 0);
        const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
        const perp = new THREE.Vector3(0, 0, 1);
        if (Math.abs(dir.clone().normalize().dot(perp)) > 0.9) perp.set(1, 0, 0);
        perp.crossVectors(dir, perp).normalize();

        const offsets =
          b.order === 1 ? [0] : b.order === 2 ? [-0.075, 0.075] : [-0.1, 0, 0.1];

        offsets.forEach((off) => {
          const cylGeo = new THREE.CylinderGeometry(
            b.order > 1 ? 0.055 : 0.085,
            b.order > 1 ? 0.055 : 0.085,
            len,
            16
          );
          const cylMat = new THREE.MeshStandardMaterial({
            color: b.order > 1 ? 0xf97316 : 0xcbd5e1,
            roughness: 0.35,
            metalness: 0.3,
          });
          const cyl = registerMesh(cylGeo, cylMat);
          cyl.position.copy(mid).addScaledVector(perp, off);
          cyl.quaternion.copy(quat);
          rootGroup.add(cyl);
        });
      });

      // Translucent Lone Pair Lobes
      if (showLonePairs && molecule.lonePairs.length > 0) {
        molecule.lonePairs.forEach((lp) => {
          const origin = new THREE.Vector3(...molecule.atoms[lp.atomIndex].position);
          const dir = new THREE.Vector3(...lp.direction).normalize();
          const lobeGeo = new THREE.SphereGeometry(0.32, 20, 20);
          lobeGeo.scale(0.65, 1.35, 0.65);
          const lobeMat = new THREE.MeshPhysicalMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.42,
            roughness: 0.2,
            depthWrite: false,
          });
          const lobe = registerMesh(lobeGeo, lobeMat);
          lobe.position.copy(origin).addScaledVector(dir, 0.72);
          lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          rootGroup.add(lobe);

          // Twin electron dots inside lone pair
          [-0.08, 0.08].forEach((side) => {
            const dotGeo = new THREE.SphereGeometry(0.055, 12, 12);
            const dotMat = new THREE.MeshBasicMaterial({ color: 0xe9d5ff });
            const dot = registerMesh(dotGeo, dotMat);
            dot.position
              .copy(origin)
              .addScaledVector(dir, 0.86)
              .add(new THREE.Vector3(side, 0, side * 0.5));
            rootGroup.add(dot);
          });
        });
      }

      // Dipole Vector
      if (showDipole && molecule.dipoleVector) {
        const dv = new THREE.Vector3(...molecule.dipoleVector);
        const arrow = new THREE.ArrowHelper(
          dv.clone().normalize(),
          new THREE.Vector3(0, -1.25, 0),
          Math.max(1.2, dv.length()),
          0x22d3ee,
          0.3,
          0.18
        );
        rootGroup.add(arrow);
      }
    } else if (mode === 'atom' && element) {
      // Atom mode for any of the 118 elements
      const protons = element.z;
      const massA = isotopeA || element.isotopes[0] || Math.round(element.atomicMass);
      const neutrons = Math.max(0, massA - protons);
      const nucleonCountRender = Math.min(28, protons + neutrons);

      // Nucleus cluster
      for (let i = 0; i < nucleonCountRender; i++) {
        const isP = i % 2 === 0;
        const nGeo = new THREE.SphereGeometry(0.11, 12, 12);
        const nMat = new THREE.MeshStandardMaterial({
          color: isP ? 0xef4444 : 0x64748b,
          roughness: 0.3,
        });
        const nm = registerMesh(nGeo, nMat);
        const phi = Math.acos(1 - (2 * (i + 0.5)) / Math.max(1, nucleonCountRender));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const rad = nucleonCountRender === 1 ? 0 : 0.18 + (i % 3) * 0.05;
        nm.position.set(
          rad * Math.sin(phi) * Math.cos(theta),
          rad * Math.sin(phi) * Math.sin(theta),
          rad * Math.cos(phi)
        );
        rootGroup.add(nm);
      }

      if (atomMode === 'bohr' || atomMode === 'config') {
        element.shells.forEach((eCount, sIdx) => {
          const r = 0.72 + sIdx * 0.42;
          const ringGeo = new THREE.TorusGeometry(r, 0.015, 10, 64);
          const ringMat = new THREE.MeshBasicMaterial({
            color: sIdx === element.shells.length - 1 ? 0xf97316 : 0x334155,
            transparent: true,
            opacity: 0.7,
          });
          const ring = registerMesh(ringGeo, ringMat);
          const tiltX = atomMode === 'config' ? (sIdx % 2 === 0 ? 0.45 : -0.45) : Math.PI / 2;
          const tiltZ = atomMode === 'config' ? (sIdx * 0.35) : 0;
          ring.rotation.set(tiltX, 0, tiltZ);
          rootGroup.add(ring);

          for (let ei = 0; ei < eCount; ei++) {
            const eGeo = new THREE.SphereGeometry(0.068, 12, 12);
            const eMat = new THREE.MeshStandardMaterial({
              color: 0x38bdf8,
              emissive: 0x0284c7,
              emissiveIntensity: 0.7,
            });
            const eMesh = registerMesh(eGeo, eMat);
            const angle = (ei / eCount) * Math.PI * 2;
            rootGroup.add(eMesh);
            orbitingElectrons.push({
              mesh: eMesh,
              radius: r,
              speed: 1.4 / (1 + sIdx * 0.45),
              angle,
              tiltX,
              tiltZ,
            });
          }
        });
        camera.position.set(0, 2.2, 2.4 + element.shells.length * 0.9);
      } else if (atomMode === 'orbital') {
        // 3D s, p, d probability lobe representation
        const sGeo = new THREE.SphereGeometry(0.85, 24, 24);
        const sMat = new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.2,
          roughness: 0.25,
          depthWrite: false,
        });
        rootGroup.add(registerMesh(sGeo, sMat));

        if (element.z > 4) {
          // Draw 3 orthogonal p-dumbbell pairs if p/d/f block
          const axes: [number, number, number, number][] = [
            [1, 0, 0, 0xf97316],
            [0, 1, 0, 0xa855f7],
            [0, 0, 1, 0x10b981],
          ];
          axes.forEach(([ax, ay, az, col]) => {
            [-1, 1].forEach((sgn) => {
              const pGeo = new THREE.SphereGeometry(0.55, 20, 20);
              pGeo.scale(ax ? 1.5 : 0.75, ay ? 1.5 : 0.75, az ? 1.5 : 0.75);
              const pMat = new THREE.MeshPhysicalMaterial({
                color: col,
                transparent: true,
                opacity: 0.34,
                roughness: 0.2,
                depthWrite: false,
              });
              const pm = registerMesh(pGeo, pMat);
              pm.position.set(ax * sgn * 0.95, ay * sgn * 0.95, az * sgn * 0.95);
              rootGroup.add(pm);
            });
          });
        }
        camera.position.set(2.4, 2.0, 4.2);
      } else if (atomMode === 'lewis') {
        const valence = element.shells[element.shells.length - 1] || 1;
        const showValence = Math.min(8, valence);
        const coreGeo = new THREE.SphereGeometry(0.75, 24, 24);
        const coreMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
        rootGroup.add(registerMesh(coreGeo, coreMat));
        const dirs = [
          [1.2, 0.2, 0], [1.2, -0.2, 0],
          [-1.2, 0.2, 0], [-1.2, -0.2, 0],
          [0.2, 1.2, 0], [-0.2, 1.2, 0],
          [0.2, -1.2, 0], [-0.2, -1.2, 0],
        ];
        for (let i = 0; i < showValence; i++) {
          const dotGeo = new THREE.SphereGeometry(0.11, 16, 16);
          const dotMat = new THREE.MeshStandardMaterial({
            color: 0xfacc15,
            emissive: 0xca8a04,
            emissiveIntensity: 0.5,
          });
          const dot = registerMesh(dotGeo, dotMat);
          dot.position.set(dirs[i][0], dirs[i][1], dirs[i][2]);
          rootGroup.add(dot);
        }
        camera.position.set(0, 0.4, 4.2);
      }
    }

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.elapsedTime;

      if (mode === 'molecule') {
        rootGroup.rotation.y += dt * 0.28;
      } else {
        orbitingElectrons.forEach((orb) => {
          const a = orb.angle + elapsed * orb.speed;
          const v = new THREE.Vector3(orb.radius * Math.cos(a), orb.radius * Math.sin(a), 0);
          v.applyEuler(new THREE.Euler(orb.tiltX, 0, orb.tiltZ));
          orb.mesh.position.copy(v);
        });
        if (atomMode === 'orbital') {
          rootGroup.rotation.y += dt * 0.25;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, molecule, showLonePairs, showDipole, showElectronDensity, element, atomMode, isotopeA]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#090B12]">
      <div ref={containerRef} className={`w-full ${heightClass} cursor-grab active:cursor-grabbing`} />
      <div className="px-3 py-1.5 border-t border-slate-800/80 bg-[#0D0F18] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>Drag to rotate · Scroll/Pinch to zoom</span>
        <span className="text-slate-500">
          {mode === 'atom'
            ? 'Conceptual educational atomic visualization (orbitals ≠ classical paths)'
            : '3D VSEPR geometry & lone-pair visualization'}
        </span>
      </div>
    </div>
  );
};
