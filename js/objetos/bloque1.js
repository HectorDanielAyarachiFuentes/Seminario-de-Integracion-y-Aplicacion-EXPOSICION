/**
 * =============================================================================
 * OBJETOS 3D — BLOQUE I: ESCULTURAS 1 A 5
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * Representación visual concreta y pertinente de la Sección 1:
 * 1. anim_01: El Gran Tomo Encuadernado de Tesina (CURZAS-UNCo)
 * 2. anim_02: Credencial Profesional & Monolito de Carrera (Héctor Ayarachi)
 * 3. anim_03: Podio Cúbico de los 4 Cimientos del TFG (Esquema TP N° 2)
 * 4. anim_04: Díptico Epistemológico de 2 Columnas (Segunda Parte: Teoría y Antecedentes)
 * 5. anim_05: Tríptico de Ingeniería Metodológica Integral (Esquema TP N° 4)
 */

window.Presentation3D_Objects = window.Presentation3D_Objects || {};

// ──────────────────────────────────────────────────────────────────────────
// 1. CARÁTULA OFICIAL: El Gran Tomo Encuadernado de Tesina en Atril
// ──────────────────────────────────────────────────────────────────────────
// Procedural textures cache for Thesis Tome in Slide 1
let _tfgCoverTex = null;
let _tfgLeftPageTex = null;
let _tfgRightPageTex = null;

function getTFGCoverTexture() {
  if (_tfgCoverTex) return _tfgCoverTex;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  // Cuero azul institucional profundo UNCo
  ctx.fillStyle = "#091a32";
  ctx.fillRect(0, 0, 512, 768);

  // Grano sutil de encuadernación en piel
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 768;
    const alpha = Math.random() * 0.07;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Marco perimetral con filetes dorados estampados al calor
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 512 - 48, 768 - 48);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 34, 512 - 68, 768 - 68);

  // Florones dorados en las esquinas
  const corners = [[34, 34], [512 - 34, 34], [34, 768 - 34], [512 - 34, 768 - 34]];
  ctx.fillStyle = "#d4af37";
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  _tfgCoverTex = new THREE.CanvasTexture(canvas);
  return _tfgCoverTex;
}

function getTFGLeftPageTexture() {
  if (_tfgLeftPageTex) return _tfgLeftPageTex;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  // Pergamino marfil cálido
  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, 512, 768);

  // Regla guía sutil de margen
  ctx.strokeStyle = "rgba(180, 131, 36, 0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(42, 38);
  ctx.lineTo(42, 730);
  ctx.stroke();

  // Encabezado institucional
  ctx.fillStyle = "#0f2d59";
  ctx.font = "bold 16px 'Cinzel', serif, Georgia";
  ctx.textAlign = "left";
  ctx.fillText("ESTRUCTURA DEL PROYECTO TFG (RES. 266/23)", 48, 64);

  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(48, 74);
  ctx.lineTo(470, 74);
  ctx.stroke();

  // Bloques de texto justificado de tesina alineados a los 3 Bloques
  let y = 104;
  const sections = [
    { title: "1. PROBLEMATIZACIÓN (VIEDMA Y 10 NODOS)", lines: [400, 385, 395, 340, 260] },
    { title: "2. MARCO TEÓRICO, 360° Y ANTECEDENTES", lines: [410, 395, 370, 310] },
    { title: "3. DISEÑO MIXTO (CUAL→cuan) Y ÉTICA", lines: [390, 405, 360, 380, 290] },
    { title: "4. ANEXOS I–IV Y CRONOGRAMA 2027", lines: [415, 385, 390, 350, 320, 230] }
  ];

  sections.forEach(sec => {
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 13px 'Cinzel', serif, Georgia";
    ctx.fillText(sec.title, 50, y);
    y += 18;

    ctx.fillStyle = "#64748b";
    sec.lines.forEach(w => {
      ctx.fillRect(50, y, w, 3.5);
      y += 12;
    });
    y += 16;
  });

  // Pie de página
  ctx.fillStyle = "#94a3b8";
  ctx.font = "italic 11px sans-serif";
  ctx.fillText("CURZAS • UNCo — Seminario de Integración y Aplicación", 50, 735);
  ctx.textAlign = "right";
  ctx.fillText("Pág. 1", 470, 735);

  _tfgLeftPageTex = new THREE.CanvasTexture(canvas);
  return _tfgLeftPageTex;
}

function getTFGRightPageTexture() {
  if (_tfgRightPageTex) return _tfgRightPageTex;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  // Pergamino marfil cálido
  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, 512, 768);

  // Doble marco dorado con esquinas ornamentales
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, 512 - 52, 768 - 52);
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 32, 512 - 64, 768 - 64);

  // Encabezado universitario oficial
  ctx.textAlign = "center";
  ctx.fillStyle = "#0a1d37";
  ctx.font = "bold 15px 'Cinzel', serif, Georgia";
  ctx.fillText("UNIVERSIDAD NACIONAL DEL COMAHUE", 256, 75);

  ctx.fillStyle = "#475569";
  ctx.font = "11.5px 'Cinzel', serif, Georgia";
  ctx.fillText("COMPLEJO UNIVERSITARIO REGIONAL ZONA ATLÁNTICA Y SUR", 256, 95);

  ctx.fillStyle = "#64748b";
  ctx.font = "bold 10.5px sans-serif";
  ctx.fillText("DEPARTAMENTO DE ADMINISTRACIÓN PÚBLICA", 256, 113);

  // Filete divisorio dorado
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(110, 125);
  ctx.lineTo(402, 125);
  ctx.stroke();

  // Escudo / Sol central académico
  ctx.fillStyle = "#d4af37";
  ctx.beginPath();
  ctx.arc(256, 178, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#faf7ee";
  ctx.beginPath();
  ctx.arc(256, 178, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0f2d59";
  ctx.font = "bold 14px serif";
  ctx.fillText("CURZAS", 256, 183);

  // Título oficial de tesina
  ctx.fillStyle = "#0f2d59";
  ctx.font = "bold 18px 'Cinzel', serif, Georgia";
  ctx.fillText("PROYECTO DE TFG • RES. 266/23", 256, 255);

  ctx.fillStyle = "#b45309";
  ctx.font = "bold 12.5px 'Cinzel', serif, Georgia";
  ctx.fillText("SEMINARIO DE INTEGRACIÓN Y APLICACIÓN", 256, 280);

  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 300);
  ctx.lineTo(372, 300);
  ctx.stroke();

  ctx.fillStyle = "#1e293b";
  ctx.font = "italic 12.5px Georgia, serif";
  ctx.fillText("«Evaluación del Desempeño Docente y Factibilidad", 256, 338);
  ctx.fillText("de un Modelo de Retroalimentación 360° (2027)»", 256, 358);

  // Recuadro institucional del postulante
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(70, 408, 372, 120);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.strokeRect(70, 408, 372, 120);

  ctx.fillStyle = "#0a1d37";
  ctx.font = "bold 10.5px sans-serif";
  ctx.fillText("TESISTA / AUTOR:", 256, 433);

  ctx.fillStyle = "#0f2d59";
  ctx.font = "bold 13.5px 'Cinzel', serif, Georgia";
  ctx.fillText("HÉCTOR DANIEL AYARACHI FUENTES", 256, 458);

  ctx.fillStyle = "#475569";
  ctx.font = "600 11px sans-serif";
  ctx.fillText("Lic. en Gestión de Recursos Humanos (CCC) • Leg. CURZA-8284", 256, 482);
  ctx.fillText("Sede Viedma y Red de 10 Nodos Territoriales", 256, 503);

  // Pie y radicación geográfica
  ctx.fillStyle = "#475569";
  ctx.font = "bold 11px 'Cinzel', serif, Georgia";
  ctx.fillText("VIEDMA • RÍO NEGRO • REPÚBLICA ARGENTINA", 256, 685);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText("CURZAS–UNCo • SIA 2026 / Ejecución 2027", 256, 705);

  _tfgRightPageTex = new THREE.CanvasTexture(canvas);
  return _tfgRightPageTex;
}

window.Presentation3D_Objects["anim_01"] = {
  build(engine, g) {
    // 1. Basamento monumental de museo (ampliado para el equipo constructor en la base)
    engine.createMuseumPlinth(g, 1.78, 0.22, -1.22);

    // 2. Pedestal secundario octogonal de granito negro y molduras de latón
    const pedestalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.44, 0.10, 16),
      engine.graniteMat(0x0f172a, 0.35, 0.25)
    );
    pedestalBase.position.y = -1.06;
    pedestalBase.receiveShadow = true;
    g.add(pedestalBase);

    const footRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.37, 0.022, 16, 48),
      engine.brassMat()
    );
    footRing.rotation.x = Math.PI / 2;
    footRing.position.y = -1.01;
    g.add(footRing);

    const footCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.04, 32),
      engine.brassMat()
    );
    footCap.position.y = -0.98;
    g.add(footCap);

    // 3. Columna clásica acanalada en mármol de Carrara marfil
    const columnShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.135, 0.90, 32),
      engine.marbleMat(0xf8fafc, 0.25)
    );
    columnShaft.position.y = -0.52;
    columnShaft.castShadow = true;
    columnShaft.receiveShadow = true;
    g.add(columnShaft);

    // Anillos / collares decorativos de latón en el fuste
    const collarY = [-0.88, -0.52, -0.16];
    collarY.forEach((cy, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.128 - idx * 0.007, 0.012, 16, 32),
        engine.brassMat()
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = cy;
      g.add(ring);
    });

    // 4. Capitel clásico y ábaco de montaje
    const capitalFlared = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.11, 0.08, 32),
      engine.brassMat(0xd4af37)
    );
    capitalFlared.position.y = -0.03;
    g.add(capitalFlared);

    const capitalAbacus = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.04, 0.28),
      engine.graniteMat(0x0f172a)
    );
    capitalAbacus.position.y = 0.03;
    g.add(capitalAbacus);

    // 5. Cuna mecánica de latón maquinado y horquilla de muñones (Yoke)
    const yokeGroup = new THREE.Group();
    yokeGroup.position.y = 0.05;

    const yokeBeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.05, 0.14),
      engine.brassMat()
    );
    yokeBeam.position.y = 0.025;
    yokeGroup.add(yokeBeam);

    const yokeLeft = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.30, 0.12),
      engine.brassMat()
    );
    yokeLeft.position.set(-0.30, 0.15, 0);
    yokeGroup.add(yokeLeft);

    const yokeRight = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.30, 0.12),
      engine.brassMat()
    );
    yokeRight.position.set(0.30, 0.15, 0);
    yokeGroup.add(yokeRight);

    // Muñones de pivote y volantes estriados de bloqueo a cada lado
    [-0.34, 0.34].forEach(px => {
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.05, 24),
        engine.goldMat()
      );
      pin.rotation.z = Math.PI / 2;
      pin.position.set(px, 0.24, 0);
      yokeGroup.add(pin);

      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.025, 24),
        engine.brassMat()
      );
      knob.rotation.z = Math.PI / 2;
      knob.position.set(px + (px > 0 ? 0.025 : -0.025), 0.24, 0);
      yokeGroup.add(knob);
    });

    // Cuadrante graduado de inclinación (sector angular a 32°)
    const sectorArc = new THREE.Mesh(
      new THREE.TorusGeometry(0.18, 0.012, 12, 32, Math.PI / 2),
      engine.brassMat()
    );
    sectorArc.position.set(-0.31, 0.24, 0);
    sectorArc.rotation.y = Math.PI / 2;
    sectorArc.rotation.z = Math.PI * 0.15;
    yokeGroup.add(sectorArc);

    g.add(yokeGroup);

    // 6. Atril basculante de caoba noble pulida con ángulo de lectura a 32°
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, 0.29, 0);
    deskGroup.rotation.x = (32 * Math.PI) / 180;

    const mahoganyMat = new THREE.MeshStandardMaterial({
      color: 0x361605, // Caoba profunda oscura pulida
      roughness: 0.26,
      metalness: 0.06
    });

    // Tablero principal de caoba biselado
    const deskPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.045, 1.04),
      mahoganyMat
    );
    deskPlate.castShadow = true;
    deskPlate.receiveShadow = true;
    deskGroup.add(deskPlate);

    // Moldura perimetral dorada
    const deskTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.40, 0.048, 0.02),
      engine.brassMat(0xd4af37)
    );
    deskTrim.position.set(0, 0, -0.52);
    deskGroup.add(deskTrim);

    // 4 Cantoneras de latón labrado en las esquinas del atril
    const cornerOffsets = [
      [-0.67, -0.50], [0.67, -0.50],
      [-0.67, 0.50], [0.67, 0.50]
    ];
    cornerOffsets.forEach(([cx, cz]) => {
      const corner = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.05, 0.10),
        engine.brassMat(0xd4af37)
      );
      corner.position.set(cx, 0.005, cz);
      deskGroup.add(corner);
    });

    // Reborde de retención inferior de caoba con chapa frontal de latón
    const ledgeMahogany = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.09, 0.06),
      mahoganyMat
    );
    ledgeMahogany.position.set(0, 0.05, 0.49);
    deskGroup.add(ledgeMahogany);

    const ledgeBrass = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.065, 0.015),
      engine.brassMat(0xd4af37)
    );
    ledgeBrass.position.set(0, 0.05, 0.525);
    deskGroup.add(ledgeBrass);

    // Medallón central de latón en el reborde inferior
    const ledgeSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.02, 24),
      engine.goldMat()
    );
    ledgeSeal.rotation.x = Math.PI / 2;
    ledgeSeal.position.set(0, 0.05, 0.535);
    deskGroup.add(ledgeSeal);

    // Pinzas sujetapáginas articuladas de latón (page-clamps) a izquierda y derecha
    [-0.44, 0.44].forEach(px => {
      const clampFinger = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.075, 0.14),
        engine.brassMat()
      );
      clampFinger.position.set(px, 0.08, 0.46);
      clampFinger.rotation.x = -0.25;
      deskGroup.add(clampFinger);
    });

    // 7. El Gran Tomo Abierto de Tesina (UNCo - CURZAS)
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, 0.055, 0.02);

    // Tapas duras en cuero azul marino UNCo con filetes dorados
    const coverTex = getTFGCoverTexture();
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x091a32,
      map: coverTex,
      roughness: 0.35,
      metalness: 0.15
    });

    const leftCover = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.028, 0.84), coverMat);
    leftCover.position.set(-0.295, 0.018, 0);
    leftCover.rotation.z = -0.06;
    leftCover.castShadow = true;
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.028, 0.84), coverMat);
    rightCover.position.set(0.295, 0.018, 0);
    rightCover.rotation.z = 0.06;
    rightCover.castShadow = true;
    bookGroup.add(rightCover);

    // Lomo curvado inferior de cuero azul
    const spineGeom = new THREE.CylinderGeometry(0.055, 0.055, 0.84, 16, 1, false, Math.PI, Math.PI);
    const spineMesh = new THREE.Mesh(spineGeom, coverMat);
    spineMesh.rotation.x = Math.PI / 2;
    spineMesh.rotation.y = Math.PI / 2;
    spineMesh.position.set(0, -0.01, 0);
    bookGroup.add(spineMesh);

    // 5 Nervaduras de lomo doradas (embossed gold ribs)
    const ribZ = [-0.32, -0.16, 0, 0.16, 0.32];
    ribZ.forEach(rz => {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(0.058, 0.009, 12, 16, Math.PI),
        engine.goldMat()
      );
      rib.rotation.x = Math.PI / 2;
      rib.rotation.y = Math.PI / 2;
      rib.position.set(0, -0.01, rz);
      bookGroup.add(rib);
    });

    // 8. Bloque de hojas con corte dorado brillante (Gilded edges)
    const goldEdgeMat = engine.goldMat();
    const leftBlockBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.04, 0.78), goldEdgeMat);
    leftBlockBase.position.set(-0.28, 0.042, 0);
    leftBlockBase.rotation.z = -0.05;
    bookGroup.add(leftBlockBase);

    const rightBlockBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.04, 0.78), goldEdgeMat);
    rightBlockBase.position.set(0.28, 0.042, 0);
    rightBlockBase.rotation.z = 0.05;
    bookGroup.add(rightBlockBase);

    // 9. Hojas superiores abiertas con textura pergamino de alta definición
    const leftPageTex = getTFGLeftPageTexture();
    const leftPageMat = new THREE.MeshBasicMaterial({
      map: leftPageTex,
      toneMapped: false
    });
    const leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.015, 0.76), leftPageMat);
    leftPage.position.set(-0.275, 0.068, 0);
    leftPage.rotation.z = -0.045;
    bookGroup.add(leftPage);

    const rightPageTex = getTFGRightPageTexture();
    const rightPageMat = new THREE.MeshBasicMaterial({
      map: rightPageTex,
      toneMapped: false
    });
    const rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.015, 0.76), rightPageMat);
    rightPage.position.set(0.275, 0.068, 0);
    rightPage.rotation.z = 0.045;
    bookGroup.add(rightPage);

    // 10. Medallón ceremonial en bajo relieve apoyado plano sobre el cabezal superior
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0, 0.068, -0.34);

    const sealBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.058, 0.012, 36),
      engine.brassMat(0xd4af37)
    );
    sealGroup.add(sealBase);

    const sealRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.056, 0.006, 16, 36),
      engine.goldMat()
    );
    sealRim.rotation.x = Math.PI / 2;
    sealRim.position.y = 0.006;
    sealGroup.add(sealRim);

    const sealSun = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.015, 16),
      engine.goldMat()
    );
    sealSun.position.y = 0.004;
    sealGroup.add(sealSun);

    bookGroup.add(sealGroup);

    // 11. Cinta señaladora fina de seda borgoña/dorado alojada sutilmente en el pliegue central
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b, // Seda carmesí ceremonial universitaria
      roughness: 0.38,
      metalness: 0.14
    });

    const ribbonTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.005, 0.78),
      ribbonMat
    );
    ribbonTop.position.set(0.012, 0.060, 0.04);
    ribbonTop.rotation.y = -0.02;
    bookGroup.add(ribbonTop);

    // Cola colgante de la cinta que cae con gracia por delante del reborde de caoba
    const ribbonTail = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, 0.24, 0.006),
      ribbonMat
    );
    ribbonTail.position.set(0.022, -0.05, 0.54);
    ribbonTail.rotation.x = 0.16;
    deskGroup.add(ribbonTail);

    deskGroup.add(bookGroup);
    g.add(deskGroup);

    // Cartela superior institucional y placa frontal de museo
    const titleLabel = engine.createLabelSprite(
      "PROYECTO DE TFG (2027)",
      "Evaluación Docente y Modelo 360° • CURZAS–UNCo",
      "#0f2d59",
      true,
      { x: 1.48 }
    );
    titleLabel.position.set(0, 1.06, 0);
    g.add(titleLabel);

    const frontPlaque = engine.createMountedPlaque(
      1.02,
      0.26,
      "CARÁTULA OFICIAL TFG",
      "Res. CD-CURZA N° 266/23 • SIA 2026",
      ["SEDE VIEDMA Y 10 NODOS"],
      { theme: "dark", floorY: -1.0385 }
    );
    frontPlaque.position.set(0, 0, 1.14);
    g.add(frontPlaque);

    // ── OBRA DEL PROYECTO: 3 Davids construyendo una casita de madera ──
    const floorY = -1.0385;
    const slateMat = engine.graniteMat(0x1e293b, 0.50, 0.16);
    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.48);
    const goldMat = engine.goldMat(0xe2b84a);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xb07d44, roughness: 0.72, metalness: 0.04 });
    const woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x855324, roughness: 0.78, metalness: 0.04 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.78 });

    const makePad = (x, z, r, rimHex) => {
      const grp = new THREE.Group();
      grp.position.set(x, floorY, z);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.06, 0.036, 28), slateMat);
      b.position.y = 0.018;
      b.castShadow = true;
      b.receiveShadow = true;
      grp.add(b);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.96, 0.010, 28), ivoryMat);
      top.position.y = 0.041;
      top.receiveShadow = true;
      grp.add(top);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.97, 0.006, 10, 32), engine.brassMat(rimHex));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.038;
      grp.add(rim);
      g.add(grp);
      return floorY + 0.046;
    };

    const makePlank = (len = 0.28) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.022, 0.056), woodMat);
      m.castShadow = true;
      return m;
    };

    // 1) Acopio de madera a la izquierda
    const depotTopY = makePad(-1.02, 0.44, 0.26, 0x0d8c7b);
    for (let i = 0; i < 4; i++) {
      const p = makePlank(0.30);
      p.position.set(-1.02 + (i % 2 === 0 ? -0.02 : 0.02), depotTopY + 0.011 + i * 0.023, 0.44 + (i % 2 === 0 ? -0.03 : 0.03));
      p.rotation.y = i % 2 === 0 ? 0.18 : -0.14;
      g.add(p);
    }

    // 2) Casita de madera en construcción a la derecha (estructura + medio techo clavado)
    const houseX = 0.98;
    const houseZ = 0.02;
    const houseGrp = new THREE.Group();
    houseGrp.position.set(houseX, floorY, houseZ);

    const hSlab = new THREE.Mesh(engine.getRoundedBoxGeo(0.62, 0.048, 0.52, 0.010, 2), slateMat);
    hSlab.position.y = 0.024;
    hSlab.castShadow = true;
    hSlab.receiveShadow = true;
    houseGrp.add(hSlab);
    const hFloor = new THREE.Mesh(engine.getRoundedBoxGeo(0.56, 0.014, 0.46, 0.004, 2), woodDarkMat);
    hFloor.position.y = 0.055;
    houseGrp.add(hFloor);

    const hY0 = 0.062;
    const postH = 0.36;
    [[-0.24, -0.19], [0.24, -0.19], [-0.24, 0.19], [0.24, 0.19]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.036, postH, 0.036), woodDarkMat);
      post.position.set(px, hY0 + postH / 2, pz);
      post.castShadow = true;
      houseGrp.add(post);
    });
    // Paredes bajas laterales/traseras de tablas en avance
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.22, 0.024), woodMat);
    backWall.position.set(0, hY0 + 0.11, -0.19);
    houseGrp.add(backWall);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.18, 0.40), woodMat);
    rightWall.position.set(0.24, hY0 + 0.09, 0);
    houseGrp.add(rightWall);

    // Vigas superiores del techo
    [-0.19, 0.19].forEach((bz) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.032, 0.036), woodDarkMat);
      beam.position.set(0, hY0 + postH, bz);
      houseGrp.add(beam);
    });
    [-0.24, 0.24].forEach((bx) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.032, 0.44), woodDarkMat);
      beam.position.set(bx, hY0 + postH, 0);
      houseGrp.add(beam);
    });
    // Cumbrera + cabios a dos aguas
    const ridgeY = hY0 + postH + 0.20;
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.034, 0.46), woodDarkMat);
    ridge.position.set(0, ridgeY, 0);
    houseGrp.add(ridge);
    [-0.18, 0.0, 0.18].forEach((rz) => {
      [-1, 1].forEach((side) => {
        const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.026), woodMat);
        rafter.position.set(side * 0.125, hY0 + postH + 0.10, rz);
        rafter.rotation.z = side * -0.68;
        houseGrp.add(rafter);
      });
    });
    // Faldón izquierdo ya entablado + tabla derecha en colocación
    const roofDone = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.018, 0.44), new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.68 }));
    roofDone.position.set(-0.135, hY0 + postH + 0.115, 0);
    roofDone.rotation.z = 0.68;
    roofDone.castShadow = true;
    houseGrp.add(roofDone);

    // Chispita dorada al clavar en la viga frontal
    const nailSpark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.036, 0),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.0 })
    );
    nailSpark.position.set(-0.12, hY0 + postH + 0.04, 0.20);
    houseGrp.add(nailSpark);
    g.add(houseGrp);

    // 3) David #1: CARGADOR (camina trayendo madera desde el acopio hasta el pasador)
    const carrierFig = engine.createClassicalFigure({
      scale: 0.36,
      pose: "open",
      togaColor: 0x0d8c7b,
      laurel: true
    });
    carrierFig.position.set(-0.68, floorY, 0.64);
    carrierFig.rotation.y = Math.PI / 2;
    const carrierPlank = makePlank(0.28);
    carrierFig.add(carrierPlank);
    g.add(carrierFig);

    // 4) David #2: PASADOR (recibe la tabla del cargador y se la pasa al carpintero)
    const passerTopY = makePad(0.38, 0.56, 0.155, 0xd98a0b);
    const passerFig = engine.createClassicalFigure({
      scale: 0.36,
      pose: "open",
      togaColor: 0xd98a0b,
      laurel: true
    });
    passerFig.position.set(0.38, passerTopY, 0.56);
    passerFig.rotation.y = -0.35;
    const passerPlank = makePlank(0.26);
    passerFig.add(passerPlank);
    g.add(passerFig);

    // 5) David #3: CARPINTERO (martilla y clava la madera en la casita)
    const carpTopY = makePad(0.92, 0.52, 0.16, 0x1652c4);
    const carpFig = engine.createClassicalFigure({
      scale: 0.38,
      pose: "open",
      togaColor: 0x1652c4,
      laurel: true
    });
    carpFig.position.set(0.92, carpTopY, 0.52);
    carpFig.rotation.y = Math.PI - 0.25; // Mirando hacia la casita (lado 3/4 legible)
    // Martillo en mano derecha
    const hammer = new THREE.Group();
    const hHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.010, 0.15, 8), woodDarkMat);
    hHandle.position.y = 0.06;
    const hHead = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.028, 0.026), steelMat);
    hHead.position.y = 0.13;
    hammer.add(hHandle, hHead);
    carpFig.add(hammer);
    g.add(carpFig);

    engine.anim01_desk = deskGroup;
    engine.anim01_ribbonTail = ribbonTail;
    engine.anim01_build = {
      floorY,
      carrierFig, carrierPlank,
      passerFig, passerPlank,
      carpFig, hammer,
      nailSpark,
      tmpV: new THREE.Vector3(),
      tmpV2: new THREE.Vector3()
    };
  },

  animate(engine, t) {
    // Oscilación suave de suspensión (breathing effect)
    if (engine.anim01_desk) {
      engine.anim01_desk.position.y = 0.29 + Math.sin(t * 1.4) * 0.006;
    }
    // Ondulación de la cinta de seda ceremonial
    if (engine.anim01_ribbonTail) {
      engine.anim01_ribbonTail.rotation.z = Math.sin(t * 1.8) * 0.06;
      engine.anim01_ribbonTail.rotation.x = 0.18 + Math.cos(t * 1.5) * 0.04;
    }

    // Coreografía de construcción de la casita (ciclo de 5.2 s)
    const B = engine.anim01_build;
    if (!B) return;
    const p = (t % 5.2) / 5.2;

    // 1. CARGADOR: camina trayendo tabla (0..0.45) -> entrega (0.45..0.55) -> vuelve sin tabla (0.55..1.0)
    const goingRight = p < 0.50;
    const walkU = goingRight ? (p / 0.50) : ((p - 0.50) / 0.50);
    const smoothX = goingRight
      ? -0.78 + walkU * 0.88
      : 0.10 - walkU * 0.88;
    const isPausing = p > 0.44 && p < 0.56;
    const stride = t * 7.4;
    const pump = isPausing ? 0 : Math.sin(stride);
    const carrying = p < 0.48;
    B.carrierFig.position.set(smoothX, B.floorY + Math.abs(pump) * 0.016, 0.64);
    B.carrierFig.rotation.y += ((goingRight ? Math.PI / 2 : -Math.PI / 2) - B.carrierFig.rotation.y) * 0.14;
    const cPose = engine.applyDavidPose(B.carrierFig, {
      uBreath: 0.048,
      uTorsoPitch: carrying ? 0.16 : 0.08,
      uTorsoYaw: pump * 0.16,
      uHeadPitch: -0.04,
      uLeftArmX: carrying ? 1.12 : 1.32 + pump * 0.34,
      uLeftArmZ: carrying ? -0.22 : 0.18,
      uRightArmX: carrying ? 1.12 : 1.32 - pump * 0.34,
      uRightArmZ: carrying ? 0.22 : -0.18,
      uLeftLegX: -pump * 0.62,
      uRightLegX: pump * 0.62
    }, { style: "energetic" });
    B.carrierPlank.visible = carrying;
    if (carrying) {
      const lp = engine.evalDavidHandLocal("left", 0.36, cPose, B.tmpV);
      const rp = engine.evalDavidHandLocal("right", 0.36, cPose, B.tmpV2);
      B.carrierPlank.position.set((lp.x + rp.x) * 0.5, (lp.y + rp.y) * 0.5 + 0.018, (lp.z + rp.z) * 0.5 + 0.02);
      B.carrierPlank.rotation.set(0.08, 0, Math.PI * 0.02);
    }

    // 2. PASADOR: gira hacia el cargador para recibir (0.35..0.55) -> gira a la casita y la pasa al carpintero
    const hasPassPlank = p >= 0.48 && p < 0.88;
    const turnToCarp = p < 0.52 ? -0.88 : (p < 0.86 ? 0.92 : -0.15);
    B.passerFig.rotation.y += (turnToCarp - B.passerFig.rotation.y) * 0.10;
    const passLift = hasPassPlank ? Math.sin(((p - 0.48) / 0.40) * Math.PI) : 0;
    const pPose = engine.applyDavidPose(B.passerFig, {
      uBreath: 0.036,
      uTorsoPitch: 0.10,
      uTorsoYaw: Math.sin(t * 1.4) * 0.08,
      uHeadPitch: -0.06 * passLift,
      uLeftArmX: hasPassPlank ? 1.08 - passLift * 0.22 : 1.50,
      uLeftArmZ: hasPassPlank ? -0.22 : 0.22,
      uRightArmX: hasPassPlank ? 1.08 - passLift * 0.22 : 1.24,
      uRightArmZ: hasPassPlank ? 0.22 : 0.16
    }, { style: "graceful" });
    B.passerPlank.visible = hasPassPlank;
    if (hasPassPlank) {
      const lp = engine.evalDavidHandLocal("left", 0.36, pPose, B.tmpV);
      const rp = engine.evalDavidHandLocal("right", 0.36, pPose, B.tmpV2);
      B.passerPlank.position.set((lp.x + rp.x) * 0.5, (lp.y + rp.y) * 0.5 + 0.018, (lp.z + rp.z) * 0.5 + 0.02);
      B.passerPlank.rotation.set(0.06, 0.05, 0);
    }

    // 3. CARPINTERO: martilla rítmicamente la viga de la casita con chispitas doradas
    const hitCycle = (t * 2.3) % 1.0;
    const swing = hitCycle < 0.55
      ? Math.sin((hitCycle / 0.55) * Math.PI * 0.5) // Sube martillo
      : 1 - Math.pow((hitCycle - 0.55) / 0.45, 0.55); // ¡Golpe rápido abajo!
    const carpPose = engine.applyDavidPose(B.carpFig, {
      uBreath: 0.042,
      uTorsoPitch: 0.14 - swing * 0.10,
      uTorsoYaw: -0.10 + swing * 0.12,
      uHeadPitch: 0.10 - swing * 0.08,
      uLeftArmX: 1.18, // Sostiene la tabla
      uLeftArmZ: -0.18,
      uRightArmX: 1.16 - swing * 0.82, // Arco amplio de martillazo
      uRightArmZ: 0.18
    }, { style: "heroic" });
    const hr = engine.evalDavidHandLocal("right", 0.38, carpPose, B.tmpV);
    B.hammer.position.set(hr.x, hr.y + 0.01, hr.z + 0.015);
    B.hammer.rotation.set(0.45 + (1 - swing) * 0.95, 0, -0.12);

    // Chispa dorada justo en el impacto del martillo
    const impact = hitCycle > 0.86 ? (1 - (hitCycle - 0.86) / 0.14) : 0;
    B.nailSpark.material.opacity = impact * 0.92;
    B.nailSpark.scale.setScalar(0.3 + impact * 1.15);
    B.nailSpark.rotation.y = t * 5.0;
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 2. PRESENTACIÓN DEL TESISTA: Credencial Profesional & Monolito de Carrera
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_02"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.35, 0.22, -1.22);

    // 1. Basamento monumental de granito negro y caoba noble
    const pedestalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.42, 0.10, 16),
      engine.graniteMat(0x0f172a, 0.35, 0.25)
    );
    pedestalBase.position.y = -1.06;
    pedestalBase.receiveShadow = true;
    g.add(pedestalBase);

    const footRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.02, 16, 48),
      engine.brassMat()
    );
    footRing.rotation.x = Math.PI / 2;
    footRing.position.y = -1.01;
    g.add(footRing);

    // Fuste de caoba oscura con cantoneras de latón
    const shaftChassis = engine.createMachinedChassis(0.44, 0.78, 0.28, { color: 0x2e1204 });
    shaftChassis.position.y = -0.58;
    g.add(shaftChassis);

    // Capitel de latón maquinado
    const capitalMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.05, 0.32),
      engine.brassMat(0xd4af37)
    );
    capitalMesh.position.y = -0.16;
    g.add(capitalMesh);

    // 2. Credencial académica flotante en marco de latón pulido y cristal esmerilado
    const cardGroup = new THREE.Group();
    cardGroup.position.set(0, 0.30, 0);

    // Marco exterior con cantoneras doradas
    const frameMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 1.32, 0.045),
      engine.brassMat(0xd4af37)
    );
    frameMesh.castShadow = true;
    cardGroup.add(frameMesh);

    // 4 Cantoneras angulares en las esquinas de la credencial
    const cx = 0.43;
    const cy = 0.63;
    [[-cx, -cy], [cx, -cy], [-cx, cy], [cx, cy]].forEach(([x, y]) => {
      const corner = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.10, 0.055),
        engine.goldMat(0xffd700)
      );
      corner.position.set(x, y, 0);
      cardGroup.add(corner);
    });

    // Cuerpo de vidrio templado translúcido esmerilado
    const cardGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 1.26, 0.035),
      engine.glassMat(0xf8fafc, { opacity: 0.85, roughness: 0.08 })
    );
    cardGroup.add(cardGlass);

    // 3. Escudo oficial UNCo en alto relieve superior
    const seal = engine.createAcademicSeal(0.10);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, 0.44, 0.028);
    cardGroup.add(seal);

    // 4. Placa técnica grabada con datos de identidad del tesista
    const infoPlaque = engine.createEngravedPlaque(
      0.80,
      0.44,
      "HÉCTOR DANIEL AYARACHI FUENTES",
      "Tec. Sup. en RRHH • Legajo CURZA-8284 • DNI 35.492.138",
      ["CURZAS", "UNIVERSIDAD NACIONAL DEL COMAHUE", "TFG 2026/2027"],
      { theme: "dark" }
    );
    infoPlaque.position.set(0, 0.08, 0.024);
    cardGroup.add(infoPlaque);

    // 5. Dial graduado de progreso académico hacia la Licenciatura (100% completado / En Defensa)
    const progDial = engine.createGraduatedDial(0.14, {
      divisions: 40,
      isPercentage: true,
      title: "100%",
      sub: "DEFENSA",
      theme: "dark"
    });
    progDial.rotation.x = Math.PI / 2;
    progDial.position.set(0, -0.38, 0.035);
    if (progDial.needle) {
      progDial.needle.rotation.y = -Math.PI * 0.75;
    }
    cardGroup.add(progDial);

    g.add(cardGroup);

    // Cartela flotante superior
    const label = engine.createLabelSprite(
      "HÉCTOR DANIEL AYARACHI FUENTES",
      "Tec. Sup. en RRHH • Legajo CURZA-8284 • CURZAS-UNCo",
      "#0f2d59",
      true
    );
    label.position.set(0, 1.20, 0);
    g.add(label);

    engine.anim02_card = cardGroup;
    engine.anim02_dial = progDial;
  },

  animate(engine, t) {
    if (engine.anim02_card) {
      engine.anim02_card.position.y = 0.30 + Math.sin(t * 1.5) * 0.015;
      engine.anim02_card.rotation.y = Math.sin(t * 0.7) * 0.04;
    }
    if (engine.anim02_dial && engine.anim02_dial.needle) {
      engine.anim02_dial.needle.rotation.y = -Math.PI * 0.75 + Math.sin(t * 2.0) * 0.05;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 3. ÍNDICE GENERAL DE LA EXPOSICIÓN: Podio Monumental de las 3 Secciones
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_03"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.66, 0.22, -1.22);

    const foundationGroup = new THREE.Group();
    foundationGroup.position.set(0, -0.14, 0);

    // Zócalo transversal unificador de caoba oscura
    const baseBridge = engine.createMachinedChassis(2.48, 0.08, 0.72, { color: 0x2e1204 });
    baseBridge.position.set(0, -0.86, 0);
    foundationGroup.add(baseBridge);

    const items = [
      { x: -0.92, z: 0.06, h: 0.70, num: "1", title: "EL PROBLEMA", sub: "Ámbito y Objetivos", meta: "EJE 1 • F3–F7", accent: "#0d8c7b", labelOffY: 0.68 },
      { x: 0.00, z: -0.06, h: 0.92, num: "2", title: "ESTADO Y TEORÍA", sub: "Marco y Antecedentes", meta: "EJE 2 • F8–F11", accent: "#1652c4", labelOffY: 0.74 },
      { x: 0.92, z: 0.06, h: 1.12, num: "3", title: "METODOLOGÍA", sub: "CUAL + cuan • Ética", meta: "EJE 3 • F12–F15", accent: "#d98a0b", labelOffY: 0.80 }
    ];

    // Placa frontal grande y nítida (toneMapped: false) para lectura instantánea en cada bloque
    const makeBigAxisPlaque = (w, h, num, title, sub, meta, accentHex) => {
      const grp = new THREE.Group();
      const frame = new THREE.Mesh(
        engine.getRoundedBoxGeo(w + 0.022, h + 0.022, 0.018, 0.008, 2),
        engine.goldMat(0xe2b84a)
      );
      grp.add(frame);

      const cw = 768;
      const ch = Math.max(512, Math.round(cw * (h / w)));
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");

      ctx.fillStyle = "#0d2346";
      ctx.fillRect(0, 0, cw, ch);

      // Franja superior de color de eje
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, cw, 28);

      // Marco interior fino dorado
      ctx.strokeStyle = "rgba(226, 184, 74, 0.78)";
      ctx.lineWidth = 6;
      ctx.strokeRect(24, 42, cw - 48, ch - 66);

      // Número gigante dentro de círculo dorado arriba
      const cyNum = Math.round(ch * 0.25);
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.arc(cw / 2, cyNum, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 84px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(num, cw / 2, cyNum + 3);

      // Título principal grande en dorado cálido (autoajustado)
      const drawFit = (txt, maxPx, minPx, weight, fontFam, color, yPos) => {
        let px = maxPx;
        ctx.font = `${weight} ${px}px ${fontFam}`;
        while (px > minPx && ctx.measureText(txt).width > cw - 84) {
          px -= 3;
          ctx.font = `${weight} ${px}px ${fontFam}`;
        }
        ctx.fillStyle = color;
        ctx.fillText(txt, cw / 2, yPos);
      };

      drawFit(title, 82, 46, "900", "'Cinzel', 'Inter', Georgia, serif", "#fde68a", Math.round(ch * 0.52));

      // Línea divisoria sutil
      ctx.strokeStyle = "rgba(226, 184, 74, 0.65)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(110, Math.round(ch * 0.62));
      ctx.lineTo(cw - 110, Math.round(ch * 0.62));
      ctx.stroke();

      // Subtítulo grande en blanco puro
      drawFit(sub, 58, 36, "700", "'Inter', Arial, sans-serif", "#ffffff", Math.round(ch * 0.72));

      // Pastilla inferior EJE • FILMINAS
      const pillW = 460;
      const pillH = 74;
      const pillY = Math.round(ch * 0.87) - pillH / 2;
      ctx.fillStyle = accentHex;
      ctx.fillRect((cw - pillW) / 2, pillY, pillW, pillH);
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 3;
      ctx.strokeRect((cw - pillW) / 2, pillY, pillW, pillH);
      drawFit(meta, 42, 30, "800", "'Inter', Arial, sans-serif", "#ffffff", Math.round(ch * 0.87) + 2);

      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
      );
      face.position.z = 0.011;
      grp.add(face);
      return grp;
    };

    // Helper para mini insignias expresivas ("!", "?", estrellas de flex) en estilo marfil/oro
    const makeBadgeSprite = (symbol, accentHex, size = 0.095) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fdfcf9";
      ctx.beginPath();
      ctx.arc(64, 64, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = "#e2b84a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(64, 64, 46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = accentHex;
      ctx.font = "900 66px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(symbol, 64, 68);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(size, size, 1);
      return sp;
    };

    // Helper para superficie reflectante del espejo con silueta del David haciendo fuerza
    const makeMirrorTex = () => {
      const cw = 256;
      const ch = 384;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");

      const grad = ctx.createLinearGradient(0, 0, cw, ch);
      grad.addColorStop(0, "#e0f2fe");
      grad.addColorStop(0.42, "#bae6fd");
      grad.addColorStop(0.7, "#e8f4fc");
      grad.addColorStop(1, "#93c5fd");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      // Destellos diagonales de cristal
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.lineTo(84, 0);
      ctx.lineTo(0, 148);
      ctx.lineTo(0, 96);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(148, 0);
      ctx.lineTo(176, 0);
      ctx.lineTo(0, 272);
      ctx.lineTo(0, 234);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Reflejo estilizado del David haciendo doble bíceps en el espejo
      ctx.save();
      ctx.translate(cw / 2, ch * 0.57);
      ctx.globalAlpha = 0.80;

      // Piernas marfil
      ctx.fillStyle = "#f6f2ea";
      ctx.fillRect(-26, 48, 20, 74);
      ctx.fillRect(6, 48, 20, 74);

      // Brazos en pose doble bíceps (elevados y flexionados hacia adentro)
      ctx.strokeStyle = "#f6f2ea";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-36, -34);
      ctx.lineTo(-82, -26);
      ctx.lineTo(-76, -86);
      ctx.moveTo(36, -34);
      ctx.lineTo(82, -26);
      ctx.lineTo(76, -86);
      ctx.stroke();

      // Túnica jade esmeralda
      ctx.fillStyle = "#0d9583";
      ctx.beginPath();
      ctx.moveTo(-38, -42);
      ctx.lineTo(38, -42);
      ctx.lineTo(30, 8);
      ctx.lineTo(44, 62);
      ctx.lineTo(-44, 62);
      ctx.lineTo(-30, 8);
      ctx.closePath();
      ctx.fill();

      // Cinturón dorado
      ctx.fillStyle = "#e2b84a";
      ctx.fillRect(-31, 4, 62, 12);

      // Cabeza y rizos clásicos
      ctx.fillStyle = "#f6f2ea";
      ctx.beginPath();
      ctx.arc(0, -76, 26, 0, Math.PI * 2);
      ctx.fill();

      // Destellos dorados junto a los bíceps
      ctx.fillStyle = "#e2b84a";
      [[-84, -56], [84, -56]].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(sx, sy - 16);
        ctx.lineTo(sx + 5, sy - 5);
        ctx.lineTo(sx + 16, sy);
        ctx.lineTo(sx + 5, sy + 5);
        ctx.lineTo(sx, sy + 16);
        ctx.lineTo(sx - 5, sy + 5);
        ctx.lineTo(sx - 16, sy);
        ctx.lineTo(sx - 5, sy - 5);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    engine.anim03_blocks = [];
    engine.anim03_rings = null;
    engine.anim03_prism = null;
    engine.anim03_actors = {
      arguers: [],
      badges: [],
      flexer: null,
      sparkles: [],
      actor: null,
      audience: [],
      flashes: []
    };

    items.forEach((item, idx) => {
      const blockGroup = new THREE.Group();
      blockGroup.userData.baseY = -0.82 + item.h / 2;
      blockGroup.position.set(item.x, blockGroup.userData.baseY, item.z);

      const plinthFoot = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.07, 0.56),
        engine.graniteMat(0x0f172a, 0.38, 0.22)
      );
      plinthFoot.position.y = -item.h / 2 + 0.035;
      blockGroup.add(plinthFoot);

      const blockMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.50, item.h - 0.12, 0.50),
        engine.marbleMat(0xfdfbf7, 0.28)
      );
      blockMesh.position.y = 0.01;
      blockMesh.castShadow = true;
      blockMesh.receiveShadow = true;
      blockGroup.add(blockMesh);

      const plaqueH = Math.min(item.h - 0.19, 0.62);
      const plaque = makeBigAxisPlaque(
        0.46,
        plaqueH,
        item.num,
        item.title,
        item.sub,
        item.meta,
        item.accent
      );
      plaque.position.set(0, 0.015, 0.258);
      blockGroup.add(plaque);

      const topCap = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.036, 0.54),
        engine.brassMat(0xd4af37)
      );
      topCap.position.y = item.h / 2 - 0.02;
      blockGroup.add(topCap);

      const topY = item.h / 2 - 0.002;

      if (idx === 0) {
        // ── BLOQUE 1 (EL PROBLEMA): Dos Davids discutiendo acaloradamente ──
        const dial = engine.createGraduatedDial(0.085, {
          title: "01",
          sub: "CASO",
          divisions: 16,
          theme: "dark"
        });
        dial.position.set(0, topY + 0.008, -0.14);
        blockGroup.add(dial);

        const debatePair = [
          { x: -0.145, z: 0.05, rotY: 1.24, col: 0xb81d38, badge: "!", bCol: "#b01122", phase: 0.0 },
          { x: 0.145,  z: 0.05, rotY: -1.24, col: 0x1652c4, badge: "?", bCol: "#164487", phase: Math.PI }
        ];
        debatePair.forEach((d) => {
          const fig = engine.createClassicalFigure({
            scale: 0.255,
            pose: "open",
            togaColor: d.col
          });
          fig.position.set(d.x, topY, d.z);
          fig.rotation.y = d.rotY;
          blockGroup.add(fig);
          engine.anim03_actors.arguers.push({ fig, phase: d.phase });

          const badge = makeBadgeSprite(d.badge, d.bCol, 0.095);
          badge.position.set(d.x * 0.85, topY + 0.43, d.z);
          blockGroup.add(badge);
          engine.anim03_actors.badges.push({ sprite: badge, baseY: topY + 0.43, phase: d.phase });
        });
      } else if (idx === 1) {
        // ── BLOQUE 2 (ESTADO / TEORÍA): David mirándose al espejo haciendo fuerza ──
        const armillary = new THREE.Group();
        armillary.position.set(0, topY + 0.45, -0.16);
        const r1 = engine.createBrassArmillaryRing(0.085, 0.009);
        r1.rotation.x = Math.PI / 3;
        const r2 = engine.createBrassArmillaryRing(0.085, 0.009);
        r2.rotation.y = Math.PI / 3;
        const core = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 20, 20),
          engine.goldMat(0xe2b84a)
        );
        armillary.add(r1, r2, core);
        blockGroup.add(armillary);
        engine.anim03_rings = armillary;

        // Espejo de pie dorado inclinado levemente hacia el público y hacia el David
        const mirrorGroup = new THREE.Group();
        mirrorGroup.position.set(0.135, topY, -0.02);
        mirrorGroup.rotation.y = -0.82;

        const mirrorFoot = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.24, 0.024, 0.12, 0.006, 2),
          engine.graniteMat(0x1e293b)
        );
        mirrorFoot.position.y = 0.012;
        mirrorGroup.add(mirrorFoot);

        const mirrorFrame = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.24, 0.36, 0.024, 0.012, 2),
          engine.goldMat(0xe2b84a)
        );
        mirrorFrame.position.y = 0.21;
        mirrorFrame.castShadow = true;
        mirrorGroup.add(mirrorFrame);

        const mirrorGlass = new THREE.Mesh(
          new THREE.PlaneGeometry(0.195, 0.31),
          new THREE.MeshBasicMaterial({ map: makeMirrorTex(), toneMapped: false })
        );
        mirrorGlass.position.set(0, 0.21, 0.014);
        mirrorGroup.add(mirrorGlass);
        blockGroup.add(mirrorGroup);

        // David real posando doble bíceps frente al espejo
        const flexer = engine.createClassicalFigure({
          scale: 0.275,
          pose: "open",
          togaColor: 0x0d8c7b
        });
        flexer.position.set(-0.115, topY, 0.065);
        flexer.rotation.y = 1.08;
        blockGroup.add(flexer);
        engine.anim03_actors.flexer = flexer;

        // Dos destellos dorados sutiles marcando la "fuerza" de los bíceps
        [-0.06, 0.06].forEach((ox, si) => {
          const sp = makeBadgeSprite("✦", "#c9810c", 0.072);
          sp.position.set(-0.115 + ox, topY + 0.37, 0.09);
          blockGroup.add(sp);
          engine.anim03_actors.sparkles.push({ sprite: sp, baseY: topY + 0.37, phase: si * 0.8 });
        });
      } else if (idx === 2) {
        // ── BLOQUE 3 (METODOLOGÍA): Actor famoso dando discurso ante varios Davids ──
        // Tarima alfombra carmesí para el orador estrella
        const stageBase = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.28, 0.042, 0.19, 0.008, 2),
          engine.goldMat(0xe2b84a)
        );
        stageBase.position.set(0, topY + 0.021, -0.105);
        stageBase.castShadow = true;
        blockGroup.add(stageBase);

        const carpet = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.25, 0.012, 0.16, 0.004, 2),
          new THREE.MeshStandardMaterial({ color: 0x9f1d35, roughness: 0.65, metalness: 0.04 })
        );
        carpet.position.set(0, topY + 0.045, -0.105);
        blockGroup.add(carpet);

        // Mini atril y micrófono delante del actor famoso
        const miniPod = new THREE.Mesh(
          new THREE.BoxGeometry(0.068, 0.12, 0.046),
          engine.graniteMat(0x1e293b)
        );
        miniPod.position.set(0, topY + 0.11, -0.02);
        blockGroup.add(miniPod);

        const micHead = new THREE.Mesh(
          new THREE.SphereGeometry(0.011, 10, 10),
          engine.goldMat(0xe2b84a)
        );
        micHead.position.set(0, topY + 0.195, -0.02);
        blockGroup.add(micHead);

        // David "actor famoso" con corona de laurel dando su discurso
        const starActor = engine.createClassicalFigure({
          scale: 0.265,
          pose: "open",
          togaColor: 0xd98a0b,
          laurel: true
        });
        starActor.position.set(0, topY + 0.051, -0.115);
        starActor.rotation.y = 0.0;
        blockGroup.add(starActor);
        engine.anim03_actors.actor = starActor;

        // 4 Davids público en semicírculo mirando hacia arriba y aplaudiendo
        const audienceSpecs = [
          { x: -0.185, z: 0.135, col: 0x1652c4, rotY: 2.68, phase: 0.0 },
          { x: -0.065, z: 0.168, col: 0x0d8c7b, rotY: 2.96, phase: 1.1 },
          { x: 0.065,  z: 0.168, col: 0xb81d38, rotY: -2.96, phase: 2.2 },
          { x: 0.185,  z: 0.135, col: 0x7c3aed, rotY: -2.68, phase: 3.3 }
        ];
        audienceSpecs.forEach((aud) => {
          const fan = engine.createClassicalFigure({
            scale: 0.155,
            pose: "waving",
            togaColor: aud.col
          });
          fan.position.set(aud.x, topY, aud.z);
          fan.rotation.y = aud.rotY;
          blockGroup.add(fan);
          engine.anim03_actors.audience.push({ fig: fan, baseY: topY, phase: aud.phase });
        });

        // Flashes sutiles de "alfombra roja" flanqueando al orador
        [-0.165, 0.165].forEach((fx, fi) => {
          const fl = makeBadgeSprite("✧", "#c9810c", 0.072);
          fl.position.set(fx, topY + 0.36, -0.06);
          blockGroup.add(fl);
          engine.anim03_actors.flashes.push({ sprite: fl, phase: fi * 1.9 });
        });

        // Prisma insignia de Metodología coronando suavemente el escenario
        const prism = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.08, 0),
          engine.glassMat(0x0ea5e9, { roughness: 0.06, opacity: 0.90 })
        );
        prism.position.set(0, topY + 0.54, -0.11);
        blockGroup.add(prism);
        engine.anim03_prism = prism;
      }

      const secLabel = engine.createLabelSprite(item.title, item.sub, "#0f2d59", false, { x: 0.72 });
      secLabel.position.set(0, item.h / 2 + item.labelOffY, 0);
      blockGroup.add(secLabel);

      foundationGroup.add(blockGroup);
      engine.anim03_blocks.push(blockGroup);
    });

    const masterLabel = engine.createLabelSprite(
      "ÍNDICE GENERAL DE LA DEFENSA",
      "1. El Problema • 2. Estado y Teoría • 3. Metodología",
      "#0f2d59",
      true,
      { x: 1.48 }
    );
    masterLabel.position.set(0, 1.48, 0);
    g.add(masterLabel);

    g.add(foundationGroup);
  },

  animate(engine, t) {
    if (engine.anim03_blocks) {
      engine.anim03_blocks.forEach((b, i) => {
        const baseY = b.userData.baseY ?? (-0.46 + i * 0.11);
        b.position.y = baseY + Math.sin(t * 1.5 + i * 0.9) * 0.007;
      });
    }
    if (engine.anim03_rings) {
      engine.anim03_rings.rotation.y = t * 0.75;
    }
    if (engine.anim03_prism) {
      engine.anim03_prism.rotation.y = -t * 0.9;
    }

    const actors = engine.anim03_actors;
    if (!actors) return;

    const applyPose = (fig, p, opts) => engine.applyDavidPose(fig, p, opts);

    // 1. Discusión intensa con chispa y contraste (uno arremete, el otro se defiende indignado)
    actors.arguers.forEach(({ fig, phase }, idx) => {
      const arg = Math.sin(t * 3.8 + phase);
      const wave = Math.sin(t * 2.1 + phase);
      const style = idx === 0 ? "energetic" : "curious";
      applyPose(fig, {
        uBreath: 0.04 + (arg * 0.5 + 0.5) * 0.04,
        uTorsoPitch: 0.16 + arg * 0.12,
        uTorsoYaw: wave * 0.24,
        uTorsoRoll: Math.sin(t * 3.8 + phase + 0.4) * 0.065,
        uHeadYaw: Math.sin(t * 4.4 + phase + 0.2) * 0.26,
        uHeadPitch: arg * 0.14,
        uLeftArmX: 0.66 + Math.sin(t * 4.2 + phase + 0.9) * 0.42,
        uLeftArmZ: -0.15 + Math.cos(t * 2.9 + phase) * 0.22,
        uRightArmX: 0.78 + Math.sin(t * 4.2 + phase) * 0.46,
        uRightArmZ: 0.18 + Math.sin(t * 2.9 + phase + 0.6) * 0.24
      }, { style });
    });
    actors.badges.forEach(({ sprite, baseY, phase }) => {
      const lift = Math.sin(t * 3.8 + phase) * 0.5 + 0.5;
      const pop = 0.86 + lift * 0.30;
      sprite.position.y = baseY + lift * 0.036;
      sprite.scale.set(0.095 * pop, 0.095 * pop, 1);
    });

    // 2. David vanidoso frente al espejo: gira perfil izquierdo, derecho y marca doble bíceps
    if (actors.flexer) {
      const admire = Math.sin(t * 1.15);
      const squeeze = Math.pow(Math.sin(t * 2.2) * 0.5 + 0.5, 1.8);
      applyPose(actors.flexer, {
        uBreath: 0.08 + squeeze * 0.10,
        uTorsoPitch: -0.12 - squeeze * 0.10,
        uTorsoYaw: admire * 0.26,
        uTorsoRoll: admire * 0.08,
        uHeadYaw: admire * 0.18,
        uHeadPitch: -0.09 + Math.sin(t * 2.2) * 0.05,
        uLeftArmX: 0.08 + squeeze * 0.06,
        uLeftArmZ: 0.44 + squeeze * 0.22,
        uRightArmX: 0.08 + squeeze * 0.06,
        uRightArmZ: -(0.44 + squeeze * 0.22)
      }, { style: "heroic" });
    }
    actors.sparkles.forEach(({ sprite, baseY, phase }) => {
      const pulse = Math.pow(Math.sin(t * 3.2 + phase) * 0.5 + 0.5, 1.6);
      const sc = 0.03 + pulse * 0.065;
      sprite.position.y = baseY + pulse * 0.025;
      sprite.scale.set(sc, sc, 1);
    });

    // 3. Actor famoso carismático + fans con energía individual diferente
    if (actors.actor) {
      const speech = Math.sin(t * 1.9);
      const sweep = Math.sin(t * 0.92);
      applyPose(actors.actor, {
        uBreath: 0.045 + (speech * 0.5 + 0.5) * 0.035,
        uTorsoPitch: 0.08 + speech * 0.10,
        uTorsoYaw: sweep * 0.32,
        uTorsoRoll: sweep * 0.06,
        uHeadYaw: Math.sin(t * 0.92 - 0.18) * 0.28,
        uHeadPitch: -0.09 + Math.sin(t * 2.2) * 0.09,
        uLeftArmX: 0.26 + Math.sin(t * 2.4) * 0.36,
        uLeftArmZ: 0.16 + speech * 0.18,
        uRightArmX: 0.28 + Math.cos(t * 2.4) * 0.38,
        uRightArmZ: -0.16 - speech * 0.18
      }, { style: "heroic" });
    }
    actors.audience.forEach(({ fig, baseY, phase }, idx) => {
      // Cada fan tiene su propio ritmo y estilo de festejo
      const freq = 3.2 + (idx % 3) * 0.85;
      const cheer = Math.sin(t * freq + phase);
      const lift = cheer * 0.5 + 0.5;
      fig.position.y = baseY + lift * (0.012 + (idx % 2) * 0.008);
      const fanStyle = idx % 2 === 0 ? "energetic" : "curious";
      applyPose(fig, {
        uBreath: 0.04,
        uTorsoPitch: -0.07 + cheer * 0.04,
        uTorsoYaw: Math.sin(t * 1.8 + phase) * 0.15,
        uTorsoRoll: cheer * 0.075,
        uHeadPitch: -0.20 + Math.sin(t * freq * 0.7 + phase) * 0.06,
        uHeadYaw: Math.sin(t * 1.6 + phase) * 0.12,
        uLeftArmX: 0.12 + cheer * 0.26,
        uLeftArmZ: 0.10 + Math.sin(t * freq + phase) * 0.20,
        uRightArmX: 0.12 - cheer * 0.26,
        uRightArmZ: -0.10 - Math.sin(t * freq + phase) * 0.20
      }, { style: fanStyle });
    });
    actors.flashes.forEach(({ sprite, phase }) => {
      const fl = Math.pow(Math.max(0, Math.sin(t * 4.1 + phase)), 7);
      const sc = 0.02 + fl * 0.095;
      sprite.scale.set(sc, sc, 1);
    });
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 4. ESQUEMA SIA SEGUNDA PARTE: Díptico Epistemológico (Teoría y Antecedentes)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_04"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.50, 0.22, -1.22);

    const diptychGroup = new THREE.Group();
    diptychGroup.position.set(0, -0.02, 0);

    // Chasis de caoba noble monumental con cantoneras
    const pedChassis = engine.createMachinedChassis(1.72, 0.12, 0.72, { color: 0x2e1204 });
    pedChassis.position.y = -0.95;
    diptychGroup.add(pedChassis);

    // COLUMNA IZQUIERDA: 5. Marco Teórico (Columna clásica acanalada)
    const colLeft = engine.createClassicalColumn(1.30, 0.14, 0xd4af37, true);
    colLeft.position.set(-0.58, -0.28, 0);
    diptychGroup.add(colLeft);

    // Esfera armilar de latón orbitando la teoría
    const ringGroup = new THREE.Group();
    ringGroup.position.set(-0.58, 0.52, 0);
    for (let i = 0; i < 3; i++) {
      const ring = engine.createBrassArmillaryRing(0.25 + i * 0.05, 0.012);
      ring.rotation.x = Math.PI / 3 + i * 0.35;
      ringGroup.add(ring);
    }
    const coreSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 24, 24),
      engine.goldMat(0xffd700)
    );
    ringGroup.add(coreSphere);
    diptychGroup.add(ringGroup);
    engine.anim04_rings = ringGroup;

    // Placa técnica izquierda
    const plaqueLeft = engine.createEngravedPlaque(
      0.54,
      0.22,
      "5. MARCO TEÓRICO",
      "Longo • 360° • Poligobernanza",
      ["MODELO SITUADO"],
      { theme: "dark" }
    );
    plaqueLeft.position.set(-0.58, -0.85, 0.38);
    diptychGroup.add(plaqueLeft);

    const labelLeft = engine.createLabelSprite("5. MARCO TEÓRICO", "Longo • 360° • Poligobernanza", "#0f2d59", false);
    labelLeft.position.set(-0.58, 0.96, 0);
    diptychGroup.add(labelLeft);

    // COLUMNA DERECHA: 6. Antecedentes y Estado del Arte
    const colRight = engine.createClassicalColumn(1.30, 0.14, 0xd4af37, true);
    colRight.position.set(0.58, -0.28, 0);
    diptychGroup.add(colRight);

    // Linterna / Baliza de antecedentes en la cima
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(0.58, 0.52, 0);

    const beaconBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24),
      engine.brassMat(0xd4af37)
    );
    beaconGroup.add(beaconBase);

    const beaconGeo = new THREE.OctahedronGeometry(0.16, 1);
    const beaconMesh = new THREE.Mesh(
      beaconGeo,
      engine.glassMat(0x38bdf8, { roughness: 0.06, opacity: 0.88 })
    );
    beaconMesh.position.y = 0.16;
    beaconGroup.add(beaconMesh);

    const beaconLight = new THREE.PointLight(0x38bdf8, 1.4, 1.8);
    beaconLight.position.y = 0.16;
    beaconGroup.add(beaconLight);

    const astrolabeRing = engine.createBrassArmillaryRing(0.24, 0.012);
    astrolabeRing.rotation.x = Math.PI / 2;
    astrolabeRing.position.y = 0.16;
    beaconGroup.add(astrolabeRing);

    diptychGroup.add(beaconGroup);
    engine.anim04_beacon = beaconMesh;
    engine.anim04_light = beaconLight;

    // Placa técnica derecha
    const plaqueRight = engine.createEngravedPlaque(
      0.54,
      0.22,
      "6. ANTECEDENTES",
      "Relevamiento Preliminar",
      ["POSIBLE VACANCIA (2027)"],
      { theme: "dark" }
    );
    plaqueRight.position.set(0.58, -0.85, 0.38);
    diptychGroup.add(plaqueRight);

    const labelRight = engine.createLabelSprite("6. ANTECEDENTES", "Relevamiento Preliminar", "#0f2d59", false);
    labelRight.position.set(0.58, 0.96, 0);
    diptychGroup.add(labelRight);

    // Arco superior monumental de latón con Escudo Académico UNCo
    const archGeo = new THREE.TorusGeometry(0.58, 0.025, 16, 48, Math.PI);
    const archMesh = new THREE.Mesh(archGeo, engine.brassMat(0xd4af37));
    archMesh.position.set(0, 0.38, 0);
    diptychGroup.add(archMesh);

    const archSeal = engine.createAcademicSeal(0.11);
    archSeal.rotation.x = Math.PI / 2;
    archSeal.position.set(0, 0.96, 0.02);
    diptychGroup.add(archSeal);

    g.add(diptychGroup);
  },

  animate(engine, t) {
    if (engine.anim04_rings) {
      engine.anim04_rings.rotation.y = t * 0.7;
      engine.anim04_rings.rotation.z = Math.sin(t * 0.5) * 0.18;
    }
    if (engine.anim04_beacon) {
      engine.anim04_beacon.rotation.y = t * 1.2;
    }
    if (engine.anim04_light) {
      engine.anim04_light.intensity = 1.2 + Math.sin(t * 2.2) * 0.35;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 5. ESQUEMA SIA TP N° 4: Tríptico de Ingeniería Metodológica Integral
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_05"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.50, 0.22, -1.22);

    const triptychGroup = new THREE.Group();
    triptychGroup.position.set(0, -0.1, 0);

    // Cartela Maestra Superior del Tríptico Metodológico
    const masterHeader = engine.createLabelSprite(
      "TERCERA PARTE: PROYECTO INTEGRAL DE TFG",
      "Metodología Mixta • Cronograma 2027 • Factibilidad (TP N° 4)",
      "#0f2d59",
      true
    );
    masterHeader.position.set(0, 1.25, 0);
    g.add(masterHeader);

    // 1. PANEL CENTRAL: 8. Cronograma 2027 (Régimen temporal de 7 meses continuos)
    const centerGroup = new THREE.Group();
    centerGroup.position.set(0, 0.05, 0);

    const centerChassis = engine.createMachinedChassis(0.62, 1.32, 0.06, { color: 0x2e1204 });
    centerGroup.add(centerChassis);

    // Dial calendario 2027 superior
    const calDial = engine.createGraduatedDial(0.13, {
      title: "2027",
      sub: "GANTT",
      divisions: 12,
      theme: "dark"
    });
    calDial.position.set(0, 0.45, 0.04);
    calDial.rotation.x = Math.PI / 2;
    centerGroup.add(calDial);

    // 7 correderas de latón graduadas (Marzo a Septiembre 2027)
    for (let i = 0; i < 7; i++) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.018, 0.03),
        engine.brassMat(0xd4af37)
      );
      rail.position.set(0, -0.36 + i * 0.11, 0.035);
      centerGroup.add(rail);

      const cursor = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.032, 0.04),
        engine.goldMat(0xffd700)
      );
      cursor.position.set(-0.14 + (i % 3) * 0.14, -0.36 + i * 0.11, 0.04);
      centerGroup.add(cursor);
    }

    // Placa inferior del panel central
    const plaqueCenter = engine.createEngravedPlaque(
      0.54,
      0.20,
      "8. CRONOGRAMA",
      "7 Meses Continuos (2027)",
      ["RÉGIMEN TEMPORAL TFG"],
      { theme: "dark" }
    );
    plaqueCenter.position.set(0, -0.56, 0.04);
    centerGroup.add(plaqueCenter);

    const labelCenter = engine.createLabelSprite("8. CRONOGRAMA", "7 Meses Continuos (2027)", "#0f2d59", false);
    labelCenter.position.set(0, 0.88, 0);
    centerGroup.add(labelCenter);

    triptychGroup.add(centerGroup);

    // 2. PANEL IZQUIERDO: 7. Metodología y Métodos (Lupa óptica de precisión y engranajes)
    const leftPanel = new THREE.Group();
    leftPanel.position.set(-0.68, 0.05, 0.14);
    leftPanel.rotation.y = 0.30;

    const leftFrame = engine.createMachinedChassis(0.54, 1.20, 0.05, { color: 0x1e293b });
    leftPanel.add(leftFrame);

    const leftGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 1.12, 0.03),
      engine.glassMat(0xf8fafc, { opacity: 0.82, roughness: 0.08 })
    );
    leftPanel.add(leftGlass);

    // Lupa metodológica de latón
    const lensRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.018, 16, 36),
      engine.brassMat(0xd4af37)
    );
    lensRing.position.set(0, 0.12, 0.045);
    leftPanel.add(lensRing);

    const lensGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.015, 32),
      engine.glassMat(0x38bdf8, { opacity: 0.75, roughness: 0.04 })
    );
    lensGlass.rotation.x = Math.PI / 2;
    lensGlass.position.set(0, 0.12, 0.045);
    leftPanel.add(lensGlass);

    // Placa inferior izquierda
    const plaqueLeft = engine.createEngravedPlaque(
      0.48,
      0.18,
      "7. METODOLOGÍA",
      "Diseño Mixto • Operacionalización",
      ["TRIANGULACIÓN CUALI-CUANTI"],
      { theme: "dark" }
    );
    plaqueLeft.position.set(0, -0.42, 0.035);
    leftPanel.add(plaqueLeft);

    const labelLeft = engine.createLabelSprite("7. METODOLOGÍA", "Diseño Mixto • Operacionalización", "#0f2d59", false);
    labelLeft.position.set(0, -0.68, 0.08);
    leftPanel.add(labelLeft);

    triptychGroup.add(leftPanel);

    // 3. PANEL DERECHO: 9. Viabilidad de Recursos (Tres gemas prismáticas talladas)
    const rightPanel = new THREE.Group();
    rightPanel.position.set(0.68, 0.05, 0.14);
    rightPanel.rotation.y = -0.30;

    const rightFrame = engine.createMachinedChassis(0.54, 1.20, 0.05, { color: 0x1e293b });
    rightPanel.add(rightFrame);

    const rightGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 1.12, 0.03),
      engine.glassMat(0xf8fafc, { opacity: 0.82, roughness: 0.08 })
    );
    rightPanel.add(rightGlass);

    // 3 Gemas prismáticas sobre pinzas de latón
    const gemData = [
      { color: 0x0284c7, title: "HUMANO" },
      { color: 0xf59e0b, title: "TÉCNICO" },
      { color: 0x10b981, title: "ECONÓMICO" }
    ];
    engine.anim05_gems = [];

    gemData.forEach((gemInfo, idx) => {
      const collet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.02, 16),
        engine.brassMat(0xd4af37)
      );
      collet.position.set(0, -0.15 + idx * 0.22, 0.035);
      rightPanel.add(collet);

      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.08, 0),
        engine.glassMat(gemInfo.color, { roughness: 0.06, opacity: 0.88 })
      );
      gem.position.set(0, -0.15 + idx * 0.22, 0.065);
      rightPanel.add(gem);
      engine.anim05_gems.push(gem);
    });

    // Placa inferior derecha
    const plaqueRight = engine.createEngravedPlaque(
      0.48,
      0.18,
      "VIABILIDAD INTEGRAL",
      "Humanos • Técnicos • Costo $0 CURZAS",
      ["AUTOFINANCIAMIENTO ($160K)"],
      { theme: "dark" }
    );
    plaqueRight.position.set(0, -0.42, 0.035);
    rightPanel.add(plaqueRight);

    const labelRight = engine.createLabelSprite("VIABILIDAD INTEGRAL", "Humanos • Técnicos • Costo $0 CURZAS", "#0f2d59", false);
    labelRight.position.set(0, -0.68, 0.08);
    rightPanel.add(labelRight);

    triptychGroup.add(rightPanel);

    g.add(triptychGroup);
  },

  animate(engine, t) {
    if (engine.anim05_gems) {
      engine.anim05_gems.forEach((gem, idx) => {
        gem.rotation.y = t * 1.6 + idx * 1.2;
        gem.rotation.x = t * 0.9;
      });
    }
  }
};
