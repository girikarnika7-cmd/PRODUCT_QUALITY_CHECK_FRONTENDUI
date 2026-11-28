import * as THREE from 'three';
import { HARDWARE_MODEL_SPECS, type HoleCoordinate } from './hardwareSpecs';

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createLatheBrushedTexture(anisotropy = 4): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    const baseGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, size * 0.72);
    baseGrad.addColorStop(0, '#d8e0e7');
    baseGrad.addColorStop(0.45, '#c4cdd6');
    baseGrad.addColorStop(1, '#aeb8c3');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    for (let a = 0; a < 72; a++) {
      const ang = (a / 72) * Math.PI * 2;
      const bright = Math.sin(a * 4) * 0.5 + 0.5;
      ctx.strokeStyle =
        bright > 0.5
          ? `rgba(255, 255, 255, ${0.06 + bright * 0.08})`
          : `rgba(55, 68, 82, ${0.06 + (1 - bright) * 0.07})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * size, cy + Math.sin(ang) * size);
      ctx.stroke();
    }

    for (let r = 10; r < size * 0.72; r += 2) {
      const wave = Math.sin(r * 0.55) * 20;
      const shade = Math.max(120, Math.min(245, 195 + Math.floor(wave)));
      ctx.strokeStyle = `rgba(${shade}, ${shade + 3}, ${shade + 6}, 0.25)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

export function createLatheAlbedoTexture(anisotropy = 4): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    const baseGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, size * 0.72);
    baseGrad.addColorStop(0, '#cad4de');
    baseGrad.addColorStop(0.38, '#adb9c5');
    baseGrad.addColorStop(0.76, '#b8c3ce');
    baseGrad.addColorStop(1, '#8c99a6');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    for (let a = 0; a < 96; a++) {
      const ang = (a / 96) * Math.PI * 2;
      const spec = Math.sin(a * 2) * 0.5 + 0.5;
      ctx.strokeStyle =
        spec > 0.52
          ? `rgba(244, 248, 252, ${0.14 + spec * 0.16})`
          : `rgba(52, 65, 78, ${0.1 + (1 - spec) * 0.14})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * size, cy + Math.sin(ang) * size);
      ctx.stroke();
    }

    for (let r = 14; r < size * 0.72; r += 3) {
      const shade = Math.sin(r * 0.42) > 0 ? 'rgba(255,255,255,0.16)' : 'rgba(38,49,60,0.14)';
      ctx.strokeStyle = shade;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

export function createThreadGrooveTexture(anisotropy = 4): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#475563';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? '#748494' : '#263340';
      ctx.fillRect(0, y, size, 3);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 6);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

export const FLANGE_SPEC = {
  outerR: 2.16,
  boreR: 0.56,
  pcdR: 1.82,
};

/**
 * Builds a circular machined plate with a genuine circular central through-bore,
 * an outer-rim radial indexing notch, and exact extruded through-holes at observed positions.
 */
export function createNotchedCircularPlateGeometry(
  outerR: number,
  boreR: number,
  holes: HoleCoordinate[],
  notchCenterRad: number,
  notchHalfSpanRad = 0.36,
  notchInset = 0.28,
  depth = 0.3,
  bevelSize = 0.025,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const segments = 160;
  for (let i = 0; i < segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const diff = Math.abs(
      Math.atan2(Math.sin(theta - notchCenterRad), Math.cos(theta - notchCenterRad)),
    );
    const r = diff < notchHalfSpanRad ? outerR - notchInset : outerR;
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  for (const h of holes) {
    const hp = new THREE.Path();
    hp.absarc(h.x, h.z, h.radius, 0, Math.PI * 2, true);
    shape.holes.push(hp);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 48,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Builds the irregular stamped sheet-metal bracket (Model C) matching photo3 & photo5 geometry:
 * asymmetric outer lobes, chamfered bottom leg, central square rectangular through opening,
 * and 2 upper circular mounting through-holes.
 */
export function createIrregularBracketPlateGeometry(
  depth = 0.16,
): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  // Oriented cleanly so upper horizontal lip (2 holes) sits at -Z in 3D (y_2D < 0)
  outer.moveTo(-1.82, -0.35);
  outer.absarc(-1.42, -0.44, 0.52, Math.PI * 1.05, Math.PI * 1.52, false);
  outer.lineTo(1.26, -0.94);
  outer.absarc(1.36, -0.42, 0.52, -Math.PI * 0.48, Math.PI * 0.25, false);
  outer.lineTo(0.96, 1.04);
  outer.quadraticCurveTo(0.84, 1.24, 0.58, 1.24);
  outer.lineTo(-0.82, 1.24);
  outer.quadraticCurveTo(-1.12, 1.24, -1.14, 0.96);
  outer.lineTo(-1.14, 0.16);
  outer.quadraticCurveTo(-1.66, 0.12, -1.82, -0.35);
  outer.closePath();

  // Central rectangular through opening (genuine cutout hole)
  const win = new THREE.Path();
  win.moveTo(-0.62, -0.34);
  win.lineTo(-0.62, 0.78);
  win.lineTo(0.56, 0.78);
  win.lineTo(0.56, -0.34);
  win.closePath();
  outer.holes.push(win);

  // Exact 2 upper mounting holes matching HARDWARE_MODEL_SPECS['model-c'].holes
  for (const h of HARDWARE_MODEL_SPECS['model-c'].holes) {
    const hole = new THREE.Path();
    hole.absarc(h.x, h.z, h.radius, 0, Math.PI * 2, true);
    outer.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 2,
    curveSegments: 32,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateX(Math.PI / 2);
  return geo;
}

export function createAnnularRingGeometry(
  outerR: number,
  innerR: number,
  depth: number,
  bevelSize = 0.02,
  holes: HoleCoordinate[] = [],
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const inner = new THREE.Path();
  inner.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(inner);

  for (const h of holes) {
    const hole = new THREE.Path();
    hole.absarc(h.x, h.z, h.radius + 0.01, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 64,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Creates a recessed stepped annular trough floor with 3 internal lug pocket protrusions
 * spaced 120 deg apart (and 1 drilled lug boss hole adjacent to the notch), matching photo1/photo7/photo8.
 */
export function createRecessedChannelFloorGeometry(
  outerR: number,
  innerR: number,
  lugBaseAnglesRad: number[],
  depth = 0.14,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const inner = new THREE.Path();
  inner.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(inner);

  // 3 internal pocket cutouts / boss reliefs (first one has a drilled small hole as in photo7/photo8)
  lugBaseAnglesRad.forEach((a, idx) => {
    const pocket = new THREE.Path();
    const rCenter = outerR - 0.12;
    pocket.absarc(
      Math.cos(a) * rCenter,
      Math.sin(a) * rCenter,
      idx === 0 ? 0.055 : 0.095,
      0,
      Math.PI * 2,
      true,
    );
    shape.holes.push(pocket);
  });

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 64,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateX(Math.PI / 2);
  return geo;
}
