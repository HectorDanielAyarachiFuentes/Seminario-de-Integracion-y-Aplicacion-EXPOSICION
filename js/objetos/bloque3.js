/**
 * =============================================================================
 * OBJETOS 3D — BLOQUE III: ESCULTURAS 11 A 15 (EDICIÓN MINIMALISTA)
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * 11. anim_11: Diana de Coherencia de Objetivos (Núcleo General + 4 Ejes Cardinales)
 * 12. anim_12: Prisma Heptagonal de los 7 Subsistemas de Empleo Público (Longo, 2006)
 * 13. anim_13: Mecanismo de Engranajes Sistémicos de RRHH (Rendimiento, Desarrollo, Relaciones)
 * 14. anim_14: Escáner Radar Circular 360° (Mitigación de sesgos con 4 focos convergentes)
 * 15. anim_15: Cúpula Geodésica de los 4 Cuadrantes del CURZAS (Blindaje Ético Art. 76)
 */

window.Presentation3D_Objects = window.Presentation3D_Objects || {};

// ──────────────────────────────────────────────────────────────────────────
// 11. OBJETIVO GENERAL Y ESPECÍFICOS: 4 Figuras Clásicas con Props y Etiquetas -> Meta General
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_11"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.82, 0.22, -1.22);

    const targetGroup = new THREE.Group();
    targetGroup.position.set(0, -0.06, 0);

    // Columna central elevada sosteniendo el Gran Prisma del Objetivo General
    const centerPillar = engine.createClassicalColumn(0.96, 0.09, 0xd4af37, true);
    centerPillar.position.set(0, -0.44, -0.14);
    targetGroup.add(centerPillar);

    const generalCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      engine.glassMat(0x0ea5e9, { roughness: 0.04, opacity: 0.92 })
    );
    generalCore.position.set(0, 0.28, -0.14);
    targetGroup.add(generalCore);
    engine.anim11_core = generalCore;

    const generalHalo = engine.createBrassArmillaryRing(0.28, 0.011);
    generalHalo.position.set(0, 0.28, -0.14);
    targetGroup.add(generalHalo);
    engine.anim11_halo = generalHalo;

    const coreLight = new THREE.PointLight(0xffd700, 1.45, 2.2);
    coreLight.position.set(0, 0.34, -0.14);
    targetGroup.add(coreLight);

    // Etiqueta clara para el Objetivo General
    const lblGeneral = engine.createLabelSprite(
      "OBJETIVO GENERAL (ESTUDIO 2027)",
      "Indagar en 2027 viabilidad 360° para años posteriores",
      "#0f2d59",
      true,
      { x: 1.46 }
    );
    lblGeneral.position.set(0, 1.30, -0.14);
    targetGroup.add(lblGeneral);

    // Anillos concéntricos en el piso del foro (Tabla 1 de Consistencia)
    [0.52, 0.98].forEach((rad) => {
      const floorRing = engine.createBrassArmillaryRing(rad, 0.008);
      floorRing.rotation.x = Math.PI / 2;
      floorRing.position.set(0, -0.92, 0);
      targetGroup.add(floorRing);
    });

    // 4 Figuras Clásicas estilo David en arco escalonado con objeto simbólico y etiqueta por cada Objetivo Específico
    const axes = [
      {
        title: "OE1 · NORMA vs. PRÁCTICA", sub: "Reglamentos y SIU",
        x: -1.14, z: 0.34, col: 0x0f2d59, lblX: -1.34, lblY: 0.38, prop: "scroll"
      },
      {
        title: "OE2 · VOCES Y CONFIANZA", sub: "Docentes y Alumnos",
        x: 1.14, z: 0.34, col: 0x0f625a, lblX: 1.34, lblY: 0.38, prop: "orb"
      },
      {
        title: "OE3 · TRABAS Y PARES", sub: "ADUNC y Pares Horiz.",
        x: -0.74, z: -0.52, col: 0xb45309, lblX: -0.80, lblY: 0.70, prop: "gears"
      },
      {
        title: "OE4 · LINEAMIENTOS", sub: "Pautas Prudentes Dpto.",
        x: 0.74, z: -0.52, col: 0x4c1d3d, lblX: 0.80, lblY: 0.70, prop: "compass"
      }
    ];

    const makeDebateBadge = (sym, colHex, size = 0.14) => {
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
      ctx.font = "900 62px 'Inter', Georgia, sans-serif";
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

    const debateSyms = ["!", "?", "⇄", "…"];
    const debateCols = ["#164487", "#0d6e66", "#b4690e", "#9f1d35"];
    engine.anim11_figs = [];
    engine.anim11_badges = [];
    axes.forEach((ax, idx) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.21, 0.08, 28),
        engine.marbleMat(0xf8f6f0, 0.35)
      );
      ped.position.set(ax.x, -0.90, ax.z);
      targetGroup.add(ped);

      const figOE = engine.createClassicalFigure({
        scale: 0.56,
        pose: "reaching",
        togaColor: ax.col
      });
      figOE.position.set(ax.x, -0.86, ax.z);
      figOE.rotation.y = Math.atan2(-ax.x, -0.14 - ax.z);
      targetGroup.add(figOE);
      engine.anim11_figs.push(figOE);

      const badge = makeDebateBadge(debateSyms[idx], debateCols[idx], 0.14);
      badge.position.set(ax.x, 0.10, ax.z);
      targetGroup.add(badge);
      engine.anim11_badges.push({ sprite: badge, baseY: 0.10, idx });

      // Atributo simbólico junto a cada figura
      if (ax.prop === "scroll") {
        const scroll = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.22, 16),
          engine.marbleMat(0xfef9e7)
        );
        scroll.rotation.z = Math.PI / 3;
        scroll.position.set(ax.x + 0.14, -0.32, ax.z - 0.10);
        targetGroup.add(scroll);
      } else if (ax.prop === "orb") {
        const heartOrb = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 16, 16),
          engine.glassMat(0x10b981, { opacity: 0.90 })
        );
        heartOrb.position.set(ax.x - 0.14, -0.28, ax.z - 0.10);
        targetGroup.add(heartOrb);
      } else if (ax.prop === "gears") {
        const twinRing = engine.createBrassArmillaryRing(0.085, 0.012);
        twinRing.position.set(ax.x + 0.14, -0.26, ax.z + 0.10);
        targetGroup.add(twinRing);
      } else if (ax.prop === "compass") {
        const prism = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.075, 0),
          engine.glassMat(0xa855f7, { opacity: 0.92 })
        );
        prism.position.set(ax.x - 0.14, -0.26, ax.z + 0.10);
        targetGroup.add(prism);
      }

      // Etiqueta nítida por cada Objetivo Específico
      const lblAx = engine.createLabelSprite(ax.title, ax.sub, "#0f2d59", false, { x: 0.72 });
      lblAx.position.set(ax.lblX !== undefined ? ax.lblX : ax.x, ax.lblY, ax.z);
      targetGroup.add(lblAx);

      // Haz dorado convergente desde cada Objetivo Específico hacia el Objetivo General
      const beamCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(ax.x * 0.80, -0.30, ax.z * 0.80),
        new THREE.Vector3(ax.x * 0.35, 0.18, ax.z * 0.35),
        new THREE.Vector3(0, 0.28, -0.14)
      );
      const beamMesh = new THREE.Mesh(
        new THREE.TubeGeometry(beamCurve, 18, 0.005, 8, false),
        engine.goldMat(0xffd700)
      );
      targetGroup.add(beamMesh);
    });

    // Placa museográfica frontal asentada sobre zócalo fuera de los aros
    const frontPlaque = engine.createMountedPlaque(
      1.12,
      0.28,
      "TABLA 1 • CONSISTENCIA DE OBJETIVOS",
      "1 Objetivo General + 4 Objetivos Específicos",
      ["NORMATIVO • CULTURAL • GOBERNANZA • PROPOSITIVO"],
      { theme: "dark", floorY: -1.0385 - (-0.06) }
    );
    frontPlaque.position.set(0, 0, 1.28);
    targetGroup.add(frontPlaque);

    g.add(targetGroup);
    engine.anim11_group = targetGroup;
  },

  animate(engine, t) {
    if (engine.anim11_group) {
      engine.anim11_group.rotation.y = Math.sin(t * 0.35) * 0.10;
    }
    if (engine.anim11_core) {
      engine.anim11_core.rotation.y = t * 0.8;
    }
    if (engine.anim11_halo) {
      engine.anim11_halo.rotation.x = t * 0.5;
      engine.anim11_halo.rotation.y = t * 0.35;
    }
    if (engine.anim11_figs) {
      // Mesa redonda de debate vivo entre los 4 Objetivos Específicos
      const slot = (t / 2.0) % 4;
      const speaker = Math.floor(slot);
      const rival = (speaker + 1) % 4;
      const localP = slot - speaker;
      engine.anim11_figs.forEach((figOE, idx) => {
        const isSpeaker = idx === speaker;
        const isRival = idx === rival;
        const beat = Math.sin(t * 3.6 + idx * 1.35);
        const cross = Math.sin(t * 1.9 + idx * 1.8);

        if (isSpeaker) {
          // Expone con energía natural (brazos a altura de pecho/cintura, no pegados arriba)
          engine.applyDavidPose(figOE, {
            uBreath: 0.045 + (beat * 0.5 + 0.5) * 0.03,
            uTorsoPitch: 0.14 + beat * 0.08,
            uTorsoYaw: cross * 0.28,
            uTorsoRoll: beat * 0.05,
            uHeadPitch: -0.02 + beat * 0.08,
            uHeadYaw: cross * 0.30,
            uLeftArmX: 1.54 + Math.cos(t * 2.4 + idx) * 0.14,
            uLeftArmZ: 0.20,
            uRightArmX: 1.02 + Math.sin(t * 3.4 + idx) * 0.22,
            uRightArmZ: 0.20 + Math.sin(t * 2.4 + idx) * 0.12
          }, { style: "energetic" });
        } else if (isRival) {
          // Replica / interpela con una mano al mentón o gesticulando a nivel del pecho
          engine.applyDavidPose(figOE, {
            uBreath: 0.038,
            uTorsoPitch: 0.12 - beat * 0.06,
            uTorsoYaw: -cross * 0.24,
            uTorsoRoll: -beat * 0.04,
            uHeadPitch: 0.02 - beat * 0.07,
            uHeadYaw: cross * 0.26,
            uLeftArmX: 1.28,
            uLeftArmZ: -0.44,
            uRightArmX: 1.12 + beat * 0.18,
            uRightArmZ: 0.22
          }, { style: "curious" });
        } else {
          // Los otros dos comentan y escuchan con brazos relajados abajo
          const lookSide = idx % 2 === 0 ? 0.26 : -0.26;
          engine.applyDavidPose(figOE, {
            uBreath: 0.032,
            uTorsoPitch: 0.06 + Math.sin(t * 2.1 + idx) * 0.04,
            uTorsoYaw: lookSide + cross * 0.14,
            uTorsoRoll: cross * 0.03,
            uHeadPitch: 0.04 + Math.sin(t * 2.9 + idx) * 0.08,
            uHeadYaw: Math.sin(t * 3.2 + idx) * 0.22,
            uLeftArmX: 1.68 + Math.sin(t * 2.0 + idx) * 0.08,
            uLeftArmZ: 0.24,
            uRightArmX: 1.48 - Math.sin(t * 2.0 + idx) * 0.12,
            uRightArmZ: -0.18
          }, { style: "graceful" });
        }
      });

      if (engine.anim11_badges) {
        engine.anim11_badges.forEach(({ sprite, baseY, idx }) => {
          const active = idx === speaker ? 1 : (idx === rival ? 0.65 : 0.2);
          const sc = (0.075 + active * 0.095) * (1 + Math.sin(t * 4.5 + idx) * 0.08);
          sprite.scale.set(sc, sc, 1);
          sprite.position.y = baseY + active * 0.06 + Math.sin(t * 3.2 + idx) * 0.015;
        });
      }
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 12. LOS 7 SUBSISTEMAS DE RRHH: Estructura Arquitectónica Minimalista (Francisco Longo)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_12"] = {
  build(engine, g) {
    // Basamento monumental estándar (superficie superior en y = -1.0385)
    engine.createMuseumPlinth(g, 1.68, 0.22, -1.22);

    // Chasis mecanizado desplazado atrás para dar escenario frontal a los Davids
    const chassis = engine.createMachinedChassis(2.40, 0.10, 0.72, { color: 0x1e293b });
    chassis.position.set(0, -0.99, -0.24);
    g.add(chassis);

    const plaqueMaster = engine.createMountedPlaque(
      1.14,
      0.24,
      "MODELO SISTÉMICO DE RRHH (LONGO)",
      "Francisco Longo (2006) • 5 Subsistemas Focalizados en TFG",
      ["RENDIMIENTO 360°", "DESARROLLO ART. 76", "EMPLEO Y RELACIONES"],
      { theme: "dark", floorY: -1.0385 }
    );
    plaqueMaster.position.set(0, 0, 1.06);
    g.add(plaqueMaster);

    // Posición vertical calibrada para que las varillas de latón apoyen sobre el chasis (-0.94)
    const longoGroup = new THREE.Group();
    longoGroup.position.set(0, 0.14, -0.24);

    const fullW = 2.34;
    const colY = 0.0;
    const colH = 0.82;
    const panelDepth = 0.024;

    const frostedGlass = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0.88
    });

    const edgeLineMat = new THREE.LineBasicMaterial({
      color: 0xc5a059,
      transparent: true,
      opacity: 0.45
    });

    const createArchPanel = (w, h, d, x, y, z = 0, mat = frostedGlass) => {
      const panelGroup = new THREE.Group();
      panelGroup.position.set(x, y, z);

      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      panelGroup.add(mesh);

      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeLineMat);
      panelGroup.add(edges);

      return panelGroup;
    };

    [-0.85, -0.28, 0.28, 0.85].forEach(sx => {
      const pinRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.53, 16),
        engine.brassMat(0xd4af37)
      );
      pinRod.position.set(sx, -0.815, 0);
      longoGroup.add(pinRod);

      const pinCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.048, 0.025, 16),
        engine.brassMat(0xffd700)
      );
      pinCollar.position.set(sx, -1.067, 0);
      longoGroup.add(pinCollar);
    });

    const baseY = -0.48;
    const basePanel = createArchPanel(fullW, 0.14, panelDepth * 2, 0, baseY, 0);
    longoGroup.add(basePanel);

    const labelBase = engine.createLabelSprite(
      "GESTIÓN DE LAS RELACIONES HUMANAS Y SOCIALES",
      "Clima laboral • Relaciones laborales • Políticas sociales",
      "#0a2540",
      false,
      { x: 1.56, y: 0.20 }
    );
    labelBase.position.set(0, baseY, panelDepth + 0.03);
    longoGroup.add(labelBase);

    const colW = 0.48;
    const colX = [-0.85, -0.28, 0.28, 0.85];

    // Columna 1: Organización del Trabajo
    const pOrg = createArchPanel(colW, colH, panelDepth, colX[0], colY);
    longoGroup.add(pOrg);

    const labelOrg = engine.createLabelSprite(
      "ORGANIZACIÓN\nDEL TRABAJO",
      "Diseño de puestos •\nDefinición de perfiles",
      "#0369a1",
      false,
      { x: 0.50, y: 0.24 }
    );
    labelOrg.position.set(colX[0], colY, panelDepth + 0.03);
    longoGroup.add(labelOrg);

    // Columna 2: Gestión del Empleo
    const pEmp = createArchPanel(colW, colH, panelDepth, colX[1], colY);
    longoGroup.add(pEmp);

    const labelEmp = engine.createLabelSprite(
      "GESTIÓN\nDEL EMPLEO",
      "Incorporación • Movilidad\n• Desvinculación",
      "#1d4ed8",
      false,
      { x: 0.50, y: 0.24 }
    );
    labelEmp.position.set(colX[1], colY, panelDepth + 0.03);
    longoGroup.add(labelEmp);

    // Columna 3: Gestión del Rendimiento (EJE 360° MINIMALISTA: ANILLO Y GEMA LIMPIOS SIN COLISIONES)
    const pRend = createArchPanel(colW, colH, panelDepth, colX[2], colY);
    longoGroup.add(pRend);

    const ring360 = engine.createBrassArmillaryRing(0.18, 0.006);
    ring360.position.set(colX[2], colY + 0.16, panelDepth + 0.05);
    longoGroup.add(ring360);
    engine.anim12_ring = ring360;

    const gemCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.08, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.4,
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.95
      })
    );
    gemCore.position.set(colX[2], colY + 0.16, panelDepth + 0.05);
    longoGroup.add(gemCore);
    engine.anim12_gem = gemCore;

    const labelRend = engine.createLabelSprite(
      "GESTIÓN DEL\nRENDIMIENTO",
      "Planificación • Evaluación",
      "#b45309",
      false,
      { x: 0.50, y: 0.22 }
    );
    labelRend.position.set(colX[2], colY - 0.18, panelDepth + 0.03);
    longoGroup.add(labelRend);

    // Columna 4: Compensación y Desarrollo
    const pComp = createArchPanel(colW, colH * 0.46, panelDepth, colX[3], colY + colH * 0.27);
    longoGroup.add(pComp);

    const labelComp = engine.createLabelSprite(
      "GESTIÓN DE LA\nCOMPENSACIÓN",
      "Retribución monetaria\ny no monetaria",
      "#059669",
      false,
      { x: 0.50, y: 0.22 }
    );
    labelComp.position.set(colX[3], colY + colH * 0.27, panelDepth + 0.03);
    longoGroup.add(labelComp);

    const pDes = createArchPanel(colW, colH * 0.46, panelDepth, colX[3], colY - colH * 0.27);
    longoGroup.add(pDes);

    const labelDes = engine.createLabelSprite(
      "GESTIÓN DEL\nDESARROLLO",
      "Promoción y carrera •\nAprendizaje individual y colectivo",
      "#7c3aed",
      false,
      { x: 0.52, y: 0.22 }
    );
    labelDes.position.set(colX[3], colY - colH * 0.24, panelDepth + 0.03);
    longoGroup.add(labelDes);

    // Dintel Superior: Planificación
    const dintelY = 0.52;
    const dintelPanel = createArchPanel(fullW, 0.14, panelDepth * 2, 0, dintelY, 0);
    longoGroup.add(dintelPanel);

    const labelPlan = engine.createLabelSprite(
      "PLANIFICACIÓN",
      "Articulación con la Estrategia",
      "#0a2540",
      false,
      { x: 0.88, y: 0.19 }
    );
    labelPlan.position.set(0, dintelY, panelDepth + 0.03);
    longoGroup.add(labelPlan);

    // Cúspide: Estrategia Institucional
    const stratY = 0.88;
    const labelStrat = engine.createLabelSprite(
      "ESTRATEGIA",
      "Orientación Estratégica",
      "#b91c1c",
      false,
      { x: 0.66, y: 0.19 }
    );
    labelStrat.position.set(0, stratY, panelDepth + 0.03);
    longoGroup.add(labelStrat);

    const arrowLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, stratY - 0.09, panelDepth),
        new THREE.Vector3(0, dintelY + 0.08, panelDepth)
      ]),
      new THREE.LineBasicMaterial({ color: 0x003399, linewidth: 2 })
    );
    longoGroup.add(arrowLine);

    const chevron = new THREE.Mesh(
      new THREE.ConeGeometry(0.024, 0.05, 12),
      new THREE.MeshBasicMaterial({ color: 0x003399 })
    );
    chevron.rotation.x = Math.PI;
    chevron.position.set(0, dintelY + 0.09, panelDepth);
    longoGroup.add(chevron);

    // Flujos sistémicos sutiles
    const flows = [
      { from: new THREE.Vector3(colX[0], dintelY - 0.07, panelDepth), to: new THREE.Vector3(colX[0], colY + colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[1], dintelY - 0.07, panelDepth), to: new THREE.Vector3(colX[1], colY + colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[2], dintelY - 0.07, panelDepth), to: new THREE.Vector3(colX[2], colY + colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[3], dintelY - 0.07, panelDepth), to: new THREE.Vector3(colX[3], colY + colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[0] + colW / 2, colY, panelDepth), to: new THREE.Vector3(colX[1] - colW / 2, colY, panelDepth) },
      { from: new THREE.Vector3(colX[1] + colW / 2, colY, panelDepth), to: new THREE.Vector3(colX[2] - colW / 2, colY, panelDepth) },
      { from: new THREE.Vector3(colX[2] + colW / 2, colY + colH * 0.27, panelDepth), to: new THREE.Vector3(colX[3] - colW / 2, colY + colH * 0.27, panelDepth) },
      { from: new THREE.Vector3(colX[2] + colW / 2, colY - colH * 0.27, panelDepth), to: new THREE.Vector3(colX[3] - colW / 2, colY - colH * 0.27, panelDepth) },
      { from: new THREE.Vector3(colX[0], baseY + 0.07, panelDepth), to: new THREE.Vector3(colX[0], colY - colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[1], baseY + 0.07, panelDepth), to: new THREE.Vector3(colX[1], colY - colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[2], baseY + 0.07, panelDepth), to: new THREE.Vector3(colX[2], colY - colH / 2, panelDepth) },
      { from: new THREE.Vector3(colX[3], baseY + 0.07, panelDepth), to: new THREE.Vector3(colX[3], colY - colH / 2, panelDepth) }
    ];

    engine.anim12_flowPulses = [];
    flows.forEach(fl => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([fl.from, fl.to]);
      const lineMat = new THREE.LineBasicMaterial({ color: 0xc5a059, transparent: true, opacity: 0.35 });
      const line = new THREE.Line(lineGeo, lineMat);
      longoGroup.add(line);

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.009, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      longoGroup.add(pulse);
      engine.anim12_flowPulses.push({ pulse, from: fl.from, to: fl.to });
    });

    const mainTitle = engine.createLabelSprite(
      "SUBSISTEMAS DE LA GESTIÓN DE RECURSOS HUMANOS",
      "Francisco Longo (2006) • Modelo Integrado de Gestión de RR.HH.",
      "#0a2540",
      true,
      { x: 1.80, y: 0.26 }
    );
    mainTitle.position.set(0, 1.20, 0.08);
    longoGroup.add(mainTitle);

    g.add(longoGroup);
    engine.anim12_group = longoGroup;

    // ── ELENCO DE DAVIDS (GESTIÓN DEL RENDIMIENTO): Saltador + Gestor con planilla + Corredor ──
    const cast12 = [
      { x: -0.92, z: 0.36, scale: 0.44, pose: "open", col: 0x1652c4, rotY: 0.38, laurel: false, role: "jumper" },
      { x:  0.00, z: 0.44, scale: 0.48, pose: "open", col: 0x123e96, rotY: 0.00, laurel: true,  role: "manager" },
      { x:  0.92, z: 0.36, scale: 0.44, pose: "open", col: 0x7c3aed, rotY: -0.52, laurel: false, role: "runner" }
    ];
    engine.anim12_figs = [];
    cast12.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.19, 0.06, 28),
        engine.marbleMat(0xf6f2ea, 0.40)
      );
      ped.position.set(actor.x, -1.0085, actor.z);
      ped.receiveShadow = true;
      g.add(ped);

      // Aro dorado en el pedestal del saltador y del corredor marcando desempeño activo
      let fxRing = null;
      if (actor.role !== "manager") {
        fxRing = new THREE.Mesh(
          new THREE.RingGeometry(0.175, 0.205, 32),
          new THREE.MeshBasicMaterial({ color: actor.role === "jumper" ? 0xe2b84a : 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
        );
        fxRing.rotation.x = -Math.PI / 2;
        fxRing.position.set(actor.x, -0.974, actor.z);
        g.add(fxRing);
      }

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });

      // Planilla dorada + lapicera + tuercas de análisis girando arriba de la cabeza del gestor
      let clipboard = null;
      let stylus = null;
      let gearBubble = null;
      if (actor.role === "manager") {
        clipboard = new THREE.Group();
        const board = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.16, 0.20, 0.018, 0.004, 2),
          engine.brassMat(0xdcb246)
        );
        clipboard.add(board);
        const sheet = new THREE.Mesh(
          new THREE.PlaneGeometry(0.13, 0.16),
          engine.marbleMat(0xfaf5ea, 0.65)
        );
        sheet.position.z = 0.011;
        clipboard.add(sheet);
        [0x16a34a, 0x0284c7, 0xd98a0b].forEach((bCol, bi) => {
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(0.085 - bi * 0.012, 0.016, 0.006),
            new THREE.MeshBasicMaterial({ color: bCol })
          );
          bar.position.set(-0.01, 0.036 - bi * 0.034, 0.013);
          clipboard.add(bar);
        });
        fig.add(clipboard);

        // Lapicera / puntero dorado en la mano derecha para anotar sobre la planilla
        stylus = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.003, 0.12, 10),
          engine.goldMat(0xe2b84a)
        );
        fig.add(stylus);

        // Burbuja / insignia de análisis con 2 tuercas girando arriba de la cabeza
        gearBubble = new THREE.Group();
        gearBubble.position.set(actor.x, -0.18, actor.z);

        const makeMiniGear = (teeth, rOuter, rInner, mat) => {
          const sh = new THREE.Shape();
          for (let i = 0; i < teeth; i++) {
            const a1 = (i / teeth) * Math.PI * 2;
            const a2 = ((i + 0.32) / teeth) * Math.PI * 2;
            const a3 = ((i + 0.64) / teeth) * Math.PI * 2;
            const a4 = ((i + 1) / teeth) * Math.PI * 2;
            const pts = [
              [Math.cos(a1) * rInner, Math.sin(a1) * rInner],
              [Math.cos(a2) * rOuter, Math.sin(a2) * rOuter],
              [Math.cos(a3) * rOuter, Math.sin(a3) * rOuter],
              [Math.cos(a4) * rInner, Math.sin(a4) * rInner]
            ];
            if (i === 0) sh.moveTo(pts[0][0], pts[0][1]);
            else sh.lineTo(pts[0][0], pts[0][1]);
            sh.lineTo(pts[1][0], pts[1][1]);
            sh.lineTo(pts[2][0], pts[2][1]);
            sh.lineTo(pts[3][0], pts[3][1]);
          }
          sh.closePath();
          const hole = new THREE.Path();
          hole.absarc(0, 0, rInner * 0.42, 0, Math.PI * 2, true);
          sh.holes.push(hole);
          const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.016, bevelEnabled: false });
          geo.translate(0, 0, -0.008);
          return new THREE.Mesh(geo, mat);
        };

        const gearBg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.115, 0.115, 0.010, 32),
          engine.marbleMat(0xfdfcf9, 0.55)
        );
        gearBg.rotation.x = Math.PI / 2;
        gearBg.position.z = -0.012;
        gearBubble.add(gearBg);

        const gearRim = new THREE.Mesh(
          new THREE.TorusGeometry(0.116, 0.008, 12, 32),
          engine.goldMat(0xe2b84a)
        );
        gearRim.position.z = -0.010;
        gearBubble.add(gearRim);

        const gA = makeMiniGear(8, 0.056, 0.042, engine.brassMat(0xdcb246));
        gA.position.set(-0.028, 0.016, 0.004);
        gearBubble.add(gA);
        gearBubble.userData.gearA = gA;

        const gB = makeMiniGear(6, 0.042, 0.030, engine.graniteMat(0x164487, 0.36, 0.25));
        gB.position.set(0.038, -0.028, 0.006);
        gearBubble.add(gB);
        gearBubble.userData.gearB = gB;

        g.add(gearBubble);
      }

      fig.position.set(actor.x, -0.9785, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim12_figs.push({
        fig,
        role: actor.role,
        scale: actor.scale,
        baseX: actor.x,
        baseY: -0.9785,
        baseZ: actor.z,
        clipboard,
        stylus,
        gearBubble,
        fxRing
      });
    });
  },

  animate(engine, t) {
    if (engine.anim12_gem) {
      engine.anim12_gem.rotation.y = t * 0.7;
      engine.anim12_gem.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (engine.anim12_ring) {
      engine.anim12_ring.rotation.x = t * 0.5;
      engine.anim12_ring.rotation.y = t * 0.35;
    }
    if (engine.anim12_flowPulses) {
      engine.anim12_flowPulses.forEach((item, idx) => {
        const prog = (t * 0.6 + idx * 0.08) % 1.0;
        item.pulse.position.lerpVectors(item.from, item.to, prog);
      });
    }
    if (engine.anim12_figs) {
      engine.anim12_figs.forEach((item) => {
        const { fig, role, scale, baseX, baseY, baseZ, clipboard, stylus, gearBubble, fxRing } = item;

        if (role === "jumper") {
          // 1. SALTADOR: agacha tomando impulso -> salta alto con squash & stretch -> aterriza suave
          const p = (t % 1.45) / 1.45;
          let jumpY = 0;
          let sx = 1, sy = 1;
          let armX = 1.45, armZ = 0.22, torsoPitch = 0.14;
          if (p < 0.22) {
            // Flexión de impulso antes del salto
            const u = Math.sin((p / 0.22) * Math.PI * 0.5);
            sx = 1 + u * 0.07;
            sy = 1 - u * 0.11;
            armX = 1.62 + u * 0.26;
            armZ = 0.26;
            torsoPitch = 0.26 * u;
          } else if (p < 0.74) {
            // ¡En el aire! Arco parabólico alto
            const u = (p - 0.22) / 0.52;
            const arc = Math.sin(u * Math.PI);
            jumpY = arc * 0.36;
            sx = 1 - arc * 0.05;
            sy = 1 + arc * 0.08;
            armX = 0.16 + (1 - arc) * 0.55;
            armZ = 0.18;
            torsoPitch = -0.10 * arc;
          } else {
            // Amortiguación al caer
            const u = (p - 0.74) / 0.26;
            const cush = Math.sin(u * Math.PI);
            sx = 1 + cush * 0.06;
            sy = 1 - cush * 0.09;
            armX = 1.38 + cush * 0.24;
            armZ = 0.22;
            torsoPitch = 0.18 * cush;
          }
          fig.position.set(baseX, baseY + jumpY, baseZ);
          fig.scale.set(sx, sy, sx);
          engine.applyDavidPose(fig, {
            uBreath: 0.06,
            uTorsoPitch: torsoPitch,
            uTorsoYaw: Math.sin(t * 1.4) * 0.08,
            uTorsoRoll: 0,
            uHeadPitch: -0.08,
            uHeadYaw: Math.sin(t * 1.4) * 0.10,
            uLeftArmX: armX,
            uLeftArmZ: armZ,
            uRightArmX: armX,
            uRightArmZ: -armZ
          }, { style: "energetic" });

          if (fxRing) {
            const landingPulse = p >= 0.72 ? Math.sin(((p - 0.72) / 0.28) * Math.PI) : 0;
            const rsc = 1.0 + landingPulse * 0.55;
            fxRing.scale.set(rsc, rsc, 1);
            fxRing.material.opacity = 0.30 + landingPulse * 0.55;
          }
        } else if (role === "manager") {
          // 2. GESTOR: mira a uno -> baja a anotar con lapicera -> tuercas giran analizando -> pasa al otro
          const period = 3.2; // 3.2s por atleta (6.4s ciclo completo izq <-> der)
          const athleteIdx = Math.floor(t / period) % 2; // 0 = saltador (izq), 1 = corredor (der)
          const phase = (t % period) / period; // 0..0.32 observa, 0.32..0.72 anota, 0.72..1.00 analiza con tuercas
          const targetSide = athleteIdx === 0 ? -1 : 1;
          const isWriting = phase >= 0.30 && phase < 0.74 ? Math.sin(((phase - 0.30) / 0.44) * Math.PI) : 0;
          const isAnalyzing = phase >= 0.64 ? Math.sin(((phase - 0.64) / 0.36) * Math.PI) : 0;

          const targetYaw = targetSide * 0.62 * (1 - isWriting * 0.35);
          fig.rotation.y += (targetYaw - fig.rotation.y) * 0.09;

          const scribble = Math.sin(t * 7.4) * isWriting;
          const pose = {
            uBreath: 0.038 + isAnalyzing * 0.02,
            uTorsoPitch: 0.06 + isWriting * 0.16 + isAnalyzing * 0.04,
            uTorsoYaw: targetSide * 0.12 * (1 - isWriting),
            uTorsoRoll: isAnalyzing * Math.sin(t * 3.0) * 0.05,
            // Mira al atleta -> baja la vista a la planilla para anotar -> asiente analizando
            uHeadPitch: -0.06 * (1 - isWriting) + 0.30 * isWriting + Math.sin(t * 3.4) * 0.08 * isAnalyzing,
            uHeadYaw: targetSide * 0.18 * (1 - isWriting) + scribble * 0.05,
            // Izquierda sostiene la planilla; derecha anota rápido y luego se lleva cerca del pecho al analizar
            uLeftArmX: 1.22,
            uLeftArmZ: -0.32,
            uRightArmX: 1.18 + scribble * 0.08 - isAnalyzing * 0.06,
            uRightArmZ: 0.28 + isWriting * 0.12 + Math.cos(t * 7.4) * 0.09 * isWriting
          };
          const actual = engine.applyDavidPose(fig, pose, { style: isWriting > 0.2 ? "methodical" : "curious" });
          if (clipboard) {
            const lp = engine.evalDavidHandLocal("left", scale, actual);
            clipboard.position.copy(lp).add(new THREE.Vector3(0.05, 0.025, 0.03));
            clipboard.rotation.set(-0.34, 0.22, 0);
          }
          if (stylus) {
            const rp = engine.evalDavidHandLocal("right", scale, actual);
            stylus.position.copy(rp).add(new THREE.Vector3(-0.02, 0.015, 0.025));
            stylus.rotation.set(0.65, 0.12, -0.45);
          }
          if (gearBubble) {
            // Aparece y gira rápido mientras anota y analiza; baja sutil mientras observa
            const showGears = Math.max(0.22, isWriting * 0.65 + isAnalyzing * 1.15);
            const bob = Math.sin(t * 2.8) * 0.018;
            gearBubble.scale.setScalar(Math.min(1.18, showGears));
            gearBubble.position.set(baseX, -0.14 + bob + isAnalyzing * 0.05, baseZ + 0.04);
            const spinSpeed = 1.6 + isAnalyzing * 5.2 + isWriting * 2.6;
            if (gearBubble.userData.gearA) gearBubble.userData.gearA.rotation.z = t * spinSpeed;
            if (gearBubble.userData.gearB) gearBubble.userData.gearB.rotation.z = -t * spinSpeed * (8 / 6);
          }
        } else {
          // 3. CORREDOR: zancada enérgica inclinado adelante bombeando brazos opuestos y rebotando
          const stride = t * 7.2;
          const pump = Math.sin(stride);
          const bounce = Math.abs(Math.sin(stride)) * 0.052;
          fig.position.set(baseX, baseY + bounce, baseZ + Math.cos(stride * 0.5) * 0.025);
          fig.scale.set(1, 0.96 + (bounce / 0.052) * 0.06, 1);
          engine.applyDavidPose(fig, {
            uBreath: 0.075 + Math.abs(pump) * 0.025,
            uTorsoPitch: 0.28, // Inclinación deportiva de carrera
            uTorsoYaw: pump * 0.24, // Giro natural de hombros al correr
            uTorsoRoll: -pump * 0.05,
            uHeadPitch: -0.14, // Mirada firme al frente
            uHeadYaw: -pump * 0.16,
            // Bombeo opuesto clásico de brazos de corredor (entre cintura y pecho)
            uLeftArmX: 1.24 + pump * 0.46,
            uLeftArmZ: 0.16,
            uRightArmX: 1.24 - pump * 0.46,
            uRightArmZ: -0.16
          }, { style: "energetic" });

          if (fxRing) {
            const sp = 0.95 + Math.abs(pump) * 0.30;
            fxRing.scale.set(sp, sp, 1);
            fxRing.material.opacity = 0.28 + Math.abs(pump) * 0.45;
          }
        }
      });
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 13. SUBSISTEMAS CLAVE: Mecanismo de Engranajes Sistémicos de RRHH
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_13"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.50, 0.10, 1.30, { color: 0x2e1204 });
    chassis.position.y = -0.92;
    g.add(chassis);

    const gearGroup = new THREE.Group();
    gearGroup.position.set(0, -0.1, 0);

    const createGearMesh = (teeth, outerR, innerR, thickness, mat) => {
      const shape = new THREE.Shape();
      for (let i = 0; i < teeth; i++) {
        const a1 = (i / teeth) * Math.PI * 2;
        const a2 = ((i + 0.35) / teeth) * Math.PI * 2;
        const a3 = ((i + 0.65) / teeth) * Math.PI * 2;
        const a4 = ((i + 1) / teeth) * Math.PI * 2;

        const x1 = Math.cos(a1) * innerR, y1 = Math.sin(a1) * innerR;
        const x2 = Math.cos(a2) * outerR, y2 = Math.sin(a2) * outerR;
        const x3 = Math.cos(a3) * outerR, y3 = Math.sin(a3) * outerR;
        const x4 = Math.cos(a4) * innerR, y4 = Math.sin(a4) * innerR;

        if (i === 0) shape.moveTo(x1, y1);
        else shape.lineTo(x1, y1);
        shape.lineTo(x2, y2);
        shape.lineTo(x3, y3);
        shape.lineTo(x4, y4);
      }
      shape.closePath();

      const hole = new THREE.Path();
      hole.absarc(0, 0, innerR * 0.38, 0, Math.PI * 2, true);
      shape.holes.push(hole);

      const gearMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.010 }),
        mat
      );

      // Buje central cilíndrico torneado en latón acoplado al engranaje (rotación unificada sin colisiones)
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(innerR * 0.36, innerR * 0.36, thickness * 1.3, 20),
        engine.brassMat(0xffd700)
      );
      hub.rotation.x = Math.PI / 2;
      hub.position.z = thickness * 0.5;
      gearMesh.add(hub);

      return gearMesh;
    };

    // Engranaje 1: GESTIÓN DEL RENDIMIENTO
    const gear1 = createGearMesh(16, 0.45, 0.38, 0.06, engine.brassMat(0xffd700));
    gear1.position.set(-0.38, 0.35, 0);
    gearGroup.add(gear1);
    engine.anim13_g1 = gear1;

    const labelG1 = engine.createLabelSprite("1. RENDIMIENTO", "Evaluación Formativa", "#0f2d59", false);
    labelG1.position.set(-0.38, 0.88, 0);
    gearGroup.add(labelG1);

    // Engranaje 2: GESTIÓN DEL DESARROLLO
    const gear2 = createGearMesh(20, 0.55, 0.46, 0.06, engine.brassMat(0xd4af37));
    gear2.position.set(0.42, -0.05, 0);
    gearGroup.add(gear2);
    engine.anim13_g2 = gear2;

    const labelG2 = engine.createLabelSprite("2. DESARROLLO", "Capacitación Docente (Art. 76)", "#0f2d59", false);
    labelG2.position.set(0.42, 0.58, 0);
    gearGroup.add(labelG2);

    // Engranaje 3: RELACIONES LABORALES
    const gear3 = createGearMesh(14, 0.40, 0.33, 0.06, engine.graniteMat(0x334155));
    gear3.position.set(-0.38, -0.45, 0);
    gearGroup.add(gear3);
    engine.anim13_g3 = gear3;

    const labelG3 = engine.createLabelSprite("3. RELACIONES LABORALES", "Diálogo Gremial (CCT Dec. 1246/15)", "#0f2d59", false);
    labelG3.position.set(-0.38, -0.92, 0);
    gearGroup.add(labelG3);

    const plaqueMaster = engine.createEngravedPlaque(
      1.05,
      0.22,
      "MECANISMO DE ENGRANAJES SISTÉMICOS",
      "Interdependencia Operativa del Empleo Público",
      ["RENDIMIENTO ↔ CAPACITACIÓN ↔ DIÁLOGO GREMIAL"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.84, 0.68);
    g.add(plaqueMaster);

    g.add(gearGroup);
  },

  animate(engine, t) {
    if (engine.anim13_g1) engine.anim13_g1.rotation.z = t * 0.8;
    if (engine.anim13_g2) engine.anim13_g2.rotation.z = -t * 0.64;
    if (engine.anim13_g3) engine.anim13_g3.rotation.z = -t * 0.91;
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 14. DISPOSITIVO 360°: Escáner Radar Circular (Mitigación de Sesgos)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_14"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.45, 0.10, 1.45, { color: 0x1e293b });
    chassis.position.y = -0.92;
    g.add(chassis);

    const radarGroup = new THREE.Group();
    radarGroup.position.set(0, -0.1, 0);

    // Plato azimutal graduado horizontal en la base del radar (R = 0.80)
    const azimuthDial = engine.createGraduatedDial(0.80, {
      divisions: 48,
      title: "AZIMUT",
      sub: "360°",
      theme: "dark"
    });
    azimuthDial.rotation.x = 0;
    azimuthDial.position.y = -0.42;
    radarGroup.add(azimuthDial);

    // Pedestal central esbelto
    const centerCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.24, 0.38, 32),
      engine.marbleMat(0xfdfbf7)
    );
    centerCore.position.y = -0.23;
    radarGroup.add(centerCore);

    // Gema luminosa central elevada nítidamente sobre el pedestal (sin choques)
    const coreGem = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      engine.glassMat(0xffd700, { transmission: 0.9 })
    );
    coreGem.position.y = 0.14;
    radarGroup.add(coreGem);

    // Cartel principal superior elevado sin colisiones
    const labelCenter = engine.createLabelSprite(
      "ACTO EDUCATIVO",
      "Triangulación Objetiva 360°",
      "#0f2d59",
      true,
      { x: 1.15, y: 0.25 }
    );
    labelCenter.position.set(0, 1.35, 0);
    g.add(labelCenter);

    // 4 Proyectores dispuestos a radio 1.15 (con holgura y separación del dial)
    const actors = [
      { name: "AUTOEVALUACIÓN", sub: "Reflexión Docente", angle: 0 },
      { name: "COEVALUACIÓN", sub: "Pares de Cátedra", angle: Math.PI / 2 },
      { name: "HETEROEVALUACIÓN", sub: "Estudiantes", angle: Math.PI },
      { name: "DIRECCIÓN", sub: "Gestión Departamental", angle: (3 * Math.PI) / 2 }
    ];

    engine.anim14_lights = [];
    actors.forEach((act) => {
      const x = Math.cos(act.angle) * 1.15;
      const z = Math.sin(act.angle) * 1.15;

      const spotGroup = new THREE.Group();
      spotGroup.position.set(x, 0.12, z);
      spotGroup.lookAt(0, 0.14, 0);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.045, 0.20, 16),
        engine.brassMat(0xd4af37)
      );
      barrel.rotation.x = Math.PI / 2;
      spotGroup.add(barrel);

      const spotLight = new THREE.PointLight(0x38bdf8, 0.8, 1.4);
      spotLight.position.set(0, 0, 0.12);
      spotGroup.add(spotLight);
      engine.anim14_lights.push(spotLight);

      radarGroup.add(spotGroup);

      const coneCurve = new THREE.LineCurve3(new THREE.Vector3(x, 0.12, z), new THREE.Vector3(0, 0.14, 0));
      const ray = new THREE.Mesh(
        new THREE.TubeGeometry(coneCurve, 12, 0.006, 6, false),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.60 })
      );
      radarGroup.add(ray);

      const labelAct = engine.createLabelSprite(
        act.name,
        act.sub,
        "#0f2d59",
        false,
        { x: 0.52, y: 0.15 }
      );
      labelAct.position.set(x * 1.30, 0.52, z * 1.30);
      radarGroup.add(labelAct);
    });

    const plaqueMaster = engine.createEngravedPlaque(
      1.05,
      0.22,
      "ESCÁNER RADAR CIRCULAR 360°",
      "Mitigación de Sesgos por Triangulación de Perspectivas",
      ["AUTOEVALUACIÓN • PARES • ESTUDIANTES • GESTIÓN"],
      { theme: "dark" }
    );
    plaqueMaster.position.set(0, -0.72, 0.78);
    plaqueMaster.rotation.x = -0.15;
    g.add(plaqueMaster);

    g.add(radarGroup);
    engine.anim14_group = radarGroup;
  },

  animate(engine, t) {
    if (engine.anim14_group) {
      engine.anim14_group.rotation.y = t * 0.18;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 15. AUTORES COMPLEMENTARIOS — 3 ESCENARIOS INDEPENDIENTES (2 DAVIDS POR AUTOR)
//     1) Cao y Blutman: Red de Poligobernanza (4 Planos: UNCo, CURZAS, Nodos, ADUNC)
//     2) Oscar Oszlak: Capacidades Estatales Digitales (PEDCO · SIU · Drive)
//     3) Carlos Matus: Poder Compartido y Pacto Horizontal (Acuerdo / Balanza)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_15"] = {
  build(engine, g) {
    // 1. Basamento amplio circular con tres plataformas editoriales en triángulo
    engine.createMuseumPlinth(g, 1.78, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    // Helper de isla pizarra + tapa marfil + aro dorado
    const createIsland = (x, z, radius, height, sides = 48) => {
      const grp = new THREE.Group();
      grp.position.set(x, floorY, z);

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius * 1.04, height, sides),
        slateMat
      );
      base.position.y = height / 2;
      base.castShadow = true;
      base.receiveShadow = true;
      grp.add(base);

      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.94, radius * 0.96, 0.018, sides),
        ivoryMat
      );
      top.position.y = height + 0.009;
      top.receiveShadow = true;
      grp.add(top);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.97, 0.010, 14, sides === 8 ? 8 : 56),
        goldMat
      );
      rim.rotation.x = Math.PI / 2;
      if (sides === 8) rim.rotation.z = Math.PI / 8;
      rim.position.y = height + 0.004;
      grp.add(rim);

      grp.userData.topY = height + 0.018;
      g.add(grp);
      return grp;
    };

    // Helper para pantalla digital de Oszlak (PEDCO • SIU • Drive — sin fiscalización)
    const makeDigitalPanelTex = () => {
      const cw = 384;
      const ch = 256;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");

      ctx.fillStyle = "#0b2244";
      ctx.fillRect(0, 0, cw, ch);

      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, cw - 20, ch - 20);

      ctx.fillStyle = "#f4d172";
      ctx.font = "800 22px 'Inter', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("CAPACIDADES DIGITALES", cw / 2, 42);

      // Tres filas de gestión: PEDCO / SIU / DRIVE
      const rows = [
        { lbl: "PEDCO", pct: 0.82, col: "#38bdf8" },
        { lbl: "SIU",   pct: 0.72, col: "#34d399" },
        { lbl: "DRIVE", pct: 0.88, col: "#fbbf24" }
      ];
      rows.forEach((r, i) => {
        const y = 90 + i * 48;
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "700 20px 'Inter', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(r.lbl, 34, y + 8);
        ctx.fillStyle = "rgba(255,255,255,0.14)";
        ctx.fillRect(120, y - 10, 224, 24);
        ctx.fillStyle = r.col;
        ctx.fillRect(120, y - 10, Math.round(224 * r.pct), 24);
      });

      ctx.fillStyle = "#bae6fd";
      ctx.font = "600 16px 'Inter', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Gestión formativa • Sin fiscalización", cw / 2, 228);

      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    // Helper para acta de acuerdo de Matus
    const makePactTex = () => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 176;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#faf5ea";
      ctx.fillRect(0, 0, 256, 176);
      ctx.strokeStyle = "#cfa346";
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 240, 160);
      ctx.fillStyle = "#164487";
      ctx.font = "800 20px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("PACTO HORIZONTAL", 128, 38);
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 17px 'Inter', sans-serif";
      ctx.fillText("✓ Voluntario", 128, 76);
      ctx.fillText("✓ Anónimo", 128, 108);
      ctx.fillText("✓ 0 Legajos", 128, 140);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      return tex;
    };

    engine.anim15_data = {
      caoFigs: [],
      caoRings: [],
      caoPassOrb: null,
      oszFigs: [],
      oszTablet: null,
      oszCrystal: null,
      matusFigs: [],
      matusScaleBeam: null,
      matusOrb: null
    };

    // ══════════════════════════════════════════════════════════════════════
    // ESCENA 1 — CAO Y BLUTMAN (IZQ): POLIGOBERNANZA EN RED (4 PLANOS)
    // ══════════════════════════════════════════════════════════════════════
    const caoIsland = createIsland(-1.02, 0.24, 0.54, 0.08, 48);
    const caoTop = caoIsland.userData.topY;

    // Torre central de 4 anillos escalonados (UNCo · CURZAS · Nodos · ADUNC)
    const towerCenter = new THREE.Group();
    towerCenter.position.set(0, caoTop, -0.02);
    const spire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.024, 0.58, 16),
      brassMat
    );
    spire.position.y = 0.29;
    towerCenter.add(spire);

    const planeColors = [0x1652c4, 0x0d8c7b, 0xd98a0b, 0xb81d38];
    [0.19, 0.15, 0.12, 0.085].forEach((rad, i) => {
      const rGrp = new THREE.Group();
      rGrp.position.y = 0.12 + i * 0.135;
      const ring = engine.createBrassArmillaryRing(rad, 0.008);
      ring.rotation.x = Math.PI / 2;
      rGrp.add(ring);

      const nodeOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 14, 14),
        engine.glassMat(planeColors[i], { opacity: 0.94, roughness: 0.08 })
      );
      nodeOrb.position.set(rad, 0, 0);
      rGrp.add(nodeOrb);

      towerCenter.add(rGrp);
      engine.anim15_data.caoRings.push(rGrp);
    });
    caoIsland.add(towerCenter);

    // Orbe dorado que ambos Davids se pasan a través de la red de 4 planos
    const passOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.044, 1),
      goldMat
    );
    caoIsland.add(passOrb);
    engine.anim15_data.caoPassOrb = passOrb;

    // 2 Davids de Cao y Blutman enfrentados coordinando la red
    [
      { x: -0.30, z: 0.08, rotY: 1.24, col: 0x1652c4, role: "sender" },
      { x:  0.30, z: 0.08, rotY: -1.24, col: 0x0d8c7b, role: "receiver" }
    ].forEach((d) => {
      const fig = engine.createClassicalFigure({
        scale: 0.43,
        pose: "open",
        togaColor: d.col
      });
      fig.position.set(d.x, caoTop, d.z);
      fig.rotation.y = d.rotY;
      caoIsland.add(fig);
      engine.anim15_data.caoFigs.push({ fig, role: d.role, scale: 0.43 });
    });

    const lblCao = engine.createLabelSprite(
      "CAO Y BLUTMAN",
      "Poligobernanza • 4 Planos en Red",
      "#164487",
      false,
      { x: 0.68, y: 0.18 }
    );
    lblCao.position.set(-1.02, floorY + 0.88, 0.24);
    g.add(lblCao);

    // ══════════════════════════════════════════════════════════════════════
    // ESCENA 2 — OSCAR OSZLAK (CENTRO ELEVADO): CAPACIDADES DIGITALES
    // ══════════════════════════════════════════════════════════════════════
    const oszIsland = createIsland(0.0, -0.46, 0.58, 0.18, 8);
    const oszTop = oszIsland.userData.topY;

    // Consola digital estatal elevada atrás (PEDCO • SIU • Drive)
    const consoleGrp = new THREE.Group();
    consoleGrp.position.set(0, oszTop, -0.18);

    [-0.22, 0.22].forEach((px) => {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.018, 0.54, 14),
        brassMat
      );
      leg.position.set(px, 0.27, 0);
      consoleGrp.add(leg);
    });

    const frame = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.56, 0.36, 0.032, 0.010, 2),
      goldMat
    );
    frame.position.set(0, 0.46, 0);
    frame.castShadow = true;
    consoleGrp.add(frame);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.50, 0.30),
      new THREE.MeshBasicMaterial({ map: makeDigitalPanelTex(), toneMapped: false })
    );
    screen.position.set(0, 0.46, 0.018);
    consoleGrp.add(screen);

    const oszCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.068, 0),
      engine.glassMat(0x0ea5e9, { opacity: 0.92, roughness: 0.06 })
    );
    oszCrystal.position.set(0, 0.72, 0);
    consoleGrp.add(oszCrystal);
    engine.anim15_data.oszCrystal = oszCrystal;
    oszIsland.add(consoleGrp);

    // 2 Davids de Oszlak operando y analizando la gestión digital
    const oszSpecs = [
      { x: -0.27, z: 0.14, rotY: 0.65, col: 0x123e96, laurel: true, role: "operator" },
      { x:  0.27, z: 0.14, rotY: -0.65, col: 0x0284c7, laurel: false, role: "analyst" }
    ];
    oszSpecs.forEach((d) => {
      const fig = engine.createClassicalFigure({
        scale: 0.43,
        pose: "open",
        togaColor: d.col,
        laurel: d.laurel
      });
      fig.position.set(d.x, oszTop, d.z);
      fig.rotation.y = d.rotY;
      let tablet = null;
      if (d.role === "analyst") {
        tablet = new THREE.Mesh(
          engine.getRoundedBoxGeo(0.14, 0.18, 0.016, 0.004, 2),
          slateMat
        );
        fig.add(tablet);
        engine.anim15_data.oszTablet = tablet;
      }
      oszIsland.add(fig);
      engine.anim15_data.oszFigs.push({ fig, role: d.role, scale: 0.43 });
    });

    const lblOsz = engine.createLabelSprite(
      "OSCAR OSZLAK",
      "Capacidades Estatales • PEDCO / SIU / Drive",
      "#0284c7",
      false,
      { x: 0.78, y: 0.18 }
    );
    lblOsz.position.set(0.0, floorY + 1.18, -0.46);
    g.add(lblOsz);

    // ══════════════════════════════════════════════════════════════════════
    // ESCENA 3 — CARLOS MATUS (DER): PODER COMPARTIDO Y PACTO HORIZONTAL
    // ══════════════════════════════════════════════════════════════════════
    const matusIsland = createIsland(1.02, 0.24, 0.54, 0.08, 48);
    const matusTop = matusIsland.userData.topY;

    // Mesa redonda de pacto con balanza de poder compartido y acta firmada
    const tableGrp = new THREE.Group();
    tableGrp.position.set(0, matusTop, 0.04);

    const tblPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.085, 0.20, 20),
      slateMat
    );
    tblPed.position.y = 0.10;
    tableGrp.add(tblPed);

    const tblTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.21, 0.024, 32),
      ivoryMat
    );
    tblTop.position.y = 0.21;
    tblTop.castShadow = true;
    tableGrp.add(tblTop);

    const tblRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.008, 12, 32),
      goldMat
    );
    tblRim.rotation.x = Math.PI / 2;
    tblRim.position.y = 0.21;
    tableGrp.add(tblRim);

    // Acta de acuerdo sobre la mesa (Voluntario · Anónimo · 0 Legajos)
    const pactSheet = new THREE.Mesh(
      new THREE.PlaneGeometry(0.20, 0.14),
      new THREE.MeshBasicMaterial({ map: makePactTex(), toneMapped: false })
    );
    pactSheet.rotation.x = -Math.PI / 2;
    pactSheet.position.set(0, 0.224, 0.06);
    tableGrp.add(pactSheet);

    // Balanza clásica en el fondo de la mesa (se equilibra al lograr el acuerdo)
    const scalePole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.010, 0.014, 0.28, 12),
      brassMat
    );
    scalePole.position.set(0, 0.35, -0.09);
    tableGrp.add(scalePole);

    const scaleBeam = new THREE.Group();
    scaleBeam.position.set(0, 0.48, -0.09);
    const beamBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 0.30, 12),
      goldMat
    );
    beamBar.rotation.z = Math.PI / 2;
    scaleBeam.add(beamBar);
    [-0.14, 0.14].forEach((px) => {
      const pan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.032, 0.016, 18),
        brassMat
      );
      pan.position.set(px, -0.055, 0);
      scaleBeam.add(pan);
    });
    tableGrp.add(scaleBeam);
    engine.anim15_data.matusScaleBeam = scaleBeam;

    const pactSpark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.032, 0),
      engine.glassMat(0xd98a0b, { opacity: 0.94, roughness: 0.06 })
    );
    pactSpark.position.set(0, 0.34, 0.04);
    tableGrp.add(pactSpark);
    engine.anim15_data.matusOrb = pactSpark;
    matusIsland.add(tableGrp);

    // 2 Davids de Matus negociando en plano horizontal y sellando el acuerdo
    [
      { x: -0.32, z: 0.06, rotY: 1.48, col: 0x7c3aed, role: "left" },
      { x:  0.32, z: 0.06, rotY: -1.48, col: 0xd98a0b, role: "right" }
    ].forEach((d) => {
      const fig = engine.createClassicalFigure({
        scale: 0.43,
        pose: "open",
        togaColor: d.col
      });
      fig.position.set(d.x, matusTop, d.z);
      fig.rotation.y = d.rotY;
      matusIsland.add(fig);
      engine.anim15_data.matusFigs.push({ fig, role: d.role, scale: 0.43 });
    });

    const lblMatus = engine.createLabelSprite(
      "CARLOS MATUS",
      "Poder Compartido • Pacto sin Imposición",
      "#5311c4",
      false,
      { x: 0.72, y: 0.18 }
    );
    lblMatus.position.set(1.02, floorY + 0.88, 0.24);
    g.add(lblMatus);

    // ── PUENTES DORADOS CONECTANDO LAS 3 ESCENAS ──
    [
      [new THREE.Vector3(-0.62, floorY + 0.08, -0.06), new THREE.Vector3(-0.28, floorY + 0.24, -0.26), new THREE.Vector3(-0.22, floorY + 0.18, -0.34)],
      [new THREE.Vector3( 0.62, floorY + 0.08, -0.06), new THREE.Vector3( 0.28, floorY + 0.24, -0.26), new THREE.Vector3( 0.22, floorY + 0.18, -0.34)]
    ].forEach(([p0, pc, p1]) => {
      const link = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p0, pc, p1), 18, 0.011, 8, false),
        goldMat
      );
      g.add(link);
    });

    // Placa museográfica frontal despejada
    const frontPlaque = engine.createMountedPlaque(
      1.26,
      0.26,
      "MARCO TEÓRICO COMPLEMENTARIO",
      "Cao y Blutman (Red) • Oszlak (Digital) • Matus (Acuerdo)",
      ["2 ESCENAS DE DIÁLOGO POR AUTOR • APLICADO AL CURZAS"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.06);
    g.add(frontPlaque);

    const titleSprite = engine.createLabelSprite(
      "POLIGOBERNANZA, ESTADO Y PODER COMPARTIDO",
      "3 Escenas en Acción • Cao y Blutman • Oszlak • Matus",
      "#0f2d59",
      true
    );
    titleSprite.position.set(0, 1.38, -0.10);
    g.add(titleSprite);
  },

  animate(engine, t) {
    const D = engine.anim15_data;
    if (!D) return;

    // 1. CAO Y BLUTMAN: 4 planos girando en red + ambos Davids se pasan el orbe dorado de mano en mano
    D.caoRings.forEach((r, i) => {
      r.rotation.y = t * (0.45 + i * 0.16) * (i % 2 === 0 ? 1 : -1);
    });
    const passWave = Math.sin(t * 1.45); // -1 izq, +1 der
    const passU = passWave * 0.5 + 0.5;
    D.caoFigs.forEach(({ fig, role }) => {
      const isLeft = role === "sender";
      const giving = isLeft ? (1 - passU) : passU;
      engine.applyDavidPose(fig, {
        uBreath: 0.038 + giving * 0.025,
        uTorsoPitch: 0.12 * giving + 0.04,
        uTorsoYaw: (isLeft ? 0.16 : -0.16) * (giving - 0.5),
        uTorsoRoll: passWave * (isLeft ? 0.04 : -0.04),
        uHeadPitch: -0.04 + (1 - giving) * 0.10,
        uHeadYaw: passWave * 0.14,
        uLeftArmX: isLeft ? 1.56 : (1.12 - giving * 0.24),
        uLeftArmZ: isLeft ? 0.24 : -0.22,
        uRightArmX: isLeft ? (1.12 - giving * 0.24) : 1.56,
        uRightArmZ: isLeft ? 0.22 : -0.24
      }, { style: isLeft ? "energetic" : "graceful" });
    });
    if (D.caoPassOrb) {
      const arcX = -0.22 + passU * 0.44;
      const arcY = 0.098 + 0.34 + Math.sin(passU * Math.PI) * 0.18;
      const arcZ = 0.08 + Math.sin(passU * Math.PI) * 0.16;
      D.caoPassOrb.position.set(arcX, arcY, arcZ);
      D.caoPassOrb.rotation.y = t * 2.2;
    }

    // 2. OSCAR OSZLAK: consola digital PEDCO/SIU/Drive operada con naturalidad y revisión en tablet
    if (D.oszCrystal) {
      D.oszCrystal.rotation.y = t * 0.85;
      D.oszCrystal.position.y = 0.72 + Math.sin(t * 1.8) * 0.025;
    }
    D.oszFigs.forEach(({ fig, role, scale }) => {
      if (role === "operator") {
        // Opera la consola digital con la mano derecha a altura de pecho y gira hacia su compañero
        const checkPeer = Math.sin(t * 1.1) * 0.5 + 0.5;
        engine.applyDavidPose(fig, {
          uBreath: 0.036,
          uTorsoPitch: 0.08,
          uTorsoYaw: -0.24 * (1 - checkPeer) + 0.30 * checkPeer,
          uTorsoRoll: 0.02,
          uHeadPitch: -0.10 * (1 - checkPeer) + 0.04 * checkPeer,
          uHeadYaw: -0.20 * (1 - checkPeer) + 0.26 * checkPeer,
          uLeftArmX: 1.58,
          uLeftArmZ: 0.24,
          uRightArmX: 1.04 + Math.sin(t * 3.1) * 0.12,
          uRightArmZ: 0.18
        }, { style: "methodical" });
      } else {
        // Analista revisando la tablet en sus manos bajas y asintiendo hacia la pantalla PEDCO/SIU/Drive
        const lookUp = Math.sin(t * 1.2) * 0.5 + 0.5;
        const pose = {
          uBreath: 0.035,
          uTorsoPitch: 0.16 * (1 - lookUp) + 0.02 * lookUp,
          uTorsoYaw: -0.16 + Math.sin(t * 0.9) * 0.12,
          uTorsoRoll: 0,
          uHeadPitch: 0.24 * (1 - lookUp) - 0.18 * lookUp,
          uHeadYaw: Math.sin(t * 1.3) * 0.14,
          uLeftArmX: 1.20,
          uLeftArmZ: -0.32,
          uRightArmX: 1.16 + Math.sin(t * 3.6) * 0.08,
          uRightArmZ: 0.32
        };
        const actual = engine.applyDavidPose(fig, pose, { style: "curious" });
        if (D.oszTablet) {
          const lp = engine.evalDavidHandLocal("left", scale, actual);
          D.oszTablet.position.copy(lp).add(new THREE.Vector3(0.04, 0.03, 0.03));
          D.oszTablet.rotation.set(-0.32, 0.25, 0);
        }
      }
    });

    // 3. CARLOS MATUS: negocian condiciones, nivelan la balanza y sellan el acuerdo con gesto horizontal
    const negCycle = (t / 4.2) % 2; // 0..1 negocian / proponen, 1..2 ¡acuerdo! balanza nivelada + manos al centro
    const agree = negCycle >= 1.0 ? Math.sin((negCycle - 1.0) * Math.PI) : 0;
    const balanceTilt = Math.sin(t * 2.2) * 0.24 * (1 - agree);

    if (D.matusScaleBeam) {
      D.matusScaleBeam.rotation.z = balanceTilt;
    }
    if (D.matusOrb) {
      D.matusOrb.scale.setScalar(0.6 + agree * 0.85);
      D.matusOrb.rotation.y = t * (1.2 + agree * 2.4);
      D.matusOrb.position.y = 0.31 + agree * 0.08;
    }
    D.matusFigs.forEach(({ fig, role }) => {
      const isLeft = role === "left";
      const talk = Math.sin(t * 2.8 + (isLeft ? 0 : Math.PI));
      engine.applyDavidPose(fig, {
        uBreath: 0.038,
        uTorsoPitch: 0.14 + agree * 0.08,
        uTorsoYaw: (isLeft ? 0.12 : -0.12) * talk * (1 - agree),
        uTorsoRoll: talk * 0.035 * (1 - agree),
        uHeadPitch: 0.08 + Math.sin(t * 3.0) * 0.07 * agree, // Asienten al acordar
        uHeadYaw: talk * 0.10 * (1 - agree),
        // Al acordar acercan la mano derecha hacia el centro sobre el acta de pacto horizontal
        uLeftArmX: 1.56,
        uLeftArmZ: 0.22,
        uRightArmX: (1.08 + talk * 0.18) * (1 - agree) + 1.18 * agree,
        uRightArmZ: 0.22 * (1 - agree) + 0.36 * agree
      }, { style: isLeft ? "graceful" : "methodical" });
    });
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 29. CONSTRUCCIÓN TEÓRICA PRINCIPAL: La Teoría como Configuración Abierta
//     (Enrique de la Garza Toledo, 2001 • Base Epistemológica del TFG)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_29"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.66, 0.22, -1.22);

    const chassis = engine.createMachinedChassis(1.78, 0.10, 1.24, { color: 0x1e293b });
    chassis.position.set(0, -0.985, -0.04);
    g.add(chassis);

    const frontPlaque = engine.createMountedPlaque(
      1.18,
      0.26,
      "LA TEORÍA COMO CONFIGURACIÓN ABIERTA",
      "Enrique de la Garza Toledo (2001) • Epistemología Crítica",
      ["RED CONCEPTUAL ABIERTA", "CAMPO DE LO VIABLE (2027)", "SIN DOGMAS CERRADOS"],
      { theme: "dark", floorY: -1.0385 }
    );
    frontPlaque.position.set(0, 0, 1.12);
    g.add(frontPlaque);

    const group = new THREE.Group();
    group.position.set(0, -0.02, -0.04);

    const ivoryMat = engine.marbleMat(0xf7f5ef, 0.44);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe0ba56);

    // Pedestal clásico torneado desplazado atrás para abrir escenario a los actores reflexivos
    const stemPts = [
      new THREE.Vector2(0, -0.915),
      new THREE.Vector2(0.24, -0.915),
      new THREE.Vector2(0.19, -0.82),
      new THREE.Vector2(0.085, -0.52),
      new THREE.Vector2(0.065, -0.14),
      new THREE.Vector2(0.14, -0.08),
      new THREE.Vector2(0, -0.08)
    ];
    const stem = new THREE.Mesh(new THREE.LatheGeometry(stemPts, 48), ivoryMat);
    stem.position.z = -0.22;
    stem.castShadow = true;
    stem.receiveShadow = true;
    group.add(stem);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 16, 48), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, -0.08, -0.22);
    group.add(collar);

    const corePos = new THREE.Vector3(0, 0.34, -0.22);

    const coreCrystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.155, 1),
      engine.glassMat(0x0ea5e9, { opacity: 0.88, roughness: 0.06, transmission: 0.65 })
    );
    coreCrystal.position.copy(corePos);
    group.add(coreCrystal);
    engine.anim29_core = coreCrystal;

    const innerGold = new THREE.Mesh(new THREE.OctahedronGeometry(0.078, 0), goldMat);
    innerGold.position.copy(corePos);
    group.add(innerGold);

    const coreLight = new THREE.PointLight(0x38bdf8, 1.4, 2.2);
    coreLight.position.copy(corePos);
    group.add(coreLight);

    // Dos arcos abiertos de latón (simbolizan una configuración abierta, nunca cerrada)
    const arc1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.30, 0.012, 18, 56, Math.PI * 1.45),
      goldMat
    );
    arc1.position.copy(corePos);
    arc1.rotation.x = Math.PI / 3;
    group.add(arc1);
    engine.anim29_arc1 = arc1;

    const arc2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.40, 0.010, 18, 64, Math.PI * 1.38),
      brassMat
    );
    arc2.position.copy(corePos);
    arc2.rotation.y = Math.PI / 4;
    arc2.rotation.z = -Math.PI / 5;
    group.add(arc2);
    engine.anim29_arc2 = arc2;

    // 3 Nodos conceptuales articulados en red flexible sobre los actores
    const nodes = [
      {
        title: "ADMINISTRACIÓN PÚBLICA", sub: "Estado y Gobernanza",
        pos: [-0.88, 0.24, -0.08], labelY: 0.56, hex: 0x2563eb, color: "#1e3a8a"
      },
      {
        title: "GESTIÓN DE RR. HH.", sub: "Subsistemas de Longo",
        pos: [0.88, 0.24, -0.08], labelY: 0.56, hex: 0x10b981, color: "#047857"
      },
      {
        title: "CAMPO DE LO VIABLE", sub: "Construcción Situada 2027",
        pos: [0.0, 0.78, -0.24], labelY: 1.08, hex: 0xf59e0b, color: "#b45309"
      }
    ];

    engine.anim29_nodes = [];
    nodes.forEach((nd) => {
      const pVec = new THREE.Vector3(nd.pos[0], nd.pos[1], nd.pos[2]);
      const midVec = new THREE.Vector3().addVectors(corePos, pVec).multiplyScalar(0.5);
      midVec.y += 0.14;

      const linkCurve = new THREE.QuadraticBezierCurve3(corePos, midVec, pVec);
      const linkMesh = new THREE.Mesh(
        new THREE.TubeGeometry(linkCurve, 20, 0.007, 8, false),
        brassMat
      );
      group.add(linkMesh);

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pVec);
      nodeGroup.userData.baseY = nd.pos[1];

      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.082, 1),
        engine.glassMat(nd.hex, { opacity: 0.92, roughness: 0.08 })
      );
      nodeGroup.add(orb);

      const halo = engine.createBrassArmillaryRing(0.12, 0.006);
      halo.rotation.x = Math.PI / 2.2;
      nodeGroup.add(halo);

      group.add(nodeGroup);
      engine.anim29_nodes.push(nodeGroup);

      const lbl = engine.createLabelSprite(nd.title, nd.sub, nd.color, false, { x: 0.66, y: 0.19 });
      lbl.position.set(nd.pos[0], nd.labelY, nd.pos[2]);
      group.add(lbl);
    });

    // ── ELENCO DE DAVIDS EN ESCENA: Actores reflexivos tejiendo la Configuración Abierta ──
    const cast29 = [
      {
        x: -0.74, z: 0.24, scale: 0.43, pose: "dialogue", col: 0x1e3a8a, rotY: 0.52, laurel: false,
        anim: { phase: 0.8, speed: 1.50, breathAmp: 0.052, torsoYawAmp: 0.16, headYawAmp: 0.24, headPitchAmp: 0.08, armPitchAmp: 0.19, armRollAmp: 0.14, armAsym: true }
      },
      {
        x: 0.0, z: 0.24, scale: 0.58, pose: "raisingOrb", col: 0x0f2d59, rotY: 0.0, laurel: true,
        anim: { phase: 0.0, speed: 1.58, breathAmp: 0.048, torsoYawAmp: 0.22, headYawAmp: 0.26, headPitchBias: -0.04, headPitchAmp: 0.08, armPitchAmp: 0.20, armRollAmp: 0.15, leftArmWeight: 0.32, rightArmWeight: 1.0, armAsym: true }
      },
      {
        x: 0.74, z: 0.24, scale: 0.43, pose: "open", col: 0x0f766e, rotY: -0.52, laurel: false,
        anim: { phase: 2.3, speed: 1.52, breathAmp: 0.054, torsoYawAmp: 0.16, headYawAmp: 0.24, headPitchAmp: 0.08, armPitchAmp: 0.20, armRollAmp: 0.15, armAsym: true }
      }
    ];
    engine.anim29_figs = [];
    cast29.forEach((actor) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.19, 0.06, 28),
        engine.marbleMat(0xf8f6f0, 0.36)
      );
      ped.position.set(actor.x, -0.885, actor.z);
      ped.receiveShadow = true;
      group.add(ped);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });
      fig.position.set(actor.x, -0.855, actor.z);
      fig.rotation.y = actor.rotY;
      group.add(fig);
      engine.anim29_figs.push({ fig, anim: actor.anim });
    });

    const masterLbl = engine.createLabelSprite(
      "TEORÍA COMO CONFIGURACIÓN ABIERTA",
      "De la Garza Toledo (2001) • Base Epistemológica",
      "#0f2d59",
      true
    );
    masterLbl.position.set(0, 1.38, 0.02);
    group.add(masterLbl);

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim29_core) {
      engine.anim29_core.rotation.y = t * 0.45;
    }
    if (engine.anim29_arc1) {
      engine.anim29_arc1.rotation.y = t * 0.36;
      engine.anim29_arc1.rotation.z = Math.sin(t * 0.65) * 0.18;
    }
    if (engine.anim29_arc2) {
      engine.anim29_arc2.rotation.x = -t * 0.30;
      engine.anim29_arc2.rotation.y = Math.PI / 4 + Math.cos(t * 0.5) * 0.22;
    }
    if (engine.anim29_nodes) {
      engine.anim29_nodes.forEach((node, idx) => {
        node.position.y = node.userData.baseY + Math.sin(t * 1.25 + idx * 2.1) * 0.024;
        node.rotation.y = t * 0.5 + idx;
      });
    }
    if (engine.anim29_figs) {
      // Configuración Abierta: los dos extremos tejen arcos hacia el centro mientras el centro moldea la red
      engine.anim29_figs.forEach(({ fig }, idx) => {
        if (idx === 0) {
          const w = Math.sin(t * 1.25);
          engine.applyDavidPose(fig, {
            uBreath: 0.035,
            uTorsoPitch: 0.08 - Math.max(0, w) * 0.12,
            uTorsoYaw: 0.20 + w * 0.12,
            uTorsoRoll: w * 0.04,
            uHeadPitch: -0.14 - w * 0.08,
            uHeadYaw: 0.18 + w * 0.14,
            uLeftArmX: 0.72 + w * 0.28,
            uLeftArmZ: -0.22,
            uRightArmX: 0.42 - w * 0.28,
            uRightArmZ: 0.18 + w * 0.16
          }, { style: "curious" });
        } else if (idx === 1) {
          // Figura central laureada: sigue los arcos giratorios y los "esculpe" suavemente en el aire
          const arc = Math.sin(t * 0.9);
          engine.applyDavidPose(fig, {
            uBreath: 0.045,
            uTorsoPitch: -0.06 + Math.sin(t * 1.3) * 0.06,
            uTorsoYaw: arc * 0.24,
            uTorsoRoll: Math.cos(t * 0.9) * 0.05,
            uHeadPitch: -0.22 + Math.sin(t * 1.3) * 0.08,
            uHeadYaw: arc * 0.26,
            uLeftArmX: 0.34 + Math.sin(t * 1.2) * 0.24,
            uLeftArmZ: 0.16 * arc,
            uRightArmX: 0.34 + Math.cos(t * 1.2) * 0.24,
            uRightArmZ: 0.16 * arc
          }, { style: "heroic" });
        } else {
          const w = Math.sin(t * 1.25 + Math.PI);
          engine.applyDavidPose(fig, {
            uBreath: 0.035,
            uTorsoPitch: 0.08 - Math.max(0, w) * 0.12,
            uTorsoYaw: -0.20 + w * 0.12,
            uTorsoRoll: w * 0.04,
            uHeadPitch: -0.14 - w * 0.08,
            uHeadYaw: -0.18 + w * 0.14,
            uLeftArmX: 0.42 - w * 0.28,
            uLeftArmZ: -0.18 + w * 0.16,
            uRightArmX: 0.72 + w * 0.28,
            uRightArmZ: 0.22
          }, { style: "graceful" });
        }
      });
    }
  }
};
