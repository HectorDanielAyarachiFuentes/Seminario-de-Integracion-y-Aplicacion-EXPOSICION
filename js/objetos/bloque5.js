/**
 * =============================================================================
 * OBJETOS 3D — BLOQUE V: ESCULTURAS 21 A 25
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * Representación visual concreta y pertinente de Cronograma, Recursos, Ética y Cierre:
 * 21. anim_21: Espiral Temporal Helicoidal de 7 Meses y 6 Hitos de Campo (Cronograma 2027)
 * 22. anim_22: Trípode Dórico de Viabilidad de Recursos (Apartado 9: Humanos, Técnicos, Costo Cero)
 * 23. anim_23: Cofre Blindado Ley 25.326, Balanza Ética y Pergamino de Inmunidad Laboral
 * 24. anim_24: Faro Monumental de Valor Público y Modernización Docente en la Patagonia
 * 25. anim_25: Gran Medallón de Graduación Laureado UNCo y Atril Abierto al Tribunal Evaluador
 *
 * NOTA DE DISEÑO (Minimalismo y Cero Colisiones):
 * - Espacio amplio entre componentes concéntricos (cero colisiones circulares).
 * - Una única placa técnica grabada de orfebrería por escultura montada en el chasis.
 * - Eliminación de micro-diales redundantes y cartelas co-planares.
 */

window.Presentation3D_Objects = window.Presentation3D_Objects || {};

// ──────────────────────────────────────────────────────────────────────────
// 21. CRONOGRAMA 2027: Espiral Temporal Helicoidal y 6 Balizas de Campo
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_21"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    // Chasis mecanizado con cantoneras de latón
    const chassis = engine.createMachinedChassis(1.64, 0.10, 1.64, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    // Placa técnica de cronograma en el frente del chasis
    const plaqueMaster = engine.createEngravedPlaque(
      1.10,
      0.22,
      "CRONOGRAMA DE ACTIVIDADES 2027",
      "Plan de Trabajo de 7 Meses Intensivos (Mayo - Noviembre)",
      ["6 FASES SECUENCIALES", "DEFENSA ORAL 2027"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.83, 0.855);
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // Reloj astronómico horizontal sobre el chasis (anillo graduado de 12 divisiones)
    const dialBase = engine.createGraduatedDial(0.68, {
      divisions: 12,
      title: "2027",
      sub: "7 MESES",
      theme: "dark"
    });
    dialBase.rotation.x = 0;
    dialBase.position.y = -0.80;
    group.add(dialBase);

    // Eje central de latón pulido (Gnomon) emergiendo del centro del dial
    const gnomon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.048, 1.54, 24),
      engine.brassMat(0xd4af37)
    );
    gnomon.position.y = -0.02;
    group.add(gnomon);

    // Espiral helicoidal ascendente (inicia a y = -0.55 con radio 0.75, sin colisionar con la base)
    const spiralPoints = [];
    const totalPoints = 120;
    for (let i = 0; i <= totalPoints; i++) {
      const u = i / totalPoints;
      const angle = u * Math.PI * 4.2;
      const radius = 0.72 - u * 0.30;
      const y = -0.55 + u * 1.15;
      spiralPoints.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    const spiralCurve = new THREE.CatmullRomCurve3(spiralPoints);
    const spiralTube = new THREE.Mesh(
      new THREE.TubeGeometry(spiralCurve, 72, 0.022, 10, false),
      engine.brassMat(0xffd700)
    );
    group.add(spiralTube);

    // 6 Balizas luminosas esféricas a lo largo de la espiral
    const phases = [
      { name: "F1 (MAYO)", sub: "Avales y Prueba Piloto", u: 0.10, col: "#38bdf8", hex: 0x38bdf8 },
      { name: "F2 (JUNIO)", sub: "9 Entrevistas y Normativa", u: 0.28, col: "#2563eb", hex: 0x2563eb },
      { name: "F3 (JULIO)", sub: "Sondeo 45 Casos", u: 0.46, col: "#059669", hex: 0x059669 },
      { name: "F4 (AGOSTO)", sub: "Triangulación Analítica", u: 0.64, col: "#d97706", hex: 0xd97706 },
      { name: "F5 (SEP-OCT)", sub: "Redacción Lineamientos", u: 0.82, col: "#7c3aed", hex: 0x7c3aed },
      { name: "F6 (NOVIEMBRE)", sub: "Entrega y Defensa Oral", u: 0.98, col: "#dc2626", hex: 0xdc2626 }
    ];

    engine.anim21_beacons = [];
    phases.forEach((ph) => {
      const pt = spiralCurve.getPoint(ph.u);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 16, 16),
        new THREE.MeshStandardMaterial({
          color: ph.hex,
          emissive: ph.hex,
          emissiveIntensity: 0.65,
          roughness: 0.2
        })
      );
      beacon.position.copy(pt);
      group.add(beacon);
      engine.anim21_beacons.push(beacon);

      const label = engine.createLabelSprite(ph.name, ph.sub, ph.col, false, { x: 0.50, y: 0.15 });
      label.position.set(pt.x * 1.35, pt.y + 0.12, pt.z * 1.35);
      group.add(label);
    });

    // Puntero cronológico orbital superior
    engine.anim21_pointer = new THREE.Mesh(
      new THREE.ConeGeometry(0.07, 0.20, 16),
      engine.brassMat(0xffd700)
    );
    engine.anim21_pointer.position.set(0, 0.82, 0);
    group.add(engine.anim21_pointer);

    const mainTitle = engine.createLabelSprite("CRONOGRAMA DE ACTIVIDADES 2027", "7 Meses Intensivos • 6 Fases Secuenciales", "#0f2d59", true);
    mainTitle.position.set(0, 1.15, 0);
    group.add(mainTitle);

    g.add(group);

    // ── ELENCO DE DAVIDS: Trabajo de Campo (Izq.) y Guardián Ético Ley 25.326 (Der.) ──
    const cast21 = [
      {
        x: -1.06, z: 0.54, scale: 0.45, pose: "raisingOrb", col: 0x0f2d59, rotY: 0.48, laurel: true, shield: false,
        anim: { phase: 0.2, speed: 1.50, breathAmp: 0.048, torsoYawAmp: 0.16, headYawAmp: 0.22, armPitchAmp: 0.17, armRollAmp: 0.12, leftArmWeight: 0.4, rightArmWeight: 0.9 }
      },
      {
        x: 1.06, z: 0.54, scale: 0.45, pose: "reaching", col: 0x7c2d12, rotY: -0.48, laurel: false, shield: true,
        anim: { phase: 1.7, speed: 1.46, breathAmp: 0.046, torsoYawAmp: 0.14, headYawAmp: 0.22, armPitchAmp: 0.15, armRollAmp: 0.11 }
      }
    ];
    engine.anim21_figs = [];
    cast21.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.19, 0.06, 28),
        engine.marbleMat(0xf8f6f0, 0.36)
      );
      ped.position.set(actor.x, -1.0085, actor.z);
      ped.receiveShadow = true;
      g.add(ped);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });
      if (actor.shield && fig.rightArm?.userData?.handPos) {
        const shield = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.025, 6),
          engine.goldMat(0xe0ba56)
        );
        shield.rotation.x = Math.PI / 2;
        shield.position.copy(fig.rightArm.userData.handPos).add(new THREE.Vector3(0, 0.02, 0.05));
        fig.rightArm.add(shield);
      }
      fig.position.set(actor.x, -0.9785, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim21_figs.push({ fig, anim: actor.anim });
    });
  },

  animate(engine, t) {
    if (engine.anim21_pointer) {
      engine.anim21_pointer.rotation.y = t * 0.5;
    }
    if (engine.anim21_beacons) {
      engine.anim21_beacons.forEach((b, i) => {
        b.scale.setScalar(1 + Math.sin(t * 2 + i * 0.8) * 0.15);
      });
    }
    if (engine.anim21_figs) {
      engine.anim21_figs.forEach(({ fig, anim }) => engine.animateClassicalFigure(fig, t, anim));
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 22. VIABILIDAD INTEGRAL: Trípode Monumental de Recursos (Apartado 9 TFG)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_22"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.6, 0.22, -1.22);

    // Chasis triangular maquinado con cantoneras de latón
    const chassis = engine.createMachinedChassis(1.60, 0.10, 1.60, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    // Placa técnica de viabilidad institucional (Elevada sobre el pedestal, sin quedar enterrada)
    const plaqueMaster = engine.createEngravedPlaque(
      1.10,
      0.22,
      "VIABILIDAD INTEGRAL DEL PROYECTO",
      "Recursos Humanos, Técnicos y Económicos (Tabla 4 TFG)",
      ["COSTO $0 CURZAS", "AUTOFINANCIADO ($160K)", "SOFTWARE LIBRE"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.62, 1.02);
    plaqueMaster.rotation.x = -0.20;
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // 1. Pedestal triangular escalonado de granito pulido
    const triBaseLow = new THREE.Mesh(
      new THREE.CylinderGeometry(1.30, 1.40, 0.10, 3),
      engine.graniteMat(0x0f172a, 0.3, 0.3)
    );
    triBaseLow.position.y = -0.84;
    triBaseLow.receiveShadow = true;
    group.add(triBaseLow);

    const triBaseTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.24, 0.08, 3),
      engine.marbleMat(0xf8fafc, 0.25)
    );
    triBaseTop.position.y = -0.74;
    triBaseTop.receiveShadow = true;
    group.add(triBaseTop);

    // 2. Las 3 Columnas Clásicas Acanaladas (Distribución sin colisión de carteles)
    const pillars = [
      {
        name: "RECURSOS HUMANOS",
        sub: "Tesista Tec. Sup. + Cátedra",
        angle: -Math.PI / 6,
        col: "#1d4ed8",
        hex: 0x1d4ed8,
        labelPos: [1.42, 0.78, -0.2]
      },
      {
        name: "RECURSOS TÉCNICOS",
        sub: "PEDCO • SIU • R / PSPP",
        angle: Math.PI / 2,
        col: "#0284c7",
        hex: 0x0284c7,
        labelPos: [0, 0.95, 0.88]
      },
      {
        name: "RECURSOS ECONÓMICOS",
        sub: "$0 CURZAS ($160k Propio)",
        angle: (7 * Math.PI) / 6,
        col: "#15803d",
        hex: 0x16a34a,
        labelPos: [-1.42, 0.78, -0.2]
      }
    ];

    pillars.forEach((pil) => {
      const px = Math.cos(pil.angle) * 0.85;
      const pz = Math.sin(pil.angle) * 0.85;

      const colMesh = engine.createClassicalColumn(1.08, 0.10, pil.hex, true);
      colMesh.position.set(px, -0.15, pz);
      group.add(colMesh);

      const label = engine.createLabelSprite(
        pil.name,
        pil.sub,
        pil.col,
        false,
        { x: 0.64, y: 0.17 }
      );
      label.position.set(...pil.labelPos);
      group.add(label);
    });

    // 3. Tablero triangular de cristal óptico puro
    const glassRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.02, 0.06, 3),
      engine.glassMat(0x38bdf8, { roughness: 0.05, transmission: 0.94, opacity: 0.85, thickness: 1.0 })
    );
    glassRoof.position.y = 0.44;
    group.add(glassRoof);

    // Clamps de fijación de latón en los 3 vértices
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3 - Math.PI / 6;
      const cx = Math.cos(a) * 0.95;
      const cz = Math.sin(a) * 0.95;
      const clamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.08, 0.12),
        engine.brassMat(0xd4af37)
      );
      clamp.position.set(cx, 0.44, cz);
      clamp.rotation.y = -a;
      group.add(clamp);
    }

    // 4. Medallón oficial central en oro puro con Escudo Académico UNCo
    engine.anim22_seal = new THREE.Group();
    engine.anim22_seal.position.set(0, 0.52, 0);

    const sealDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.30, 0.30, 0.04, 32),
      engine.goldMat(0xffd700)
    );
    engine.anim22_seal.add(sealDisc);

    const sealUNCo = engine.createAcademicSeal(0.22);
    sealUNCo.position.y = 0.025;
    engine.anim22_seal.add(sealUNCo);

    const sealWreath = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.018, 16, 48),
      engine.brassMat(0xd4af37)
    );
    sealWreath.rotation.x = Math.PI / 2;
    engine.anim22_seal.add(sealWreath);

    group.add(engine.anim22_seal);

    const sealLight = new THREE.PointLight(0xffd700, 1.5, 2.2);
    sealLight.position.set(0, 0.65, 0);
    group.add(sealLight);

    const mainTitle = engine.createLabelSprite(
      "VIABILIDAD INTEGRAL DEL PROYECTO",
      "Costo $0 CURZAS • $160k Autofinanciado • Software Libre",
      "#0f2d59",
      true
    );
    mainTitle.position.set(0, 1.55, 0);
    group.add(mainTitle);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim22_seal) {
      engine.anim22_seal.rotation.y = t * 0.45;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// ──────────────────────────────────────────────────────────────────────────
// 23. REFLEXIVIDAD Y ÉTICA: Lente Epistemológica, Bóveda 25.326 y Anexo IV
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_23"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.56, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.88, 0.10, 1.18, { color: 0x1e293b });
    chassis.position.set(0, -0.92, -0.08);
    g.add(chassis);

    // Atril frontal independiente sobre el borde delantero del plinto (100% despejado)
    const plaqueCradle = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.18, 0.13, 0.16, 0.015, 3),
      engine.graniteMat(0x1e293b, 0.54, 0.15)
    );
    plaqueCradle.position.set(0, -0.96, 0.88);
    plaqueCradle.castShadow = true;
    plaqueCradle.receiveShadow = true;
    g.add(plaqueCradle);

    const plaqueMaster = engine.createEngravedPlaque(
      1.22,
      0.24,
      "REFLEXIVIDAD Y PROTOCOLO ÉTICO",
      "Bourdieu (2003) • Guber (2004) • Ley N° 25.326 • CCT 1246/15",
      ["SONDEO ANÓNIMO SIN IP", "SEUDONIMIA DOC-01", "ANEXO IV • NO SUMATIVO"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.87, 0.94);
    plaqueMaster.rotation.x = -0.32;
    g.add(plaqueMaster);

    const group = new THREE.Group();
    const ivoryMat = engine.marbleMat(0xf7f5ef, 0.44);
    const slateMat = engine.graniteMat(0x1e293b, 0.50, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe0ba56);

    // Riel de latón en el zócalo conectando los 3 dispositivos (y = -0.86)
    const conduit = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.62, 0.025, 0.08, 0.006, 2),
      brassMat
    );
    conduit.position.set(0, -0.86, 0.06);
    group.add(conduit);

    // 1. CENTRO: Lente Óptica de Vigilancia Epistemológica (Bourdieu & Guber)
    const vigilGroup = new THREE.Group();
    vigilGroup.position.set(0, -0.87, -0.18);

    const centerPedPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.22, 0),
      new THREE.Vector2(0.18, 0.06),
      new THREE.Vector2(0.08, 0.22),
      new THREE.Vector2(0.07, 0.44),
      new THREE.Vector2(0.15, 0.54),
      new THREE.Vector2(0, 0.54)
    ];
    const centerPed = new THREE.Mesh(new THREE.LatheGeometry(centerPedPts, 40), ivoryMat);
    centerPed.castShadow = true;
    centerPed.receiveShadow = true;
    vigilGroup.add(centerPed);

    // Horquilla de latón sosteniendo la lente reflexiva
    const forkBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.12, 20), brassMat);
    forkBase.position.y = 0.60;
    vigilGroup.add(forkBase);

    engine.anim23_lens = new THREE.Group();
    engine.anim23_lens.position.y = 0.88;

    const bezelOuter = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 20, 64), goldMat);
    engine.anim23_lens.add(bezelOuter);

    const bezelInner = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 14, 48), brassMat);
    engine.anim23_lens.add(bezelInner);

    // Cristal óptico de vigilancia epistemológica (Azul Zafiro claro)
    const opticGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.20, 0.026, 40),
      engine.glassMat(0x0284c7, { opacity: 0.72, roughness: 0.05, transmission: 0.65 })
    );
    opticGlass.rotation.x = Math.PI / 2;
    engine.anim23_lens.add(opticGlass);

    // Retícula en cruz sobre la lente (control analítico de doble pertenencia)
    const crossH = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.38, 8), goldMat);
    crossH.rotation.z = Math.PI / 2;
    engine.anim23_lens.add(crossH);
    const crossV = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.38, 8), goldMat);
    engine.anim23_lens.add(crossV);

    vigilGroup.add(engine.anim23_lens);
    g.add(vigilGroup);

    const labelVigil = engine.createLabelSprite(
      "VIGILANCIA EPISTEMOLÓGICA",
      "Bourdieu (2003) & Guber (2004) • Control de Rol",
      "#0f2d59",
      false,
      { x: 0.72, y: 0.20 }
    );
    labelVigil.position.set(0, 0.44, -0.18);
    group.add(labelVigil);

    // 2. IZQUIERDA (-0.78): Bóveda Criptográfica Anclada (Sondeo Anónimo Ley 25.326)
    const vaultGroup = new THREE.Group();
    vaultGroup.position.set(-0.78, -0.87, 0.08);

    const vaultPed = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.54, 0.07, 0.42, 0.012, 2),
      slateMat
    );
    vaultPed.position.y = 0.035;
    vaultGroup.add(vaultPed);

    const vaultBody = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.46, 0.42, 0.34, 0.022, 3),
      slateMat
    );
    vaultBody.position.y = 0.28;
    vaultBody.castShadow = true;
    vaultGroup.add(vaultBody);

    const vaultTrim = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.48, 0.04, 0.36, 0.010, 2),
      brassMat
    );
    vaultTrim.position.y = 0.47;
    vaultGroup.add(vaultTrim);

    // Candado dorado escultural frontal con aro
    const shackle = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.014, 14, 32, Math.PI),
      goldMat
    );
    shackle.position.set(0, 0.52, 0.08);
    vaultGroup.add(shackle);

    const lockDial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.026, 32),
      goldMat
    );
    lockDial.rotation.x = Math.PI / 2;
    lockDial.position.set(0, 0.28, 0.178);
    vaultGroup.add(lockDial);

    const lockGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.048, 1),
      engine.glassMat(0x10b981, { opacity: 0.94, roughness: 0.06 })
    );
    lockGem.position.set(0, 0.28, 0.20);
    vaultGroup.add(lockGem);

    g.add(vaultGroup);

    const labelVault = engine.createLabelSprite(
      "1. SONDEO ANÓNIMO",
      "Ley 25.326 • Tokens sin IP ni Correos",
      "#047857",
      false,
      { x: 0.66, y: 0.19 }
    );
    labelVault.position.set(-0.78, -0.04, 0.08);
    group.add(labelVault);

    // 3. DERECHA (+0.78): Atril de Consentimiento Informado (Anexo IV) y Seudonimia (DOC-01)
    const lecternGroup = new THREE.Group();
    lecternGroup.position.set(0.78, -0.87, 0.08);

    const lectPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.15, 0.05),
      new THREE.Vector2(0.055, 0.20),
      new THREE.Vector2(0.062, 0.36),
      new THREE.Vector2(0.14, 0.42),
      new THREE.Vector2(0, 0.42)
    ];
    const lectPed = new THREE.Mesh(new THREE.LatheGeometry(lectPts, 36), ivoryMat);
    lectPed.castShadow = true;
    lecternGroup.add(lectPed);

    const folioTilt = new THREE.Group();
    folioTilt.position.set(0, 0.46, 0.02);
    folioTilt.rotation.x = -0.52;

    const folioBack = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.56, 0.38, 0.026, 0.008, 2),
      brassMat
    );
    folioBack.castShadow = true;
    folioTilt.add(folioBack);

    // Página impresa nítida del Anexo IV y garantía CCT
    const makeDocTex = () => {
      const cw = 640, ch = 440;
      const canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#fdfbf6";
      ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = "#0f2d59";
      ctx.fillRect(0, 0, cw, 64);

      ctx.fillStyle = "#f0cf70";
      ctx.font = "800 28px 'Cinzel', Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ANEXO IV • CONSENTIMIENTO INFORMADO", cw / 2, 33);

      ctx.textAlign = "left";
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 23px 'Inter', sans-serif";
      ctx.fillText("✓ Voluntariedad y reserva garantizada", 42, 128);
      ctx.fillText("✓ Entrevistas: Códigos DOC-01 / GREM-01", 42, 188);
      ctx.fillText("✓ Custodia cifrada y umbral n ≥ 5", 42, 248);

      ctx.fillStyle = "#991b1b";
      ctx.font = "800 24px 'Inter', sans-serif";
      ctx.fillText("⚖ SIN EFECTO ART. 75 • CCT DEC. 1246/15", 42, 330);

      ctx.strokeStyle = "#cfa346";
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, cw - 24, ch - 24);

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      return tex;
    };

    const folioPage = new THREE.Mesh(
      new THREE.PlaneGeometry(0.51, 0.34),
      new THREE.MeshBasicMaterial({ map: makeDocTex(), toneMapped: false })
    );
    folioPage.position.z = 0.015;
    folioTilt.add(folioPage);

    lecternGroup.add(folioTilt);
    g.add(lecternGroup);

    const labelConsent = engine.createLabelSprite(
      "2. ENTREVISTAS Y ANEXO IV",
      "Seudonimia DOC-01 • Garantía CCT 1246/15",
      "#b91c1c",
      false,
      { x: 0.66, y: 0.19 }
    );
    labelConsent.position.set(0.78, -0.04, 0.08);
    group.add(labelConsent);

    const mainTitle = engine.createLabelSprite(
      "REFLEXIVIDAD Y BLINDAJE ÉTICO",
      "Control de Rol (Bourdieu/Guber) • Ley 25.326 • CCT 1246/15",
      "#0f2d59",
      true
    );
    mainTitle.position.set(0, 1.16, 0);
    group.add(mainTitle);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim23_lens) {
      engine.anim23_lens.rotation.y = Math.sin(t * 0.75) * 0.35;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 24. VALOR PÚBLICO: Faro Monumental de Modernización y Capacidades UNCo
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_24"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.5, 0.22, -1.22);

    // Chasis octogonal maquinado con cantoneras de latón
    const chassis = engine.createMachinedChassis(1.50, 0.10, 1.50, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    // Placa técnica de valor público
    const plaqueMaster = engine.createEngravedPlaque(
      1.10,
      0.22,
      "VALOR PÚBLICO Y MODERNIZACIÓN",
      "Hacia una Universidad Formativa, Situada y Democrática",
      ["CURZAS • UNIVERSIDAD NACIONAL DEL COMAHUE"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.785);
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // Zócalo de granito pulido bajo el faro (para que no colisione con el fuste cónico)
    const towerBaseGranite = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.64, 0.12, 24),
      engine.graniteMat(0x0f172a, 0.3, 0.2)
    );
    towerBaseGranite.position.y = -0.82;
    group.add(towerBaseGranite);

    // Anillo exterior de orientación náutica/patagónica en el zócalo
    const compassRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.018, 16, 48),
      engine.brassMat(0xd4af37)
    );
    compassRing.rotation.x = Math.PI / 2;
    compassRing.position.y = -0.76;
    group.add(compassRing);

    // Torre monumental del faro en mármol blanco de fuste cónico
    const towerShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.44, 1.40, 24),
      engine.marbleMat(0xf8fafc)
    );
    towerShaft.position.y = -0.10;
    group.add(towerShaft);

    // Escudo institucional UNCo sobre el portal de la torre
    const seal = engine.createAcademicSeal(0.10);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.32, 0.36);
    group.add(seal);

    // Balcón de latón con barandilla
    const balcony = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.05, 24),
      engine.brassMat(0xd4af37)
    );
    balcony.position.y = 0.62;
    group.add(balcony);

    // Linterna de cristal del faro
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.35, 16),
      engine.glassMat(0xffffff, { roughness: 0.08, transmission: 0.92, opacity: 0.5 })
    );
    lantern.position.y = 0.81;
    group.add(lantern);

    // Cúpula dorada superior
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      engine.brassMat(0xffd700)
    );
    dome.position.y = 0.98;
    group.add(dome);

    // Grupo giratorio de la baliza luminosa
    engine.anim24_beaconGroup = new THREE.Group();
    engine.anim24_beaconGroup.position.set(0, 0.81, 0);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd700 })
    );
    engine.anim24_beaconGroup.add(bulb);

    const beamLight = new THREE.PointLight(0xffd700, 2.2, 4.0);
    engine.anim24_beaconGroup.add(beamLight);

    const beamCone1 = new THREE.Mesh(
      new THREE.ConeGeometry(0.50, 1.8, 24, 1, true),
      engine.glassMat(0xffd700, { roughness: 0.4, transmission: 0.85, opacity: 0.22 })
    );
    beamCone1.rotation.x = Math.PI / 2;
    beamCone1.position.z = 0.92;
    engine.anim24_beaconGroup.add(beamCone1);

    const beamCone2 = new THREE.Mesh(
      new THREE.ConeGeometry(0.50, 1.8, 24, 1, true),
      engine.glassMat(0x38bdf8, { roughness: 0.4, transmission: 0.85, opacity: 0.22 })
    );
    beamCone2.rotation.x = -Math.PI / 2;
    beamCone2.position.z = -0.92;
    engine.anim24_beaconGroup.add(beamCone2);

    group.add(engine.anim24_beaconGroup);

    // 4 Ejes de conclusiones situadas alrededor del faro (Espaciadas y legibles)
    const conclusions = [
      { name: "DESACOPLAMIENTO ART. 75", angle: 0, col: "#2563eb" },
      { name: "CAPACITACIÓN ART. 76", angle: Math.PI / 2, col: "#0284c7" },
      { name: "DOCENCIA HÍBRIDA", angle: Math.PI, col: "#059669" },
      { name: "CAPACIDADES ESTATALES", angle: (3 * Math.PI) / 2, col: "#7c3aed" }
    ];

    conclusions.forEach((c) => {
      const cx = Math.cos(c.angle) * 0.95;
      const cz = Math.sin(c.angle) * 0.95;
      const label = engine.createLabelSprite(c.name, "Conclusión de Factibilidad", c.col, false, { x: 0.58, y: 0.17 });
      label.position.set(cx, -0.45, cz);
      group.add(label);
    });

    const mainTitle = engine.createLabelSprite("VALOR PÚBLICO Y MODERNIZACIÓN", "Hacia una Universidad Formativa, Situada y Democrática", "#0f2d59", true);
    mainTitle.position.set(0, 1.25, 0);
    group.add(mainTitle);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim24_beaconGroup) {
      engine.anim24_beaconGroup.rotation.y = t * 0.75;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// ──────────────────────────────────────────────────────────────────────────
// 25. SENTIDO Y ALCANCE DEL PROYECTO: 4 Davids del Conocimiento convergiendo
//     hacia la Brújula Formativa 360° y el Atril Abierto al Tribunal (Filmina 16)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_25"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.62, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.66, 0.10, 1.44, { color: 0x1e293b });
    chassis.position.set(0, -0.92, -0.06);
    g.add(chassis);

    const plaqueMaster = engine.createEngravedPlaque(
      1.20,
      0.22,
      "SENTIDO Y ALCANCE DEL ANTEPROYECTO",
      "Indagar en 2027 sin adelantar conclusiones • Aporte al Art. 76",
      ["ESTUDIO ABIERTO", "HORIZONTE FORMATIVO 360°"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.86);
    plaqueMaster.rotation.x = -0.26;
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.05, 0);

    // 1. Columna central clásica sosteniendo la Brújula / Faro Formativo 360°
    const centerCol = engine.createClassicalColumn(0.92, 0.10, 0xcfa346, true);
    centerCol.position.set(0, -0.38, -0.18);
    group.add(centerCol);

    engine.anim25_compass = new THREE.Group();
    engine.anim25_compass.position.set(0, 0.36, -0.18);

    const compassRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.022, 16, 56),
      engine.goldMat(0xe0ba56)
    );
    compassRingOuter.rotation.x = Math.PI / 2;
    engine.anim25_compass.add(compassRingOuter);

    const compassRingTilt = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.014, 14, 48),
      engine.brassMat(0xd4af37)
    );
    compassRingTilt.rotation.x = Math.PI / 3;
    engine.anim25_compass.add(compassRingTilt);

    // 4 Puntos cardinales de la mirada 360°
    [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
      const tip = new THREE.Mesh(
        new THREE.ConeGeometry(0.036, 0.13, 12),
        engine.goldMat(0xf59e0b)
      );
      tip.position.set(Math.cos(ang) * 0.36, 0, Math.sin(ang) * 0.36);
      tip.rotation.z = -Math.PI / 2;
      tip.rotation.y = -ang;
      engine.anim25_compass.add(tip);
    });

    // Núcleo luminoso de horizonte formativo
    engine.anim25_beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.15, 1),
      engine.glassMat(0x38bdf8, { opacity: 0.90, roughness: 0.06 })
    );
    engine.anim25_compass.add(engine.anim25_beacon);
    group.add(engine.anim25_compass);

    // 2. Atril abierto del anteproyecto frente a la columna (estudio abierto al Tribunal)
    const lecternGroup = new THREE.Group();
    lecternGroup.position.set(0, -0.50, 0.34);

    const lecternStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.10, 0.42, 20),
      engine.graniteMat(0x1e293b)
    );
    lecternGroup.add(lecternStem);

    const lecternTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.025, 0.28),
      engine.brassMat(0xd4af37)
    );
    lecternTop.position.set(0, 0.22, 0);
    lecternTop.rotation.x = 0.34;
    lecternGroup.add(lecternTop);

    const openPages = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.024, 0.22),
      engine.marbleMat(0xfdfbf7)
    );
    openPages.position.set(0, 0.245, 0.01);
    openPages.rotation.x = 0.34;
    lecternGroup.add(openPages);
    group.add(lecternGroup);

    // 3. 4 Davids del Conocimiento en semicírculo convergiendo hacia el Horizonte Formativo
    const cast25 = [
      {
        x: -1.04, z: -0.02, baseY: -1.0085, scale: 0.47, pose: "raisingOrb", col: 0x1d4ed8, rotY: 0.78, laurel: false,
        anim: { phase: 0.0, speed: 1.48, breathAmp: 0.048, torsoYawAmp: 0.15, headYawAmp: 0.20, armPitchAmp: 0.17, armRollAmp: 0.12 }
      },
      {
        x: -0.56, z: 0.40, baseY: -0.84, scale: 0.44, pose: "reaching", col: 0x059669, rotY: 0.42, laurel: false,
        anim: { phase: 0.9, speed: 1.52, breathAmp: 0.046, torsoYawAmp: 0.16, headYawAmp: 0.22, armPitchAmp: 0.16, armRollAmp: 0.12 }
      },
      {
        x: 0.56, z: 0.40, baseY: -0.84, scale: 0.44, pose: "reaching", col: 0x0284c7, rotY: -0.42, laurel: false,
        anim: { phase: 1.8, speed: 1.50, breathAmp: 0.046, torsoYawAmp: 0.16, headYawAmp: 0.22, armPitchAmp: 0.16, armRollAmp: 0.12 }
      },
      {
        x: 1.04, z: -0.02, baseY: -1.0085, scale: 0.48, pose: "open", col: 0x996515, rotY: -0.78, laurel: true,
        anim: { phase: 2.6, speed: 1.46, breathAmp: 0.05, torsoYawAmp: 0.15, headYawAmp: 0.20, armPitchAmp: 0.18, armRollAmp: 0.12 }
      }
    ];

    engine.anim25_figs = [];
    cast25.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.18, 0.055, 28),
        engine.marbleMat(0xf4f1e8, 0.42)
      );
      ped.position.set(actor.x, actor.baseY, actor.z);
      ped.receiveShadow = true;
      g.add(ped);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });
      fig.position.set(actor.x, actor.baseY + 0.0275, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim25_figs.push({ fig, anim: actor.anim });

      // Arco dorado conectando cada actor con la brújula central
      const arcCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(actor.x * 0.85, -0.30, actor.z * 0.85),
        new THREE.Vector3(actor.x * 0.40, 0.28, (actor.z - 0.18) * 0.45),
        new THREE.Vector3(0, 0.36, -0.18)
      );
      const arcMesh = new THREE.Mesh(
        new THREE.TubeGeometry(arcCurve, 20, 0.008, 8, false),
        engine.brassMat(0xe0ba56)
      );
      group.add(arcMesh);
    });

    const titleSprite = engine.createLabelSprite(
      "SENTIDO Y ALCANCE DEL PROYECTO",
      "Horizonte Formativo 360° • Escucha Abierta al Tribunal",
      "#0f2d59",
      true,
      { x: 1.38, y: 0.26 }
    );
    titleSprite.position.set(0, 1.08, -0.10);
    group.add(titleSprite);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim25_compass) {
      engine.anim25_compass.rotation.y = t * 0.42;
    }
    if (engine.anim25_beacon) {
      engine.anim25_beacon.rotation.x = t * 0.7;
      engine.anim25_beacon.position.y = Math.sin(t * 1.8) * 0.03;
    }
    if (engine.anim25_figs) {
      engine.anim25_figs.forEach(({ fig, anim }) => engine.animateClassicalFigure(fig, t, anim));
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 26. AGRADECIMIENTOS: Monumento Ceremonial de Gratitud Académica (CURZAS • UNCo)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_26"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.66, 0.22, -1.22);

    const baseChassis = engine.createMachinedChassis(1.66, 0.10, 1.14, { color: 0x1e293b });
    baseChassis.position.set(0, -0.92, -0.10);
    g.add(baseChassis);

    // Atril frontal independiente oscuro y de alto contraste (sin reflejos blancos)
    const subCradle = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.22, 0.13, 0.16, 0.015, 3),
      engine.graniteMat(0x1e293b, 0.54, 0.15)
    );
    subCradle.position.set(0, -0.96, 0.84);
    subCradle.castShadow = true;
    subCradle.receiveShadow = true;
    g.add(subCradle);

    const subPlaque = engine.createEngravedPlaque(
      1.24,
      0.24,
      "PROFUNDA GRATITUD ACADÉMICA Y HUMANA",
      "Dra. Deborah Noguera • Esp. Federico Abeiro • Esp. María Cecilia Aguirre",
      ["Sede Viedma & 10 Nodos Territoriales • CURZAS-UNCo 2026"],
      { theme: "dark" }
    );
    subPlaque.position.set(0, -0.87, 0.90);
    subPlaque.rotation.x = -0.32;
    g.add(subPlaque);

    const group = new THREE.Group();
    group.position.set(0, -0.04, 0);

    // Pedestal escalonado ceremonial bajo la estela central
    const tierBase = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.48, 0.11, 0.72, 0.014, 3),
      engine.marbleMat(0xf4f1e8)
    );
    tierBase.position.set(0, -0.82, -0.22);
    tierBase.castShadow = true;
    tierBase.receiveShadow = true;
    group.add(tierBase);

    // Soportes de latón satinado uniendo la estela elevada con el zócalo
    [-0.50, 0.50].forEach((sx) => {
      const riser = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.042, 0.40, 20),
        engine.brassMat(0xcfa346)
      );
      riser.position.set(sx, -0.60, -0.22);
      group.add(riser);
    });

    // Estela central arquitectónica elevada (+0.22) para que los Davids no tapen el texto
    const wallSlab = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.38, 0.78, 0.10, 0.016, 3),
      engine.graniteMat(0x1e293b, 0.50, 0.16)
    );
    wallSlab.position.set(0, -0.02, -0.22);
    wallSlab.castShadow = true;
    group.add(wallSlab);

    const cornice = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.46, 0.05, 0.14, 0.010, 2),
      engine.goldMat(0xe2b84a)
    );
    cornice.position.set(0, 0.39, -0.22);
    group.add(cornice);

    const mainPlaque = engine.createEngravedPlaque(
      1.24,
      0.54,
      "AGRADECIMIENTOS",
      "Universidad Nacional del Comahue — CURZAS",
      ["CCC Licenciatura en Gestión de Recursos Humanos", "Seminario de Integración y Aplicación (SIA 2026)"],
      { theme: "dark" }
    );
    mainPlaque.position.set(0, -0.02, -0.155);
    group.add(mainPlaque);

    // Sello UNCo coronando el frontón de la estela
    const topSeal = engine.createAcademicSeal(0.19);
    topSeal.rotation.x = Math.PI / 2;
    topSeal.position.set(0, 0.56, -0.20);
    group.add(topSeal);

    // 4 Monumentos / Faros Honoríficos correspondientes a los 4 reconocimientos de Filmina 14
    const honors = [
      {
        title: "CÁTEDRA SIA", sub: "Noguera • Abeiro • Aguirre",
        x: -1.14, z: -0.34, h: 1.04, labelX: -1.30, labelY: 0.90, hex: 0x1a56c4, color: "#1a56c4", isOuter: true
      },
      {
        title: "TRIBUNAL EVALUADOR", sub: "Lectura y Aportes",
        x: 1.14, z: -0.34, h: 1.04, labelX: 1.30, labelY: 0.90, hex: 0xd98a0b, color: "#b4690e", isOuter: true
      },
      {
        title: "CURZAS Y 10 NODOS", sub: "Dpto. Adm. Pública",
        x: -1.18, z: 0.14, h: 0.44, labelX: -1.38, labelY: 0.16, hex: 0x0d8c7b, color: "#0d6e66", isOuter: false
      },
      {
        title: "FAMILIA Y PARES", sub: "Sostén Cotidiano",
        x: 1.18, z: 0.14, h: 0.44, labelX: 1.38, labelY: 0.16, hex: 0xb81d38, color: "#9f1d35", isOuter: false
      }
    ];

    engine.anim26_rings = [];
    honors.forEach((hItem, idx) => {
      if (hItem.isOuter) {
        const col = engine.createClassicalColumn(hItem.h, 0.072, 0xcfa346, true);
        col.position.set(hItem.x, -0.32, hItem.z);
        group.add(col);
      } else {
        const podPts = [
          new THREE.Vector2(0, -0.82),
          new THREE.Vector2(0.14, -0.82),
          new THREE.Vector2(0.10, -0.60),
          new THREE.Vector2(0.13, -0.44),
          new THREE.Vector2(0, -0.44)
        ];
        const pod = new THREE.Mesh(new THREE.LatheGeometry(podPts, 32), engine.marbleMat(0xf4f1e8));
        pod.position.set(hItem.x, 0, hItem.z);
        pod.castShadow = true;
        group.add(pod);
      }

      const gemY = hItem.isOuter ? 0.38 : -0.29;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.105, 1),
        engine.glassMat(hItem.hex, { opacity: 0.90, roughness: 0.10 })
      );
      gem.position.set(hItem.x, gemY, hItem.z);
      group.add(gem);

      const ring = engine.createBrassArmillaryRing(0.155, 0.010);
      ring.position.set(hItem.x, gemY, hItem.z);
      ring.rotation.x = idx % 2 === 0 ? 0.55 : -0.55;
      group.add(ring);
      engine.anim26_rings.push(ring);

      const honSprite = engine.createLabelSprite(
        hItem.title,
        hItem.sub,
        hItem.color,
        false,
        { x: 0.62, y: 0.18 }
      );
      honSprite.position.set(hItem.labelX, hItem.labelY, hItem.z);
      group.add(honSprite);
    });

    const titleSprite = engine.createLabelSprite(
      "AGRADECIMIENTOS",
      "Reconocimiento Institucional y Humano • CURZAS-UNCo",
      "#0f2d59",
      true
    );
    titleSprite.position.set(0, 1.50, 0);
    group.add(titleSprite);

    g.add(group);

    // ── TODOS LOS DAVIDS DEL CONOCIMIENTO SALUDANDO EN CORO (PALETA JOYA VIVA, SIN TAPAR LA ESTELA) ──
    const cast26 = [
      { x: -0.84, z: 0.44, scale: 0.38, col: 0x1652c4, rotY: 0.34, laurel: false, phase: 0.0 },
      { x: -0.42, z: 0.50, scale: 0.40, col: 0x0d8c7b, rotY: 0.16, laurel: false, phase: 0.7 },
      { x: 0.0,   z: 0.54, scale: 0.43, col: 0x123e96, rotY: 0.0,  laurel: true,  phase: 1.4 },
      { x: 0.42,  z: 0.50, scale: 0.40, col: 0xd98a0b, rotY: -0.16, laurel: false, phase: 2.1 },
      { x: 0.84,  z: 0.44, scale: 0.38, col: 0xb81d38, rotY: -0.34, laurel: false, phase: 2.8 }
    ];
    engine.anim26_figs = [];
    cast26.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.135, 0.16, 0.055, 24),
        engine.marbleMat(0xf6f2ea, 0.42)
      );
      ped.position.set(actor.x, -1.01, actor.z);
      ped.receiveShadow = true;
      g.add(ped);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: "waving",
        togaColor: actor.col,
        laurel: actor.laurel
      });
      fig.position.set(actor.x, -0.982, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim26_figs.push({ fig, phase: actor.phase });
    });

    // ── DULCE: Escultura fiel armonizada con la iluminación y brillo del estudio ──
    const dulceX = -1.06;
    const dulceZ = 0.86;
    const dulceRotY = 0.30;
    const dulceTopY = -0.9835;

    const dulcePed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.205, 0.055, 32),
      engine.marbleMat(0xf6f2ea, 0.44)
    );
    dulcePed.position.set(dulceX, -1.011, dulceZ);
    dulcePed.receiveShadow = true;
    dulcePed.castShadow = true;
    g.add(dulcePed);

    const dulceRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.186, 0.008, 12, 48),
      engine.goldMat(0xe2b84a)
    );
    dulceRim.rotation.x = Math.PI / 2;
    dulceRim.position.set(dulceX, -0.986, dulceZ);
    g.add(dulceRim);

    const dulceCradle = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.32, 0.075, 0.10, 0.012, 2),
      engine.graniteMat(0x1e293b, 0.54, 0.15)
    );
    dulceCradle.position.set(dulceX + 0.04, -1.00, dulceZ + 0.22);
    dulceCradle.rotation.y = dulceRotY;
    dulceCradle.castShadow = true;
    g.add(dulceCradle);

    const dulcePlaque = engine.createEngravedPlaque(
      0.34,
      0.115,
      "DULCE",
      "Compañía fiel",
      [],
      { theme: "dark" }
    );
    dulcePlaque.position.set(dulceX + 0.05, -0.96, dulceZ + 0.25);
    dulcePlaque.rotation.set(-0.32, dulceRotY, 0);
    g.add(dulcePlaque);

    // ── CONTRAPESO CEREMONIAL DERECHO (Equilibrio simétrico con Dulce) ──
    const folioX = 1.06;
    const folioZ = 0.86;
    const folioRotY = -0.30;

    const folioPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.205, 0.055, 32),
      engine.marbleMat(0xf6f2ea, 0.44)
    );
    folioPed.position.set(folioX, -1.011, folioZ);
    folioPed.receiveShadow = true;
    folioPed.castShadow = true;
    g.add(folioPed);

    const folioRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.186, 0.008, 12, 48),
      engine.goldMat(0xe2b84a)
    );
    folioRim.rotation.x = Math.PI / 2;
    folioRim.position.set(folioX, -0.986, folioZ);
    g.add(folioRim);

    const miniTome = new THREE.Group();
    miniTome.position.set(folioX, -0.952, folioZ);
    miniTome.rotation.y = folioRotY + 0.22;
    const tomeCover = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.24, 0.062, 0.19, 0.008, 2),
      new THREE.MeshStandardMaterial({ color: 0x163d7a, roughness: 0.46, metalness: 0.10, envMapIntensity: 0.72 })
    );
    tomeCover.castShadow = true;
    miniTome.add(tomeCover);
    const tomePages = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.044, 0.175),
      engine.marbleMat(0xf6f2ea, 0.56)
    );
    tomePages.position.x = 0.01;
    miniTome.add(tomePages);
    const tomeRibbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.068, 0.205),
      new THREE.MeshStandardMaterial({ color: 0xb81d38, roughness: 0.48, metalness: 0.06 })
    );
    tomeRibbon.position.set(0.02, 0.002, 0);
    miniTome.add(tomeRibbon);
    const tomeBand = new THREE.Mesh(
      new THREE.BoxGeometry(0.248, 0.014, 0.196),
      engine.goldMat(0xe2b84a)
    );
    miniTome.add(tomeBand);
    g.add(miniTome);

    const folioCradle = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.32, 0.075, 0.10, 0.012, 2),
      engine.graniteMat(0x1e293b, 0.54, 0.15)
    );
    folioCradle.position.set(folioX - 0.04, -1.00, folioZ + 0.22);
    folioCradle.rotation.y = folioRotY;
    folioCradle.castShadow = true;
    g.add(folioCradle);

    const folioPlaque = engine.createEngravedPlaque(
      0.34,
      0.115,
      "TFG 2026/27",
      "CURZAS • UNCo",
      [],
      { theme: "dark" }
    );
    folioPlaque.position.set(folioX - 0.05, -0.96, folioZ + 0.25);
    folioPlaque.rotation.set(-0.32, folioRotY, 0);
    g.add(folioPlaque);

    const dulcePivot = new THREE.Group();
    dulcePivot.position.set(dulceX, dulceTopY, dulceZ);
    dulcePivot.rotation.y = dulceRotY;
    g.add(dulcePivot);
    engine.anim26_dulce = dulcePivot;
    engine.anim26_dulceBaseRotY = dulceRotY;

    if (window.THREE && typeof THREE.GLTFLoader === "function" && window.location.protocol !== "file:") {
      const mountDulce = (geo, mat) => {
        if (!geo || !mat || dulcePivot.userData._mounted) return;
        dulcePivot.userData._mounted = true;
        const mesh = new THREE.Mesh(geo, mat);
        const s = 0.42 / 1.9574;
        mesh.scale.setScalar(s);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        dulcePivot.add(mesh);
        dulcePivot.userData._mesh = mesh;
        dulcePivot.userData._baseScale = s;
        engine._lastInteractMs = performance.now();
        if (engine.renderer?.shadowMap) engine.renderer.shadowMap.needsUpdate = true;
      };

      if (window._dulceGLBGeo && window._dulceGLBMat) {
        mountDulce(window._dulceGLBGeo, window._dulceGLBMat);
        dulcePivot.userData._animUniforms = window._dulceAnimUniforms || null;
      } else {
        if (!window._dulceGLBPromise) {
          window._dulceGLBPromise = new Promise((resolve) => {
            const loader = new THREE.GLTFLoader();
            loader.load(
              "assets/models/objetos/dulce_colored.glb?v=3",
              (gltf) => {
                let foundGeo = null;
                gltf.scene.traverse((node) => {
                  if (!foundGeo && node.isMesh && node.geometry) {
                    foundGeo = node.geometry;
                  }
                });
                if (!foundGeo) {
                  resolve(null);
                  return;
                }
                foundGeo.translate(0.023, 0.9996, 0.002);
                if (!foundGeo.attributes.normal) foundGeo.computeVertexNormals();
                if (foundGeo.userData) foundGeo.userData._sharedGeo = true;

                const dulceUniforms = {
                  uPawLift: { value: 0 },
                  uPawWave: { value: 0 },
                  uHeadNod: { value: 0 },
                  uHeadTurn: { value: 0 },
                  uBreath: { value: 0 }
                };

                const mat = new THREE.MeshStandardMaterial({
                  vertexColors: true,
                  roughness: 0.62,
                  metalness: 0.02,
                  envMapIntensity: 0.50
                });
                mat.customProgramCacheKey = () => "dulce_paw_rig_v2";
                mat.onBeforeCompile = (shader) => {
                  Object.assign(shader.uniforms, dulceUniforms);
                  shader.vertexShader = shader.vertexShader
                    .replace(
                      "#include <common>",
                      `#include <common>
                      uniform float uPawLift;
                      uniform float uPawWave;
                      uniform float uHeadNod;
                      uniform float uHeadTurn;
                      uniform float uBreath;
                      vec2 dulceRot2D(vec2 v, float a) {
                        float s = sin(a);
                        float c = cos(a);
                        return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
                      }`
                    )
                    .replace(
                      "#include <begin_vertex>",
                      `#include <begin_vertex>
                      vec3 dq = transformed;
                      float pawW = smoothstep(0.24, 0.36, dq.x) * smoothstep(0.02, 0.16, dq.z) * (1.0 - smoothstep(0.70, 0.88, dq.y));
                      if (pawW > 0.001) {
                        vec3 pc = dq - vec3(0.44, 0.82, 0.16);
                        vec2 px = dulceRot2D(pc.yz, -uPawLift * pawW);
                        pc.y = px.x; pc.z = px.y;
                        vec2 pz = dulceRot2D(pc.xy, uPawWave * pawW);
                        pc.x = pz.x; pc.y = pz.y;
                        dq = pc + vec3(0.44, 0.82, 0.16);
                      }
                      float chestW = smoothstep(0.55, 0.95, dq.y) * (1.0 - smoothstep(1.22, 1.44, dq.y)) * smoothstep(0.02, 0.28, dq.z);
                      dq.z += uBreath * chestW;
                      dq.x *= 1.0 + uBreath * 0.14 * chestW;
                      float headW = smoothstep(1.30, 1.48, dq.y);
                      if (headW > 0.001) {
                        vec3 hc = dq - vec3(-0.08, 1.34, 0.14);
                        vec2 hn = dulceRot2D(hc.yz, uHeadNod * headW);
                        hc.y = hn.x; hc.z = hn.y;
                        vec2 ht = dulceRot2D(vec2(hc.x, hc.z), uHeadTurn * headW);
                        hc.x = ht.x; hc.z = ht.y;
                        dq = hc + vec3(-0.08, 1.34, 0.14);
                      }
                      transformed = dq;`
                    );
                  // Acabado porcelana pintada cálida: integra el pelaje de Dulce a la luz del estudio
                  shader.fragmentShader = shader.fragmentShader.replace(
                    "#include <color_fragment>",
                    `#include <color_fragment>
                    float dLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
                    diffuseColor.rgb = mix(vec3(dLuma), diffuseColor.rgb, 0.88);
                    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.88, 0.78), 0.10);
                    diffuseColor.rgb = clamp(diffuseColor.rgb * 1.04 + vec3(0.015, 0.012, 0.008), 0.0, 1.0);`
                  );
                };
                mat.userData._sharedMat = true;
                window._dulceGLBGeo = foundGeo;
                window._dulceGLBMat = mat;
                window._dulceAnimUniforms = dulceUniforms;
                resolve({ geo: foundGeo, mat, uniforms: dulceUniforms });
              },
              undefined,
              () => resolve(null)
            );
          });
        }
        window._dulceGLBPromise.then((res) => {
          if (res && dulcePivot.parent) {
            mountDulce(res.geo, res.mat);
            dulcePivot.userData._animUniforms = res.uniforms;
          }
        });
      }
    }
  },

  animate(engine, t) {
    if (engine.anim26_rings) {
      engine.anim26_rings.forEach((ring, idx) => {
        ring.rotation.y = t * (idx % 2 === 0 ? 0.65 : -0.65);
        ring.rotation.z = Math.sin(t * 0.9 + idx) * 0.25;
      });
    }
    if (engine.anim26_figs) {
      engine.anim26_figs.forEach(({ fig, phase }) => {
        engine.animateClassicalFigure(fig, t, {
          phase,
          speed: 1.6,
          breathAmp: 0.04,
          torsoYawAmp: 0.10,
          headYawAmp: 0.18,
          armPitchAmp: 0.08,
          armRollAmp: 0.08,
          leftArmWeight: 0.45,
          rightArmWeight: 0.2
        });
        // Saludo cálido y expresivo de la mano derecha en alto
        if (fig.rightArm) {
          const wave = Math.sin(t * 4.2 + phase) * 0.28;
          fig.rightArm.rotation.z = wave;
          if (fig.userData?._animUniforms) {
            fig.userData._animUniforms.uRightArmZ.value = wave * 0.72;
          }
        }
      });
    }
    if (engine.anim26_dulce) {
      // Cuerpo firme sobre el pedestal (sin ladear): mueve la patita delantera, respira y asiente suave
      const baseRotY = engine.anim26_dulceBaseRotY || 0.28;
      engine.anim26_dulce.rotation.set(0, baseRotY, 0);
      const u = engine.anim26_dulce.userData?._animUniforms;
      if (u) {
        u.uPawLift.value = 0;
        u.uPawWave.value = 0;
        u.uHeadNod.value = Math.sin(t * 2.1) * 0.055;
        u.uHeadTurn.value = Math.sin(t * 1.05) * 0.075;
        u.uBreath.value = (Math.sin(t * 2.5) * 0.5 + 0.5) * 0.022;
      }
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 27. BIBLIOGRAFÍA: Códice de Fuentes Científicas y Marco Normativo
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_27"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.55, 0.22, -1.22);

    const baseRack = engine.createMachinedChassis(1.62, 0.11, 1.18, { color: 0x1e293b });
    baseRack.position.y = -0.92;
    g.add(baseRack);

    const group = new THREE.Group();
    group.position.set(0, -0.04, 0);

    // 5 Volúmenes ordenados por secuencia de filminas y jerarquía (F1–F11)
    const volumes = [
      { label: "1. B1 NORMATIVA (F1-F4)", col: 0x0f2d59, h: 0.96, t: 0.14 },
      { label: "2. B1 PROBLEMA LONGO", col: 0x334155, h: 0.90, t: 0.13 },
      { label: "3. B2a TEORÍA 360° (F5-F6)", col: 0x1e3a8a, h: 0.94, t: 0.14 },
      { label: "4. B2b ANTECEDENTES (F7)", col: 0x0f766e, h: 0.88, t: 0.13 },
      { label: "5. B3 MÉTODO Y ÉTICA (F8-F11)", col: 0x7c2d12, h: 0.84, t: 0.12 }
    ];

    engine.anim27_orbit = new THREE.Group();
    const startX = -0.52;
    const stepX = 0.26;

    volumes.forEach((v, idx) => {
      const volGroup = new THREE.Group();
      const xPos = startX + idx * stepX;
      volGroup.position.set(xPos, -0.82 + v.h / 2, -0.06);
      volGroup.rotation.y = (idx - 2) * 0.05;

      // Bloque de páginas marfil mate
      const pagesMesh = new THREE.Mesh(
        new THREE.BoxGeometry(v.t * 0.86, v.h * 0.94, 0.56),
        engine.marbleMat(0xf6f4ee)
      );
      volGroup.add(pagesMesh);

      // Lomo y tapas en tono mate editorial
      const coverMat = new THREE.MeshStandardMaterial({
        color: v.col,
        roughness: 0.56,
        metalness: 0.12,
        envMapIntensity: 0.72
      });
      const spineMesh = new THREE.Mesh(
        new THREE.BoxGeometry(v.t, v.h, 0.06),
        coverMat
      );
      spineMesh.position.z = 0.28;
      volGroup.add(spineMesh);

      [-v.t * 0.45, v.t * 0.45].forEach((cx) => {
        const sideCover = new THREE.Mesh(
          new THREE.BoxGeometry(0.018, v.h, 0.58),
          coverMat
        );
        sideCover.position.x = cx;
        volGroup.add(sideCover);
      });

      // Filetes dorados en el lomo
      [-0.24, 0.24].forEach((by) => {
        const band = new THREE.Mesh(
          new THREE.BoxGeometry(v.t * 1.03, 0.016, 0.068),
          engine.brassMat(0xcfa346)
        );
        band.position.set(0, v.h * by, 0.28);
        volGroup.add(band);
      });

      group.add(volGroup);
    });

    // Sujetalibros satinados laterales
    [-0.70, 0.70].forEach((bx) => {
      const endPlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.44, 0.52),
        engine.brassMat(0xcfa346)
      );
      endPlate.position.set(bx, -0.60, -0.06);
      group.add(endPlate);
    });

    // Placa frontal de referencia bibliográfica (100% despejada en el frente central)
    const bibPlaque = engine.createMountedPlaque(
      1.16,
      0.26,
      "BIBLIOGRAFÍA DEL TFG (JERÁRQUICA)",
      "35 Fuentes Ordenadas por Filminas (F1–F11) • APA 7",
      ["Eje 1 · Eje 2a · Eje 2b · Eje 3", "Normativa UNCo y Metodología"],
      { theme: "dark", floorY: -1.0385 }
    );
    bibPlaque.position.set(0, 0, 0.74);
    g.add(bibPlaque);

    // Aro armilar editorial flotando sobre la colección
    const bibRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.012, 18, 72),
      engine.brassMat(0xcfa346)
    );
    bibRing.rotation.x = Math.PI / 2 - 0.16;
    engine.anim27_orbit.position.set(0, 0.28, -0.06);
    engine.anim27_orbit.add(bibRing);
    group.add(engine.anim27_orbit);

    const titleSprite = engine.createLabelSprite(
      "BIBLIOGRAFÍA DE REFERENCIA",
      "35 Fuentes Académicas, Jurídicas e Institucionales • APA 7",
      "#0f2d59",
      true
    );
    titleSprite.position.set(0, 1.24, 0);
    group.add(titleSprite);

    // ── MESA DE LECTURA Y 3 DAVIDS BIBLIOTECARIOS FLANQUEANDO LA PLACA (CERO OBSTRUCCIÓN) ──
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0.86, -0.85, 0.84);
    deskGroup.rotation.y = -0.45;
    deskGroup.scale.setScalar(0.86);
    const deskPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 0.34, 20),
      engine.graniteMat(0x1e293b)
    );
    deskGroup.add(deskPed);
    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.025, 0.30),
      engine.brassMat(0xcfa346)
    );
    deskTop.position.set(0, 0.18, 0);
    deskTop.rotation.x = 0.28;
    deskGroup.add(deskTop);
    const openCodex = new THREE.Mesh(
      new THREE.BoxGeometry(0.40, 0.032, 0.24),
      engine.marbleMat(0xfdfbf7)
    );
    openCodex.position.set(0, 0.205, 0.01);
    openCodex.rotation.x = 0.28;
    deskGroup.add(openCodex);
    group.add(deskGroup);

    const cast27 = [
      { x: -1.08, z: 0.22, scale: 0.45, pose: "inspecting", col: 0x0f766e, rotY: 0.68, laurel: false, role: "lupaLeft", phase: 0.3 },
      { x: -0.86, z: 0.86, scale: 0.46, pose: "inspecting", col: 0x0f2d59, rotY: 2.38, laurel: true,  role: "lupaCenter", phase: 1.1 },
      { x:  1.08, z: 0.22, scale: 0.45, pose: "dialogue",   col: 0x7c2d12, rotY: -0.68, laurel: false, role: "archivist", phase: 2.0 }
    ];
    engine.anim27_figs = [];
    cast27.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.18, 0.06, 28),
        engine.marbleMat(0xf8f6f0, 0.36)
      );
      ped.position.set(actor.x, -1.0085, actor.z);
      ped.receiveShadow = true;
      g.add(ped);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel,
        torsoLeanX: actor.role !== "archivist" ? 0.14 : 0
      });

      if ((actor.role === "lupaLeft" || actor.role === "lupaCenter") && fig.rightArm?.userData?.handPos) {
        const lupa = engine.createMagnifyingGlass(0.92);
        lupa.position.copy(fig.rightArm.userData.handPos);
        lupa.rotation.x = 0.65;
        lupa.rotation.z = -0.25;
        fig.rightArm.add(lupa);
      } else if (actor.role === "archivist" && fig.leftArm?.userData?.handPos) {
        // Pila de 3 pequeños tomos APA 7 sostenidos por el bibliotecario archivista
        [0x1d4ed8, 0x0f766e, 0x996515].forEach((bCol, bi) => {
          const miniBook = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.036, 0.14),
            new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.5 })
          );
          miniBook.position.copy(fig.leftArm.userData.handPos).add(new THREE.Vector3(0.06, 0.02 + bi * 0.04, 0.04));
          miniBook.rotation.y = (bi - 1) * 0.12;
          fig.leftArm.add(miniBook);
        });
      }

      fig.position.set(actor.x, -0.9785, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim27_figs.push({ fig, role: actor.role, phase: actor.phase });
    });

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim27_orbit) {
      engine.anim27_orbit.rotation.y = t * 0.35;
    }
    if (engine.anim27_figs) {
      engine.anim27_figs.forEach(({ fig, role, phase }) => {
        engine.animateClassicalFigure(fig, t, {
          phase,
          speed: 1.35,
          breathAmp: 0.04,
          torsoYawAmp: 0.10,
          headYawAmp: 0.20,
          armPitchAmp: 0.12,
          armRollAmp: 0.10
        });
        // Barrido lento de la lupa examinando citas y tomos
        if ((role === "lupaLeft" || role === "lupaCenter") && fig.rightArm) {
          const ry = Math.sin(t * 1.6 + phase) * 0.24;
          const rx = Math.sin(t * 1.1 + phase) * 0.12;
          fig.rightArm.rotation.y = ry;
          fig.rightArm.rotation.x = rx;
          if (fig.userData?._animUniforms) {
            fig.userData._animUniforms.uRightArmZ.value = ry * 0.65;
            fig.userData._animUniforms.uRightArmX.value = rx * 0.9;
          }
        }
      });
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 28. DISEÑO DE INVESTIGACIÓN COMPLETO: Códice Arquitectónico de 5 Capítulos
//     (Estructura Oficial UNCo-CURZAS: Carátula + 5 Secciones + Plan Anual)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_28"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.55, 0.22, -1.22);

    const baseChassis = engine.createMachinedChassis(1.66, 0.10, 1.42, { color: 0x1e293b });
    baseChassis.position.y = -0.92;
    g.add(baseChassis);

    const plaqueMaster = engine.createEngravedPlaque(
      1.20,
      0.22,
      "DISEÑO DE INVESTIGACIÓN COMPLETO",
      "Estructura Oficial del Informe Final • UNCo-CURZAS",
      ["CARÁTULA • 1. PROBLEMA", "2. MARCO • 3. METODOLOGÍA", "4. APA • 5. CRONOGRAMA"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.75);
    g.add(plaqueMaster);

    const group = new THREE.Group();
    group.position.set(0, -0.04, 0);

    const ivoryMat = engine.marbleMat(0xf7f5ef, 0.44);
    const goldMat = engine.goldMat(0xe0ba56);
    const brassMat = engine.brassMat(0xcfa346);

    // 1. Plancha de Carátula, Título y Área Temática (con sello UNCo frontal)
    const folioCover = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.28, 0.10, 0.96, 0.016, 3),
      ivoryMat
    );
    folioCover.position.set(0, -0.77, -0.04);
    folioCover.castShadow = true;
    folioCover.receiveShadow = true;
    group.add(folioCover);

    const spineTrim = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.06, 0.115, 0.98, 0.012, 3),
      brassMat
    );
    spineTrim.position.set(-0.62, -0.77, -0.04);
    group.add(spineTrim);

    const coverSeal = engine.createAcademicSeal(0.085);
    coverSeal.position.set(0, -0.71, 0.36);
    group.add(coverSeal);

    // Helper para placa frontal amplia con tipografía grande y legible en cada escalón
    const createTierBanner = (w, h, title, subs, accentHex) => {
      const cw = Math.round(w * 1500);
      const ch = Math.round(h * 1500);
      const canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cw, ch);

      // Acento cromático superior e inferior
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, cw, Math.max(8, ch * 0.085));
      ctx.fillRect(0, ch - Math.max(6, ch * 0.06), cw, Math.max(6, ch * 0.06));

      const fitAndDraw = (txt, maxSize, minSize, weight, fontFam, color, yFrac) => {
        let px = maxSize;
        ctx.font = `${weight} ${px}px ${fontFam}`;
        while (px > minSize && ctx.measureText(txt).width > cw * 0.92) {
          px -= 2;
          ctx.font = `${weight} ${px}px ${fontFam}`;
        }
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(txt, cw / 2, ch * yFrac);
      };

      fitAndDraw(title, Math.round(ch * 0.45), 28, "800", "'Cinzel', Georgia, serif", accentHex, 0.36);
      fitAndDraw(subs, Math.round(ch * 0.27), 20, "700", "'Inter', sans-serif", "#0f172a", 0.72);

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = 8;

      return new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          map: tex,
          toneMapped: false
        })
      );
    };

    // 2. Tres cuerpos centrales escalonados de la pirámide con nombres grandes y claros
    const chapters = [
      {
        w: 1.14, h: 0.20, d: 0.72, y: -0.57, col: 0x1e3a8a, accent: "#0f2d59",
        title: "1. EL PROBLEMA",
        subs: "1.1 Tema • 1.2 Formulación • 1.3 Objetivos • 1.4 Justificación",
        tabs: 4, tabCol: 0x38bdf8
      },
      {
        w: 0.92, h: 0.20, d: 0.58, y: -0.35, col: 0x0f766e, accent: "#065f46",
        title: "2. MARCO DE REFERENCIA",
        subs: "2.1 Teoría • 2.2 Estado del Arte • 2.3 Preguntas • 2.4 Supuestos",
        tabs: 4, tabCol: 0x34d399
      },
      {
        w: 0.70, h: 0.20, d: 0.46, y: -0.13, col: 0xb45309, accent: "#78350f",
        title: "3. METODOLOGÍA",
        subs: "3.1 Estudio • 3.2 Técnicas • 3.3 Muestra • 3.4 Fuentes • 3.5 Análisis",
        tabs: 5, tabCol: 0xfbbf24
      }
    ];

    engine.anim28_beacons = [];
    chapters.forEach((ch) => {
      const chapMat = new THREE.MeshStandardMaterial({
        color: ch.col,
        roughness: 0.52,
        metalness: 0.12,
        envMapIntensity: 0.78
      });

      const body = new THREE.Mesh(
        engine.getRoundedBoxGeo(ch.w, ch.h, ch.d, 0.016, 3),
        chapMat
      );
      body.position.set(0, ch.y, -0.06);
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const inlayH = ch.h * 0.68;
      const inlayD = ch.d * 1.02;
      const pageInlay = new THREE.Mesh(
        engine.getRoundedBoxGeo(ch.w * 0.94, inlayH, inlayD, 0.008, 2),
        ivoryMat
      );
      pageInlay.position.set(0, ch.y, -0.06);
      group.add(pageInlay);

      // Cartel frontal legible incrustado al ras sobre cada nivel de la pirámide
      const bannerMesh = createTierBanner(ch.w * 0.89, inlayH * 0.88, ch.title, ch.subs, ch.accent);
      bannerMesh.position.set(0, ch.y, -0.06 + inlayD / 2 + 0.004);
      group.add(bannerMesh);

      // Sub-apartados luminosos (1.1-1.4 / 2.1-2.4 / 3.1-3.5) sobre la cornisa derecha
      for (let i = 0; i < ch.tabs; i++) {
        const zOff = ch.tabs === 1 ? 0 : ((i / (ch.tabs - 1)) - 0.5) * (ch.d * 0.66);
        const beacon = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.026, 1),
          engine.glassMat(ch.tabCol, { opacity: 0.92, roughness: 0.08 })
        );
        beacon.position.set(ch.w / 2 - 0.05, ch.y + ch.h / 2 + 0.030, -0.06 + zOff);
        group.add(beacon);
        engine.anim28_beacons.push(beacon);
      }
    });

    // Dos varillas doradas de encuadernación que atraviesan la arquitectura documental
    [-0.51, 0.51].forEach((rx) => {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.018, 0.94, 24),
        brassMat
      );
      rod.position.set(rx, -0.30, -0.06);
      group.add(rod);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.032, 18, 18), goldMat);
      finial.position.set(rx, 0.18, -0.06);
      group.add(finial);
    });

    // 3. Corona superior: Atril del Informe Final (4. Bibliografía APA) y Anillo Anual (5. Cronograma)
    const crownPedestalPts = [
      new THREE.Vector2(0, -0.035),
      new THREE.Vector2(0.18, -0.035),
      new THREE.Vector2(0.11, 0.045),
      new THREE.Vector2(0.09, 0.12),
      new THREE.Vector2(0.16, 0.16),
      new THREE.Vector2(0, 0.16)
    ];
    const crownPedestal = new THREE.Mesh(new THREE.LatheGeometry(crownPedestalPts, 40), goldMat);
    crownPedestal.position.z = -0.06;
    group.add(crownPedestal);

    // Manuscrito abierto final inclinado sobre el pedestal corona
    const codexGroup = new THREE.Group();
    codexGroup.position.set(0, 0.19, -0.04);
    codexGroup.rotation.x = 0.28;

    const codexBoard = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.46, 0.024, 0.30, 0.008, 3),
      new THREE.MeshStandardMaterial({ color: 0x0f2d59, roughness: 0.50, metalness: 0.14 })
    );
    codexGroup.add(codexBoard);

    [-0.10, 0.10].forEach((px) => {
      const pageCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.018, -0.10),
        new THREE.Vector3(px * 0.9, 0.044, -0.04),
        new THREE.Vector3(px * 1.9, 0.026, 0.06)
      ]);
      const pageMesh = new THREE.Mesh(
        new THREE.TubeGeometry(pageCurve, 14, 0.018, 12, false),
        ivoryMat
      );
      pageMesh.scale.set(1.5, 0.5, 2.4);
      codexGroup.add(pageMesh);
    });

    const bookmark = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.028, 0.008, 0.26, 0.002, 2),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.48 })
    );
    bookmark.position.set(0, 0.032, 0.04);
    codexGroup.add(bookmark);
    group.add(codexGroup);

    // Anillo Armilar Anual (5. Cronograma: Plan de Trabajo a 1 Año = 12 hitos)
    engine.anim28_chronoRing = new THREE.Group();
    engine.anim28_chronoRing.position.set(0, 0.52, -0.04);
    engine.anim28_chronoRing.rotation.x = 0.38;

    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.013, 18, 64),
      brassMat
    );
    ringMesh.rotation.x = Math.PI / 2;
    engine.anim28_chronoRing.add(ringMesh);

    for (let m = 0; m < 12; m++) {
      const ang = (m * 2 * Math.PI) / 12;
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(m % 3 === 0 ? 0.026 : 0.018, 14, 14),
        m % 3 === 0 ? goldMat : ivoryMat
      );
      bead.position.set(Math.cos(ang) * 0.36, 0, Math.sin(ang) * 0.36);
      engine.anim28_chronoRing.add(bead);
    }

    const coreCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 1),
      engine.glassMat(0x38bdf8, { opacity: 0.88, roughness: 0.06 })
    );
    engine.anim28_chronoRing.add(coreCrystal);
    engine.anim28_crystal = coreCrystal;

    group.add(engine.anim28_chronoRing);

    // Etiquetas laterales claras para Capítulos 4 y 5 en la cúspide
    const bibCallout = engine.createLabelSprite("4. BIBLIOGRAFÍA", "Normas APA Completas", "#0f2d59", false, { x: 0.68, y: 0.20 });
    bibCallout.position.set(0.72, 0.24, 0.06);
    group.add(bibCallout);

    const cronoCallout = engine.createLabelSprite("5. CRONOGRAMA", "Plan de Trabajo (1 Año)", "#b45309", false, { x: 0.68, y: 0.20 });
    cronoCallout.position.set(-0.72, 0.54, 0.06);
    group.add(cronoCallout);

    const titleSprite = engine.createLabelSprite(
      "DISEÑO DE INVESTIGACIÓN COMPLETO",
      "Informe Final UNCo-CURZAS • Carátula + 5 Capítulos • Cronograma 1 Año",
      "#0f2d59",
      true
    );
    titleSprite.position.set(0, 1.12, 0);
    group.add(titleSprite);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim28_chronoRing) {
      engine.anim28_chronoRing.rotation.y = t * 0.34;
    }
    if (engine.anim28_crystal) {
      engine.anim28_crystal.rotation.y = -t * 0.65;
      engine.anim28_crystal.position.y = Math.sin(t * 1.5) * 0.02;
    }
    if (engine.anim28_beacons) {
      engine.anim28_beacons.forEach((b, i) => {
        b.rotation.y = t * 0.8 + i * 0.4;
      });
    }
  }
};
