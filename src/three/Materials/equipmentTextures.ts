import * as THREE from 'three';

export interface ProceduralTextureSet {
  knurlMap: THREE.CanvasTexture;
  rubberMap: THREE.CanvasTexture;
  brushedMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates crisp procedural Canvas2D bump/roughness textures for:
 * 1. 45-degree diamond knurling on stainless steel grips
 * 2. Vulcanized matte rubber micro-grain on hex/round plates
 * 3. Radial brushed steel finish on collars and hubs
 */
export function createEquipmentTextures(): ProceduralTextureSet {
  // 1. Diamond Knurling Texture
  const knurlCanvas = document.createElement('canvas');
  knurlCanvas.width = 256;
  knurlCanvas.height = 256;
  const kctx = knurlCanvas.getContext('2d');
  if (kctx) {
    kctx.fillStyle = '#404040';
    kctx.fillRect(0, 0, 256, 256);

    const step = 16;
    for (let y = -256; y < 512; y += step) {
      kctx.strokeStyle = '#efefef';
      kctx.lineWidth = 4.5;
      kctx.beginPath();
      kctx.moveTo(0, y);
      kctx.lineTo(256, y + 256);
      kctx.stroke();

      kctx.beginPath();
      kctx.moveTo(256, y);
      kctx.lineTo(0, y + 256);
      kctx.stroke();

      kctx.strokeStyle = '#181818';
      kctx.lineWidth = 2;
      kctx.beginPath();
      kctx.moveTo(0, y + step / 2);
      kctx.lineTo(256, y + 256 + step / 2);
      kctx.stroke();
    }
  }
  const knurlMap = new THREE.CanvasTexture(knurlCanvas);
  knurlMap.wrapS = THREE.RepeatWrapping;
  knurlMap.wrapT = THREE.RepeatWrapping;
  knurlMap.repeat.set(8, 5);
  knurlMap.needsUpdate = true;

  // 2. Vulcanized Rubber Micro-Grain Texture
  const rubberCanvas = document.createElement('canvas');
  rubberCanvas.width = 256;
  rubberCanvas.height = 256;
  const rctx = rubberCanvas.getContext('2d');
  if (rctx) {
    const imgData = rctx.createImageData(256, 256);
    const data = imgData.data;
    // Deterministic pseudo-random grain
    let seed = 1337;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = 90 + (seed % 75);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    rctx.putImageData(imgData, 0, 0);
  }
  const rubberMap = new THREE.CanvasTexture(rubberCanvas);
  rubberMap.wrapS = THREE.RepeatWrapping;
  rubberMap.wrapT = THREE.RepeatWrapping;
  rubberMap.repeat.set(4, 4);
  rubberMap.needsUpdate = true;

  // 3. Brushed Steel Linear/Radial Grain
  const brushCanvas = document.createElement('canvas');
  brushCanvas.width = 256;
  brushCanvas.height = 256;
  const bctx = brushCanvas.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#888888';
    bctx.fillRect(0, 0, 256, 256);
    let seed = 4201;
    for (let y = 0; y < 256; y += 2) {
      seed = (seed * 48271) % 2147483647;
      const lum = 105 + (seed % 70);
      bctx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bctx.fillRect(0, y, 256, 1);
    }
  }
  const brushedMap = new THREE.CanvasTexture(brushCanvas);
  brushedMap.wrapS = THREE.RepeatWrapping;
  brushedMap.wrapT = THREE.RepeatWrapping;
  brushedMap.repeat.set(2, 2);
  brushedMap.needsUpdate = true;

  return {
    knurlMap,
    rubberMap,
    brushedMap,
    dispose: () => {
      knurlMap.dispose();
      rubberMap.dispose();
      brushedMap.dispose();
    },
  };
}
