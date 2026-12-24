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
// 21. TRABAJO DE CAMPO, ÉTICA (LEY 25.326) Y CRONOGRAMA 2027 (4 Islas)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_21"] = {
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

    const makeRoundBadge = (text, bgHex, borderHex, textHex, size = 0.16) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = bgHex;
      ctx.beginPath();
      ctx.arc(64, 64, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = borderHex;
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.fillStyle = textHex;
      ctx.font = "900 44px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 64, 66);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(size, size, 1);
      return sp;
    };

    engine.anim21_data = {
      pointer: null,
      beacons: [],
      coordFig: null,
      batonMesh: null,
      interviewerFig: null,
      clipboardMesh: null,
      participantFig: null,
      talkOrb: null,
      talkOrbBaseY: 0,
      guardianFig: null,
      shieldMesh: null,
      vaultHalo: null,
      resourceFig: null,
      coinSprite: null,
      coinBaseY: 0,
      pulses: []
    };

    // ── 1. ISLA CENTRAL TRASERA OCTOGONAL: CRONOGRAMA 2027 (6 FASES) ──
    const centerIsl = createIsland(0.0, -0.50, 0.44, 0.14, 0xe2b84a, 8);
    const cTop = centerIsl.userData.topY;

    const spiralCX = -0.14;
    const spiralCZ = -0.10;

    // Dial dorado embutido en la base de la espiral
    const baseDial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.20, 0.014, 32),
      slateMat
    );
    baseDial.position.set(spiralCX, cTop + 0.007, spiralCZ);
    centerIsl.add(baseDial);
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.008, 10, 36),
      goldMat
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.set(spiralCX, cTop + 0.016, spiralCZ);
    centerIsl.add(baseRing);

    // Gnomon central de latón
    const gnomon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.024, 0.88, 18),
      brassMat
    );
    gnomon.position.set(spiralCX, cTop + 0.44, spiralCZ);
    centerIsl.add(gnomon);

    // Espiral helicoidal compacta de 7 meses
    const spiralPoints = [];
    for (let i = 0; i <= 96; i++) {
      const u = i / 96;
      const angle = u * Math.PI * 4.2;
      const rad = 0.17 - u * 0.09;
      const y = cTop + 0.07 + u * 0.74;
      spiralPoints.push(new THREE.Vector3(spiralCX + Math.cos(angle) * rad, y, spiralCZ + Math.sin(angle) * rad));
    }
    const spiralCurve = new THREE.CatmullRomCurve3(spiralPoints);
    const spiralTube = new THREE.Mesh(
      new THREE.TubeGeometry(spiralCurve, 64, 0.010, 8, false),
      goldMat
    );
    centerIsl.add(spiralTube);

    // 6 Balizas de las fases (F1 Mayo → F6 Noviembre)
    const phaseHex = [0x38bdf8, 0x2563eb, 0x059669, 0xd97706, 0x7c3aed, 0xdc2626];
    phaseHex.forEach((hex, idx) => {
      const u = 0.08 + idx * 0.18;
      const pt = spiralCurve.getPoint(u);
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.030, 14, 14),
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.55,
          roughness: 0.25
        })
      );
      beacon.position.copy(pt);
      centerIsl.add(beacon);
      engine.anim21_data.beacons.push(beacon);
    });

    // Remate cronológico superior
    const pointer = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.056, 0),
      engine.glassMat(0x0284c7, { opacity: 0.92, roughness: 0.06 })
    );
    pointer.position.set(spiralCX, cTop + 0.93, spiralCZ);
    centerIsl.add(pointer);
    engine.anim21_data.pointer = pointer;

    // David Coordinador Laureado siguiendo el avance F1 -> F6
    const coordFig = engine.createClassicalFigure({
      scale: 0.42,
      pose: "open",
      togaColor: 0x123e96,
      laurel: true
    });
    coordFig.position.set(0.21, cTop, 0.11);
    coordFig.rotation.y = -0.68;
    const batonMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.008, 0.16, 10),
      goldMat
    );
    coordFig.add(batonMesh);
    centerIsl.add(coordFig);
    engine.anim21_data.coordFig = coordFig;
    engine.anim21_data.batonMesh = batonMesh;

    const mainTitle = engine.createLabelSprite(
      "CRONOGRAMA 2027 (PROYECTO)",
      "6 Fases • May–Nov (7 Meses, 15–20 h/sem)",
      "#0f2d59",
      true,
      { x: 1.56 }
    );
    mainTitle.position.set(0, 1.24, -0.50);
    g.add(mainTitle);

    // ── 2. ISLA IZQUIERDA: TRABAJO DE CAMPO (Entrevistas y Sondeo) ──
    const fieldIsl = createIsland(-1.10, 0.28, 0.44, 0.08, 0x0d8c7b, 40);
    const fTop = fieldIsl.userData.topY;

    // Mini atril territorial (Viedma + Nodos)
    const lectPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.036, 0.24, 14),
      slateMat
    );
    lectPed.position.set(0, fTop + 0.12, -0.20);
    fieldIsl.add(lectPed);
    const lectTop = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.20, 0.022, 0.13, 0.006, 2),
      goldMat
    );
    lectTop.position.set(0, fTop + 0.25, -0.20);
    lectTop.rotation.x = 0.28;
    fieldIsl.add(lectTop);

    const nodePin = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.048, 0),
      engine.glassMat(0x0d8c7b, { opacity: 0.92 })
    );
    nodePin.position.set(0, fTop + 0.42, -0.20);
    fieldIsl.add(nodePin);

    // David Entrevistador con planilla/notas en mano
    const interviewerFig = engine.createClassicalFigure({
      scale: 0.39,
      pose: "open",
      togaColor: 0x0d8c7b
    });
    interviewerFig.position.set(-0.19, fTop, 0.09);
    interviewerFig.rotation.y = 0.92;
    const clipboardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.125, 0.014),
      ivoryMat
    );
    const clipBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 0.016, 0.020),
      goldMat
    );
    clipBar.position.set(0, 0.056, 0.004);
    clipboardMesh.add(clipBar);
    interviewerFig.add(clipboardMesh);
    fieldIsl.add(interviewerFig);
    engine.anim21_data.interviewerFig = interviewerFig;
    engine.anim21_data.clipboardMesh = clipboardMesh;

    // David Participante (Sede Viedma / Nodos)
    const participantFig = engine.createClassicalFigure({
      scale: 0.39,
      pose: "open",
      togaColor: 0x1652c4
    });
    participantFig.position.set(0.19, fTop, 0.09);
    participantFig.rotation.y = -0.92;
    fieldIsl.add(participantFig);
    engine.anim21_data.participantFig = participantFig;

    // Esfera de diálogo entre entrevistador y participante
    const talkOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 14, 14),
      new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        emissive: 0x0d9488,
        emissiveIntensity: 0.65,
        roughness: 0.2
      })
    );
    talkOrb.position.set(0, fTop + 0.44, 0.11);
    fieldIsl.add(talkOrb);
    engine.anim21_data.talkOrb = talkOrb;
    engine.anim21_data.talkOrbBaseY = fTop + 0.44;

    const lblField = engine.createLabelSprite(
      "TRABAJO DE CAMPO",
      "Aval • Entrevistas • Sondeo Viedma/Nodos",
      "#0d6e66",
      false,
      { x: 0.78, y: 0.17 }
    );
    lblField.position.set(-1.10, floorY + 1.02, 0.28);
    g.add(lblField);

    // ── 3. ISLA DERECHA: ÉTICA EN LOS DATOS (LEY 25.326) ──
    const ethicsIsl = createIsland(1.10, 0.28, 0.44, 0.08, 0x9f1239, 40);
    const eTop = ethicsIsl.userData.topY;

    // Cofre blindado de datos anónimos (sin IP / seudónimos / cero legajos)
    const vaultBody = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.28, 0.22, 0.18, 0.014, 3),
      slateMat
    );
    vaultBody.position.set(0.12, eTop + 0.11, -0.14);
    vaultBody.castShadow = true;
    ethicsIsl.add(vaultBody);
    const vaultRim = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.30, 0.026, 0.20, 0.008, 2),
      goldMat
    );
    vaultRim.position.set(0.12, eTop + 0.225, -0.14);
    ethicsIsl.add(vaultRim);
    const lockPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.018, 6),
      engine.glassMat(0x10b981, { opacity: 0.92 })
    );
    lockPlate.rotation.x = Math.PI / 2;
    lockPlate.position.set(0.12, eTop + 0.115, -0.044);
    ethicsIsl.add(lockPlate);

    const vaultHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.20, 0.008, 10, 44),
      goldMat
    );
    vaultHalo.position.set(0.12, eTop + 0.16, -0.14);
    vaultHalo.rotation.x = Math.PI / 2.2;
    ethicsIsl.add(vaultHalo);
    engine.anim21_data.vaultHalo = vaultHalo;

    // David Guardián con escudo hexagonal dorado anclado a la mano derecha
    const guardianFig = engine.createClassicalFigure({
      scale: 0.41,
      pose: "open",
      togaColor: 0x9f1239
    });
    guardianFig.position.set(-0.13, eTop, 0.10);
    guardianFig.rotation.y = -0.45;
    const shieldMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 0.022, 6),
      goldMat
    );
    shieldMesh.rotation.x = Math.PI / 2;
    guardianFig.add(shieldMesh);
    ethicsIsl.add(guardianFig);
    engine.anim21_data.guardianFig = guardianFig;
    engine.anim21_data.shieldMesh = shieldMesh;

    const lblEthics = engine.createLabelSprite(
      "ÉTICA • LEY 25.326",
      "Anexo IV • Sin IP • Seudónimos • Sin Legajos",
      "#9f1239",
      false,
      { x: 0.80, y: 0.17 }
    );
    lblEthics.position.set(1.10, floorY + 1.02, 0.28);
    g.add(lblEthics);

    // ── 4. ISLA FRONTAL-CENTRO: VIABILIDAD OPERATIVA ($0 CURZAS) ──
    const viabIsl = createIsland(0.0, 0.44, 0.36, 0.08, 0x059669, 40);
    const vTop = viabIsl.userData.topY;

    // Mini estación de trabajo con software libre
    const deskBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.044, 0.18, 16),
      slateMat
    );
    deskBase.position.set(0.11, vTop + 0.09, -0.05);
    viabIsl.add(deskBase);
    const deskTop = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.22, 0.020, 0.14, 0.006, 2),
      ivoryMat
    );
    deskTop.position.set(0.11, vTop + 0.19, -0.05);
    viabIsl.add(deskTop);
    const laptopScreen = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.13, 0.09, 0.012, 0.004, 2),
      slateMat
    );
    laptopScreen.position.set(0.11, vTop + 0.245, -0.09);
    laptopScreen.rotation.x = -0.18;
    viabIsl.add(laptopScreen);

    // Insignia flotante "$0" (costo cero para CURZAS)
    const coinSprite = makeRoundBadge("$0", "#ecfdf5", "#059669", "#047857", 0.15);
    coinSprite.position.set(0.12, vTop + 0.42, -0.06);
    viabIsl.add(coinSprite);
    engine.anim21_data.coinSprite = coinSprite;
    engine.anim21_data.coinBaseY = vTop + 0.42;

    const resourceFig = engine.createClassicalFigure({
      scale: 0.34,
      pose: "open",
      togaColor: 0x059669
    });
    resourceFig.position.set(-0.12, vTop, 0.06);
    resourceFig.rotation.y = 0.65;
    viabIsl.add(resourceFig);
    engine.anim21_data.resourceFig = resourceFig;

    // Etiqueta sobre el David y la moneda "$0" (sin tapar el puesto ni la espiral)
    const lblViab = engine.createLabelSprite(
      "VIABILIDAD • $0 CURZAS",
      "$160k Propios • Software Libre",
      "#047857",
      false,
      { x: 0.64, y: 0.14 }
    );
    lblViab.position.set(0.0, floorY + 0.76, 0.44);
    g.add(lblViab);

    // ── ARCOS DORADOS CONECTANDO LAS 3 ISLAS AL CRONOGRAMA CENTRAL ──
    const cronoAnchor = new THREE.Vector3(0.0, floorY + cTop + 0.56, -0.50);
    const links = [
      { from: new THREE.Vector3(-1.10, floorY + fTop + 0.46, 0.28), color: 0x2dd4bf },
      { from: new THREE.Vector3(1.10, floorY + eTop + 0.46, 0.28), color: 0xfda4af },
      { from: new THREE.Vector3(0.0, floorY + vTop + 0.42, 0.44), color: 0x6ee7b7 }
    ];
    links.forEach((lnk, idx) => {
      const mid = new THREE.Vector3().addVectors(lnk.from, cronoAnchor).multiplyScalar(0.5);
      mid.y += 0.22;
      const curve = new THREE.QuadraticBezierCurve3(lnk.from, mid, cronoAnchor);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.006, 8, false), brassMat));
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.015, 10, 10),
        new THREE.MeshBasicMaterial({ color: lnk.color })
      );
      g.add(pulse);
      engine.anim21_data.pulses.push({ curve, pulse, offset: idx * 0.33 });
    });

    // ── PLACA FRONTAL DE RIGOR OPERATIVO ──
    const frontPlaque = engine.createMountedPlaque(
      1.26,
      0.26,
      "DISEÑO OPERATIVO (PROYECTO 2027)",
      "6 Fases (May–Nov) • Ley 25.326 • Viabilidad Operativa",
      ["CAMPO PREVISTO 2027", "COSTO $0 CURZAS", "RES. 266/23"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.24);
    g.add(frontPlaque);
  },

  animate(engine, t) {
    const D = engine.anim21_data;
    if (!D) return;

    const prog = (t * 0.24) % 1.0;

    if (D.pointer) {
      D.pointer.rotation.y = t * 0.8;
    }
    if (D.beacons.length) {
      const activeIdx = Math.floor(prog * D.beacons.length);
      D.beacons.forEach((b, i) => {
        const active = i === activeIdx;
        b.scale.setScalar(active ? 1.38 + Math.sin(t * 5.0) * 0.14 : 0.95 + Math.sin(t * 2.2 + i) * 0.08);
      });
    }

    // David Coordinador rastrea la espiral mes a mes (F1 -> F6) con su batuta
    if (D.coordFig) {
      const pose = engine.applyDavidPose(D.coordFig, {
        uBreath: 0.036,
        uTorsoPitch: 0.08 - prog * 0.18,
        uTorsoYaw: Math.sin(prog * Math.PI * 2) * 0.14,
        uTorsoRoll: Math.sin(t * 1.3) * 0.03,
        uHeadPitch: 0.04 - prog * 0.28,
        uHeadYaw: Math.sin(prog * Math.PI * 2) * 0.18,
        uLeftArmX: 1.56,
        uLeftArmZ: 0.22,
        uRightArmX: 1.08 - prog * 0.42,
        uRightArmZ: 0.22
      }, { style: "graceful" });
      if (D.batonMesh) {
        const rp = engine.evalDavidHandLocal("right", 0.42, pose);
        D.batonMesh.position.copy(rp).add(new THREE.Vector3(0.01, 0.05, 0.02));
        D.batonMesh.rotation.set(-0.45, 0, -0.35);
      }
    }

    // Isla Trabajo de Campo: diálogo alternado + planilla anclada a mano
    if (D.interviewerFig && D.participantFig) {
      const turn = Math.sin(t * 1.65);
      const asking = turn > 0;
      const iPose = engine.applyDavidPose(D.interviewerFig, {
        uBreath: 0.036,
        uTorsoPitch: asking ? 0.10 : 0.06,
        uTorsoYaw: turn * 0.10,
        uHeadPitch: asking ? -0.02 : 0.10,
        uHeadYaw: Math.sin(t * 2.1) * 0.14,
        uLeftArmX: 1.24,
        uLeftArmZ: 0.14,
        uRightArmX: asking ? 1.04 : 1.48,
        uRightArmZ: asking ? 0.18 : -0.18
      }, { style: "curious" });
      if (D.clipboardMesh) {
        const lp = engine.evalDavidHandLocal("left", 0.39, iPose);
        D.clipboardMesh.position.copy(lp).add(new THREE.Vector3(0.01, 0.03, 0.035));
        D.clipboardMesh.rotation.set(-0.32, 0.35, 0.12);
      }

      engine.applyDavidPose(D.participantFig, {
        uBreath: 0.038,
        uTorsoPitch: !asking ? 0.10 : 0.04,
        uTorsoYaw: -turn * 0.12,
        uHeadPitch: !asking ? -0.04 : 0.06,
        uHeadYaw: -Math.sin(t * 1.9) * 0.16,
        uLeftArmX: 1.56,
        uLeftArmZ: 0.22,
        uRightArmX: !asking ? 1.02 + Math.sin(t * 3.4) * 0.16 : 1.46,
        uRightArmZ: !asking ? 0.18 : -0.18
      }, { style: "energetic" });

      if (D.talkOrb) {
        const bx = Math.sin(t * 1.65) * 0.07;
        D.talkOrb.position.set(-bx, D.talkOrbBaseY + Math.abs(Math.cos(t * 1.65)) * 0.05, 0.11);
      }
    }

    // Isla Ética: halo girando alrededor del cofre + guardián escaneando con escudo
    if (D.vaultHalo) {
      D.vaultHalo.rotation.z = t * 0.65;
      D.vaultHalo.rotation.y = Math.sin(t * 0.5) * 0.25;
    }
    if (D.guardianFig) {
      const watch = Math.sin(t * 0.95);
      const gPose = engine.applyDavidPose(D.guardianFig, {
        uBreath: 0.035,
        uTorsoPitch: -0.01,
        uTorsoYaw: watch * 0.16,
        uHeadPitch: -0.02,
        uHeadYaw: watch * 0.26,
        uLeftArmX: 1.58,
        uLeftArmZ: 0.24,
        uRightArmX: 1.12,
        uRightArmZ: 0.26
      }, { style: "heroic" });
      if (D.shieldMesh) {
        const rp = engine.evalDavidHandLocal("right", 0.41, gPose);
        D.shieldMesh.position.copy(rp).add(new THREE.Vector3(-0.02, 0.01, 0.05));
        D.shieldMesh.rotation.set(Math.PI / 2, 0, watch * 0.16);
      }
    }

    // Isla Viabilidad: recurso tecleando software libre + moneda "$0" flotando
    if (D.resourceFig) {
      const typeWave = Math.sin(t * 5.2);
      engine.applyDavidPose(D.resourceFig, {
        uBreath: 0.034,
        uTorsoPitch: 0.16,
        uHeadPitch: 0.18 + Math.sin(t * 1.5) * 0.06,
        uLeftArmX: 1.28 + typeWave * 0.05,
        uLeftArmZ: -0.18,
        uRightArmX: 1.28 - typeWave * 0.05,
        uRightArmZ: 0.18
      }, { style: "methodical" });
    }
    if (D.coinSprite) {
      const sc = 0.145 + Math.sin(t * 2.6) * 0.012;
      D.coinSprite.scale.set(sc, sc, 1);
      D.coinSprite.position.y = D.coinBaseY + Math.sin(t * 2.2) * 0.022;
    }

    // Pulsos viajando hacia el Cronograma
    D.pulses.forEach(({ curve, pulse, offset }) => {
      const u = (t * 0.42 + offset) % 1.0;
      pulse.position.copy(curve.getPoint(u));
    });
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
        x: 1.04, z: -0.02, baseY: -1.0085, scale: 0.48, pose: "open", col: 0x996515, rotY: 0.14, laurel: true,
        anim: { phase: 2.6, speed: 1.46, breathAmp: 0.05, torsoYawAmp: 0.15, headYawAmp: 0.20, armPitchAmp: 0.18, armRollAmp: 0.12 }
      }
    ];

    engine.anim25_figs = [];
    cast25.forEach((actor) => {
      const pedGrp = new THREE.Group();
      pedGrp.position.set(actor.x, actor.baseY, actor.z);
      const pedBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.18, 0.043, 28),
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
      pedTop.position.y = 0.0215;
      pedTop.receiveShadow = true;
      pedGrp.add(pedTop);
      const pedRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.156, 0.007, 10, 32),
        engine.brassMat(actor.col)
      );
      pedRim.rotation.x = Math.PI / 2;
      pedRim.position.y = 0.016;
      pedGrp.add(pedRim);
      g.add(pedGrp);

      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: actor.pose,
        togaColor: actor.col,
        laurel: actor.laurel
      });
      fig.position.set(actor.x, actor.baseY + 0.0275, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim25_figs.push({ fig, anim: actor.anim, scale: actor.scale });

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

    // Roca esculpida que lanza el David derecho para medir el "alcance" + ondas doradas al caer
    const stone = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.052, 0),
      engine.graniteMat(0x475569, 0.65, 0.08)
    );
    stone.castShadow = true;
    g.add(stone);
    engine.anim25_stone = stone;

    engine.anim25_ripples = [];
    [0, 1].forEach(() => {
      const rip = new THREE.Mesh(
        new THREE.RingGeometry(0.06, 0.082, 32),
        new THREE.MeshBasicMaterial({ color: 0xe2b84a, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
      );
      rip.rotation.x = -Math.PI / 2;
      rip.position.set(1.18, -1.032, 0.96);
      g.add(rip);
      engine.anim25_ripples.push(rip);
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
      // Filmina 16: Buscando sentido y mirando el alcance mientras el David derecho lanza una roca
      const throwPeriod = 3.4;
      const p = (t % throwPeriod) / throwPeriod; // 0..0.32 toma impulso, 0.32..0.46 lanza, 0.46..0.84 vuela, 0.84..1 mira alcance
      const quintic = (u) => u * u * u * (u * (u * 6 - 15) + 10);

      let throwerPose = {
        uBreath: 0.045, uTorsoPitch: 0, uTorsoYaw: 0, uTorsoRoll: 0,
        uHeadPitch: -0.06, uHeadYaw: 0,
        uLeftArmX: 0.85, uLeftArmZ: -0.22, uRightArmX: 0.35, uRightArmZ: 0.10
      };
      if (p < 0.32) {
        // Toma impulso echando torso y brazo derecho bien atrás
        const w = quintic(p / 0.32);
        throwerPose = {
          uBreath: 0.07,
          uTorsoPitch: -0.12 * w,
          uTorsoYaw: -0.68 * w,
          uTorsoRoll: -0.08 * w,
          uHeadPitch: -0.10 * w,
          uHeadYaw: 0.48 * w, // Mira lejos donde va a tirar
          uLeftArmX: 0.72,
          uLeftArmZ: -0.26,
          uRightArmX: -0.32 * w,
          uRightArmZ: -0.18 * w
        };
      } else if (p < 0.46) {
        // ¡Lanzamiento explosivo!
        const w = quintic((p - 0.32) / 0.14);
        throwerPose = {
          uBreath: 0.09,
          uTorsoPitch: -0.12 + 0.38 * w,
          uTorsoYaw: -0.68 + 1.12 * w,
          uTorsoRoll: -0.08 + 0.18 * w,
          uHeadPitch: -0.10 + 0.14 * w,
          uHeadYaw: 0.48 - 0.56 * w,
          uLeftArmX: 0.72 + 0.38 * w,
          uLeftArmZ: -0.26,
          uRightArmX: -0.32 + 1.38 * w,
          uRightArmZ: -0.18 + 0.36 * w
        };
      } else {
        // Sigue la trayectoria de la roca con la mirada y la mano
        const settle = Math.min(1, (p - 0.46) / 0.25);
        throwerPose = {
          uBreath: 0.05,
          uTorsoPitch: 0.26 - 0.18 * settle,
          uTorsoYaw: 0.44 - 0.26 * settle,
          uTorsoRoll: 0.10 * (1 - settle),
          uHeadPitch: 0.04 - 0.18 * Math.sin(Math.min(1, (p - 0.46) / 0.38) * Math.PI),
          uHeadYaw: -0.08,
          uLeftArmX: 1.04,
          uLeftArmZ: -0.28,
          uRightArmX: 1.06 - 0.24 * settle,
          uRightArmZ: 0.18
        };
      }

      let actualThrower = throwerPose;
      engine.anim25_figs.forEach(({ fig, scale }, idx) => {
        if (idx === 0) {
          // Vigía izquierdo: se lleva la mano a la frente "ojeando el horizonte / alcance"
          const scan = Math.sin(t * 0.95);
          engine.applyDavidPose(fig, {
            uBreath: 0.038,
            uTorsoPitch: 0.14,
            uTorsoYaw: scan * 0.36,
            uTorsoRoll: scan * 0.04,
            uHeadPitch: -0.14 + Math.sin(t * 1.4) * 0.06,
            uHeadYaw: scan * 0.42,
            uLeftArmX: 1.10,
            uLeftArmZ: -0.32,
            uRightArmX: 0.70, // Visera frente a los ojos mirando lejos
            uRightArmZ: 0.38
          }, { style: "curious" });
        } else if (idx === 1) {
          // Buscador de sentido: alterna entre leer el atril y consultar la brújula 360°
          const lookUp = Math.sin(t * 1.1) * 0.5 + 0.5;
          engine.applyDavidPose(fig, {
            uBreath: 0.036,
            uTorsoPitch: 0.20 * (1 - lookUp) - 0.08 * lookUp,
            uTorsoYaw: Math.sin(t * 0.8) * 0.18,
            uTorsoRoll: Math.sin(t * 1.3) * 0.03,
            uHeadPitch: 0.26 * (1 - lookUp) - 0.26 * lookUp,
            uHeadYaw: Math.sin(t * 1.0) * 0.16,
            uLeftArmX: 1.24 * (1 - lookUp) + 0.62 * lookUp, // Mano al mentón / luego abierta
            uLeftArmZ: -0.44 * (1 - lookUp) - 0.12 * lookUp,
            uRightArmX: 1.08 * (1 - lookUp) + 0.28 * lookUp,
            uRightArmZ: 0.26 * (1 - lookUp) - 0.08 * lookUp
          }, { style: "graceful" });
        } else if (idx === 2) {
          // Observador frente derecho: sigue la roca volando y señala dónde cae (alcance)
          const flight = p >= 0.46 && p <= 0.86 ? (p - 0.46) / 0.40 : 0;
          const arcWatch = Math.sin(flight * Math.PI);
          engine.applyDavidPose(fig, {
            uBreath: 0.038,
            uTorsoPitch: 0.06 + flight * 0.14,
            uTorsoYaw: -0.34 + flight * 0.82, // Sigue de la mano al impacto
            uTorsoRoll: 0.04,
            uHeadPitch: -0.24 * arcWatch + 0.16 * (1 - arcWatch),
            uHeadYaw: -0.36 + flight * 0.84,
            uLeftArmX: 0.96,
            uLeftArmZ: -0.28,
            uRightArmX: 0.72 - 0.34 * arcWatch + 0.22 * flight,
            uRightArmZ: 0.22
          }, { style: "curious" });
        } else {
          actualThrower = engine.applyDavidPose(fig, throwerPose, { style: "energetic" });
        }
      });

      // Trayectoria real de la roca: en la palma durante impulso -> arco parabólico -> impacto con ondas
      const stone = engine.anim25_stone;
      const throwerObj = engine.anim25_figs[3];
      if (stone && throwerObj) {
        const handLocal = engine.evalDavidHandLocal("right", throwerObj.scale, actualThrower);
        const rotY = throwerObj.fig.rotation.y;
        const handWorld = new THREE.Vector3(
          throwerObj.fig.position.x + handLocal.x * Math.cos(rotY) + handLocal.z * Math.sin(rotY),
          throwerObj.fig.position.y + handLocal.y,
          throwerObj.fig.position.z - handLocal.x * Math.sin(rotY) + handLocal.z * Math.cos(rotY)
        );
        const landing = new THREE.Vector3(1.18, -1.012, 0.96);

        if (p < 0.44) {
          stone.visible = true;
          stone.position.copy(handWorld);
          stone.rotation.set(t * 2, t * 1.5, 0);
          stone.scale.setScalar(1.0);
          engine.anim25_releaseStart = handWorld.clone();
        } else if (p < 0.84) {
          const u = (p - 0.44) / 0.40;
          const releaseStart = engine.anim25_releaseStart || new THREE.Vector3(1.21, -0.44, 0.12);
          stone.visible = true;
          stone.position.lerpVectors(releaseStart, landing, u);
          stone.position.y += Math.sin(u * Math.PI) * 0.62; // Arco parabólico bien visible
          stone.rotation.set(t * 9.5, t * 6.2, t * 4.0);
          stone.scale.setScalar(1.0);
        } else {
          // Pausa breve en el punto de impacto antes de reaparecer en la mano
          const fade = 1 - Math.min(1, (p - 0.84) / 0.14);
          stone.visible = fade > 0.05;
          stone.position.copy(landing);
          stone.scale.setScalar(Math.max(0.01, fade));
        }

        if (engine.anim25_ripples) {
          engine.anim25_ripples.forEach((rip, ri) => {
            if (p >= 0.82 && p <= 0.99) {
              const ru = Math.max(0, Math.min(1, (p - 0.82 - ri * 0.04) / 0.15));
              const sc = 0.6 + ru * (2.6 + ri * 0.9);
              rip.scale.set(sc, sc, 1);
              rip.material.opacity = Math.sin(ru * Math.PI) * 0.72;
            } else {
              rip.material.opacity = 0;
            }
          });
        }
      }
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 26. AGRADECIMIENTOS: Rotonda de Gratitud (Peristilo Clásico Minimalista)
//     Solo 2 elementos de texto: título limpio + placa frontal (cero sobrecarga)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_26"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.76, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.48);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    // ── TERRAZA CIRCULAR ESCALONADA (despejada de Dulce y el tomo TFG) ──
    const tier1 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.10, 1.14, 0.055, 56),
      slateMat
    );
    tier1.position.set(0, floorY + 0.0275, -0.04);
    tier1.receiveShadow = true;
    tier1.castShadow = true;
    g.add(tier1);

    const tier1Rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.11, 0.009, 12, 64),
      goldMat
    );
    tier1Rim.rotation.x = Math.PI / 2;
    tier1Rim.position.set(0, floorY + 0.055, -0.04);
    g.add(tier1Rim);

    const tier2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.96, 1.00, 0.042, 56),
      ivoryMat
    );
    tier2.position.set(0, floorY + 0.076, -0.04);
    tier2.receiveShadow = true;
    g.add(tier2);

    const tier2Rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.97, 0.007, 10, 64),
      brassMat
    );
    tier2Rim.rotation.x = Math.PI / 2;
    tier2Rim.position.set(0, floorY + 0.097, -0.04);
    g.add(tier2Rim);

    const deckY = floorY + 0.097;

    // ── PERISTILO SEMICIRCULAR ABIERTO (4 columnas + arco dorado + sello UNCo) ──
    const colonnadeR = 0.88;
    const colAnglesDeg = [-142, -110, -70, -38];
    const colTopY = deckY + 1.02;
    const archPts = [];

    colAnglesDeg.forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      const cx = Math.cos(a) * colonnadeR;
      const cz = -0.04 + Math.sin(a) * colonnadeR;
      const col = engine.createClassicalColumn(1.02, 0.058, 0xcfa346, true);
      col.position.set(cx, deckY + 0.51, cz);
      g.add(col);
    });

    // Arco arquitrabe dorado curvado apoyado exactamente sobre los 4 capiteles
    for (let i = 0; i <= 28; i++) {
      const deg = -148 + (i / 28) * 116;
      const a = (deg * Math.PI) / 180;
      archPts.push(new THREE.Vector3(Math.cos(a) * colonnadeR, colTopY + 0.032, -0.04 + Math.sin(a) * colonnadeR));
    }
    const archCurve = new THREE.CatmullRomCurve3(archPts);
    const archTube = new THREE.Mesh(
      new THREE.TubeGeometry(archCurve, 44, 0.028, 12, false),
      goldMat
    );
    archTube.castShadow = true;
    g.add(archTube);

    // Segundo filete dorado paralelo superior para perfil escultórico clásico
    const upperPts = archPts.map((p) => new THREE.Vector3(p.x, p.y + 0.052, p.z));
    const upperTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upperPts), 40, 0.012, 8, false),
      brassMat
    );
    g.add(upperTube);

    // Sello institucional UNCo/CURZAS coronando el centro del peristilo abierto
    const sealZ = -0.04 - colonnadeR;
    const topSeal = engine.createAcademicSeal(0.21);
    topSeal.rotation.x = Math.PI / 2;
    topSeal.position.set(0, colTopY + 0.28, sealZ);
    g.add(topSeal);

    const sealHalo = engine.createBrassArmillaryRing(0.28, 0.008);
    sealHalo.position.set(0, colTopY + 0.28, sealZ);
    g.add(sealHalo);
    engine.anim26_sealHalo = sealHalo;

    // ── 4 ESFERAS JOYA DE GRATITUD (sin carteles repetidos: pureza visual) ──
    const orbSpecs = [
      { deg: -126, y: deckY + 0.56, hex: 0x1652c4 }, // Cátedra SIA
      { deg: -90,  y: deckY + 0.68, hex: 0x0d8c7b }, // CURZAS y 10 Nodos
      { deg: -54,  y: deckY + 0.56, hex: 0xd98a0b }, // Tribunal
      { deg: -90,  y: deckY + 0.42, hex: 0xb81d38 }  // Familia y Pares (centro cálido detrás de los Davids)
    ];
    engine.anim26_rings = [];
    engine.anim26_orbs = [];
    orbSpecs.forEach((o, idx) => {
      const a = (o.deg * Math.PI) / 180;
      const r = idx === 3 ? colonnadeR - 0.14 : colonnadeR;
      const ox = Math.cos(a) * r;
      const oz = -0.04 + Math.sin(a) * r;

      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(idx === 3 ? 0.072 : 0.092, 1),
        engine.glassMat(o.hex, { opacity: 0.92, roughness: 0.08 })
      );
      orb.position.set(ox, o.y, oz);
      g.add(orb);
      engine.anim26_orbs.push({ mesh: orb, baseY: o.y, idx });

      const ring = engine.createBrassArmillaryRing(idx === 3 ? 0.11 : 0.14, 0.008);
      ring.position.set(ox, o.y, oz);
      ring.rotation.x = idx % 2 === 0 ? 0.55 : -0.55;
      g.add(ring);
      engine.anim26_rings.push(ring);
    });

    // Destellos dorados ascendentes suaves (clima de cierre celebratorio)
    engine.anim26_sparks = [];
    const sparkGeo = new THREE.OctahedronGeometry(0.015, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 14; i++) {
      const sp = new THREE.Mesh(sparkGeo, sparkMat);
      const ang = (i / 14) * Math.PI * 2;
      const rad = 0.25 + (i % 4) * 0.24;
      const sx = Math.cos(ang) * rad;
      const sz = -0.18 + Math.sin(ang) * rad * 0.65;
      sp.position.set(sx, deckY + 0.2 + (i * 0.11) % 1.1, sz);
      g.add(sp);
      engine.anim26_sparks.push({ mesh: sp, speed: 0.16 + (i % 5) * 0.04, phase: i * 0.55, baseY: deckY + 0.18 });
    }

    // ── CORO DE 5 DAVIDS EN SEMICÍRCULO ABIERTO (con diademas doradas) ──
    const cast26 = [
      { x: -0.78, z: 0.18, scale: 0.40, col: 0x1652c4, rotY: 0.44,  phase: 0.0 },
      { x: -0.40, z: 0.36, scale: 0.42, col: 0x0d8c7b, rotY: 0.20,  phase: 0.7 },
      { x:  0.00, z: 0.42, scale: 0.45, col: 0x123e96, rotY: 0.00,  phase: 1.4 },
      { x:  0.40, z: 0.36, scale: 0.42, col: 0xd98a0b, rotY: -0.20, phase: 2.1 },
      { x:  0.78, z: 0.18, scale: 0.40, col: 0xb81d38, rotY: -0.44, phase: 2.8 }
    ];
    engine.anim26_figs = [];
    cast26.forEach((actor) => {
      const fig = engine.createClassicalFigure({
        scale: actor.scale,
        pose: "waving",
        togaColor: actor.col,
        laurel: true
      });
      fig.position.set(actor.x, deckY, actor.z);
      fig.rotation.y = actor.rotY;
      g.add(fig);
      engine.anim26_figs.push({ fig, phase: actor.phase });
    });

    // ── ÚNICO TÍTULO FLOTANTE + ÚNICA PLACA FRONTAL (limpio y elegante) ──
    const titleSprite = engine.createLabelSprite(
      "MUCHAS GRACIAS",
      "Cátedra SIA • CURZAS–UNCo • Tribunal • Familia y Pares",
      "#0f2d59",
      true,
      { x: 1.56 }
    );
    titleSprite.position.set(0, 1.18, -0.35);
    g.add(titleSprite);

    const subPlaque = engine.createMountedPlaque(
      1.26,
      0.26,
      "GRATITUD ACADÉMICA Y HUMANA",
      "Dra. Noguera • Esp. Abeiro • Esp. Aguirre",
      ["Sede Viedma & 10 Nodos • Dulce • CURZAS–UNCo"],
      { theme: "dark", floorY }
    );
    subPlaque.position.set(0, 0, 1.24);
    g.add(subPlaque);

    // ── DULCE: Escultura fiel en el foco frontal izquierdo (sin aro que cruce sus patas + placa limpia) ──
    const dulceX = -1.10;
    const dulceZ = 0.88;
    const dulceRotY = 0.34;
    const dulceTopY = floorY + 0.056;

    const dulcePed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.215, 0.056, 36),
      ivoryMat
    );
    dulcePed.position.set(dulceX, floorY + 0.028, dulceZ);
    dulcePed.receiveShadow = true;
    dulcePed.castShadow = true;
    g.add(dulcePed);

    const dulceRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.200, 0.009, 12, 48),
      goldMat
    );
    dulceRim.rotation.x = Math.PI / 2;
    dulceRim.position.set(dulceX, floorY + 0.054, dulceZ);
    g.add(dulceRim);

    // Cartelito limpio, derecho y nítido "DULCE" (grupo con rotation.y único evita inclinación en Z)
    const dulceTagGrp = new THREE.Group();
    dulceTagGrp.position.set(dulceX + Math.sin(dulceRotY) * 0.255, floorY, dulceZ + Math.cos(dulceRotY) * 0.255);
    dulceTagGrp.rotation.y = dulceRotY;

    const dulceStand = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.30, 0.052, 0.080, 0.010, 2),
      slateMat
    );
    dulceStand.position.set(0, 0.026, -0.015);
    dulceStand.castShadow = true;
    dulceTagGrp.add(dulceStand);

    const dulcePlaque = engine.createEngravedPlaque(
      0.34,
      0.115,
      "DULCE",
      "Compañía fiel",
      [],
      { theme: "dark" }
    );
    dulcePlaque.position.set(0, 0.068, 0.012);
    dulcePlaque.rotation.x = -0.36;
    dulceTagGrp.add(dulcePlaque);
    g.add(dulceTagGrp);

    // ── CONTRAPESO DERECHO: Libro ceremonial del TFG + gema dorada ──
    const folioX = 1.10;
    const folioZ = 0.88;
    const folioRotY = -0.34;

    const folioPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.215, 0.056, 36),
      ivoryMat
    );
    folioPed.position.set(folioX, floorY + 0.028, folioZ);
    folioPed.receiveShadow = true;
    folioPed.castShadow = true;
    g.add(folioPed);

    const folioRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.200, 0.009, 12, 48),
      goldMat
    );
    folioRim.rotation.x = Math.PI / 2;
    folioRim.position.set(folioX, floorY + 0.054, folioZ);
    g.add(folioRim);

    const miniTome = new THREE.Group();
    miniTome.position.set(folioX, floorY + 0.088, folioZ);
    miniTome.rotation.y = folioRotY + 0.22;
    const tomeCover = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.24, 0.062, 0.19, 0.008, 2),
      new THREE.MeshStandardMaterial({ color: 0x163d7a, roughness: 0.46, metalness: 0.10, envMapIntensity: 0.72 })
    );
    tomeCover.castShadow = true;
    miniTome.add(tomeCover);
    const tomePages = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.044, 0.175),
      ivoryMat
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
      goldMat
    );
    miniTome.add(tomeBand);
    g.add(miniTome);

    const tomeStar = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.055, 0),
      engine.glassMat(0xe2b84a, { opacity: 0.92, roughness: 0.08 })
    );
    tomeStar.position.set(folioX, floorY + 0.28, folioZ);
    g.add(tomeStar);
    engine.anim26_tomeStar = tomeStar;
    engine.anim26_tomeStarBaseY = floorY + 0.28;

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
              "assets/models/objetos/dulce/dulce_colored.glb?v=3",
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
    if (engine.anim26_sealHalo) {
      engine.anim26_sealHalo.rotation.y = t * 0.45;
      engine.anim26_sealHalo.rotation.x = Math.sin(t * 0.6) * 0.14;
    }
    if (engine.anim26_rings) {
      engine.anim26_rings.forEach((ring, idx) => {
        ring.rotation.y = t * (idx % 2 === 0 ? 0.55 : -0.55);
        ring.rotation.z = Math.sin(t * 0.8 + idx) * 0.22;
      });
    }
    if (engine.anim26_orbs) {
      engine.anim26_orbs.forEach(({ mesh, baseY, idx }) => {
        mesh.rotation.y = t * (0.5 + idx * 0.08);
        mesh.position.y = baseY + Math.sin(t * 1.4 + idx * 1.2) * 0.028;
      });
    }
    if (engine.anim26_sparks) {
      engine.anim26_sparks.forEach(({ mesh, speed, phase, baseY }) => {
        const u = (t * speed + phase) % 1.0;
        mesh.position.y = baseY + u * 1.25;
        mesh.rotation.y = t * 1.4 + phase;
        mesh.scale.setScalar(Math.sin(u * Math.PI) * 1.15);
      });
    }
    if (engine.anim26_tomeStar) {
      engine.anim26_tomeStar.rotation.y = t * 0.9;
      engine.anim26_tomeStar.position.y = engine.anim26_tomeStarBaseY + Math.sin(t * 2.0) * 0.026;
    }
    if (engine.anim26_figs) {
      // Coro de gratitud: cada David alterna reverencia respetuosa y saludo alegre con personalidad propia
      engine.anim26_figs.forEach(({ fig, phase }, idx) => {
        const flow = Math.sin(t * 1.15 - idx * 0.45);
        const bowWeight = -flow * 0.5 + 0.5;
        const greetWeight = 1 - bowWeight;
        const wave = Math.sin(t * (3.0 + (idx % 3) * 0.45) + phase);
        const figStyle = idx === 2 ? "heroic" : (idx % 2 === 0 ? "energetic" : "graceful");

        engine.applyDavidPose(fig, {
          uBreath: 0.04 + greetWeight * 0.03,
          uTorsoPitch: 0.24 * bowWeight - 0.08 * greetWeight,
          uTorsoYaw: Math.sin(t * 1.0 + phase) * 0.14 * greetWeight,
          uTorsoRoll: wave * 0.055 * greetWeight,
          uHeadPitch: 0.26 * bowWeight - 0.10 * greetWeight,
          uHeadYaw: Math.sin(t * 1.4 + phase) * 0.16 * greetWeight,
          uLeftArmX: 1.14 * bowWeight + (0.24 + wave * 0.24) * greetWeight,
          uLeftArmZ: -0.40 * bowWeight + 0.16 * greetWeight,
          uRightArmX: 1.16 * bowWeight + (0.20 - wave * 0.24) * greetWeight,
          uRightArmZ: 0.42 * bowWeight + (-0.14 + wave * 0.26) * greetWeight
        }, { style: figStyle });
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

    // ── HELPER: Textura de páginas impresas para libro en mano y códice del atril ──
    const makePrintedPageTex = (accentHex = "#164487", isLeft = true) => {
      const cw = 256;
      const ch = 320;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");

      ctx.fillStyle = "#faf5ea";
      ctx.fillRect(0, 0, cw, ch);

      // Sombra suave hacia el lomo
      const spineGrad = isLeft
        ? ctx.createLinearGradient(cw - 36, 0, cw, 0)
        : ctx.createLinearGradient(0, 0, 36, 0);
      if (isLeft) {
        spineGrad.addColorStop(0, "rgba(30, 41, 59, 0)");
        spineGrad.addColorStop(1, "rgba(30, 41, 59, 0.22)");
      } else {
        spineGrad.addColorStop(0, "rgba(30, 41, 59, 0.22)");
        spineGrad.addColorStop(1, "rgba(30, 41, 59, 0)");
      }
      ctx.fillStyle = spineGrad;
      ctx.fillRect(0, 0, cw, ch);

      // Encabezado editorial y filete dorado
      ctx.fillStyle = accentHex;
      ctx.fillRect(24, 24, cw - 48, 8);
      ctx.fillStyle = "#d4af37";
      ctx.fillRect(24, 34, cw - 48, 3);

      // Capitular decorada en página izquierda
      let startY = 58;
      if (isLeft) {
        ctx.fillStyle = accentHex;
        ctx.fillRect(24, 54, 42, 46);
        ctx.fillStyle = "#f4d172";
        ctx.font = "800 30px Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("A", 45, 78);
      }

      // Líneas simulando texto APA / citas
      for (let i = 0; i < 14; i++) {
        const y = startY + i * 16;
        if (y > ch - 34) break;
        const x0 = isLeft && i < 3 ? 76 : 24;
        const endPad = i === 6 || i === 13 ? 74 : (28 + ((i * 19) % 24));
        ctx.fillStyle = i % 5 === 0 ? "rgba(15, 45, 89, 0.58)" : "rgba(51, 65, 85, 0.45)";
        ctx.fillRect(x0, y, Math.max(40, cw - x0 - endPad), 5);
      }

      // Borde fino sutil
      ctx.strokeStyle = "rgba(180, 140, 62, 0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, cw - 20, ch - 20);

      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    const pageTexLeft = makePrintedPageTex("#164487", true);
    const pageTexRight = makePrintedPageTex("#9f1d35", false);

    // Constructor de libro abierto con hoja articulada que pasa de derecha a izquierda
    const buildAnimatedOpenBook = (w, h, d, coverHex = 0x163d7a, accentHex = 0xe2b84a) => {
      const book = new THREE.Group();

      const coverMat = new THREE.MeshStandardMaterial({
        color: coverHex,
        roughness: 0.48,
        metalness: 0.10,
        envMapIntensity: 0.65
      });
      const cover = new THREE.Mesh(
        engine.getRoundedBoxGeo(w, h * 0.42, d, 0.005, 2),
        coverMat
      );
      cover.position.y = -h * 0.25;
      cover.castShadow = true;
      cover.receiveShadow = true;
      book.add(cover);

      const spine = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.08, h * 0.55, d * 1.02),
        engine.goldMat(accentHex)
      );
      spine.position.y = -h * 0.20;
      book.add(spine);

      // Bloque de páginas izquierdo y derecho con texto impreso
      const halfW = w * 0.455;
      const stackH = h * 0.62;
      const pageSideMat = engine.marbleMat(0xf5efe0, 0.62);

      const leftStack = new THREE.Mesh(
        new THREE.BoxGeometry(halfW, stackH, d * 0.90),
        pageSideMat
      );
      leftStack.position.set(-halfW * 0.5 - w * 0.014, h * 0.06, 0);
      leftStack.rotation.z = -0.055;
      book.add(leftStack);

      const rightStack = new THREE.Mesh(
        new THREE.BoxGeometry(halfW, stackH, d * 0.90),
        pageSideMat
      );
      rightStack.position.set(halfW * 0.5 + w * 0.014, h * 0.06, 0);
      rightStack.rotation.z = 0.055;
      book.add(rightStack);

      const leftFace = new THREE.Mesh(
        new THREE.PlaneGeometry(halfW * 0.98, d * 0.88),
        new THREE.MeshBasicMaterial({ map: pageTexLeft, toneMapped: false })
      );
      leftFace.rotation.x = -Math.PI / 2;
      leftFace.position.set(0, stackH * 0.5 + 0.002, 0);
      leftStack.add(leftFace);

      const rightFace = new THREE.Mesh(
        new THREE.PlaneGeometry(halfW * 0.98, d * 0.88),
        new THREE.MeshBasicMaterial({ map: pageTexRight, toneMapped: false })
      );
      rightFace.rotation.x = -Math.PI / 2;
      rightFace.position.set(0, stackH * 0.5 + 0.002, 0);
      rightStack.add(rightFace);

      // Hoja móvil articulada en el lomo (curvatura suave al pasar página)
      const leafPivot = new THREE.Group();
      leafPivot.position.set(0, stackH * 0.5 + h * 0.09, 0);

      const leafGeo = new THREE.PlaneGeometry(halfW * 0.98, d * 0.87, 6, 1);
      leafGeo.translate(halfW * 0.49, 0, 0);
      leafGeo.rotateX(-Math.PI / 2);
      const posArr = leafGeo.attributes.position;
      for (let i = 0; i < posArr.count; i++) {
        const lx = posArr.getX(i);
        const u = Math.max(0, Math.min(1, lx / (halfW * 0.98)));
        posArr.setY(i, Math.sin(u * Math.PI) * (h * 0.34));
      }
      leafGeo.computeVertexNormals();

      const leafMat = new THREE.MeshStandardMaterial({
        map: pageTexRight,
        color: 0xfefbf4,
        roughness: 0.68,
        metalness: 0.02,
        side: THREE.DoubleSide
      });
      const leafMesh = new THREE.Mesh(leafGeo, leafMat);
      leafPivot.add(leafMesh);
      book.add(leafPivot);

      return { book, leafPivot };
    };

    // Espejo exacto en JS de la cinemática de palmas de `david_real_rig_v1` (helpers.js)
    const davidRot2D = (vx, vy, a) => {
      const s = Math.sin(a);
      const c = Math.cos(a);
      return [c * vx - s * vy, s * vx + c * vy];
    };
    const evalDavidHandLocal = (side, scaleVal, u) => {
      const s = (scaleVal * 1.38) / 1.9602;
      let px = side === "left" ? -0.4671 : 0.4650;
      let py = side === "left" ? 1.8193 : 1.8168;
      let pz = side === "left" ? 0.3054 : 0.3002;

      const pivX = side === "left" ? -0.22 : 0.22;
      const pivY = 1.48;
      const pivZ = -0.02;
      let cx = px - pivX;
      let cy = py - pivY;
      let cz = pz - pivZ;

      const az = side === "left" ? u.uLeftArmZ : u.uRightArmZ;
      const ax = side === "left" ? u.uLeftArmX : u.uRightArmX;
      [cx, cy] = davidRot2D(cx, cy, az);
      [cy, cz] = davidRot2D(cy, cz, ax);
      px = cx + pivX;
      py = cy + pivY;
      pz = cz + pivZ;

      py += u.uBreath * 0.10 * THREE.MathUtils.smoothstep(py, 0.90, 1.55);

      let tx = px;
      let ty = py - 1.08;
      let tz = pz;
      [tx, ty] = davidRot2D(tx, ty, u.uTorsoRoll);
      [ty, tz] = davidRot2D(ty, tz, u.uTorsoPitch);
      [tx, tz] = davidRot2D(tx, tz, u.uTorsoYaw);
      return new THREE.Vector3(tx * s, (ty + 1.08) * s, tz * s);
    };

    // ── ATRIL DE LECTURA CON CÓDICE ABIERTO ANIMADO (Derecha, frente al David lector) ──
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0.95, -0.82, 0.62);
    deskGroup.rotation.y = -0.50;
    deskGroup.scale.setScalar(0.88);
    const deskPed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.125, 0.42, 24),
      engine.graniteMat(0x1e293b)
    );
    deskGroup.add(deskPed);
    const deskTop = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.50, 0.026, 0.33, 0.006, 2),
      engine.brassMat(0xcfa346)
    );
    deskTop.position.set(0, 0.215, 0);
    deskTop.rotation.x = 0.30;
    deskGroup.add(deskTop);

    const lecternCodex = buildAnimatedOpenBook(0.42, 0.044, 0.25, 0x0f2d59, 0xe2b84a);
    lecternCodex.book.position.set(0, 0.239, 0.005);
    lecternCodex.book.rotation.x = 0.30;
    deskGroup.add(lecternCodex.book);
    engine.anim27_lecternLeaf = lecternCodex.leafPivot;
    group.add(deskGroup);

    // ── 3 DAVIDS BUSCANDO: 1) Lupa escaneando lomos, 2) Libro pasando páginas, 3) Leyendo en el atril ──
    const cast27 = [
      {
        x: -1.04, z: 0.24, scale: 0.45, pose: "open", col: 0x0f766e,
        rotY: 0.88, laurel: false, role: "lupaSearcher", phase: 0.0
      },
      {
        x: -0.92, z: 0.82, scale: 0.46, pose: "open", col: 0x123e96,
        rotY: 0.56, laurel: true, role: "bookReader", phase: 1.4
      },
      {
        x: 1.04, z: 0.43, scale: 0.45, pose: "open", col: 0xb45309,
        rotY: -0.50, laurel: false, role: "lecternReader", phase: 2.3
      }
    ];
    engine.anim27_figs = [];
    engine.anim27_evalHand = evalDavidHandLocal;

    cast27.forEach((actor) => {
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
      fig.position.set(actor.x, -0.9785, actor.z);
      fig.rotation.y = actor.rotY;

      let prop = null;
      let leafPivot = null;

      if (actor.role === "lupaSearcher") {
        // Lupa montada sobre `fig` y sincronizada cada cuadro con la palma derecha real del GLB
        const lupa = engine.createMagnifyingGlass(0.82);
        fig.add(lupa);
        prop = lupa;
      } else if (actor.role === "bookReader") {
        // Libro abierto sostenido entre ambas manos con hoja animada pasando página
        const handBook = buildAnimatedOpenBook(0.24, 0.032, 0.165, 0x7c2d12, 0xe2b84a);
        fig.add(handBook.book);
        prop = handBook.book;
        leafPivot = handBook.leafPivot;
      }

      g.add(fig);
      engine.anim27_figs.push({
        fig,
        role: actor.role,
        phase: actor.phase,
        scale: actor.scale,
        baseRotY: actor.rotY,
        prop,
        leafPivot
      });
    });

    g.add(group);
  },

  animate(engine, t) {
    if (engine.anim27_orbit) {
      engine.anim27_orbit.rotation.y = t * 0.35;
    }

    // Función de giro suave de página con pausa breve de lectura entre cada vuelta
    const pageTurnAngle = (timeVal, period, offset) => {
      const p = ((timeVal + offset) % period) / period; // 0..1
      let progress = 0;
      if (p < 0.36) {
        progress = 0; // Leyendo página derecha
      } else if (p < 0.68) {
        const u = (p - 0.36) / 0.32;
        progress = u * u * (3 - 2 * u); // Smoothstep giro derecha → izquierda
      } else if (p < 0.90) {
        progress = 1; // Leyendo página izquierda
      } else {
        const u = (p - 0.90) / 0.10;
        progress = 1 - (u * u * (3 - 2 * u)); // Regreso rápido suave para repetir
      }
      return 0.08 + progress * (Math.PI - 0.16);
    };

    if (engine.anim27_lecternLeaf) {
      engine.anim27_lecternLeaf.rotation.z = pageTurnAngle(t, 3.8, 0.8);
    }

    const evalHand = engine.anim27_evalHand;
    if (engine.anim27_figs && evalHand) {
      engine.anim27_figs.forEach((item) => {
        const { fig, role, phase, scale, prop, leafPivot } = item;
        const u = fig.userData?._animUniforms;

        // Estado articular de búsqueda por rol (brazos bajos y adelante, torso inclinado y cabeza activa)
        let poseState = {
          uBreath: Math.sin(t * 1.9 + phase) * 0.032,
          uTorsoYaw: 0,
          uTorsoPitch: 0,
          uTorsoRoll: 0,
          uHeadYaw: 0,
          uHeadPitch: 0,
          uLeftArmX: 0,
          uLeftArmZ: 0,
          uRightArmX: 0,
          uRightArmZ: 0
        };

        if (role === "lupaSearcher") {
          const scan = Math.sin(t * 1.35 + phase);
          const scanY = Math.sin(t * 2.15 + phase * 1.4);
          poseState.uTorsoYaw = scan * 0.24;
          poseState.uTorsoPitch = 0.14 + scanY * 0.05;
          poseState.uTorsoRoll = scan * 0.035;
          poseState.uHeadYaw = scan * 0.26;
          poseState.uHeadPitch = 0.05 + scanY * 0.14;
          // Brazo derecho adelante barriendo los lomos con la lupa; izquierdo acompaña buscando
          poseState.uRightArmX = 1.02 + scanY * 0.22;
          poseState.uRightArmZ = 0.18 + scan * 0.22;
          poseState.uLeftArmX = 0.96 - scanY * 0.14;
          poseState.uLeftArmZ = -0.32 - scan * 0.10;
        } else if (role === "bookReader") {
          const flipAngle = pageTurnAngle(t, 2.9, 0.0);
          const isFlipping = Math.sin(flipAngle); // Pico 1.0 justo a mitad del pase de página
          const readScan = Math.sin(t * 2.0 + phase);
          const lookUp = Math.max(0, Math.sin(t * 0.55 + 1.2) - 0.65) * 0.55; // Mira cada tanto los tomos

          poseState.uTorsoYaw = Math.sin(t * 0.72 + phase) * 0.11;
          poseState.uTorsoPitch = 0.16 - lookUp * 0.18;
          poseState.uTorsoRoll = readScan * 0.025;
          poseState.uHeadYaw = readScan * 0.18;
          poseState.uHeadPitch = 0.28 - lookUp * 0.36;
          // Ambas manos juntas adelante sosteniendo el libro abierto; la derecha sube al pasar página
          poseState.uLeftArmX = 1.18 + Math.sin(t * 1.5) * 0.03;
          poseState.uLeftArmZ = -0.42;
          poseState.uRightArmX = 1.18 - isFlipping * 0.20;
          poseState.uRightArmZ = 0.42 + isFlipping * 0.12;

          if (leafPivot) {
            leafPivot.rotation.z = flipAngle;
          }
        } else if (role === "lecternReader") {
          const lineScan = Math.sin(t * 1.75 + phase);
          const searchSway = Math.sin(t * 0.85 + phase);
          const turnPulse = Math.max(0, Math.sin(pageTurnAngle(t, 3.8, 0.8)));

          poseState.uTorsoYaw = searchSway * 0.12;
          poseState.uTorsoPitch = 0.26 + Math.sin(t * 1.2 + phase) * 0.04;
          poseState.uTorsoRoll = searchSway * 0.028;
          poseState.uHeadYaw = lineScan * 0.22;
          poseState.uHeadPitch = 0.30 + Math.sin(t * 1.45) * 0.06;
          // Brazos bajos y adelante siguiendo renglones del códice del atril
          poseState.uLeftArmX = 1.24 + Math.sin(t * 1.1) * 0.04;
          poseState.uLeftArmZ = -0.30;
          poseState.uRightArmX = 1.24 - turnPulse * 0.14 + Math.cos(t * 1.6) * 0.06;
          poseState.uRightArmZ = 0.30 + lineScan * 0.14;
        }

        // Cada bibliotecario de la filmina 18 conserva su propio estilo (detective curioso, lector sereno, metódico)
        const roleStyle = role === "lupaSearcher"
          ? "curious"
          : (role === "bookReader" ? "graceful" : "methodical");
        const actualPose = engine.applyDavidPose(fig, poseState, { style: roleStyle });

        if (role === "lupaSearcher" && prop) {
          const rPalm = evalHand("right", scale, actualPose);
          prop.position.copy(rPalm).add(new THREE.Vector3(0.0, -0.02, 0.01));
          prop.rotation.set(
            0.48 + Math.sin(t * 1.55 + phase * 1.4) * 0.12,
            actualPose.uTorsoYaw + 0.15,
            -0.18 + Math.sin(t * 1.1 + phase) * 0.18
          );
        } else if (role === "bookReader" && prop) {
          const lPalm = evalHand("left", scale, actualPose);
          const rPalm = evalHand("right", scale, actualPose);
          const mid = lPalm.clone().add(rPalm).multiplyScalar(0.5);
          prop.position.copy(mid).add(new THREE.Vector3(0, 0.012, 0.03));
          prop.rotation.set(0.46, actualPose.uTorsoYaw * 0.85, Math.sin(t * 1.2) * 0.03);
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
