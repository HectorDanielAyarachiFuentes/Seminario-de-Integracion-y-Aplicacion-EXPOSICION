/**
 * =============================================================================
 * OBJETOS 3D — BLOQUE IV: ESCULTURAS 16 A 20 (EDICIÓN MINIMALISTA)
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * 16. anim_16: Mesa Redonda de Cogobierno Paritario y Servidor Criptográfico (Matus + Oszlak)
 * 17. anim_17: Escultura El Oráculo del Conocimiento (Estado del Arte y Posible Vacancia)
 * 18. anim_18: Probeta Doble de Triangulación Mixta (CUAL -> cuan) y Bitácora de Caso
 * 19. anim_19: Muestrario de Informantes Clave (9 Entrevistas) y Matriz de 45 Cuestionarios
 * 20. anim_20: Ábaco Matricial de las 5 Dimensiones e Indicadores Empíricos de Factibilidad
 */

window.Presentation3D_Objects = window.Presentation3D_Objects || {};

// ──────────────────────────────────────────────────────────────────────────
// 16. POLIGOBERNANZA Y CAPACIDADES: Mesa de Cogobierno y Servidor Criptográfico
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_16"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.50, 0.10, 1.50, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    const plaqueMaster = engine.createEngravedPlaque(
      1.10,
      0.22,
      "PODER COMPARTIDO Y POLIGOBERNANZA",
      "Matus • Cao & Blutman • Oszlak (Estado Exponencial)",
      ["ADUNC GREMIO", "DOCENTES", "ESTUDIANTES", "GESTIÓN"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.785);
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // 1. Mesa circular de cogobierno paritario de nogal y bisel de latón
    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 0.08, 48),
      engine.graniteMat(0x1e293b, 0.3, 0.4)
    );
    tableTop.position.y = -0.3;
    group.add(tableTop);

    const tableRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.018, 16, 64),
      engine.brassMat(0xd4af37)
    );
    tableRim.position.y = -0.3;
    tableRim.rotation.x = Math.PI / 2;
    group.add(tableRim);

    // Escudo institucional UNCo sobre el tablero de cogobierno
    const seal = engine.createAcademicSeal(0.18);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.25, 0.42);
    group.add(seal);

    // Columna central de soporte de la mesa (apoyada limpiamente sobre el chasis)
    const tablePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.32, 0.50, 32),
      engine.marbleMat(0xf8fafc)
    );
    tablePedestal.position.y = -0.58;
    group.add(tablePedestal);

    // 2. 4 Escaños de representación colegiada en la mesa
    const seats = [
      { name: "ADUNC (GREMIO)", sub: "Representación Paritaria", angle: 0, col: "#dc2626", hex: 0xdc2626 },
      { name: "CLAUSTRO DOCENTE", sub: "Profesores y Asistentes", angle: Math.PI / 2, col: "#2563eb", hex: 0x2563eb },
      { name: "CLAUSTRO ESTUDIANTIL", sub: "Comunidad de Alumnos", angle: Math.PI, col: "#16a34a", hex: 0x16a34a },
      { name: "AUTORIDADES", sub: "Gestión Departamental", angle: (3 * Math.PI) / 2, col: "#d97706", hex: 0xd97706 }
    ];

    seats.forEach((seat) => {
      const sx = Math.cos(seat.angle) * 1.02;
      const sz = Math.sin(seat.angle) * 1.02;

      const chair = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.14, 0.18, 24),
        engine.brassMat(seat.hex)
      );
      chair.position.set(sx, -0.22, sz);
      group.add(chair);

      const back = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.24, 0.04),
        engine.marbleMat(0xffffff)
      );
      back.position.set(sx * 1.08, -0.06, sz * 1.08);
      back.rotation.y = -seat.angle + Math.PI / 2;
      group.add(back);

      const label = engine.createLabelSprite(seat.name, seat.sub, seat.col, false, { x: 0.58, y: 0.17 });
      label.position.set(sx * 1.25, 0.22, sz * 1.25);
      group.add(label);
    });

    // 3. Servidor central criptográfico
    const serverTower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.72, 6),
      engine.graniteMat(0x0f172a, 0.2, 0.6)
    );
    serverTower.position.y = 0.12;
    group.add(serverTower);

    for (let k = 0; k < 4; k++) {
      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.025, 0.38),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      slot.position.y = -0.12 + k * 0.14;
      group.add(slot);
    }

    const cryptoPadlock = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.03, 16, 32, Math.PI),
      engine.brassMat(0xffd700)
    );
    cryptoPadlock.position.set(0, 0.62, 0);
    group.add(cryptoPadlock);

    const cryptoBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.16, 0.1),
      engine.brassMat(0xffd700)
    );
    cryptoBody.position.set(0, 0.48, 0);
    group.add(cryptoBody);

    // Anillo giratorio de poligobernanza (rotación libre sin colisiones)
    engine.anim16_polyRing = engine.createBrassArmillaryRing(0.75, 0.012);
    engine.anim16_polyRing.position.y = 0.12;
    engine.anim16_polyRing.rotation.x = Math.PI / 2;
    group.add(engine.anim16_polyRing);

    const titleSprite = engine.createLabelSprite("PODER COMPARTIDO Y POLIGOBERNANZA", "Matus • Cao & Blutman • Oszlak", "#0f2d59", true);
    titleSprite.position.set(0, 0.95, 0);
    group.add(titleSprite);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim16_polyRing) {
      engine.anim16_polyRing.rotation.z = t * 0.25;
      engine.anim16_polyRing.rotation.x = Math.PI / 2 + Math.sin(t * 0.8) * 0.1;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 17. ESTADO DEL ARTE Y POSIBLE VACANCIA: El Oráculo Esculpido del Conocimiento
//     (Diseño orgánico de alta poligonización por Lathe + Tube + Códice)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_17"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.55, 0.22, -1.22);

    // Atril frontal independiente sobre el borde delantero del plinto (100% despejado delante del podio)
    const plaqueCradle = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.10, 0.13, 0.15, 0.015, 3),
      engine.graniteMat(0x1e293b, 0.54, 0.15)
    );
    plaqueCradle.position.set(0, -0.965, 1.21);
    plaqueCradle.castShadow = true;
    plaqueCradle.receiveShadow = true;
    g.add(plaqueCradle);

    const plaqueMaster = engine.createEngravedPlaque(
      1.12,
      0.22,
      "ESTADO DEL ARTE • ANTECEDENTES",
      "Dialnet • SciELO • Redalyc • EPAA • RDI UNCo",
      ["INTERNACIONAL", "NACIONAL", "REGIONAL / LOCAL", "POSIBLE VACANCIA"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.89, 1.27);
    plaqueMaster.rotation.x = -0.30;
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    const ivoryMat = engine.marbleMat(0xf8f6f0, 0.44);
    const warmMarbleMat = engine.marbleMat(0xf2efe6, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.54, 0.15);
    const goldMat = engine.goldMat(0xe0ba56);
    const brassMat = engine.brassMat(0xcfa346);

    // 1. Rotonda circular escalonada y altar central amplio (sin chasis cuadrado ni desbordes)
    const base0 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.08, 1.14, 0.08, 64),
      slateMat
    );
    base0.position.y = -0.945;
    base0.receiveShadow = true;
    base0.castShadow = true;
    group.add(base0);

    const base1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.98, 1.03, 0.10, 64),
      warmMarbleMat
    );
    base1.position.y = -0.855;
    base1.receiveShadow = true;
    group.add(base1);

    const rim1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.99, 0.013, 18, 72),
      brassMat
    );
    rim1.rotation.x = Math.PI / 2;
    rim1.position.y = -0.805;
    group.add(rim1);

    const base2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.80, 0.86, 0.10, 64),
      ivoryMat
    );
    base2.position.y = -0.755;
    base2.receiveShadow = true;
    group.add(base2);

    const rim2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.81, 0.012, 18, 64),
      brassMat
    );
    rim2.rotation.x = Math.PI / 2;
    rim2.position.y = -0.705;
    group.add(rim2);

    // Altar torneado de perfil clásico moldurado (y in [-0.705, -0.36], corona superior r = 0.61)
    const altarProfile = [
      new THREE.Vector2(0, -0.705),
      new THREE.Vector2(0.68, -0.705),
      new THREE.Vector2(0.65, -0.65),
      new THREE.Vector2(0.54, -0.59),
      new THREE.Vector2(0.49, -0.50),
      new THREE.Vector2(0.53, -0.42),
      new THREE.Vector2(0.62, -0.375),
      new THREE.Vector2(0.61, -0.36),
      new THREE.Vector2(0, -0.36)
    ];
    const pedestalAltar = new THREE.Mesh(
      new THREE.LatheGeometry(altarProfile, 48),
      ivoryMat
    );
    pedestalAltar.castShadow = true;
    pedestalAltar.receiveShadow = true;
    group.add(pedestalAltar);

    const altarRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.615, 0.013, 18, 64),
      goldMat
    );
    altarRim.rotation.x = Math.PI / 2;
    altarRim.position.y = -0.36;
    group.add(altarRim);

    // 3 Hitómetros / Plintos de Escala sobre las terrazas escalonadas
    const scaleNodes = [
      { label: "INTERNACIONAL", sub: "México / Ecuador / Cuba", x: -0.84, z: 0.34, col: 0x0ea5e9, yBase: -0.805 },
      { label: "NACIONAL", sub: "Univ. Públicas Arg.", x: 0.0, z: 0.72, col: 0x10b981, yBase: -0.705 },
      { label: "REGIONAL / LOCAL", sub: "UNCo / CURZAS", x: 0.84, z: 0.34, col: 0xf59e0b, yBase: -0.805 }
    ];
    scaleNodes.forEach((sn) => {
      const beaconStand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.075, 0.055, 24),
        brassMat
      );
      beaconStand.position.set(sn.x, sn.yBase + 0.0275, sn.z);
      group.add(beaconStand);

      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.052, 1),
        engine.glassMat(sn.col, { opacity: 0.92, roughness: 0.08 })
      );
      orb.position.set(sn.x, sn.yBase + 0.105, sn.z);
      group.add(orb);
    });

    // ────────────────────────────────────────────────────────────────────────
    // PÓRTICO TRIUNFAL CLÁSICO ENRAIZADO SOBRE EL PODIO (cero columnas flotantes)
    // ────────────────────────────────────────────────────────────────────────
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0, -0.26);

    [-0.64, 0.64].forEach((x) => {
      // Base de columna asentada exactamente en y = -0.705 (top de base2)
      const col = engine.createClassicalColumn(1.54, 0.062, 0xcfa346, true);
      col.position.set(x, 0.065, 0); // bottom: 0.065 - 0.77 = -0.705; top: +0.835
      archGroup.add(col);
    });

    const archOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.036, 24, 72, Math.PI),
      brassMat
    );
    archOuter.position.set(0, 0.835, 0);
    archGroup.add(archOuter);

    const archInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.014, 18, 64, Math.PI),
      ivoryMat
    );
    archInner.position.set(0, 0.835, 0);
    archGroup.add(archInner);

    const archSeal = engine.createAcademicSeal(0.13);
    archSeal.rotation.x = Math.PI / 2;
    archSeal.position.set(0, 1.475, 0.03);
    archGroup.add(archSeal);

    group.add(archGroup);

    // ────────────────────────────────────────────────────────────────────────
    // ESCULTURA REAL: EL ORÁCULO DEL CONOCIMIENTO (hy3d-model.glb con rig GPU)
    // ────────────────────────────────────────────────────────────────────────
    const figureGroup = new THREE.Group();
    figureGroup.position.set(0, -0.36, 0.02);

    const oracleFig = engine.createRealDavidFigure({
      height: 1.38,
      togaColor: 0x163868,
      beltColor: 0xdcb54b,
      marbleColor: 0xf7f4ed,
      fallbackPose: "open",
      laurel: true,
      headRotY: 0.22
    });
    figureGroup.add(oracleFig);
    engine.anim17_fig = oracleFig;
    engine.anim17_head = null;

    // ────────────────────────────────────────────────────────────────────────
    // BÁCULO DEL ASTROLABIO Y GEMA GEODÉSICA (-X): A la izquierda del David real
    // ────────────────────────────────────────────────────────────────────────
    const staffShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.020, 1.24, 24),
      brassMat
    );
    staffShaft.position.set(-0.47, 0.62, 0.12);
    figureGroup.add(staffShaft);

    const staffFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.06, 24), goldMat);
    staffFoot.position.set(-0.47, 0.03, 0.12);
    figureGroup.add(staffFoot);

    const gemHolder = new THREE.Group();
    gemHolder.position.set(-0.47, 1.44, 0.12);

    // Núcleo geodésico poliédrico de alta definición (detail=1 -> 80 caras cristalinas)
    engine.anim17_diamond = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.145, 1),
      engine.glassMat(0x38bdf8, { roughness: 0.05, opacity: 0.88 })
    );
    gemHolder.add(engine.anim17_diamond);

    const innerPrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.082, 0),
      goldMat
    );
    gemHolder.add(innerPrism);

    engine.anim17_ring = engine.createBrassArmillaryRing(0.24, 0.010);
    gemHolder.add(engine.anim17_ring);

    engine.anim17_ring2 = engine.createBrassArmillaryRing(0.19, 0.008);
    gemHolder.add(engine.anim17_ring2);

    const gemLight = new THREE.PointLight(0x38bdf8, 1.8, 2.4);
    gemHolder.add(gemLight);

    figureGroup.add(gemHolder);

    // ────────────────────────────────────────────────────────────────────────
    // ATRIL Y CÓDICE DEL ESTADO DEL ARTE (+X): Flanqueando la escultura real
    // ────────────────────────────────────────────────────────────────────────

    // Atril esbelto torneado por revolución junto a la figura (+X) sosteniendo códice abierto y pergamino
    const lecternPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.11, 0),
      new THREE.Vector2(0.09, 0.05),
      new THREE.Vector2(0.038, 0.25),
      new THREE.Vector2(0.045, 0.48),
      new THREE.Vector2(0.12, 0.56),
      new THREE.Vector2(0, 0.56)
    ];
    const lecternPedestal = new THREE.Mesh(new THREE.LatheGeometry(lecternPts, 32), warmMarbleMat);
    lecternPedestal.position.set(0.41, 0, 0.12);
    figureGroup.add(lecternPedestal);

    const codexGroup = new THREE.Group();
    codexGroup.position.set(0.41, 0.58, 0.12);
    codexGroup.rotation.x = 0.35;

    const deskTray = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.28, 0.022, 0.20, 0.006, 3),
      brassMat
    );
    codexGroup.add(deskTray);

    // Páginas abiertas en doble curvatura orgánica (Tube/Cylinder)
    [-0.06, 0.06].forEach((px, idx) => {
      const pageCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.015, -0.07),
        new THREE.Vector3(px * 0.9, 0.032, -0.04),
        new THREE.Vector3(px * 1.6, 0.020, 0.04)
      ]);
      const pageRib = new THREE.Mesh(
        new THREE.TubeGeometry(pageCurve, 12, 0.016, 12, false),
        ivoryMat
      );
      pageRib.scale.set(1.4, 0.45, 2.2);
      codexGroup.add(pageRib);
    });

    const scrollCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.020, 0.020, 0.24, 20),
      ivoryMat
    );
    scrollCylinder.rotation.z = Math.PI / 2;
    scrollCylinder.position.set(0, 0.030, 0.065);
    codexGroup.add(scrollCylinder);

    const waxSeal = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 16, 14),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4 })
    );
    waxSeal.position.set(0, 0.045, 0.065);
    codexGroup.add(waxSeal);

    figureGroup.add(codexGroup);

    // Destellos dorados sutiles de exhibición junto a los bíceps/hombros
    const makeFlexSparkle = () => {
      const c = document.createElement("canvas");
      c.width = 96;
      c.height = 96;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#e2b84a";
      ctx.beginPath();
      ctx.moveTo(48, 8);
      ctx.lineTo(58, 38);
      ctx.lineTo(88, 48);
      ctx.lineTo(58, 58);
      ctx.lineTo(48, 88);
      ctx.lineTo(38, 58);
      ctx.lineTo(8, 48);
      ctx.lineTo(38, 38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff9e6";
      ctx.beginPath();
      ctx.arc(48, 48, 10, 0, Math.PI * 2);
      ctx.fill();
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(0.10, 0.10, 1);
      return sp;
    };
    engine.anim17_sparkles = [];
    [[-0.31, 1.18, 0.14], [0.31, 1.18, 0.14]].forEach(([sx, sy, sz], idx) => {
      const sp = makeFlexSparkle();
      sp.position.set(sx, sy, sz);
      figureGroup.add(sp);
      engine.anim17_sparkles.push({ sprite: sp, baseY: sy, phase: idx * 1.1 });
    });

    group.add(archGroup);
    group.add(figureGroup);

    // Etiqueta flotante superior de alta resolución
    const mainLabel = engine.createLabelSprite(
      "ESTADO DEL ARTE (RELEVAMIENTO PRELIMINAR)",
      "5 Claves en Buscadores • Posible Vacancia a Verificar",
      "#0f2d59",
      true
    );
    mainLabel.position.set(0, 1.62, 0.12);
    group.add(mainLabel);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim17_fig) {
      // Rutina de 5 poses magnéticas y seguras (con pegada limpia, pausa orgullosa y desfase natural)
      const poses = [
        // 0: Doble bíceps frontal
        { uBreath: 0.15, uTorsoPitch: -0.15, uTorsoYaw: 0.0,   uTorsoRoll: 0.0,   uHeadPitch: -0.11, uHeadYaw: 0.0,   uLeftArmX: 0.06, uLeftArmZ: 0.60,  uRightArmX: 0.06, uRightArmZ: -0.60 },
        // 1: Perfil heroico izquierdo (pecho alto + brazo al cielo)
        { uBreath: 0.17, uTorsoPitch: -0.18, uTorsoYaw: -0.60, uTorsoRoll: -0.08, uHeadPitch: -0.09, uHeadYaw: 0.50,  uLeftArmX: 0.04, uLeftArmZ: -0.08, uRightArmX: 1.20, uRightArmZ: 0.36 },
        // 2: "Most Muscular" (cangrejo potente al frente)
        { uBreath: 0.19, uTorsoPitch: 0.27,  uTorsoYaw: 0.0,   uTorsoRoll: 0.0,   uHeadPitch: -0.16, uHeadYaw: 0.0,   uLeftArmX: 1.05, uLeftArmZ: -0.46, uRightArmX: 1.05, uRightArmZ: 0.46 },
        // 3: Perfil heroico derecho (espejo)
        { uBreath: 0.17, uTorsoPitch: -0.18, uTorsoYaw: 0.60,  uTorsoRoll: 0.08,  uHeadPitch: -0.09, uHeadYaw: -0.50, uLeftArmX: 1.20, uLeftArmZ: -0.36, uRightArmX: 0.04, uRightArmZ: 0.08 },
        // 4: Pose de campeón (V triunfal amplia)
        { uBreath: 0.16, uTorsoPitch: -0.17, uTorsoYaw: 0.0,   uTorsoRoll: 0.0,   uHeadPitch: -0.13, uHeadYaw: 0.0,   uLeftArmX: 0.02, uLeftArmZ: 0.28,  uRightArmX: 0.02, uRightArmZ: -0.28 }
      ];
      const slotDur = 2.7;
      const total = poses.length;
      const quintic = (u) => u * u * u * (u * (u * 6 - 15) + 10);
      const sampleRoutine = (timeVal) => {
        const raw = (((timeVal / slotDur) % total) + total) % total;
        const iA = Math.floor(raw);
        const iB = (iA + 1) % total;
        const f = raw - iA;
        // 66% marcando la pose con fuerza + 34% transición firme y expresiva
        const b = f < 0.66 ? 0 : quintic((f - 0.66) / 0.34);
        return { pA: poses[iA], pB: poses[iB], b, f };
      };
      const torsoS = sampleRoutine(t);
      const headS = sampleRoutine(t + 0.10);
      const armS = sampleRoutine(t - 0.12);
      const mix = (s, k) => s.pA[k] + (s.pB[k] - s.pA[k]) * s.b;
      const squeeze = Math.pow(Math.sin(t * 2.5) * 0.5 + 0.5, 1.5) * 0.055;

      engine.applyDavidPose(engine.anim17_fig, {
        uBreath: mix(torsoS, "uBreath") + squeeze,
        uTorsoPitch: mix(torsoS, "uTorsoPitch") + squeeze * 0.5,
        uTorsoYaw: mix(torsoS, "uTorsoYaw"),
        uTorsoRoll: mix(torsoS, "uTorsoRoll"),
        uHeadPitch: mix(headS, "uHeadPitch") - squeeze * 0.4,
        uHeadYaw: mix(headS, "uHeadYaw"),
        uLeftArmX: mix(armS, "uLeftArmX") + squeeze * 0.5,
        uLeftArmZ: mix(armS, "uLeftArmZ") + squeeze * 0.9,
        uRightArmX: mix(armS, "uRightArmX") + squeeze * 0.5,
        uRightArmZ: mix(armS, "uRightArmZ") - squeeze * 0.9
      }, { style: "heroic" });

      if (engine.anim17_sparkles) {
        const sparkGate = torsoS.f < 0.66 ? Math.sin((torsoS.f / 0.66) * Math.PI) : 0;
        engine.anim17_sparkles.forEach(({ sprite, baseY, phase }) => {
          const pulse = Math.pow(Math.sin(t * 3.8 + phase) * 0.5 + 0.5, 1.5) * sparkGate;
          const sc = 0.02 + pulse * 0.135;
          sprite.scale.set(sc, sc, 1);
          sprite.position.y = baseY + pulse * 0.032;
        });
      }
    } else if (engine.anim17_head) {
      engine.anim17_head.rotation.y = 0.22 + Math.sin(t * 0.75) * 0.11;
      engine.anim17_head.rotation.x = Math.sin(t * 1.15) * 0.05;
    }
    if (engine.anim17_diamond) {
      engine.anim17_diamond.rotation.y = t * 0.55;
      engine.anim17_diamond.rotation.x = Math.sin(t * 0.7) * 0.22;
      engine.anim17_diamond.position.y = Math.sin(t * 1.4) * 0.022;
    }
    if (engine.anim17_ring) {
      engine.anim17_ring.rotation.x = t * 0.40;
      engine.anim17_ring.rotation.y = t * 0.30;
    }
    if (engine.anim17_ring2) {
      engine.anim17_ring2.rotation.x = -t * 0.35;
      engine.anim17_ring2.rotation.z = t * 0.45;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 18. ESTRATEGIA METODOLÓGICA: Probeta Doble Mixta (CUAL -> cuan)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_18"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.50, 0.10, 1.20, { color: 0x2e1204 });
    chassis.position.y = -0.92;
    g.add(chassis);

    const plaqueMaster = engine.createEngravedPlaque(
      1.10,
      0.22,
      "DISEÑO METODOLÓGICO MIXTO INTEGRADO",
      "Estrategia Secuencial: CUALITATIVO → cuantitativo",
      ["9 ENTREVISTAS EN PROFUNDIDAD", "45 CUESTIONARIOS LIKERT"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.68);
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.08, 0.6),
      engine.graniteMat(0x1e293b)
    );
    standBase.position.y = -0.7;
    group.add(standBase);

    const standRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 1.5, 16),
      engine.brassMat(0xd4af37)
    );
    standRod.position.set(0, 0.05, -0.15);
    group.add(standRod);

    // 1. Probeta CUALITATIVA (Izquierda, predominante 70%)
    const glassOuterMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });

    const cualLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.285, 0.335, 0.60, 32),
      new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        emissive: 0x1e40af,
        emissiveIntensity: 0.22,
        roughness: 0.22,
        metalness: 0.08
      })
    );
    cualLiquid.position.set(-0.45, -0.23, 0);
    cualLiquid.renderOrder = 1;
    group.add(cualLiquid);

    const cualFlask = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.85, 32),
      glassOuterMat
    );
    cualFlask.position.set(-0.45, -0.15, 0);
    cualFlask.renderOrder = 2;
    group.add(cualFlask);

    const cualRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.012, 12, 36),
      engine.brassMat(0xcfa346)
    );
    cualRim.rotation.x = Math.PI / 2;
    cualRim.position.set(-0.45, 0.275, 0);
    group.add(cualRim);

    const labelCual = engine.createLabelSprite("PREDOMINIO CUALITATIVO", "Sentidos, Acuerdos y Disposiciones", "#1d4ed8", false, { x: 0.65, y: 0.19 });
    labelCual.position.set(-0.55, 0.42, 0);
    group.add(labelCual);

    // 2. Probeta CUANTITATIVA (Derecha, complementaria 30%)
    const cuanLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.168, 0.185, 0.38, 32),
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x047857,
        emissiveIntensity: 0.22,
        roughness: 0.22,
        metalness: 0.08
      })
    );
    cuanLiquid.position.set(0.48, -0.34, 0);
    cuanLiquid.renderOrder = 1;
    group.add(cuanLiquid);

    const cuanFlask = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.22, 0.65, 32),
      glassOuterMat
    );
    cuanFlask.position.set(0.48, -0.25, 0);
    cuanFlask.renderOrder = 2;
    group.add(cuanFlask);

    const cuanRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.20, 0.010, 12, 32),
      engine.brassMat(0xcfa346)
    );
    cuanRim.rotation.x = Math.PI / 2;
    cuanRim.position.set(0.48, 0.075, 0);
    group.add(cuanRim);

    const labelCuan = engine.createLabelSprite("SONDEO CUANTITATIVO", "45 Casos • Escala Likert", "#059669", false, { x: 0.62, y: 0.19 });
    labelCuan.position.set(0.55, 0.3, 0);
    group.add(labelCuan);

    // 3. Puente de conexión / Tubo de Triangulación Metodológica
    const bridgeCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.45, 0.28, 0),
      new THREE.Vector3(0.0, 0.58, 0),
      new THREE.Vector3(0.48, 0.12, 0)
    );
    const bridgeTube = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 32, 0.035, 16, false),
      engine.glassMat(0x38bdf8, { roughness: 0.15, transmission: 0.95 })
    );
    group.add(bridgeTube);

    engine.anim18_flowDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd700 })
    );
    group.add(engine.anim18_flowDot);
    engine.anim18_curve = bridgeCurve;

    // Bitácora abierta de caso situado al frente
    const logBook = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.04, 0.34),
      engine.marbleMat(0xfdfbf7)
    );
    logBook.position.set(0, -0.62, 0.22);
    logBook.rotation.x = 0.2;
    group.add(logBook);

    const titleSprite = engine.createLabelSprite("DISEÑO MIXTO: CUAL → cuan", "Estudio de Caso Situado • CURZAS 2027", "#0f2d59", true);
    titleSprite.position.set(0, 0.85, 0);
    group.add(titleSprite);

    g.add(group);

    // ── ELENCO DE DAVIDS EN ESCENA: Enfoque Mixto (Cualitativo + Cuantitativo + Integrador) ──
    const cast18 = [
      {
        x: -1.04, z: 0.42, scale: 0.44, pose: "dialogue", col: 0x1d4ed8, rotY: 0.52, laurel: false,
        anim: { phase: 0.4, speed: 1.5, breathAmp: 0.048, torsoYawAmp: 0.14, headYawAmp: 0.22, armPitchAmp: 0.18, armRollAmp: 0.13 }
      },
      {
        x: 0.0, z: 0.96, scale: 0.43, pose: "raisingOrb", col: 0x0f2d59, rotY: 0.0, laurel: true, orb: true,
        anim: { phase: 1.2, speed: 1.45, breathAmp: 0.045, torsoYawAmp: 0.16, headYawAmp: 0.20, armPitchAmp: 0.14, armRollAmp: 0.10, leftArmWeight: 0.35, rightArmWeight: 0.85 }
      },
      {
        x: 1.04, z: 0.42, scale: 0.44, pose: "teaching", col: 0x059669, rotY: -0.52, laurel: false,
        anim: { phase: 2.1, speed: 1.54, breathAmp: 0.05, torsoYawAmp: 0.14, headYawAmp: 0.22, armPitchAmp: 0.18, armRollAmp: 0.13 }
      }
    ];
    // Insignias sutiles de indecisión / decisión sobre los 3 Davids (¿Cuál elegir?)
    const makeChoiceBadge = (sym, colHex, size = 0.13) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fdfcf9";
      ctx.beginPath();
      ctx.arc(64, 64, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = colHex;
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = "#e2b84a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(64, 64, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = colHex;
      ctx.font = "900 64px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sym, 64, 68);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(size, size, 1);
      return sp;
    };

    engine.anim18_figs = [];
    engine.anim18_badges = [];
    cast18.forEach((actor, idx) => {
      const pedGrp = new THREE.Group();
      pedGrp.position.set(actor.x, -1.0085, actor.z);
      const pedBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.18, 0.048, 28),
        engine.graniteMat(0x1e293b, 0.50, 0.16)
      );
      pedBase.position.y = -0.006;
      pedBase.castShadow = true;
      pedBase.receiveShadow = true;
      pedGrp.add(pedBase);
      const pedTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.146, 0.152, 0.012, 28),
        engine.marbleMat(0xf6f2ea, 0.48)
      );
      pedTop.position.y = 0.024;
      pedTop.receiveShadow = true;
      pedGrp.add(pedTop);
      const pedRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.156, 0.007, 10, 32),
        engine.brassMat(actor.col)
      );
      pedRim.rotation.x = Math.PI / 2;
      pedRim.position.y = 0.018;
      pedGrp.add(pedRim);
      g.add(pedGrp);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });
      let handOrb = null;
      if (actor.orb) {
        handOrb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.068, 1),
          engine.glassMat(0xf59e0b, { opacity: 0.92, roughness: 0.08 })
        );
        fig.add(handOrb);
      }
      fig.position.set(actor.x, -0.9785, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim18_figs.push({ fig, anim: actor.anim, scale: actor.scale, handOrb });

      const b = makeChoiceBadge(idx === 1 ? "✓" : "?", idx === 0 ? "#164487" : (idx === 1 ? "#b4690e" : "#0d6e66"), 0.13);
      b.position.set(actor.x, -0.18, actor.z);
      g.add(b);
      engine.anim18_badges.push({ sprite: b, baseY: -0.18, idx });
    });
  },

  animate(engine, t) {
    if (engine.anim18_flowDot && engine.anim18_curve) {
      const u = (Math.sin(t * 1.5) + 1) / 2;
      const pt = engine.anim18_curve.getPoint(u);
      engine.anim18_flowDot.position.copy(pt);
    }
    if (engine.anim18_figs) {
      // Los tres comparan y dudan entre Cuali y Cuanti ("¿cuál hacer?") hasta que el centro elige Mixto
      const choiceCycle = (t / 4.2) % 3; // 0..1 mira Cuali, 1..2 mira Cuanti, 2..3 ¡ambos (Mixto)!
      const pickMixto = choiceCycle >= 2.0 ? Math.sin((choiceCycle - 2.0) * Math.PI) : 0;
      const lookDir = choiceCycle < 1.0 ? -1 : (choiceCycle < 2.0 ? 1 : 0);

      engine.anim18_figs.forEach(({ fig, scale, handOrb }, idx) => {
        if (idx === 0) {
          // Cuali: brazo izq relajado al costado, der natural a altura de pecho comparando opciones
          const weigh = Math.sin(t * 1.6);
          engine.applyDavidPose(fig, {
            uBreath: 0.036,
            uTorsoPitch: 0.06,
            uTorsoYaw: lookDir * 0.22 + weigh * 0.12,
            uTorsoRoll: weigh * 0.05,
            uHeadPitch: 0.04 + Math.sin(t * 2.2) * 0.06,
            uHeadYaw: lookDir * 0.30 + weigh * 0.16,
            uLeftArmX: 1.64,
            uLeftArmZ: 0.24,
            uRightArmX: 1.16 + weigh * 0.14 - pickMixto * 0.18,
            uRightArmZ: -0.14
          }, { style: "curious" });
        } else if (idx === 1) {
          // Integrador (centro): duda mirando ambos lados y levanta suavemente el orbe al elegir Mixto
          const thinkYaw = choiceCycle < 1.0 ? -0.40 : (choiceCycle < 2.0 ? 0.40 : 0.0);
          const pose = {
            uBreath: 0.04 + pickMixto * 0.04,
            uTorsoPitch: 0.06 * (1 - pickMixto) - 0.06 * pickMixto,
            uTorsoYaw: thinkYaw + Math.sin(t * 1.4) * 0.06,
            uTorsoRoll: thinkYaw * 0.10,
            uHeadPitch: 0.04 * (1 - pickMixto) - 0.10 * pickMixto,
            uHeadYaw: thinkYaw * 1.1,
            uLeftArmX: 1.62 * (1 - pickMixto) + 1.14 * pickMixto,
            uLeftArmZ: 0.24,
            uRightArmX: 0.62 * (1 - pickMixto) + 0.44 * pickMixto,
            uRightArmZ: 0.88 * (1 - pickMixto) - 0.12 * pickMixto
          };
          const actualPose = engine.applyDavidPose(fig, pose, { style: pickMixto > 0.25 ? "heroic" : "curious" });
          if (handOrb) {
            const rp = engine.evalDavidHandLocal("right", scale, actualPose);
            handOrb.position.copy(rp).add(new THREE.Vector3(0, 0.055, 0));
            handOrb.rotation.y = t * (1.2 + pickMixto * 1.6);
          }
        } else {
          // Cuanti: brazo der relajado al costado, izq natural a altura de pecho comparando (sin pose zombi)
          const weigh = Math.sin(t * 1.6 + Math.PI);
          engine.applyDavidPose(fig, {
            uBreath: 0.036,
            uTorsoPitch: 0.06,
            uTorsoYaw: lookDir * 0.22 + weigh * 0.12,
            uTorsoRoll: -weigh * 0.05,
            uHeadPitch: 0.04 + Math.sin(t * 2.1 + 0.8) * 0.06,
            uHeadYaw: lookDir * 0.30 + weigh * 0.16,
            uLeftArmX: 1.16 - weigh * 0.14 - pickMixto * 0.18,
            uLeftArmZ: 0.14,
            uRightArmX: 1.64,
            uRightArmZ: -0.24
          }, { style: "methodical" });
        }
      });

      if (engine.anim18_badges) {
        engine.anim18_badges.forEach(({ sprite, baseY, idx }) => {
          const active = idx === 1 ? pickMixto : (1 - pickMixto * 0.7);
          const sc = (0.04 + active * 0.115) * (1 + Math.sin(t * 3.8 + idx) * 0.08);
          sprite.scale.set(sc, sc, 1);
          sprite.position.y = baseY + active * 0.055 + Math.sin(t * 2.8 + idx) * 0.015;
        });
      }
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 19. POBLACIÓN Y MUESTRA: 9 Davids Informantes Clave + Investigador + Panel 45 Cuestionarios
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_19"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.62, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.66, 0.10, 1.56, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    const plaqueMaster = engine.createEngravedPlaque(
      1.16,
      0.22,
      "POBLACIÓN, MUESTRA Y UNIDADES DE ANÁLISIS",
      "Dpto. de Administración Pública • CURZAS (Viedma y 10 Nodos)",
      ["9 ENTREVISTAS (INTENCIONAL)", "45 ENCUESTAS (VOLUNTARIAS)"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.84);
    plaqueMaster.rotation.x = -0.24;
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // 1. Grada semicircular de mármol para los 9 Davids Informantes Clave
    const stageArc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.16, 1.22, 0.08, 48, 1, false, Math.PI * 0.55, Math.PI * 0.90),
      engine.marbleMat(0xf4f1e8, 0.42)
    );
    stageArc.position.set(-0.08, -0.78, -0.04);
    stageArc.receiveShadow = true;
    group.add(stageArc);

    // 9 Davids Informantes Clave (4 Docentes, 2 Autoridades, 1 ADUNC, 2 Estudiantes)
    const informants = [
      { col: 0x1d4ed8, pose: "dialogue",   phase: 0.0 },
      { col: 0x2563eb, pose: "open",       phase: 0.5 },
      { col: 0x0284c7, pose: "teaching",   phase: 1.0 },
      { col: 0x1e40af, pose: "dialogue",   phase: 1.5 },
      { col: 0xd97706, pose: "open",       phase: 2.0 },
      { col: 0xb45309, pose: "dialogue",   phase: 2.5 },
      { col: 0xdc2626, pose: "teaching",   phase: 3.0 },
      { col: 0x16a34a, pose: "open",       phase: 3.5 },
      { col: 0x0f766e, pose: "dialogue",   phase: 4.0 }
    ];

    engine.anim19_figs = [];
    const radiusCual = 0.96;
    const centerX = -0.10;
    const centerZ = -0.02;

    informants.forEach((inf, idx) => {
      // Arco amplio y despejado detrás y a los costados (-155° a -25° en el plano XZ)
      const angle = -Math.PI * 0.86 + (idx / 8) * (Math.PI * 0.72);
      const x = centerX + Math.cos(angle) * radiusCual;
      const z = centerZ + Math.sin(angle) * radiusCual;

      const miniPed = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.13, 0.04, 20),
        engine.brassMat(inf.col)
      );
      miniPed.position.set(x, -0.72, z);
      group.add(miniPed);

      const david = engine.createClassicalFigure({
        scale: 0.35,
        pose: inf.pose,
        togaColor: inf.col,
        laurel: idx === 4
      });
      david.position.set(x, -0.70, z);
      david.rotation.y = Math.atan2(centerX - x, centerZ - z);
      group.add(david);

      engine.anim19_figs.push({
        fig: david,
        anim: {
          phase: inf.phase,
          speed: 1.42 + (idx % 3) * 0.12,
          breathAmp: 0.044,
          torsoYawAmp: 0.14,
          headYawAmp: 0.24,
          headPitchAmp: 0.075,
          armPitchAmp: 0.17,
          armRollAmp: 0.12
        }
      });
    });

    // 2. David Investigador Central (laureado) dialogando con los 9 informantes
    const researcherPed = new THREE.Group();
    researcherPed.position.set(-0.28, -0.79, 0.20);
    const rPedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.19, 0.048, 28),
      engine.graniteMat(0x1e293b, 0.50, 0.16)
    );
    rPedBase.position.y = -0.006;
    rPedBase.castShadow = true;
    rPedBase.receiveShadow = true;
    researcherPed.add(rPedBase);
    const rPedTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.155, 0.162, 0.012, 28),
      engine.marbleMat(0xf6f2ea, 0.48)
    );
    rPedTop.position.y = 0.024;
    rPedTop.receiveShadow = true;
    researcherPed.add(rPedTop);
    const rPedRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.166, 0.007, 10, 32),
      engine.goldMat(0xe2b84a)
    );
    rPedRim.rotation.x = Math.PI / 2;
    rPedRim.position.y = 0.018;
    researcherPed.add(rPedRim);
    group.add(researcherPed);

    const researcher = engine.createClassicalFigure({
      scale: 0.44,
      pose: "dialogue",
      togaColor: 0x0f2d59,
      laurel: true
    });
    researcher.position.set(-0.28, -0.76, 0.20);
    researcher.rotation.y = Math.PI * 0.88;
    group.add(researcher);
    engine.anim19_figs.push({
      fig: researcher,
      anim: {
        phase: 0.8,
        speed: 1.52,
        breathAmp: 0.05,
        torsoYawAmp: 0.22,
        headYawAmp: 0.28,
        headPitchAmp: 0.08,
        armPitchAmp: 0.20,
        armRollAmp: 0.14
      }
    });

    // Micrófono estilizado de latón entre el investigador y los informantes
    const micBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 0.03, 18),
      engine.brassMat(0xd4af37)
    );
    micBase.position.set(-0.20, -0.80, -0.14);
    group.add(micBase);

    const micPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.46, 14),
      engine.brassMat(0xd4af37)
    );
    micPole.position.set(-0.20, -0.56, -0.14);
    group.add(micPole);

    const micHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 16),
      engine.graniteMat(0x0f172a)
    );
    micHead.position.set(-0.20, -0.32, -0.14);
    group.add(micHead);

    const labelCual = engine.createLabelSprite(
      "9 ENTREVISTAS CLAVE (INTENCIONAL)",
      "4 Doc. • 2 Autoridades • 1 ADUNC • 2 Est.",
      "#1d4ed8",
      false,
      { x: 0.82, y: 0.20 }
    );
    labelCual.position.set(-0.28, 0.24, -0.25);
    group.add(labelCual);

    // 3. Tablero enmarcado de 45 Cuestionarios Voluntarios (despejado a la derecha-frente)
    const matrixGroup = new THREE.Group();
    matrixGroup.position.set(0.68, -0.44, 0.48);
    matrixGroup.rotation.y = -0.32;

    const boardFrame = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.76, 0.44, 0.035, 0.010, 2),
      engine.graniteMat(0x1e293b, 0.45, 0.2)
    );
    boardFrame.position.z = -0.025;
    matrixGroup.add(boardFrame);

    const boardTrim = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.78, 0.46, 0.02, 0.008, 2),
      engine.brassMat(0xcfa346)
    );
    boardTrim.position.z = -0.032;
    matrixGroup.add(boardTrim);

    const boardStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.045, 0.18, 16),
      engine.brassMat(0xcfa346)
    );
    boardStand.position.set(0, -0.30, -0.02);
    matrixGroup.add(boardStand);

    engine.anim19_dots = [];
    let count = 0;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 9; col++) {
        count++;
        const isDocente = count <= 15;
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.026, 12, 12),
          new THREE.MeshStandardMaterial({
            color: isDocente ? 0xf59e0b : 0x10b981,
            emissive: isDocente ? 0xf59e0b : 0x10b981,
            emissiveIntensity: 0.42,
            roughness: 0.25
          })
        );
        dot.position.set((col - 4) * 0.074, (2 - row) * 0.072, 0.01);
        matrixGroup.add(dot);
        engine.anim19_dots.push(dot);
      }
    }
    group.add(matrixGroup);

    const labelCuan = engine.createLabelSprite(
      "45 ENCUESTAS VOLUNTARIAS",
      "15 Docentes (Ámbar) + 30 Estudiantes (Verde)",
      "#059669",
      false,
      { x: 0.78, y: 0.19 }
    );
    labelCuan.position.set(0.68, -0.04, 0.48);
    group.add(labelCuan);

    const mainTitle = engine.createLabelSprite(
      "POBLACIÓN, MUESTRA Y UNIDADES",
      "Dpto. Administración Pública • CURZAS (Cifras a Ajustar en Campo)",
      "#0f2d59",
      true
    );
    mainTitle.position.set(0, 0.88, 0);
    group.add(mainTitle);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim19_dots) {
      engine.anim19_dots.forEach((dot, i) => {
        const wave = Math.sin(t * 2.4 + i * 0.22);
        dot.position.z = 0.012 + wave * 0.014;
        dot.scale.setScalar(1 + wave * 0.12);
      });
    }
    if (engine.anim19_figs) {
      // Filmina 13: El David central ENSEÑA al grupo mientras los 9 aprenden, anotan y conversan entre sí
      const totalInf = engine.anim19_figs.length - 1;
      const groupSwap = Math.floor(t / 3.2) % 2; // Alterna quiénes conversan con su vecino y quiénes escuchan

      engine.anim19_figs.forEach(({ fig }, idx) => {
        if (idx === totalInf) {
          // Profesor central (laureado): enseña apasionado barriendo izq -> centro -> der
          const teachSweep = Math.sin(t * 0.85);
          const emphasize = Math.sin(t * 2.7);
          const targetYaw = Math.PI + teachSweep * 0.72;
          fig.rotation.y += (targetYaw - fig.rotation.y) * 0.09;
          engine.applyDavidPose(fig, {
            uBreath: 0.045 + (emphasize * 0.5 + 0.5) * 0.025,
            uTorsoPitch: -0.02 + emphasize * 0.07,
            uTorsoYaw: teachSweep * 0.16,
            uTorsoRoll: emphasize * 0.04,
            uHeadPitch: -0.06 + Math.sin(t * 2.2) * 0.07,
            uHeadYaw: teachSweep * 0.24,
            // Docente explica natural a altura del pecho (mano derecha señala, izquierda acompaña abajo)
            uLeftArmX: 1.46 + Math.sin(t * 2.2 + 1.0) * 0.14,
            uLeftArmZ: 0.20,
            uRightArmX: 1.00 + Math.cos(t * 2.5) * 0.24,
            uRightArmZ: 0.18 + teachSweep * 0.14
          }, { style: "heroic" });
        } else {
          // Los 9 en el semicírculo: brazos naturales entre cadera, mentón y pecho (no arriba)
          const pairId = Math.floor(idx / 2);
          const isChattingPair = (pairId + groupSwap) % 2 === 0;
          const neighborDir = idx % 2 === 0 ? 1 : -1;
          const wave = Math.sin(t * (2.6 + (idx % 3) * 0.4) + idx * 0.9);

          if (isChattingPair && idx < 8) {
            engine.applyDavidPose(fig, {
              uBreath: 0.036,
              uTorsoPitch: 0.12 + wave * 0.05,
              uTorsoYaw: neighborDir * 0.42 + wave * 0.08,
              uTorsoRoll: neighborDir * 0.04,
              uHeadPitch: 0.02 + Math.sin(t * 3.1 + idx) * 0.08,
              uHeadYaw: neighborDir * 0.46,
              uLeftArmX: neighborDir > 0 ? 1.66 : (1.12 + wave * 0.18),
              uLeftArmZ: neighborDir > 0 ? 0.24 : -0.22,
              uRightArmX: neighborDir > 0 ? (1.12 - wave * 0.18) : 1.66,
              uRightArmZ: neighborDir > 0 ? 0.22 : -0.24
            }, { style: "energetic" });
          } else {
            // Aprendiendo: toman apuntes, mano al mentón o uno levanta la mano preguntando
            const isAsking = idx === (groupSwap === 0 ? 2 : 5);
            const write = Math.sin(t * 3.8 + idx);
            engine.applyDavidPose(fig, {
              uBreath: 0.032,
              uTorsoPitch: isAsking ? -0.02 : (idx % 2 === 0 ? 0.16 : 0.06),
              uTorsoYaw: Math.sin(t * 0.9 + idx) * 0.10,
              uTorsoRoll: 0,
              uHeadPitch: isAsking ? -0.14 : (idx % 2 === 0 ? 0.18 + Math.sin(t * 2.2 + idx) * 0.08 : 0.06),
              uHeadYaw: Math.sin(t * 1.1 + idx) * 0.12,
              uLeftArmX: idx % 2 === 0 ? 1.38 : 1.28,
              uLeftArmZ: idx % 2 === 0 ? -0.28 : -0.44,
              uRightArmX: isAsking ? 0.56 : (idx % 2 === 0 ? (1.32 + write * 0.06) : 1.72),
              uRightArmZ: isAsking ? 0.08 : (idx % 2 === 0 ? (0.24 + Math.cos(t * 3.8 + idx) * 0.05) : -0.24)
            }, { style: isAsking ? "curious" : "methodical" });
          }
        }
      });
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 20. TÉCNICAS E INSTRUMENTOS: 3 Islas + Triangulación Central (Denzin / Tabla 2)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_20"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.86, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    const createIsland = (x, z, r, h, rimHex, sides = 40) => {
      const grp = new THREE.Group();
      grp.position.set(x, floorY, z);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r * 1.05, h, sides),
        slateMat
      );
      base.position.y = h / 2;
      base.castShadow = true;
      base.receiveShadow = true;
      grp.add(base);
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.93, r * 0.95, 0.016, sides),
        ivoryMat
      );
      top.position.y = h + 0.008;
      top.receiveShadow = true;
      grp.add(top);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.97, 0.010, 12, sides === 8 ? 8 : 48),
        engine.brassMat(rimHex)
      );
      rim.rotation.x = Math.PI / 2;
      if (sides === 8) rim.rotation.z = Math.PI / 8;
      rim.position.y = h + 0.004;
      grp.add(rim);
      grp.userData.topY = h + 0.016;
      g.add(grp);
      return grp;
    };

    const makeTabletTexture = () => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 160;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 128, 160);
      ctx.fillStyle = "#0d6e66";
      ctx.fillRect(0, 0, 128, 28);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px 'Inter', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("LIKERT", 64, 20);
      const rows = [0.78, 0.56, 0.86, 0.44, 0.70];
      rows.forEach((v, i) => {
        const y = 44 + i * 22;
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(14, y, 100, 10);
        ctx.fillStyle = i % 2 === 0 ? "#0d8c7b" : "#1652c4";
        ctx.fillRect(14, y, Math.round(100 * v), 10);
      });
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      return tex;
    };

    engine.anim20_data = {
      prism: null,
      triFrame: null,
      dimRings: [],
      docFig: null,
      scrollMesh: null,
      interviewerFig: null,
      notebookMesh: null,
      intervieweeFig: null,
      talkOrb: null,
      talkOrbBaseY: 0,
      surveyFig: null,
      tabletMesh: null,
      likertBars: [],
      pulses: []
    };

    // ── 1. ISLA CENTRAL TRASERA OCTOGONAL: TRIANGULACIÓN (DENZIN · 5 DIMENSIONES) ──
    const centerIsl = createIsland(0.0, -0.46, 0.42, 0.14, 0xe2b84a, 8);
    const cTop = centerIsl.userData.topY;

    const colBase = engine.createClassicalColumn(0.46, 0.068, 0xcfa346, true);
    colBase.position.set(0, cTop + 0.23, 0);
    centerIsl.add(colBase);

    const prismCenter = new THREE.Vector3(0, floorY + cTop + 0.78, -0.46);
    const prism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.145, 0),
      engine.glassMat(0x0284c7, { opacity: 0.90, roughness: 0.06 })
    );
    prism.position.copy(prismCenter);
    g.add(prism);
    engine.anim20_data.prism = prism;

    // Marco triangular dorado giratorio (3 técnicas convergiendo)
    const triFrame = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.011, 12, 3),
      goldMat
    );
    triFrame.position.copy(prismCenter);
    g.add(triFrame);
    engine.anim20_data.triFrame = triFrame;

    // 5 anillos de las dimensiones de la Tabla 2 orbitando suavemente bajo el prisma
    const dimHex = [0x1652c4, 0x0284c7, 0xd98a0b, 0x059669, 0x7c3aed];
    dimHex.forEach((hex, idx) => {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.125 + idx * 0.016, 0.006, 8, 28),
        engine.brassMat(hex)
      );
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.set(0, cTop + 0.44 + idx * 0.032, 0);
      centerIsl.add(rMesh);
      engine.anim20_data.dimRings.push({ mesh: rMesh, baseY: cTop + 0.44 + idx * 0.032, idx });
    });

    const mainTitle = engine.createLabelSprite(
      "TRIANGULACIÓN (DENZIN, 1978)",
      "3 Técnicas sobre las 5 Dimensiones (Tabla 2)",
      "#0f2d59",
      true,
      { x: 1.56 }
    );
    mainTitle.position.set(0, 1.24, -0.46);
    g.add(mainTitle);

    // ── 2. ISLA IZQUIERDA: 1. ANÁLISIS DOCUMENTAL ──
    const docIsl = createIsland(-1.12, 0.28, 0.43, 0.08, 0x1652c4, 40);
    const dTop = docIsl.userData.topY;

    // Tres tomos normativos erguidos atrás (Estatuto, CCT, SIU/Art. 76)
    const tomeSpecs = [
      { x: -0.18, h: 0.34, col: 0x1652c4 },
      { x: -0.10, h: 0.28, col: 0x334155 },
      { x: -0.02, h: 0.31, col: 0x0d8c7b }
    ];
    tomeSpecs.forEach((tm) => {
      const book = new THREE.Mesh(
        engine.getRoundedBoxGeo(0.062, tm.h, 0.16, 0.006, 2),
        engine.graniteMat(tm.col, 0.55, 0.10)
      );
      book.position.set(tm.x, dTop + tm.h / 2, -0.16);
      book.castShadow = true;
      docIsl.add(book);
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.066, 0.014, 0.164),
        goldMat
      );
      band.position.set(tm.x, dTop + tm.h * 0.72, -0.16);
      docIsl.add(band);
    });

    // David Documentalista sosteniendo pergamino comparativo con ambas manos
    const docFig = engine.createClassicalFigure({
      scale: 0.40,
      pose: "open",
      togaColor: 0x1652c4
    });
    docFig.position.set(0.09, dTop, 0.09);
    docFig.rotation.y = 0.48;
    const scrollMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.20, 16),
      ivoryMat
    );
    const scrollCapL = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.016, 12), goldMat);
    scrollCapL.position.y = -0.10;
    const scrollCapR = scrollCapL.clone();
    scrollCapR.position.y = 0.10;
    scrollMesh.add(scrollCapL, scrollCapR);
    docFig.add(scrollMesh);
    docIsl.add(docFig);
    engine.anim20_data.docFig = docFig;
    engine.anim20_data.scrollMesh = scrollMesh;

    const lblDoc = engine.createLabelSprite(
      "1. ANÁLISIS DOCUMENTAL",
      "Estatuto • CCT • SIU • Art. 76",
      "#164487",
      false,
      { x: 0.78, y: 0.17 }
    );
    lblDoc.position.set(-1.12, floorY + 1.00, 0.28);
    g.add(lblDoc);

    // ── 3. ISLA FRONTAL-CENTRO: 2. ENTREVISTAS (ANEXO I) ──
    const intIsl = createIsland(0.0, 0.46, 0.36, 0.08, 0xd98a0b, 40);
    const iTop = intIsl.userData.topY;

    // David Entrevistador con libreta temática (Bardin)
    const interviewerFig = engine.createClassicalFigure({
      scale: 0.34,
      pose: "open",
      togaColor: 0xd98a0b
    });
    interviewerFig.position.set(-0.15, iTop, 0.03);
    interviewerFig.rotation.y = 0.88;
    const notebookMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.016, 0.12),
      goldMat
    );
    interviewerFig.add(notebookMesh);
    intIsl.add(interviewerFig);
    engine.anim20_data.interviewerFig = interviewerFig;
    engine.anim20_data.notebookMesh = notebookMesh;

    // David Entrevistado respondiendo por rol
    const intervieweeFig = engine.createClassicalFigure({
      scale: 0.34,
      pose: "open",
      togaColor: 0x7c3aed
    });
    intervieweeFig.position.set(0.15, iTop, 0.03);
    intervieweeFig.rotation.y = -0.88;
    intIsl.add(intervieweeFig);
    engine.anim20_data.intervieweeFig = intervieweeFig;

    const talkOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 12, 12),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xd97706,
        emissiveIntensity: 0.60,
        roughness: 0.2
      })
    );
    talkOrb.position.set(0, iTop + 0.38, 0.06);
    intIsl.add(talkOrb);
    engine.anim20_data.talkOrb = talkOrb;
    engine.anim20_data.talkOrbBaseY = iTop + 0.38;

    // Etiqueta sobre las cabezas de los entrevistadores (sin tapar sus gestos ni el prisma superior)
    const lblInt = engine.createLabelSprite(
      "2. ENTREVISTAS (ANEXO I)",
      "Por rol • Análisis Temático (Bardin)",
      "#b4690e",
      false,
      { x: 0.72, y: 0.14 }
    );
    lblInt.position.set(0.0, floorY + 0.74, 0.46);
    g.add(lblInt);

    // ── 4. ISLA DERECHA: 3. SONDEO BREVE (ANEXO II) ──
    const surIsl = createIsland(1.12, 0.28, 0.43, 0.08, 0x0d8c7b, 40);
    const sTop = surIsl.userData.topY;

    // Gráfico de barras Likert 3D (≤15 ítems)
    const chartBase = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.26, 0.022, 0.10, 0.006, 2),
      slateMat
    );
    chartBase.position.set(0.11, sTop + 0.011, -0.16);
    surIsl.add(chartBase);

    const barHeights = [0.14, 0.22, 0.30, 0.25, 0.18];
    const barColors = [0x64748b, 0x1652c4, 0x0d8c7b, 0xe2b84a, 0x059669];
    barHeights.forEach((h, idx) => {
      const bGeo = new THREE.BoxGeometry(0.036, h, 0.044);
      bGeo.translate(0, h / 2, 0);
      const bar = new THREE.Mesh(bGeo, engine.graniteMat(barColors[idx], 0.42, 0.12));
      bar.position.set(0.11 + (idx - 2) * 0.046, sTop + 0.022, -0.16);
      bar.castShadow = true;
      surIsl.add(bar);
      engine.anim20_data.likertBars.push({ mesh: bar, idx });
    });

    // David Analista con tablet digital Likert en mano
    const surveyFig = engine.createClassicalFigure({
      scale: 0.40,
      pose: "open",
      togaColor: 0x0d8c7b
    });
    surveyFig.position.set(-0.11, sTop, 0.09);
    surveyFig.rotation.y = -0.42;
    const tabletMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.14, 0.014),
      slateMat
    );
    const tabletScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.094, 0.122),
      new THREE.MeshBasicMaterial({ map: makeTabletTexture(), toneMapped: false })
    );
    tabletScreen.position.z = 0.008;
    tabletMesh.add(tabletScreen);
    surveyFig.add(tabletMesh);
    surIsl.add(surveyFig);
    engine.anim20_data.surveyFig = surveyFig;
    engine.anim20_data.tabletMesh = tabletMesh;

    const lblSur = engine.createLabelSprite(
      "3. SONDEO BREVE (ANEXO II)",
      "Form. A y B (≤15 ítems Likert)",
      "#0d6e66",
      false,
      { x: 0.78, y: 0.17 }
    );
    lblSur.position.set(1.12, floorY + 1.00, 0.28);
    g.add(lblSur);

    // ── ARCOS DORADOS DE TRIANGULACIÓN + PULSOS ──
    const links = [
      { from: new THREE.Vector3(-1.12, floorY + dTop + 0.44, 0.28), color: 0x60a5fa },
      { from: new THREE.Vector3(0.0, floorY + iTop + 0.42, 0.46), color: 0xfbbf24 },
      { from: new THREE.Vector3(1.12, floorY + sTop + 0.44, 0.28), color: 0x2dd4bf }
    ];
    links.forEach((lnk, idx) => {
      const mid = new THREE.Vector3().addVectors(lnk.from, prismCenter).multiplyScalar(0.5);
      mid.y += 0.22;
      const curve = new THREE.QuadraticBezierCurve3(lnk.from, mid, prismCenter);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.006, 8, false), brassMat));
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.015, 10, 10),
        new THREE.MeshBasicMaterial({ color: lnk.color })
      );
      g.add(pulse);
      engine.anim20_data.pulses.push({ curve, pulse, offset: idx * 0.33 });
    });

    // Placa frontal
    const frontPlaque = engine.createMountedPlaque(
      1.26,
      0.26,
      "TÉCNICAS E INSTRUMENTOS (TABLA 2)",
      "Articulados sobre las 5 Dimensiones (Estudio 2027)",
      ["BARDIN (2002)", "DENZIN (1978)", "ANEXOS I y II"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.24);
    g.add(frontPlaque);
  },

  animate(engine, t) {
    const D = engine.anim20_data;
    if (!D) return;

    if (D.prism) D.prism.rotation.y = t * 0.65;
    if (D.triFrame) {
      D.triFrame.rotation.z = t * 0.42;
      D.triFrame.rotation.y = Math.sin(t * 0.5) * 0.32;
    }
    D.dimRings.forEach(({ mesh, baseY, idx }) => {
      mesh.position.y = baseY + Math.sin(t * 1.9 + idx * 0.7) * 0.012;
      mesh.rotation.z = t * (0.3 + idx * 0.08);
    });

    // 1. Documentalista leyendo pergamino comparativo y mirando los tomos
    if (D.docFig) {
      const glance = Math.max(0, Math.sin(t * 0.7) - 0.45) * 0.7;
      const pose = engine.applyDavidPose(D.docFig, {
        uBreath: 0.034,
        uTorsoPitch: 0.14 - glance * 0.10,
        uTorsoYaw: -glance * 0.22 + Math.sin(t * 0.9) * 0.08,
        uTorsoRoll: 0.02,
        uHeadPitch: 0.18 - glance * 0.24,
        uHeadYaw: Math.sin(t * 2.0) * 0.14 - glance * 0.22,
        uLeftArmX: 1.22,
        uLeftArmZ: -0.26,
        uRightArmX: 1.22,
        uRightArmZ: 0.26
      }, { style: "curious" });
      if (D.scrollMesh) {
        const lP = engine.evalDavidHandLocal("left", 0.40, pose);
        const rP = engine.evalDavidHandLocal("right", 0.40, pose);
        D.scrollMesh.position.copy(lP).add(rP).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.015, 0.02));
        D.scrollMesh.rotation.set(0.18, 0, Math.PI / 2);
      }
    }

    // 2. Entrevistas (Anexo I): diálogo alternado + libreta de apuntes
    if (D.interviewerFig && D.intervieweeFig) {
      const turn = Math.sin(t * 1.7);
      const asking = turn > 0;
      const iPose = engine.applyDavidPose(D.interviewerFig, {
        uBreath: 0.034,
        uTorsoPitch: asking ? 0.10 : 0.14,
        uTorsoYaw: turn * 0.10,
        uHeadPitch: asking ? -0.02 : 0.14,
        uHeadYaw: Math.sin(t * 2.1) * 0.12,
        uLeftArmX: 1.22,
        uLeftArmZ: -0.22,
        uRightArmX: asking ? 1.06 : 1.18 + Math.sin(t * 4.8) * 0.06,
        uRightArmZ: asking ? 0.18 : 0.28
      }, { style: "methodical" });
      if (D.notebookMesh) {
        const lp = engine.evalDavidHandLocal("left", 0.34, iPose);
        D.notebookMesh.position.copy(lp).add(new THREE.Vector3(0.04, 0.012, 0.02));
        D.notebookMesh.rotation.set(0.46, -0.18, 0);
      }

      engine.applyDavidPose(D.intervieweeFig, {
        uBreath: 0.036,
        uTorsoPitch: !asking ? 0.09 : 0.04,
        uTorsoYaw: -turn * 0.10,
        uHeadPitch: !asking ? -0.03 : 0.05,
        uHeadYaw: -Math.sin(t * 1.8) * 0.14,
        uLeftArmX: 1.56,
        uLeftArmZ: 0.22,
        uRightArmX: !asking ? 1.04 + Math.sin(t * 3.2) * 0.15 : 1.48,
        uRightArmZ: !asking ? 0.18 : -0.18
      }, { style: "graceful" });

      if (D.talkOrb) {
        const bx = Math.sin(t * 1.7) * 0.06;
        D.talkOrb.position.set(-bx, D.talkOrbBaseY + Math.abs(Math.cos(t * 1.7)) * 0.045, 0.06);
      }
    }

    // 3. Sondeo Breve (Anexo II): barras Likert pulsando + tablet digital
    D.likertBars.forEach(({ mesh, idx }) => {
      mesh.scale.y = 0.88 + Math.sin(t * 1.8 + idx * 0.9) * 0.16;
    });
    if (D.surveyFig) {
      const tap = Math.sin(t * 3.6) * 0.5 + 0.5;
      const pose = engine.applyDavidPose(D.surveyFig, {
        uBreath: 0.034,
        uTorsoPitch: 0.13,
        uTorsoYaw: -0.10 + Math.sin(t * 1.0) * 0.08,
        uHeadPitch: 0.18 + Math.sin(t * 1.6) * 0.06,
        uHeadYaw: Math.sin(t * 1.4) * 0.14,
        uLeftArmX: 1.18,
        uLeftArmZ: -0.22,
        uRightArmX: 1.06 + tap * 0.12,
        uRightArmZ: 0.32
      }, { style: "energetic" });
      if (D.tabletMesh) {
        const lp = engine.evalDavidHandLocal("left", 0.40, pose);
        D.tabletMesh.position.copy(lp).add(new THREE.Vector3(0.03, 0.025, 0.03));
        D.tabletMesh.rotation.set(-0.32, 0.24, 0);
      }
    }

    // Pulsos convergiendo al prisma de Triangulación
    D.pulses.forEach(({ curve, pulse, offset }) => {
      const u = (t * 0.44 + offset) % 1.0;
      pulse.position.copy(curve.getPoint(u));
    });
  }
};
