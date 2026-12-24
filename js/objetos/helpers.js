/**
 * =============================================================================
 * OBJETOS 3D — HELPERS Y GENERADORES GEOMÉTRICOS (ESTILO OPCIÓN A • INDUSTRIAL)
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * Provee geometrías biseladas/suavizadas (sin aristas duras de años 90),
 * pedestales esculpidos por revolución (LatheGeometry 72 seg.), columnas con
 * éntasis clásico, diales suizos, placas grabadas con autoajuste y chasis
 * de bordes suaves para un acabado mate editorial profesional.
 */

(function () {
  const _roundedBoxCache = new Map();
  let _contactShadowTex = null;

  function getContactShadowTexture() {
    if (_contactShadowTex) return _contactShadowTex;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Sombra de oclusión ambiental radial suave (sin borde de disco duro ni efecto plataforma)
    const grad = ctx.createRadialGradient(256, 256, 8, 256, 256, 252);
    grad.addColorStop(0.00, "rgba(15, 23, 42, 0.28)");
    grad.addColorStop(0.32, "rgba(15, 23, 42, 0.18)");
    grad.addColorStop(0.56, "rgba(15, 23, 42, 0.08)");
    grad.addColorStop(0.76, "rgba(15, 23, 42, 0.025)");
    grad.addColorStop(0.90, "rgba(15, 23, 42, 0.006)");
    grad.addColorStop(1.00, "rgba(15, 23, 42, 0.0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    _contactShadowTex = new THREE.CanvasTexture(canvas);
    return _contactShadowTex;
  }

  /**
   * Genera una caja con todos sus cantos y esquinas suavizados/biselados en 3D
   * conservando exactamente la envolvente exterior (w, h, d) centrada en (0,0,0).
   */
  function buildRoundedBoxGeo(w, h, d, explicitRadius = null, smoothness = 3) {
    const minDim = Math.max(0.004, Math.min(w, h, d));
    const r = Math.max(
      0.0015,
      Math.min(explicitRadius !== null ? explicitRadius : minDim * 0.14, minDim * 0.28)
    );

    const key = `${w.toFixed(4)}_${h.toFixed(4)}_${d.toFixed(4)}_${r.toFixed(4)}_${smoothness}`;
    if (_roundedBoxCache.has(key)) {
      return _roundedBoxCache.get(key);
    }

    const iw = Math.max(0.001, w - 2 * r);
    const ih = Math.max(0.001, h - 2 * r);
    const id = Math.max(0.001, d - 2 * r);
    const rc = Math.max(0.0006, Math.min(iw, ih) * 0.14);

    const shape = new THREE.Shape();
    const x0 = -iw / 2;
    const y0 = -ih / 2;
    shape.moveTo(x0, y0 + rc);
    shape.lineTo(x0, y0 + ih - rc);
    shape.quadraticCurveTo(x0, y0 + ih, x0 + rc, y0 + ih);
    shape.lineTo(x0 + iw - rc, y0 + ih);
    shape.quadraticCurveTo(x0 + iw, y0 + ih, x0 + iw, y0 + ih - rc);
    shape.lineTo(x0 + iw, y0 + rc);
    shape.quadraticCurveTo(x0 + iw, y0, x0 + iw - rc, y0);
    shape.lineTo(x0 + rc, y0);
    shape.quadraticCurveTo(x0, y0, x0, y0 + rc);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: id,
      bevelEnabled: true,
      bevelSegments: smoothness,
      steps: 1,
      bevelSize: r,
      bevelThickness: r,
      curveSegments: 6
    });
    geo.center();
    geo.computeVertexNormals();
    geo.userData._isRefinedRoundedBox = true;

    _roundedBoxCache.set(key, geo);
    return geo;
  }

  window.Scene3DHelpers = {
    getRoundedBoxGeo(w, h, d, radius = null, smoothness = 3) {
      return buildRoundedBoxGeo(w, h, d, radius, smoothness);
    },

    /** Pedestal de estudio escultórico torneado por revolución (mantiene altura de apoyo exacta) */
    createMuseumPlinth(parent, radius = 1.45, height = 0.22, posY = -1.22) {
      const plinth = new THREE.Group();

      // Geometría exacta: inferior [-0.325*h, +0.28*h], etapa superior [+0.28*h, +0.825*h]
      const yBot = posY - height * 0.325;
      const yMid = posY + height * 0.28;
      const yTop = posY + height * 0.825;

      // 1. Zócalo inferior de basalto mate con chaflán base y entalladura de cuello
      const baseProfile = [
        new THREE.Vector2(0, yBot),
        new THREE.Vector2(radius * 1.07, yBot),
        new THREE.Vector2(radius * 1.11, yBot + height * 0.08),
        new THREE.Vector2(radius * 1.09, yMid - height * 0.07),
        new THREE.Vector2(radius * 1.04, yMid - height * 0.02),
        new THREE.Vector2(radius * 0.99, yMid),
        new THREE.Vector2(0, yMid)
      ];
      const baseMesh = new THREE.Mesh(
        new THREE.LatheGeometry(baseProfile, 72),
        this.graniteMat(0x1e293b, 0.56, 0.14)
      );
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      plinth.add(baseMesh);

      // 2. Meseta superior cerámica marfil mate con labio biselado continuo
      const topProfile = [
        new THREE.Vector2(0, yMid),
        new THREE.Vector2(radius * 1.00, yMid),
        new THREE.Vector2(radius * 1.035, yMid + height * 0.09),
        new THREE.Vector2(radius * 1.025, yTop - height * 0.10),
        new THREE.Vector2(radius * 0.985, yTop - height * 0.015),
        new THREE.Vector2(radius * 0.96, yTop),
        new THREE.Vector2(0, yTop)
      ];
      const topMesh = new THREE.Mesh(
        new THREE.LatheGeometry(topProfile, 72),
        this.marbleMat(0xf6f4ee, 0.60)
      );
      topMesh.castShadow = true;
      topMesh.receiveShadow = true;
      plinth.add(topMesh);

      // 3. Filete perimetral de latón champán embutido en la garganta
      const rimMesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.015, 0.013, 18, 72),
        this.brassMat(0xcfa346, 0.26, 0.9)
      );
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = yMid + 0.002;
      plinth.add(rimMesh);

      // 4. Halo suave de oclusión de contacto en el suelo de galería (difuminado radial)
      const shadowMesh = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 1.46, 64),
        new THREE.MeshBasicMaterial({
          map: getContactShadowTexture(),
          transparent: true,
          opacity: 0.48,
          depthWrite: false
        })
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = yBot - 0.003;
      plinth.add(shadowMesh);

      parent.add(plinth);
      return plinth;
    },

    /** Aro astronómico / armilar en latón satinado de alta resolución */
    createBrassArmillaryRing(radius, tube = 0.018, parent) {
      const geo = new THREE.TorusGeometry(radius, tube, 24, 96);
      const mesh = new THREE.Mesh(geo, this.brassMat());
      if (parent) {
        parent.add(mesh);
      }
      return mesh;
    },

    /**
     * Columna Arquitectónica con Éntasis Torneado y Ábaco Biselado
     */
    createClassicalColumn(height = 1.0, radius = 0.1, hexColor = 0xcfa346, isFluted = true) {
      const colGroup = new THREE.Group();

      // 1. Plinto ático biselado + moldura tórica satinada
      const plinthBox = new THREE.Mesh(
        buildRoundedBoxGeo(radius * 2.8, radius * 0.6, radius * 2.8, radius * 0.14, 3),
        this.graniteMat(0x1e293b)
      );
      plinthBox.position.y = -height / 2 + radius * 0.3;
      plinthBox.castShadow = true;
      plinthBox.receiveShadow = true;
      colGroup.add(plinthBox);

      const torusBase = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.18, radius * 0.20, 18, 48),
        this.brassMat(hexColor)
      );
      torusBase.rotation.x = Math.PI / 2;
      torusBase.position.y = -height / 2 + radius * 0.72;
      colGroup.add(torusBase);

      // 2. Fuste esculpido por LatheGeometry continuo entre base y collarín (cero huecos en cualquier proporción)
      const yShaftBot = -height / 2 + radius * 0.70;
      const yShaftTop = height / 2 - radius * 0.60;
      const shaftLen = Math.max(0.05, yShaftTop - yShaftBot);
      const shaftMidY = (yShaftBot + yShaftTop) * 0.5;
      const shaftPts = [
        new THREE.Vector2(0, yShaftBot),
        new THREE.Vector2(radius * 1.02, yShaftBot),
        new THREE.Vector2(radius * 0.99, yShaftBot + shaftLen * 0.25),
        new THREE.Vector2(radius * 0.96, shaftMidY),
        new THREE.Vector2(radius * 0.92, yShaftBot + shaftLen * 0.78),
        new THREE.Vector2(radius * 0.90, yShaftTop),
        new THREE.Vector2(0, yShaftTop)
      ];
      const shaft = new THREE.Mesh(
        new THREE.LatheGeometry(shaftPts, 48),
        this.marbleMat(0xf6f4ee)
      );
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      colGroup.add(shaft);

      if (isFluted) {
        const flutesCount = 12;
        for (let f = 0; f < flutesCount; f++) {
          const a = (f * 2 * Math.PI) / flutesCount;
          const fx = Math.cos(a) * (radius * 0.95);
          const fz = Math.sin(a) * (radius * 0.95);
          const fluteLine = new THREE.Mesh(
            new THREE.CylinderGeometry(0.0038, 0.0038, shaftLen * 0.95, 10),
            this.brassMat(hexColor)
          );
          fluteLine.position.set(fx, shaftMidY, fz);
          colGroup.add(fluteLine);
        }
      }

      // 3. Capitel moldeado + ábaco de bordes suaves
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.02, radius * 0.13, 18, 48),
        this.brassMat(hexColor)
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = height / 2 - radius * 0.62;
      colGroup.add(collar);

      const echPts = [
        new THREE.Vector2(radius * 0.92, 0),
        new THREE.Vector2(radius * 1.15, radius * 0.14),
        new THREE.Vector2(radius * 1.46, radius * 0.34),
        new THREE.Vector2(radius * 1.50, radius * 0.48),
        new THREE.Vector2(0, radius * 0.48)
      ];
      const capitalEchinus = new THREE.Mesh(
        new THREE.LatheGeometry(echPts, 48),
        this.brassMat(hexColor)
      );
      capitalEchinus.position.y = height / 2 - radius * 0.60;
      colGroup.add(capitalEchinus);

      const capitalAbacus = new THREE.Mesh(
        buildRoundedBoxGeo(radius * 3.0, radius * 0.44, radius * 3.0, radius * 0.12, 3),
        this.marbleMat(0xf6f4ee)
      );
      capitalAbacus.position.y = height / 2;
      capitalAbacus.castShadow = true;
      colGroup.add(capitalAbacus);

      return colGroup;
    },

    /**
     * Cartela Editorial Suiza de Alta Precisión en 3D
     */
    createLabelSprite(title, subtitle = "", color = "#0a2540", isMain = false, customScale = null, opts = {}) {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const retina = 2;

      const fontTitleSize = isMain ? 50 : 44;
      const fontSubSize = isMain ? 32 : 30;
      const titleLines = String(title || "").split("\n");
      const subLines = subtitle ? String(subtitle).split("\n") : [];

      const titleLineH = Math.round(fontTitleSize * 1.18);
      const subLineH = Math.round(fontSubSize * 1.22);

      ctx.font = `800 ${fontTitleSize}px 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
      const maxTitleW = Math.max(...titleLines.map((ln) => ctx.measureText(ln).width), 0);

      ctx.font = `700 ${fontSubSize}px 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
      const maxSubW = subLines.length ? Math.max(...subLines.map((ln) => ctx.measureText(ln).width), 0) : 0;

      const maxTextWidth = Math.max(maxTitleW, maxSubW);
      const pad = 6;
      const padX = 28;
      const padYTop = isMain ? 22 : 18;
      const padYBot = isMain ? 20 : 16;
      const gapDivider = subLines.length ? 22 : 0;

      const innerH = padYTop + titleLines.length * titleLineH + gapDivider + subLines.length * subLineH + padYBot;
      const logicalWidth = Math.max(isMain ? 480 : 320, Math.round(maxTextWidth + padX * 2 + pad * 2));
      const logicalHeight = Math.max(subLines.length ? (isMain ? 150 : 138) : (isMain ? 92 : 84), Math.round(innerH + pad * 2));

      canvas.width = logicalWidth * retina;
      canvas.height = logicalHeight * retina;
      ctx.scale(retina, retina);

      const w = logicalWidth - pad * 2;
      const h = logicalHeight - pad * 2;
      const r = 10;

      const accentColor = window.Scene3DMaterials?.harmonizeLabelColor
        ? window.Scene3DMaterials.harmonizeLabelColor(color)
        : color;

      ctx.shadowColor = "rgba(15, 23, 42, 0.14)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 4;

      ctx.fillStyle = opts?.bg || "#fdfcf9";

      ctx.beginPath();
      ctx.moveTo(pad + r, pad);
      ctx.lineTo(pad + w - r, pad);
      ctx.quadraticCurveTo(pad + w, pad, pad + w, pad + r);
      ctx.lineTo(pad + w, pad + h - r);
      ctx.quadraticCurveTo(pad + w, pad + h, pad + w - r, pad + h);
      ctx.lineTo(pad + r, pad + h);
      ctx.quadraticCurveTo(pad, pad + h, pad, pad + h - r);
      ctx.lineTo(pad, pad + r);
      ctx.quadraticCurveTo(pad, pad, pad + r, pad);
      ctx.closePath();
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.strokeStyle = opts?.borderColor || (isMain ? "rgba(180, 131, 36, 0.72)" : "rgba(30, 41, 59, 0.22)");
      ctx.lineWidth = isMain ? 2.5 : 2;
      ctx.stroke();

      // Filete superior institucional en principales y acento cromático sutil en secundarias
      ctx.save();
      ctx.clip();
      if (isMain) {
        ctx.fillStyle = "#0f2d59";
        ctx.fillRect(pad, pad, w, 6);
        ctx.fillStyle = "#d4af37";
        ctx.fillRect(pad, pad + 6, w, 2);
      } else {
        ctx.fillStyle = accentColor;
        ctx.fillRect(pad, pad, w, 5);
      }
      ctx.restore();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const contentBlockH = titleLines.length * titleLineH + gapDivider + subLines.length * subLineH;
      let cursorY = pad + (h - contentBlockH) / 2 + titleLineH / 2 + 2;

      ctx.font = `800 ${fontTitleSize}px 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
      ctx.fillStyle = accentColor;
      titleLines.forEach((ln, i) => {
        ctx.fillText(ln, logicalWidth / 2, cursorY + i * titleLineH);
      });

      if (subLines.length) {
        const lineY = cursorY + (titleLines.length - 1) * titleLineH + titleLineH / 2 + gapDivider / 2;
        ctx.strokeStyle = "rgba(180, 131, 36, 0.34)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(pad + 24, lineY);
        ctx.lineTo(pad + w - 24, lineY);
        ctx.stroke();

        const subStartY = lineY + gapDivider / 2 + subLineH / 2;
        ctx.font = `700 ${fontSubSize}px 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
        ctx.fillStyle = opts?.subColor || "#1e293b";
        subLines.forEach((ln, i) => {
          ctx.fillText(ln, logicalWidth / 2, subStartY + i * subLineH);
        });
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = 8;

      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        toneMapped: false,
        depthTest: false,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.renderOrder = opts?.renderOrder || (isMain ? 150 : 120);

      const aspect = logicalWidth / logicalHeight;
      if (customScale) {
        sprite.scale.set(customScale.x, customScale.x / aspect, 1);
      } else {
        const targetWidth = isMain ? 1.52 : 1.15;
        sprite.scale.set(targetWidth, targetWidth / aspect, 1);
      }

      return sprite;
    },

    /** Atril de Museo con base biselada para Cartelas 3D */
    createMuseumPlaqueStand(title, subtitle = "", color = "#0f2d59", standHeight = 0.35, customScale = null) {
      const standGroup = new THREE.Group();

      const baseMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.095, 0.028, 48),
        this.brassMat(0xcfa346)
      );
      baseMesh.position.y = 0.014;
      standGroup.add(baseMesh);

      const rodMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.014, standHeight, 24),
        this.brassMat(0xcfa346)
      );
      rodMesh.position.y = standHeight / 2;
      standGroup.add(rodMesh);

      const jointMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 24, 24),
        this.brassMat(0xdfba52)
      );
      jointMesh.position.y = standHeight;
      standGroup.add(jointMesh);

      const plaqueSprite = this.createLabelSprite(title, subtitle, color, false, customScale, { depthTest: false, renderOrder: 130 });
      plaqueSprite.position.y = standHeight + 0.16;
      standGroup.add(plaqueSprite);

      return standGroup;
    },

    /** Dial Graduado Torneado de Precisión (Diseño Industrial Suizo) */
    createGraduatedDial(radius = 0.22, opts = {}) {
      const dialGroup = new THREE.Group();
      const isDark = opts.theme !== "light";

      const bezelPts = [
        new THREE.Vector2(0, -0.018),
        new THREE.Vector2(radius * 1.12, -0.018),
        new THREE.Vector2(radius * 1.135, -0.008),
        new THREE.Vector2(radius * 1.09, 0.014),
        new THREE.Vector2(radius * 1.03, 0.018),
        new THREE.Vector2(0, 0.018)
      ];
      const bezel = new THREE.Mesh(
        new THREE.LatheGeometry(bezelPts, 64),
        this.brassMat(opts.brassColor || 0xcfa346, 0.26, 0.90)
      );
      bezel.castShadow = true;
      dialGroup.add(bezel);

      const rimTorus = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.045, 0.010, 18, 64),
        this.goldMat(0xdfba52)
      );
      rimTorus.rotation.x = Math.PI / 2;
      rimTorus.position.y = 0.016;
      dialGroup.add(rimTorus);

      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = isDark ? "#0f172a" : "#faf8f4";
      ctx.beginPath();
      ctx.arc(256, 256, 250, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isDark ? "rgba(212, 175, 55, 0.45)" : "rgba(180, 131, 36, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(256, 256, 235, 0, Math.PI * 2);
      ctx.arc(256, 256, 195, 0, Math.PI * 2);
      ctx.stroke();

      const totalTicks = opts.divisions || 60;
      for (let i = 0; i < totalTicks; i++) {
        const angle = (i * 2 * Math.PI) / totalTicks - Math.PI / 2;
        const isMajor = i % 5 === 0;
        const isCard = i % 15 === 0;
        const len = isCard ? 28 : (isMajor ? 18 : 10);
        const rOuter = 233;
        const rInner = rOuter - len;

        ctx.strokeStyle = isCard ? "#e2bc56" : (isMajor ? (isDark ? "#e2e8f0" : "#0f2d59") : (isDark ? "#64748b" : "#94a3b8"));
        ctx.lineWidth = isCard ? 3 : (isMajor ? 2 : 1.2);

        ctx.beginPath();
        ctx.moveTo(256 + Math.cos(angle) * rOuter, 256 + Math.sin(angle) * rOuter);
        ctx.lineTo(256 + Math.cos(angle) * rInner, 256 + Math.sin(angle) * rInner);
        ctx.stroke();

        if (isMajor && (opts.showNumbers !== false)) {
          const val = opts.isPercentage ? `${Math.round((i / totalTicks) * 100)}` : `${Math.round((i * 360) / totalTicks)}°`;
          const rText = 175;
          const tx = 256 + Math.cos(angle) * rText;
          const ty = 256 + Math.sin(angle) * rText;
          ctx.fillStyle = isCard ? "#e2bc56" : (isDark ? "#94a3b8" : "#475569");
          ctx.font = "bold 18px 'Inter', sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(val, tx, ty);
        }
      }

      if (opts.title) {
        ctx.fillStyle = isDark ? "#f0cf70" : "#0f2d59";
        ctx.font = "bold 22px 'Cinzel', serif, Georgia";
        ctx.textAlign = "center";
        ctx.fillText(opts.title, 256, 310);
        if (opts.sub) {
          ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
          ctx.font = "14px 'Inter', sans-serif";
          ctx.fillText(opts.sub, 256, 335);
        }
      }

      const faceTex = new THREE.CanvasTexture(canvas);
      faceTex.anisotropy = 16;
      faceTex.generateMipmaps = true;
      faceTex.minFilter = THREE.LinearMipmapLinearFilter;
      const faceMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.98, radius * 0.98, 0.005, 64),
        new THREE.MeshBasicMaterial({
          map: faceTex,
          toneMapped: false
        })
      );
      faceMesh.position.y = 0.019;
      dialGroup.add(faceMesh);

      const needlePivot = new THREE.Group();
      needlePivot.position.y = 0.024;

      const needleBlade = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 0.042, radius * 0.80, 12),
        this.goldMat(0xe0ba56)
      );
      needleBlade.rotation.x = Math.PI / 2;
      needleBlade.position.z = radius * 0.36;
      needlePivot.add(needleBlade);

      const needleTail = new THREE.Mesh(
        buildRoundedBoxGeo(radius * 0.055, 0.006, radius * 0.20, 0.002, 2),
        this.brassMat(0xcfa346)
      );
      needleTail.position.z = -radius * 0.11;
      needlePivot.add(needleTail);

      const needleCap = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.115, radius * 0.135, 0.015, 32),
        this.goldMat(0xe0ba56)
      );
      needlePivot.add(needleCap);

      dialGroup.add(needlePivot);
      dialGroup.needle = needlePivot;

      return dialGroup;
    },

    /** Placa Técnica Biselada con Autoajuste Tipográfico y Remaches Discretos */
    createEngravedPlaque(w = 0.85, h = 0.45, title = "", subtitle = "", details = [], opts = {}) {
      const plaqueGroup = new THREE.Group();

      // 1. Bastidor metálico biselado de bordes redondeados
      const basePlate = new THREE.Mesh(
        buildRoundedBoxGeo(w, h, 0.026, Math.min(w, h) * 0.035, 3),
        this.brassMat(opts.brassColor || 0xcfa346, 0.28, 0.88)
      );
      basePlate.castShadow = true;
      basePlate.receiveShadow = true;
      plaqueGroup.add(basePlate);

      // 2. Carátula mate con tipografía autoajustada y márgenes internos proporcionales
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = Math.max(160, Math.round(1280 * (h / w)));
      const ctx = canvas.getContext("2d");

      const isDark = opts.theme !== "light";
      ctx.fillStyle = isDark ? "#0d2346" : "#faf8f4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const padOuter = Math.max(12, Math.round(Math.min(20, canvas.height * 0.06)));
      const padInner = padOuter + Math.max(7, Math.round(Math.min(11, canvas.height * 0.036)));

      ctx.strokeStyle = "#e0ba56";
      ctx.lineWidth = 4;
      ctx.strokeRect(padOuter, padOuter, canvas.width - padOuter * 2, canvas.height - padOuter * 2);
      ctx.strokeStyle = "rgba(224, 186, 86, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(padInner, padInner, canvas.width - padInner * 2, canvas.height - padInner * 2);

      const maxSafeWidth = canvas.width - 78;
      const drawFittedLine = (text, startPx, minPx, weight, family, color, yPos) => {
        let size = Math.max(minPx, Math.round(startPx));
        ctx.font = `${weight} ${size}px ${family}`;
        while (size > minPx && ctx.measureText(text).width > maxSafeWidth) {
          size -= 2;
          ctx.font = `${weight} ${size}px ${family}`;
        }
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, canvas.width / 2, yPos);
      };

      const hasDetails = details && details.length > 0;
      const titleY = hasDetails ? canvas.height * 0.27 : (subtitle ? canvas.height * 0.37 : canvas.height * 0.50);
      drawFittedLine(
        title,
        canvas.height * (hasDetails ? 0.22 : 0.27),
        28,
        "800",
        "'Cinzel', serif, Georgia",
        isDark ? "#ffe07d" : "#0a2540",
        titleY
      );

      if (subtitle) {
        drawFittedLine(
          subtitle,
          canvas.height * (hasDetails ? 0.145 : 0.18),
          22,
          "700",
          "'Inter', sans-serif",
          isDark ? "#ffffff" : "#1e293b",
          hasDetails ? canvas.height * 0.52 : canvas.height * 0.67
        );
      }

      if (hasDetails) {
        ctx.strokeStyle = "rgba(224, 186, 86, 0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(canvas.width * 0.10, canvas.height * 0.655);
        ctx.lineTo(canvas.width * 0.90, canvas.height * 0.655);
        ctx.stroke();

        const detailText = details.join("  •  ");
        drawFittedLine(
          detailText,
          canvas.height * 0.125,
          19,
          "700",
          "'Inter', sans-serif",
          isDark ? "#e2e8f0" : "#334155",
          canvas.height * 0.80
        );
      }

      const plaqueTex = new THREE.CanvasTexture(canvas);
      plaqueTex.wrapS = THREE.ClampToEdgeWrapping;
      plaqueTex.wrapT = THREE.ClampToEdgeWrapping;
      plaqueTex.generateMipmaps = true;
      plaqueTex.minFilter = THREE.LinearMipmapLinearFilter;
      plaqueTex.magFilter = THREE.LinearFilter;
      plaqueTex.anisotropy = 16;

      const faceMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.92, h * 0.90),
        new THREE.MeshBasicMaterial({
          map: plaqueTex,
          toneMapped: false
        })
      );
      faceMesh.position.z = 0.0145;
      plaqueGroup.add(faceMesh);

      // 3. Cuatro remaches satinados sobrios en esquinas del marco exterior
      const sx = w * 0.468;
      const sy = h * 0.425;
      [[-sx, -sy], [sx, -sy], [-sx, sy], [sx, sy]].forEach(([cx, cy]) => {
        const rivet = new THREE.Mesh(
          new THREE.SphereGeometry(0.007, 16, 12),
          this.goldMat(0xdfba52)
        );
        rivet.scale.set(1, 1, 0.45);
        rivet.position.set(cx, cy, 0.016);
        plaqueGroup.add(rivet);
      });

      return plaqueGroup;
    },

    /**
     * Instala una placa museográfica frontal sobre un zócalo/atril bajo de granito y latón,
     * garantizando que su borde inferior nunca quede enterrado debajo de floorY.
     */
    createMountedPlaque(w = 1.08, h = 0.27, title = "", subtitle = "", details = [], opts = {}) {
      const mount = new THREE.Group();
      const tilt = opts.tilt !== undefined ? opts.tilt : -0.25;
      const floorY = opts.floorY !== undefined ? opts.floorY : -1.0385;
      const clearance = opts.clearance !== undefined ? opts.clearance : 0.024;

      const plaque = this.createEngravedPlaque(w, h, title, subtitle, details, opts);
      const bottomOffset = (h * 0.5) * Math.cos(tilt) + 0.014 * Math.abs(Math.sin(tilt));
      plaque.position.set(0, floorY + clearance + bottomOffset, 0);
      plaque.rotation.x = tilt;
      mount.add(plaque);

      const railH = Math.max(0.020, clearance + 0.008);
      const rail = new THREE.Mesh(
        buildRoundedBoxGeo(w * 0.72, railH, 0.095, 0.006, 2),
        this.graniteMat(0x1e293b, 0.45, 0.25)
      );
      rail.position.set(0, floorY + railH * 0.5, -0.02);
      rail.castShadow = true;
      rail.receiveShadow = true;
      mount.add(rail);

      [-w * 0.28, w * 0.28].forEach((fx) => {
        const foot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.018, clearance + 0.032, 16),
          this.brassMat(0xcfa346)
        );
        foot.position.set(fx, floorY + (clearance + 0.032) * 0.5, -0.025);
        mount.add(foot);
      });

      return mount;
    },

    /** Chasis Editorial Biselado con Moldura Continua (sin esquinas duras) */
    createMachinedChassis(w = 1.0, h = 0.14, d = 0.8, opts = {}) {
      const chassis = new THREE.Group();

      const chassisHex = window.Scene3DMaterials?.harmonizeChassisHex
        ? window.Scene3DMaterials.harmonizeChassisHex(opts.color || 0x1e293b)
        : (opts.color || 0x1e293b);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: chassisHex,
        roughness: 0.52,
        metalness: 0.14,
        envMapIntensity: 0.75
      });

      const body = new THREE.Mesh(
        buildRoundedBoxGeo(w, h, d, Math.min(w, h, d) * 0.12, 3),
        bodyMat
      );
      body.castShadow = true;
      body.receiveShadow = true;
      chassis.add(body);

      // Cantoneras suaves y moldura continua de latón champán
      const cx = w / 2 - 0.042;
      const cy = h / 2 - 0.022;
      const cz = d / 2 - 0.042;

      const cornerGeo = buildRoundedBoxGeo(0.082, 0.042, 0.082, 0.010, 3);
      const brassTrimMat = this.brassMat(0xcfa346);
      [
        [-cx, -cy, -cz], [cx, -cy, -cz], [-cx, -cy, cz], [cx, -cy, cz],
        [-cx, cy, -cz], [cx, cy, -cz], [-cx, cy, cz], [cx, cy, cz]
      ].forEach(([x, y, z]) => {
        const corner = new THREE.Mesh(cornerGeo, brassTrimMat);
        corner.position.set(x, y, z);
        chassis.add(corner);
      });

      const trim = new THREE.Mesh(
        buildRoundedBoxGeo(w * 1.008, 0.016, d * 1.008, 0.005, 2),
        brassTrimMat
      );
      trim.position.y = h / 2 + 0.004;
      chassis.add(trim);

      return chassis;
    },

    /** Sello Institucional UNCo en Relieve con Esmalte Azul Marino y Filigrana Dorada */
    createAcademicSeal(radius = 0.14, opts = {}) {
      const sealGroup = new THREE.Group();

      const sealPts = [
        new THREE.Vector2(0, -0.012),
        new THREE.Vector2(radius * 0.96, -0.012),
        new THREE.Vector2(radius, -0.004),
        new THREE.Vector2(radius, 0.006),
        new THREE.Vector2(radius * 0.95, 0.012),
        new THREE.Vector2(0, 0.012)
      ];
      const base = new THREE.Mesh(
        new THREE.LatheGeometry(sealPts, 64),
        this.brassMat(opts.brassColor || 0xcfa346)
      );
      sealGroup.add(base);

      // Anillo exterior de laurel dorado en ambas caras para evitar reversos lisos
      const wreathGeo = new THREE.TorusGeometry(radius * 0.90, radius * 0.082, 18, 64);
      const wreathMat = this.goldMat(0xe2b84a);
      [0.011, -0.011].forEach((wy) => {
        const wreath = new THREE.Mesh(wreathGeo, wreathMat);
        wreath.rotation.x = Math.PI / 2;
        wreath.position.y = wy;
        sealGroup.add(wreath);
      });

      // Textura esmaltada compartida en azul UNCo (#0d2346) con sol radiante y monograma
      if (!window._uncoSealFaceTex) {
        const s = 512;
        const c = document.createElement("canvas");
        c.width = s;
        c.height = s;
        const ctx = c.getContext("2d");
        const cx = s / 2;
        const cy = s / 2;

        const bgGrad = ctx.createRadialGradient(cx, cy - 30, 12, cx, cy, s * 0.5);
        bgGrad.addColorStop(0, "#1d4580");
        bgGrad.addColorStop(0.62, "#0d2346");
        bgGrad.addColorStop(1, "#081730");
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.495, 0, Math.PI * 2);
        ctx.fill();

        // Doble filete dorado perimetral
        ctx.strokeStyle = "#e6bf5a";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.445, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(230, 191, 90, 0.72)";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.395, 0, Math.PI * 2);
        ctx.stroke();

        // Rayos radiales finos de brújula / sol patagónico
        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 24; i++) {
          ctx.rotate((Math.PI * 2) / 24);
          ctx.strokeStyle = i % 2 === 0 ? "rgba(240, 207, 112, 0.85)" : "rgba(240, 207, 112, 0.35)";
          ctx.lineWidth = i % 2 === 0 ? 5 : 2.5;
          ctx.beginPath();
          ctx.moveTo(0, -(i % 2 === 0 ? 112 : 128));
          ctx.lineTo(0, -(i % 2 === 0 ? 182 : 168));
          ctx.stroke();
        }
        ctx.restore();

        // Medallón interior oscuro con iniciales institucionales
        ctx.fillStyle = "#0b1f3d";
        ctx.beginPath();
        ctx.arc(cx, cy, 108, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e6bf5a";
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = "#f4d172";
        ctx.font = "800 56px 'Cinzel', Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("UNCo", cx, cy - 10);

        ctx.fillStyle = "rgba(244, 209, 114, 0.86)";
        ctx.font = "700 22px 'Inter', sans-serif";
        ctx.fillText("CURZAS", cx, cy + 40);

        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 8;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        window._uncoSealFaceTex = tex;
      }

      const faceMat = new THREE.MeshBasicMaterial({
        map: window._uncoSealFaceTex,
        toneMapped: false
      });
      const faceGeo = new THREE.CircleGeometry(radius * 0.84, 48);

      const frontFace = new THREE.Mesh(faceGeo, faceMat);
      frontFace.rotation.x = -Math.PI / 2;
      frontFace.position.y = 0.0135;
      sealGroup.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, faceMat);
      backFace.rotation.x = Math.PI / 2;
      backFace.position.y = -0.0135;
      sealGroup.add(backFace);

      return sealGroup;
    },

    /**
     * Caché compartida de geometrías de los Davids (`_sharedGeo = true`) para evitar duplicar
     * ~25 mallas por figura en memoria GPU y construir escenas complejas casi al instante.
     */
    getDavidGeoCache() {
      if (window._davidGeoCache) return window._davidGeoCache;

      const markShared = (geo) => {
        if (geo && geo.userData) geo.userData._sharedGeo = true;
        return geo;
      };

      const makeLimbGeo = (rBot, rMid, rTop, len) => {
        const pts = [
          new THREE.Vector2(0, 0),
          new THREE.Vector2(rBot, 0),
          new THREE.Vector2(rBot * 1.15, len * 0.18),
          new THREE.Vector2(rMid, len * 0.56),
          new THREE.Vector2(rTop * 0.96, len * 0.86),
          new THREE.Vector2(rTop, len),
          new THREE.Vector2(0, len)
        ];
        return markShared(new THREE.LatheGeometry(pts, 16));
      };

      const skirtProfile = [
        new THREE.Vector2(0, 0.30),
        new THREE.Vector2(0.23, 0.30),
        new THREE.Vector2(0.21, 0.39),
        new THREE.Vector2(0.185, 0.51),
        new THREE.Vector2(0.16, 0.62),
        new THREE.Vector2(0.145, 0.66),
        new THREE.Vector2(0, 0.66)
      ];

      const folds = [];
      for (let i = 0; i < 5; i++) {
        const a = -0.8 + i * 0.40;
        const foldCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.sin(a) * 0.165, 0.64, Math.cos(a) * 0.135),
          new THREE.Vector3(Math.sin(a) * 0.20, 0.48, Math.cos(a) * 0.155),
          new THREE.Vector3(Math.sin(a) * 0.23, 0.31, Math.cos(a) * 0.175)
        ]);
        folds.push(markShared(new THREE.TubeGeometry(foldCurve, 10, 0.016, 8, false)));
      }

      const torsoProfile = [
        new THREE.Vector2(0, 0.0),
        new THREE.Vector2(0.15, 0.0),
        new THREE.Vector2(0.142, 0.09),
        new THREE.Vector2(0.165, 0.21),
        new THREE.Vector2(0.185, 0.33),
        new THREE.Vector2(0.17, 0.40),
        new THREE.Vector2(0.10, 0.43),
        new THREE.Vector2(0.06, 0.45),
        new THREE.Vector2(0, 0.45)
      ];

      const sashCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.19, 0.39, -0.04),
        new THREE.Vector3(0.17, 0.33, 0.11),
        new THREE.Vector3(0.02, 0.17, 0.145),
        new THREE.Vector3(-0.17, 0.03, 0.09)
      ]);

      const noseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.022, 0.084),
        new THREE.Vector3(0, -0.014, 0.102)
      ]);

      const poseDefs = {
        burdened: {
          l: [[-0.21, 0.36, 0], [-0.30, 0.44, 0.10], [-0.26, 0.62, 0.08]],
          r: [[0.21, 0.36, 0], [0.30, 0.44, 0.10], [0.26, 0.62, 0.08]]
        },
        raisingOrb: {
          l: [[-0.21, 0.36, 0], [-0.28, 0.22, 0.12], [-0.10, 0.24, 0.19]],
          r: [[0.21, 0.36, 0], [0.32, 0.52, 0.08], [0.24, 0.76, 0.10]]
        },
        teaching: {
          l: [[-0.21, 0.36, 0], [-0.32, 0.28, 0.12], [-0.40, 0.34, 0.24]],
          r: [[0.21, 0.36, 0], [0.34, 0.40, 0.12], [0.44, 0.48, 0.22]]
        },
        reaching: {
          l: [[-0.21, 0.36, 0], [-0.26, 0.20, 0.06], [-0.22, 0.08, 0.10]],
          r: [[0.21, 0.36, 0], [0.22, 0.34, 0.20], [0.12, 0.38, 0.38]]
        },
        waving: {
          l: [[-0.21, 0.36, 0], [-0.30, 0.24, 0.08], [-0.32, 0.14, 0.14]],
          r: [[0.21, 0.36, 0], [0.35, 0.54, 0.08], [0.30, 0.78, 0.12]]
        },
        inspecting: {
          l: [[-0.21, 0.36, 0], [-0.26, 0.22, 0.14], [-0.14, 0.18, 0.28]],
          r: [[0.21, 0.36, 0], [0.28, 0.28, 0.18], [0.16, 0.26, 0.34]]
        },
        dialogue: {
          l: [[-0.21, 0.36, 0], [-0.29, 0.24, 0.10], [-0.22, 0.22, 0.22]],
          r: [[0.21, 0.36, 0], [0.29, 0.26, 0.12], [0.24, 0.30, 0.26]]
        },
        open: {
          l: [[-0.21, 0.36, 0], [-0.34, 0.32, 0.10], [-0.42, 0.38, 0.18]],
          r: [[0.21, 0.36, 0], [0.34, 0.32, 0.10], [0.42, 0.38, 0.18]]
        },
        lifting: {
          l: [[-0.21, 0.36, 0], [-0.27, 0.49, 0.18], [-0.14, 0.72, 0.25]],
          r: [[0.21, 0.36, 0], [0.27, 0.49, 0.18], [0.14, 0.72, 0.25]]
        }
      };

      const arms = {};
      Object.entries(poseDefs).forEach(([poseName, spec]) => {
        const buildArmGeo = (origin, pts) => {
          const localPts = pts.map(
            (p) => new THREE.Vector3(p[0] - origin[0], p[1] - origin[1], p[2] - origin[2])
          );
          const curve = new THREE.CatmullRomCurve3(localPts);
          return {
            geo: markShared(new THREE.TubeGeometry(curve, 14, 0.036, 10, false)),
            end: localPts[localPts.length - 1]
          };
        };
        arms[poseName] = {
          leftArm: buildArmGeo([-0.21, 0.36, 0], spec.l),
          rightArm: buildArmGeo([0.21, 0.36, 0], spec.r)
        };
      });

      window._davidGeoCache = {
        sole: markShared(new THREE.SphereGeometry(0.050, 12, 8)),
        strap: markShared(new THREE.TorusGeometry(0.036, 0.006, 8, 16)),
        rightLeg: makeLimbGeo(0.035, 0.054, 0.052, 0.34),
        leftLeg: makeLimbGeo(0.034, 0.052, 0.050, 0.34),
        tunicSkirt: markShared(new THREE.LatheGeometry(skirtProfile, 24)),
        folds,
        waistBelt: markShared(new THREE.TorusGeometry(0.162, 0.012, 10, 28)),
        torso: markShared(new THREE.LatheGeometry(torsoProfile, 24)),
        shoulder: markShared(new THREE.SphereGeometry(0.068, 12, 12)),
        sash: markShared(new THREE.TubeGeometry(sashCurve, 16, 0.033, 10, false)),
        fibula: markShared(new THREE.CylinderGeometry(0.028, 0.028, 0.015, 14)),
        neck: makeLimbGeo(0.064, 0.054, 0.052, 0.11),
        cranium: markShared(new THREE.SphereGeometry(0.088, 18, 16)),
        nose: markShared(new THREE.TubeGeometry(noseCurve, 6, 0.010, 6, false)),
        chin: markShared(new THREE.SphereGeometry(0.032, 10, 10)),
        curl: markShared(new THREE.SphereGeometry(0.032, 8, 8)),
        laurel: markShared(new THREE.TorusGeometry(0.091, 0.011, 8, 24)),
        hand: markShared(new THREE.SphereGeometry(0.038, 10, 10)),
        arms
      };
      return window._davidGeoCache;
    },

    /**
     * Figura Humana Clásica Esculpida en Mármol ("Estilo David" / Escultura Académica)
     * Enraizada en y = 0, altura total ~1.34 * scale.
     * Soporta poses expresivas: 'teaching' | 'burdened' | 'open' | 'raisingOrb' | 'dialogue' | 'reaching'
     */
    createClassicalFigure(opts = {}) {
      // Todos los Davids usan ahora la escultura real `hy3d-model.glb` con rig GPU y respaldo procedural
      if (opts.useRealGLB !== false && !opts._isFallback) {
        return this.createRealDavidFigure({
          height: (opts.scale !== undefined ? opts.scale : 1.0) * 1.38,
          togaColor: opts.togaColor !== undefined ? opts.togaColor : 0x163868,
          beltColor: opts.beltColor !== undefined ? opts.beltColor : 0xdcb54b,
          marbleColor: opts.marbleColor !== undefined ? opts.marbleColor : 0xf7f4ed,
          fallbackPose: opts.pose || "open",
          fallbackScale: opts.scale !== undefined ? opts.scale : 1.0,
          laurel: Boolean(opts.laurel),
          torsoLeanX: opts.torsoLeanX || 0,
          headRotY: opts.headRotY || 0
        });
      }

      const fig = new THREE.Group();
      const geo = this.getDavidGeoCache();
      const scale = opts.scale !== undefined ? opts.scale : 1.0;
      const pose = opts.pose || "open";
      const ivoryMat = this.marbleMat(opts.marbleColor || 0xf8f6f0, 0.42);
      const warmMarbleMat = this.marbleMat(0xebe5d8, 0.48);
      const goldMat = this.goldMat(0xe0ba56);
      const togaMat = new THREE.MeshStandardMaterial({
        color: window.Scene3DMaterials?.harmonizeTogaHex
          ? window.Scene3DMaterials.harmonizeTogaHex(opts.togaColor !== undefined ? opts.togaColor : 0x163868)
          : (opts.togaColor !== undefined ? opts.togaColor : 0x163868),
        roughness: 0.48,
        metalness: 0.04,
        envMapIntensity: 0.62
      });

      const buildFoot = (px, pz, yaw) => {
        const f = new THREE.Group();
        const sole = new THREE.Mesh(geo.sole, ivoryMat);
        sole.scale.set(0.76, 0.36, 1.62);
        sole.position.y = 0.018;
        f.add(sole);
        const strap = new THREE.Mesh(geo.strap, goldMat);
        strap.rotation.x = Math.PI / 2.4;
        strap.position.set(0, 0.032, 0.014);
        f.add(strap);
        f.position.set(px, 0, pz);
        f.rotation.y = yaw;
        return f;
      };

      fig.add(buildFoot(0.10, 0.03, 0.10));
      fig.add(buildFoot(-0.13, -0.02, -0.20));

      const rightLeg = new THREE.Mesh(geo.rightLeg, ivoryMat);
      rightLeg.castShadow = true;
      rightLeg.receiveShadow = true;
      rightLeg.position.set(0.10, 0.02, 0.02);
      fig.add(rightLeg);

      const leftLeg = new THREE.Mesh(geo.leftLeg, ivoryMat);
      leftLeg.castShadow = true;
      leftLeg.receiveShadow = true;
      leftLeg.position.set(-0.13, 0.02, -0.01);
      leftLeg.rotation.z = -0.06;
      leftLeg.rotation.x = 0.07;
      fig.add(leftLeg);

      // Túnica inferior drapeada
      const tunicSkirt = new THREE.Mesh(geo.tunicSkirt, togaMat);
      tunicSkirt.scale.set(1.10, 1, 0.85);
      tunicSkirt.castShadow = true;
      fig.add(tunicSkirt);

      for (let i = 0; i < geo.folds.length; i++) {
        fig.add(new THREE.Mesh(geo.folds[i], togaMat));
      }

      const waistBelt = new THREE.Mesh(geo.waistBelt, goldMat);
      waistBelt.rotation.x = Math.PI / 2;
      waistBelt.scale.set(1.10, 0.84, 1);
      waistBelt.position.y = 0.65;
      fig.add(waistBelt);

      // Grupo superior articulado desde la cintura (permite inclinación expresiva en 'burdened')
      const upperBody = new THREE.Group();
      upperBody.position.set(0, 0.63, 0);
      if (pose === "burdened") {
        upperBody.rotation.x = 0.32;
      } else if (opts.torsoLeanX) {
        upperBody.rotation.x = opts.torsoLeanX;
      }

      const torsoMesh = new THREE.Mesh(geo.torso, ivoryMat);
      torsoMesh.scale.set(1.20, 1.0, 0.72);
      torsoMesh.castShadow = true;
      upperBody.add(torsoMesh);

      const shoulderL = new THREE.Mesh(geo.shoulder, ivoryMat);
      shoulderL.position.set(-0.21, 0.36, 0);
      upperBody.add(shoulderL);

      const shoulderR = new THREE.Mesh(geo.shoulder, ivoryMat);
      shoulderR.position.set(0.21, 0.36, 0);
      upperBody.add(shoulderR);

      // Banda académica cruzada con fíbula dorada
      upperBody.add(new THREE.Mesh(geo.sash, togaMat));

      const fibula = new THREE.Mesh(geo.fibula, goldMat);
      fibula.rotation.x = Math.PI / 2.2;
      fibula.position.set(0.16, 0.35, 0.11);
      upperBody.add(fibula);

      // Cuello y Cabeza Clásica estilo David
      const neck = new THREE.Mesh(geo.neck, ivoryMat);
      neck.position.set(0, 0.43, 0.01);
      upperBody.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.58, 0.02);
      if (pose === "burdened") {
        headGroup.rotation.x = 0.24;
      } else if (pose === "raisingOrb") {
        headGroup.rotation.x = -0.16;
      } else if (opts.headRotY) {
        headGroup.rotation.y = opts.headRotY;
      }

      const cranium = new THREE.Mesh(geo.cranium, ivoryMat);
      cranium.scale.set(0.90, 1.12, 1.0);
      headGroup.add(cranium);

      headGroup.add(new THREE.Mesh(geo.nose, ivoryMat));

      const chin = new THREE.Mesh(geo.chin, ivoryMat);
      chin.scale.set(0.88, 0.95, 0.92);
      chin.position.set(0, -0.068, 0.052);
      headGroup.add(chin);

      // Rulos clásicos de mármol estilo David
      [
        [-0.065, 0.058, -0.025], [0.065, 0.058, -0.025], [-0.075, 0.018, -0.045],
        [0.075, 0.018, -0.045], [0, 0.068, -0.055], [-0.048, -0.02, -0.065],
        [0.048, -0.02, -0.065], [0, 0.086, -0.008], [-0.038, 0.076, 0.025], [0.038, 0.076, 0.025]
      ].forEach(([hx, hy, hz]) => {
        const curl = new THREE.Mesh(geo.curl, warmMarbleMat);
        curl.position.set(hx, hy, hz);
        headGroup.add(curl);
      });

      if (true) {
        const crown = new THREE.Mesh(geo.laurel, goldMat);
        crown.rotation.x = Math.PI / 2.35;
        crown.position.set(0, 0.045, -0.005);
        crown.userData._isLaurel = true;
        headGroup.add(crown);
      }

      if (opts.sculptedHead) {
        this.attachSculptedHead(headGroup, {
          url: opts.sculptedHeadUrl || "assets/models/marble_bust_01/marble_head_only.gltf"
        });
      }

      upperBody.add(headGroup);

      // Poses expresivas de brazos cacheadas por pose
      const poseArms = geo.arms[pose] || geo.arms.open;
      [
        { key: "leftArm", origin: [-0.21, 0.36, 0], armData: poseArms.leftArm },
        { key: "rightArm", origin: [0.21, 0.36, 0], armData: poseArms.rightArm }
      ].forEach(({ key, origin, armData }) => {
        const armPivot = new THREE.Group();
        armPivot.position.set(origin[0], origin[1], origin[2]);

        const arm = new THREE.Mesh(armData.geo, ivoryMat);
        armPivot.add(arm);

        const hand = new THREE.Mesh(geo.hand, ivoryMat);
        hand.position.copy(armData.end);
        armPivot.add(hand);
        armPivot.userData.handPos = armData.end.clone();

        upperBody.add(armPivot);
        fig[key] = armPivot;
      });

      fig.add(upperBody);
      fig.upperBody = upperBody;
      fig.headGroup = headGroup;
      fig.userData.basePose = {
        upperX: upperBody.rotation.x,
        headX: headGroup.rotation.x,
        headY: headGroup.rotation.y
      };
      fig.scale.setScalar(scale);
      // Guardar lista de mallas del cuerpo procedural para poder ocultarlas al montar el GLB
      // sin esconder jamás los props (lupas, orbes, escudos, libritos) que las escenas agregan después.
      const bodyMeshes = [];
      fig.traverse((ch) => {
        if (ch.isMesh) bodyMeshes.push(ch);
      });
      fig.userData._bodyMeshes = bodyMeshes;
      return fig;
    },

    /**
     * Reemplaza la cabeza procedural de un David por el modelo esculpido real CC0
     * (Poly Haven `marble_bust_01`, recortado a cabeza y cuello en `marble_head_only.gltf`).
     * Usa caché compartida (`_sharedGeo` / `_sharedMat`) y cae sin error al respaldo en `file://`.
     */
    attachSculptedHead(headGroup, opts = {}) {
      if (!headGroup || !window.THREE || typeof THREE.GLTFLoader !== "function") return;
      if (window.location.protocol === "file:") return;
      const url = opts.url || "assets/models/marble_bust_01/marble_head_only.gltf";

      const mount = (protoMesh) => {
        if (!protoMesh || !headGroup.parent) return;
        // Ocultar la cabeza procedural manteniendo la corona de laurel si existe
        headGroup.children.forEach((ch) => {
          if (ch.userData?._isLaurel) {
            ch.scale.set(1.12, 1.18, 1.12);
            ch.position.set(0, 0.056, -0.012);
          } else {
            ch.visible = false;
          }
        });
        const realHead = protoMesh.clone(false);
        realHead.scale.setScalar(0.86);
        realHead.position.set(0, -0.145, 0.0);
        realHead.castShadow = true;
        realHead.receiveShadow = true;
        headGroup.add(realHead);
        this._lastInteractMs = performance.now();
        if (this.renderer?.shadowMap) this.renderer.shadowMap.needsUpdate = true;
      };

      if (window._sculptedHeadCache) {
        mount(window._sculptedHeadCache);
        return;
      }

      if (!window._sculptedHeadPromise) {
        window._sculptedHeadPromise = new Promise((resolve) => {
          const loader = new THREE.GLTFLoader();
          loader.load(
            url,
            (gltf) => {
              let mesh = null;
              gltf.scene.traverse((node) => {
                if (!mesh && node.isMesh && node.geometry) {
                  mesh = node;
                }
              });
              if (!mesh) {
                resolve(null);
                return;
              }
              if (mesh.geometry.userData) mesh.geometry.userData._sharedGeo = true;
              const norMap = mesh.material?.normalMap || null;
              if (norMap) {
                norMap.anisotropy = Math.min(16, this.renderer?.capabilities?.getMaxAnisotropy?.() || 8);
              }
              const carraraMat = new THREE.MeshStandardMaterial({
                color: 0xf6f2ea,
                roughness: 0.48,
                metalness: 0.02,
                normalMap: norMap,
                normalScale: new THREE.Vector2(1.15, 1.15),
                envMapIntensity: 0.64
              });
              carraraMat.userData._sharedMat = true;
              mesh.material = carraraMat;
              window._sculptedHeadCache = mesh;
              resolve(mesh);
            },
            undefined,
            () => resolve(null)
          );
        });
      }

      window._sculptedHeadPromise.then((mesh) => {
        if (mesh) mount(mesh);
      });
    },

    /**
     * Crea una figura David de cuerpo entero usando la malla esculpida real `assets/models/objetos/david/david.glb`
     * (20.000 triángulos, 352 KB), con pintado limpio por zonas (mármol Carrara, túnica y cinturón dorado).
     * Si se abre por `file://` o falla la carga, cae limpiamente al David procedural de respaldo.
     */
    createRealDavidFigure(opts = {}) {
      const container = new THREE.Group();
      const targetHeight = opts.height !== undefined ? opts.height : 1.29;
      const rawTogaHex = opts.togaColor !== undefined ? opts.togaColor : 0x0284c7;
      const togaHex = window.Scene3DMaterials?.harmonizeTogaHex
        ? window.Scene3DMaterials.harmonizeTogaHex(rawTogaHex)
        : rawTogaHex;
      const beltHex = window.Scene3DMaterials?.harmonizeMetalHex
        ? window.Scene3DMaterials.harmonizeMetalHex(opts.beltColor !== undefined ? opts.beltColor : 0xe2b84a)
        : (opts.beltColor !== undefined ? opts.beltColor : 0xe2b84a);
      const marbleHex = window.Scene3DMaterials?.harmonizeCeramicHex
        ? window.Scene3DMaterials.harmonizeCeramicHex(opts.marbleColor !== undefined ? opts.marbleColor : 0xf6f2ea)
        : (opts.marbleColor !== undefined ? opts.marbleColor : 0xf6f2ea);
      const fallbackScale = opts.fallbackScale !== undefined ? opts.fallbackScale : (targetHeight / 1.38);
      const url = opts.url || "assets/models/objetos/david/david.glb";

      // Respaldo inmediato (mantiene rightArm/leftArm y props compatibles al 100%)
      const fallback = this.createClassicalFigure({
        _isFallback: true,
        scale: fallbackScale,
        pose: opts.fallbackPose || "lifting",
        togaColor: togaHex,
        marbleColor: marbleHex,
        laurel: Boolean(opts.laurel),
        torsoLeanX: opts.torsoLeanX || 0,
        headRotY: opts.headRotY || 0
      });
      container.add(fallback);
      container.leftArm = fallback.leftArm;
      container.rightArm = fallback.rightArm;
      container.upperBody = fallback.upperBody;
      container.headGroup = fallback.headGroup;
      container.userData._isRealDavid = true;
      container.userData._fallback = fallback;
      container.userData._basePose = {
        upperX: opts.fallbackPose === "burdened" ? 0.16 : (opts.torsoLeanX ? opts.torsoLeanX * 0.65 : 0),
        headX: opts.fallbackPose === "burdened" ? 0.12 : 0,
        headY: opts.headRotY || 0
      };

      if (!window.THREE || typeof THREE.GLTFLoader !== "function" || window.location.protocol === "file:") {
        return container;
      }

      const mountReal = (baseGeo, isAsync = false) => {
        if (!baseGeo || container.userData._realMounted) return;
        // En carga asíncrona evitamos mutar escenas ya removidas por LRU; en caché síncrona
        // `container` todavía no fue agregado al grupo padre cuando se llama desde build().
        if (isAsync && !container.parent) return;
        container.userData._realMounted = true;

        // Caché compartida de geometría teñida por paleta (evita clonar 9977 vértices por cada David)
        window._davidColoredGeoCache = window._davidColoredGeoCache || {};
        const colorKey = `${togaHex}_${beltHex}_${marbleHex}`;
        let geo = window._davidColoredGeoCache[colorKey];
        if (!geo) {
          geo = baseGeo.clone();
          const posAttr = geo.attributes.position;
          const colors = new Float32Array(posAttr.count * 3);
          const marbleCol = new THREE.Color(marbleHex);
          const togaCol = new THREE.Color(togaHex);
          const beltCol = new THREE.Color(beltHex);
          const outCol = new THREE.Color();

          const baseY = -1.0008;
          for (let i = 0; i < posAttr.count; i++) {
            const dx = posAttr.getX(i);
            const yLocal = posAttr.getY(i);
            const dz = posAttr.getZ(i);
            const y = yLocal + baseY;
            const adx = Math.abs(dx);

            if (y >= 0.088 && y <= 0.148 && adx < 0.215) {
              outCol.copy(beltCol);
              // Brillo escultórico sutil en el centro del cinturón dorado
              const beltShade = 0.90 + 0.14 * Math.max(0, dz / 0.18);
              outCol.multiplyScalar(beltShade);
            } else if (y >= -0.365 && y < 0.088 && adx < 0.29) {
              outCol.copy(togaCol);
              // Sombreado suave de pliegues, cintura y bajo de la túnica
              const waistAO = 0.84 + 0.16 * THREE.MathUtils.smoothstep(0.088 - y, 0.0, 0.09);
              const hemShade = 0.86 + 0.14 * THREE.MathUtils.smoothstep(y - (-0.365), 0.0, 0.14);
              const sideShade = 1.0 - 0.13 * THREE.MathUtils.smoothstep(adx, 0.10, 0.27);
              const frontLift = dz > 0 ? 1.06 : 0.94;
              outCol.multiplyScalar(waistAO * hemShade * sideShade * frontLift);
            } else if (y > 0.148 && y <= 0.615) {
              const frontScoop = dz > 0.01 && y > 0.49 && adx < (0.095 - (y - 0.49) * 0.08);
              const backScoop = dz <= 0.01 && y > 0.56 && adx < 0.085;
              const maxW = y < 0.44 ? 0.245 : (y < 0.55 ? 0.245 - (y - 0.44) * 0.36 : 0.205);
              if (!frontScoop && !backScoop && adx < maxW) {
                outCol.copy(togaCol);
                // Realce aterciopelado del pecho y profundidad junto al cinturón y costados
                const waistAO = 0.85 + 0.15 * THREE.MathUtils.smoothstep(y - 0.148, 0.0, 0.09);
                const chestGlow = 0.97 + 0.10 * THREE.MathUtils.smoothstep(y, 0.22, 0.48) * (dz > 0 ? 1.0 : 0.2);
                const sideShade = 1.0 - 0.12 * THREE.MathUtils.smoothstep(adx, 0.10, 0.24);
                outCol.multiplyScalar(waistAO * chestGlow * sideShade);
              } else {
                outCol.copy(marbleCol);
                const neckAO = (y > 0.50 && y < 0.615 && adx < 0.11) ? 0.93 : 1.0;
                outCol.multiplyScalar(neckAO);
              }
            } else {
              outCol.copy(marbleCol);
              // Oclusión suave en tobillos y bajo el mentón para acabado de mármol tallado
              const footAO = 0.90 + 0.10 * THREE.MathUtils.smoothstep(y - (-1.00), 0.0, 0.22);
              const skirtAO = (y < -0.365 && y > -0.49) ? 0.92 + 0.08 * THREE.MathUtils.smoothstep(-0.365 - y, 0.0, 0.12) : 1.0;
              outCol.multiplyScalar(footAO * skirtAO);
            }

            colors[i * 3] = Math.min(1, outCol.r);
            colors[i * 3 + 1] = Math.min(1, outCol.g);
            colors[i * 3 + 2] = Math.min(1, outCol.b);
          }
          geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
          geo.userData._sharedGeo = true;
          window._davidColoredGeoCache[colorKey] = geo;
        }

        // Uniforms de animación orgánica en GPU (pies fijos en y=0, torso/cabeza/brazos independientes)
        const animUniforms = {
          uBreath: { value: 0 },
          uTorsoYaw: { value: 0 },
          uTorsoPitch: { value: container.userData._basePose.upperX || 0 },
          uTorsoRoll: { value: 0 },
          uHeadYaw: { value: container.userData._basePose.headY || 0 },
          uHeadPitch: { value: container.userData._basePose.headX || 0 },
          uLeftArmX: { value: 0 },
          uLeftArmZ: { value: 0 },
          uRightArmX: { value: 0 },
          uRightArmZ: { value: 0 },
          uLeftLegX: { value: 0 },
          uRightLegX: { value: 0 }
        };

        const mat = new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.48,
          metalness: 0.04,
          envMapIntensity: 0.62
        });
        mat.customProgramCacheKey = () => "david_real_rig_v2";
        mat.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, animUniforms);
          shader.vertexShader = shader.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
              uniform float uBreath;
              uniform float uTorsoYaw;
              uniform float uTorsoPitch;
              uniform float uTorsoRoll;
              uniform float uHeadYaw;
              uniform float uHeadPitch;
              uniform float uLeftArmX;
              uniform float uLeftArmZ;
              uniform float uRightArmX;
              uniform float uRightArmZ;
              uniform float uLeftLegX;
              uniform float uRightLegX;
              vec2 davidRot2D(vec2 v, float a) {
                float s = sin(a);
                float c = cos(a);
                return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
              }`
            )
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
              vec3 dP = transformed;
              // Piernas independientes (pivot cadera y=0.60, bajo el ruedo de la túnica) con flexión de rodilla
              float lLegW = smoothstep(0.66, 0.48, dP.y) * smoothstep(0.015, 0.055, -dP.x);
              if (lLegW > 0.001 && abs(uLeftLegX) > 0.0005) {
                float lKneeW = smoothstep(0.38, 0.24, dP.y) * lLegW;
                if (lKneeW > 0.001) {
                  float lKnee = abs(uLeftLegX) * 0.68;
                  vec3 lkc = dP - vec3(-0.11, 0.34, 0.0);
                  vec2 lkr = davidRot2D(lkc.yz, lKnee * lKneeW);
                  lkc.y = lkr.x; lkc.z = lkr.y;
                  dP = lkc + vec3(-0.11, 0.34, 0.0);
                }
                vec3 lhc = dP - vec3(-0.11, 0.60, 0.0);
                vec2 lhr = davidRot2D(lhc.yz, uLeftLegX * lLegW);
                lhc.y = lhr.x; lhc.z = lhr.y;
                dP = lhc + vec3(-0.11, 0.60, 0.0);
              }
              float rLegW = smoothstep(0.66, 0.48, dP.y) * smoothstep(0.015, 0.055, dP.x);
              if (rLegW > 0.001 && abs(uRightLegX) > 0.0005) {
                float rKneeW = smoothstep(0.38, 0.24, dP.y) * rLegW;
                if (rKneeW > 0.001) {
                  float rKnee = abs(uRightLegX) * 0.68;
                  vec3 rkc = dP - vec3(0.11, 0.34, 0.0);
                  vec2 rkr = davidRot2D(rkc.yz, rKnee * rKneeW);
                  rkc.y = rkr.x; rkc.z = rkr.y;
                  dP = rkc + vec3(0.11, 0.34, 0.0);
                }
                vec3 rhc = dP - vec3(0.11, 0.60, 0.0);
                vec2 rhr = davidRot2D(rhc.yz, uRightLegX * rLegW);
                rhc.y = rhr.x; rhc.z = rhr.y;
                dP = rhc + vec3(0.11, 0.60, 0.0);
              }
              float headW = smoothstep(1.55, 1.66, dP.y) * (1.0 - smoothstep(0.15, 0.22, abs(dP.x)));
              if (headW > 0.001) {
                vec3 hc = dP - vec3(0.0, 1.60, -0.02);
                vec2 hy = davidRot2D(hc.yz, uHeadPitch * headW);
                hc.y = hy.x; hc.z = hy.y;
                vec2 hx = davidRot2D(vec2(hc.x, hc.z), uHeadYaw * headW);
                hc.x = hx.x; hc.z = hx.y;
                dP = hc + vec3(0.0, 1.60, -0.02);
              }
              float lArmW = smoothstep(0.19, 0.29, -dP.x) * smoothstep(1.32, 1.50, dP.y);
              if (lArmW > 0.001) {
                vec3 lc = dP - vec3(-0.22, 1.48, -0.02);
                vec2 lz = davidRot2D(lc.xy, uLeftArmZ * lArmW);
                lc.x = lz.x; lc.y = lz.y;
                vec2 lx = davidRot2D(lc.yz, uLeftArmX * lArmW);
                lc.y = lx.x; lc.z = lx.y;
                dP = lc + vec3(-0.22, 1.48, -0.02);
              }
              float rArmW = smoothstep(0.19, 0.29, dP.x) * smoothstep(1.32, 1.50, dP.y);
              if (rArmW > 0.001) {
                vec3 rc = dP - vec3(0.22, 1.48, -0.02);
                vec2 rz = davidRot2D(rc.xy, uRightArmZ * rArmW);
                rc.x = rz.x; rc.y = rz.y;
                vec2 rx = davidRot2D(rc.yz, uRightArmX * rArmW);
                rc.y = rx.x; rc.z = rx.y;
                dP = rc + vec3(0.22, 1.48, -0.02);
              }
              float breathW = smoothstep(0.95, 1.42, dP.y) * (1.0 - smoothstep(1.58, 1.72, dP.y));
              dP.x *= 1.0 + uBreath * 0.16 * breathW;
              dP.z *= 1.0 + uBreath * 0.22 * breathW;
              dP.y += uBreath * 0.10 * smoothstep(0.90, 1.55, dP.y);
              float torsoW = smoothstep(0.68, 1.18, dP.y);
              if (torsoW > 0.001) {
                vec3 tc = dP - vec3(0.0, 1.08, 0.0);
                vec2 tr = davidRot2D(tc.xy, uTorsoRoll * torsoW);
                tc.x = tr.x; tc.y = tr.y;
                vec2 tp = davidRot2D(tc.yz, uTorsoPitch * torsoW);
                tc.y = tp.x; tc.z = tp.y;
                vec2 ty = davidRot2D(vec2(tc.x, tc.z), uTorsoYaw * torsoW);
                tc.x = ty.x; tc.z = ty.y;
                dP = tc + vec3(0.0, 1.08, 0.0);
              }
              transformed = dP;`
            );
        };

        const mesh = new THREE.Mesh(geo, mat);
        const s = targetHeight / 1.9602;
        mesh.scale.setScalar(s);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // Ocultar solo las mallas del cuerpo procedural, dejando visibles props (lupas, orbes, escudos, libritos)
        const bodyMeshes = fallback.userData?._bodyMeshes || [];
        const bodySet = new Set(bodyMeshes);
        bodyMeshes.forEach((m) => { m.visible = false; });

        // Alinear props de mano (orbes, escudos, lupas, pergaminos, libritos) a las palmas reales del GLB
        // Tanto para carga síncrona (actualiza handPos antes del prop) como asíncrona (desplaza props ya montados).
        const k = s / Math.max(0.001, fallbackScale);
        const alignHandProp = (armPivot, realPalm) => {
          if (!armPivot || !armPivot.userData?.handPos) return;
          const prev = armPivot.userData.handPos.clone();
          const delta = realPalm.clone().sub(prev);
          armPivot.children.forEach((ch) => {
            if (!bodySet.has(ch)) {
              ch.position.add(delta);
            }
          });
          armPivot.userData.handPos.copy(realPalm);
        };
        alignHandProp(fallback.leftArm, new THREE.Vector3(-0.4671 * k + 0.21, 1.8193 * k - 0.99, 0.3054 * k));
        alignHandProp(fallback.rightArm, new THREE.Vector3(0.4650 * k - 0.21, 1.8168 * k - 0.99, 0.3002 * k));

        container.add(mesh);

        // Diadema / corona de laurel dorada romana ajustada a los rulos reales del GLB (en todos los Davids)
        if (!window._davidLaurelGeo) {
          const buildLaurelGeo = () => {
            const verts = [];
            const pushTri = (a, b, c) => {
              verts.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
            };
            const pushGeo = (gPart) => {
              const src = gPart.index ? gPart.toNonIndexed() : gPart;
              const p = src.attributes.position;
              for (let i = 0; i < p.count; i++) {
                verts.push(p.getX(i), p.getY(i), p.getZ(i));
              }
              if (src !== gPart) src.dispose();
              gPart.dispose();
            };

            const headCenter = new THREE.Vector3(0, 1.84, 0.02);
            // Perfil radial real medido sobre los rulos de assets/models/objetos/david/david.glb (40k triángulos)
            const samplePts = [
              [0.00, 1.790, 0.155],
              [0.10, 1.798, 0.155],
              [0.20, 1.810, 0.150],
              [0.30, 1.824, 0.147],
              [0.40, 1.840, 0.147],
              [0.50, 1.857, 0.138],
              [0.60, 1.876, 0.131],
              [0.70, 1.895, 0.127],
              [0.80, 1.915, 0.123],
              [0.90, 1.936, 0.111],
              [1.00, 1.958, 0.089]
            ];

            // Agrega una hoja lanceolada 3D con nervadura central (acabado lámina de oro martillado)
            const addLeaf = (basePos, forward, outward, sideVec, len, halfW, camber) => {
              const tip = basePos.clone().addScaledVector(forward, len).addScaledVector(outward, camber * 0.25);
              const midBase = basePos.clone().addScaledVector(forward, len * 0.36);
              const midTip = basePos.clone().addScaledVector(forward, len * 0.72);
              const ridge1 = midBase.clone().addScaledVector(outward, camber);
              const ridge2 = midTip.clone().addScaledVector(outward, camber * 0.72);
              const edgeL1 = midBase.clone().addScaledVector(sideVec, halfW).addScaledVector(outward, camber * 0.18);
              const edgeR1 = midBase.clone().addScaledVector(sideVec, -halfW).addScaledVector(outward, camber * 0.18);
              const edgeL2 = midTip.clone().addScaledVector(sideVec, halfW * 0.62).addScaledVector(outward, camber * 0.10);
              const edgeR2 = midTip.clone().addScaledVector(sideVec, -halfW * 0.62).addScaledVector(outward, camber * 0.10);
              // Cara exterior brillante
              pushTri(basePos, edgeL1, ridge1);
              pushTri(basePos, ridge1, edgeR1);
              pushTri(edgeL1, edgeL2, ridge2);
              pushTri(edgeL1, ridge2, ridge1);
              pushTri(ridge1, ridge2, edgeR2);
              pushTri(ridge1, edgeR2, edgeR1);
              pushTri(edgeL2, tip, ridge2);
              pushTri(ridge2, tip, edgeR2);
              // Cara interior (visible al girar la cámara 360°)
              pushTri(basePos, ridge1, edgeL1);
              pushTri(basePos, edgeR1, ridge1);
              pushTri(edgeL1, ridge2, edgeL2);
              pushTri(edgeL1, ridge1, edgeR1);
              pushTri(ridge1, edgeR2, ridge2);
              pushTri(edgeL2, ridge2, tip);
              pushTri(ridge2, edgeR2, tip);
              pushTri(ridge1, edgeR1, edgeR2);
            };

            [-1, 1].forEach((side) => {
              const branchPts = samplePts.map(([u, y, headR]) => {
                const ang = Math.PI - u * (Math.PI * 0.86);
                const r = headR + 0.009;
                return new THREE.Vector3(
                  side * Math.sin(ang) * r,
                  y,
                  0.02 + Math.cos(ang) * r
                );
              });
              const curve = new THREE.CatmullRomCurve3(branchPts);
              pushGeo(new THREE.TubeGeometry(curve, 24, 0.0055, 6, false));

              // 8 pares de hojas imbricadas + 1 hoja apical mirando hacia arriba/adelante
              for (let k = 0; k < 8; k++) {
                const u = 0.12 + k * 0.112;
                const pos = curve.getPoint(u);
                const tan = curve.getTangent(u).normalize();
                const out = pos.clone().sub(new THREE.Vector3(headCenter.x, pos.y - 0.025, headCenter.z)).normalize();
                const lat = new THREE.Vector3().crossVectors(tan, out).normalize().multiplyScalar(-side);

                const taper = 1.0 - 0.22 * Math.max(0, u - 0.55) / 0.45;
                const len = 0.056 * taper;
                const hw = 0.0175 * taper;
                const camber = 0.0065;

                // Hoja superior (apunta hacia arriba y adelante)
                const dirUp = tan.clone().multiplyScalar(0.84).addScaledVector(lat, 0.52).addScaledVector(out, 0.18).normalize();
                const sideUp = new THREE.Vector3().crossVectors(dirUp, out).normalize();
                addLeaf(pos, dirUp, out, sideUp, len, hw, camber);

                // Hoja inferior (apunta ligeramente hacia abajo/costado formando par en V)
                const dirDn = tan.clone().multiplyScalar(0.86).addScaledVector(lat, -0.48).addScaledVector(out, 0.16).normalize();
                const sideDn = new THREE.Vector3().crossVectors(dirDn, out).normalize();
                addLeaf(pos.clone().addScaledVector(tan, -0.006), dirDn, out, sideDn, len * 0.94, hw * 0.96, camber);
              }

              // Hoja de remate apical en la coronilla frontal
              const tipPos = curve.getPoint(1.0);
              const tipTan = curve.getTangent(1.0).normalize();
              const tipOut = tipPos.clone().sub(new THREE.Vector3(headCenter.x, tipPos.y - 0.03, headCenter.z)).normalize();
              const tipDir = tipTan.clone().multiplyScalar(0.85).add(new THREE.Vector3(0, 0.42, 0)).addScaledVector(tipOut, 0.16).normalize();
              const tipSide = new THREE.Vector3().crossVectors(tipDir, tipOut).normalize();
              addLeaf(tipPos, tipDir, tipOut, tipSide, 0.050, 0.0145, 0.006);
            });

            const outGeo = new THREE.BufferGeometry();
            outGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
            outGeo.computeVertexNormals();
            outGeo.userData._sharedGeo = true;
            return outGeo;
          };
          window._davidLaurelGeo = buildLaurelGeo();
        }

        const laurelMat = new THREE.MeshStandardMaterial({
          color: 0xe6be54,
          metalness: 0.88,
          roughness: 0.24,
          envMapIntensity: 1.30,
          emissive: 0x5c3c06,
          emissiveIntensity: 0.22
        });
        laurelMat.customProgramCacheKey = () => "david_laurel_rig_v1";
        laurelMat.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, animUniforms);
          shader.vertexShader = shader.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
              uniform float uBreath;
              uniform float uTorsoYaw;
              uniform float uTorsoPitch;
              uniform float uTorsoRoll;
              uniform float uHeadYaw;
              uniform float uHeadPitch;
              vec2 laurelRot2D(vec2 v, float a) {
                float s = sin(a);
                float c = cos(a);
                return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
              }`
            )
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
              vec3 lP = transformed;
              vec3 hc = lP - vec3(0.0, 1.60, -0.02);
              vec2 hy = laurelRot2D(hc.yz, uHeadPitch);
              hc.y = hy.x; hc.z = hy.y;
              vec2 hx = laurelRot2D(vec2(hc.x, hc.z), uHeadYaw);
              hc.x = hx.x; hc.z = hx.y;
              lP = hc + vec3(0.0, 1.60, -0.02);
              lP.y += uBreath * 0.10 * smoothstep(0.90, 1.55, lP.y);
              vec3 tc = lP - vec3(0.0, 1.08, 0.0);
              vec2 tr = laurelRot2D(tc.xy, uTorsoRoll);
              tc.x = tr.x; tc.y = tr.y;
              vec2 tp = laurelRot2D(tc.yz, uTorsoPitch);
              tc.y = tp.x; tc.z = tp.y;
              vec2 ty = laurelRot2D(vec2(tc.x, tc.z), uTorsoYaw);
              tc.x = ty.x; tc.z = ty.y;
              transformed = tc + vec3(0.0, 1.08, 0.0);`
            );
        };

        const laurelMesh = new THREE.Mesh(window._davidLaurelGeo, laurelMat);
        laurelMesh.scale.setScalar(s);
        laurelMesh.castShadow = false; // Evita +1120 triángulos/David en cada pase de sombra
        laurelMesh.userData._isLaurel = true;
        container.add(laurelMesh);

        container.userData._realMesh = mesh;
        container.userData._laurelMesh = laurelMesh;
        container.userData._baseScale = s;
        container.userData._animUniforms = animUniforms;
        this._lastInteractMs = performance.now();
        if (this.renderer?.shadowMap) this.renderer.shadowMap.needsUpdate = true;
      };

      if (window._davidGLBGeo) {
        mountReal(window._davidGLBGeo, false);
        return container;
      }

      if (!window._davidGLBPromise) {
        window._davidGLBPromise = new Promise((resolve) => {
          const loader = new THREE.GLTFLoader();
          loader.load(
            url,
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
              foundGeo.translate(0.020, 1.0011, 0.121);
              foundGeo.computeVertexNormals();
              if (foundGeo.userData) foundGeo.userData._sharedGeo = true;
              window._davidGLBGeo = foundGeo;
              resolve(foundGeo);
            },
            undefined,
            () => resolve(null)
          );
        });
      }

      window._davidGLBPromise.then((geo) => {
        if (geo) mountReal(geo, true);
      });

      return container;
    },

    /**
     * Anima de forma orgánica y claramente visible una figura clásica esculpida (`createClassicalFigure`),
     * dejando los pies firmes en el pedestal y articulando torso, cabeza y hombros con desfase natural.
     */
    animateClassicalFigure(fig, t, opts = {}) {
      if (!fig) return;
      const base = fig.userData?.basePose || { upperX: 0, headX: 0, headY: 0 };
      const phase = opts.phase || 0;
      const speed = opts.speed !== undefined ? opts.speed : 1.55;
      const wt = t * speed + phase;

      // Armónicos suaves para evitar rigidez pendular y generar pausas expresivas naturales
      const breathWave = Math.sin(wt) * 0.78 + Math.sin(wt * 0.5 + 0.8) * 0.22;
      const gazeWave = Math.sin(wt * 0.68 + 0.45 + phase * 0.35) * 0.76 + Math.sin(wt * 1.36 + 0.9) * 0.24;
      const torsoTurnWave = Math.sin(wt * 0.68 + 0.05 + phase * 0.35) * 0.80 + Math.sin(wt * 1.36 + 0.4) * 0.20;
      const swayWave = Math.sin(wt * 0.84 + 1.1);

      const breathAmp = opts.breathAmp !== undefined ? opts.breathAmp : 0.045;
      const torsoYawAmp = opts.torsoYawAmp !== undefined ? opts.torsoYawAmp : 0.14;
      const torsoRollAmp = opts.torsoRollAmp !== undefined ? opts.torsoRollAmp : 0.032;
      const headYawAmp = opts.headYawAmp !== undefined ? opts.headYawAmp : 0.20;
      const headPitchAmp = opts.headPitchAmp !== undefined ? opts.headPitchAmp : 0.065;
      const armPitchAmp = opts.armPitchAmp !== undefined ? opts.armPitchAmp : 0.16;
      const armRollAmp = opts.armRollAmp !== undefined ? opts.armRollAmp : 0.12;
      const asym = opts.armAsym !== false;

      if (fig.upperBody) {
        fig.upperBody.position.y = 0.63 + breathWave * 0.008;
        fig.upperBody.rotation.x = base.upperX + (opts.torsoPitchBias || 0) + breathWave * breathAmp;
        fig.upperBody.rotation.y = (opts.torsoYawBias || 0) + torsoTurnWave * torsoYawAmp;
        fig.upperBody.rotation.z = swayWave * torsoRollAmp;
      }

      if (fig.headGroup) {
        // La cabeza guía el gesto ligeramente antes que el torso (follow-through natural)
        fig.headGroup.rotation.x = base.headX + (opts.headPitchBias || 0) + Math.sin(wt * 0.96 + 0.7) * headPitchAmp;
        fig.headGroup.rotation.y = base.headY + (opts.headYawBias || 0) + gazeWave * headYawAmp;
        fig.headGroup.rotation.z = Math.sin(wt * 0.72 + 1.1) * (headPitchAmp * 0.48);
      }

      const lArmW = opts.leftArmWeight !== undefined ? opts.leftArmWeight : 1.0;
      const rArmW = opts.rightArmWeight !== undefined ? opts.rightArmWeight : 1.0;

      const u = fig.userData?._animUniforms;
      if (u) {
        // Alimenta el rig GPU del David real (hy3d-model.glb) preservando la personalidad de cada escena
        const lPitchWave = asym ? Math.sin(wt * 0.92 + 0.6) : Math.sin(wt * 0.92);
        const rPitchWave = asym ? Math.sin(wt * 1.06 + 2.3) : Math.sin(wt * 0.92);
        const lRollWave = asym ? Math.sin(wt * 0.74 + 1.4) : Math.sin(wt * 0.74);
        const rRollWave = asym ? Math.sin(wt * 0.80 + 3.2) : Math.sin(wt * 0.74);

        u.uBreath.value = breathWave * Math.min(0.18, breathAmp * 2.4);
        u.uTorsoYaw.value = Math.max(-0.22, Math.min(0.22, torsoTurnWave * torsoYawAmp * 0.68));
        u.uTorsoPitch.value = Math.max(-0.20, Math.min(0.28, base.upperX + (opts.torsoPitchBias || 0) * 0.5 + breathWave * breathAmp * 0.6));
        u.uTorsoRoll.value = Math.max(-0.10, Math.min(0.10, swayWave * torsoRollAmp * 0.85));
        u.uHeadYaw.value = Math.max(-0.26, Math.min(0.26, base.headY + gazeWave * headYawAmp * 0.72));
        u.uHeadPitch.value = Math.max(-0.16, Math.min(0.20, base.headX + (opts.headPitchBias || 0) * 0.5 + breathWave * headPitchAmp * 0.75));
        u.uLeftArmX.value = Math.max(-0.22, Math.min(0.22, (opts.leftArmPitchBias || 0) * 0.25 + lPitchWave * armPitchAmp * lArmW * 0.55));
        u.uLeftArmZ.value = Math.max(-0.22, Math.min(0.22, (opts.leftArmRollBias || 0) * 0.25 - lRollWave * armRollAmp * lArmW * 0.65));
        u.uRightArmX.value = Math.max(-0.22, Math.min(0.22, (opts.rightArmPitchBias || 0) * 0.25 + rPitchWave * armPitchAmp * rArmW * 0.55));
        u.uRightArmZ.value = Math.max(-0.26, Math.min(0.26, (opts.rightArmRollBias || 0) * 0.25 + rRollWave * armRollAmp * rArmW * 0.65));
      }

      if (fig.leftArm) {
        const lPitchWave = asym ? (Math.sin(wt * 0.95 - 0.3) * 0.75 + Math.sin(wt * 1.9 + 0.5) * 0.25) : breathWave;
        const lRollWave = Math.sin(wt * 0.82 - 0.2);
        fig.leftArm.rotation.x = (opts.leftArmPitchBias || 0) + lPitchWave * armPitchAmp * lArmW;
        fig.leftArm.rotation.z = (opts.leftArmRollBias || 0) - lRollWave * armRollAmp * lArmW;
      }

      if (fig.rightArm) {
        const rPitchWave = asym ? (Math.sin(wt * 1.02 + 1.75) * 0.75 + Math.sin(wt * 2.04 + 0.9) * 0.25) : breathWave;
        const rRollWave = Math.sin(wt * 0.82 + (asym ? 1.45 : -0.2));
        fig.rightArm.rotation.x = (opts.rightArmPitchBias || 0) + rPitchWave * armPitchAmp * rArmW;
        fig.rightArm.rotation.z = (opts.rightArmRollBias || 0) + rRollWave * armRollAmp * rArmW;
      }
    },

    /**
     * Aplica una pose articular fluida y con personalidad propia al rig GPU del David real.
     * Utiliza un resorte ágil con perfiles por rol (`opts.style`: energetic | heroic | graceful |
     * methodical | curious | heavy) para conservar energía, contraste y naturalidad sin rigidez ni lentitud.
     */
    applyDavidPose(fig, target = {}, opts = {}) {
      if (!fig) return target;
      fig.userData = fig.userData || {};

      // Constantes hoisteadas para evitar cientos de allocaciones/seg en escenas con múltiples Davids
      if (!window._davidPoseConst) {
        window._davidPoseConst = {
          keys: [
            "uBreath", "uTorsoYaw", "uTorsoPitch", "uTorsoRoll",
            "uHeadYaw", "uHeadPitch",
            "uLeftArmX", "uLeftArmZ", "uRightArmX", "uRightArmZ",
            "uLeftLegX", "uRightLegX"
          ],
          styles: {
            energetic:  { mult: 1.42, zeta: 0.80, headBoost: 1.35 },
            heroic:     { mult: 1.18, zeta: 0.86, headBoost: 1.15 },
            curious:    { mult: 1.16, zeta: 0.88, headBoost: 1.48 },
            methodical: { mult: 1.28, zeta: 0.98, headBoost: 1.12 },
            graceful:   { mult: 0.90, zeta: 0.95, headBoost: 1.08 },
            heavy:      { mult: 0.62, zeta: 1.00, headBoost: 0.88 }
          },
          defStyle: { mult: 1.08, zeta: 0.90, headBoost: 1.20 },
          baseK: [6.2, 8.4, 8.2, 7.8, 9.8, 9.4, 8.6, 8.8, 8.6, 8.8, 10.6, 10.6],
          isHead: [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0]
        };
      }
      const C = window._davidPoseConst;
      const keys = C.keys;
      const prof = C.styles[opts.style] || C.defStyle;
      const scale = (opts.speedScale !== undefined ? opts.speedScale : 1.0) * prof.mult;

      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      let state = fig.userData._poseState;
      let vel = fig.userData._poseVel;
      if (!state || !vel || opts.instant) {
        state = {};
        vel = {};
        for (let i = 0; i < 12; i++) {
          const k = keys[i];
          state[k] = target[k] || 0;
          vel[k] = 0;
        }
        fig.userData._poseState = state;
        fig.userData._poseVel = vel;
        fig.userData._poseLastMs = nowMs;
        if (fig.userData._poseSeed === undefined) {
          fig.userData._poseSeed = ((nowMs * 0.13) % 6.283) + Math.random() * 6.283;
        }
      } else {
        const rawDt = (nowMs - (fig.userData._poseLastMs || nowMs)) / 1000;
        const dt = rawDt > 0.0005 ? (rawDt > 0.04 ? 0.04 : rawDt) : 0.016;
        fig.userData._poseLastMs = nowMs;

        const zeta2 = 2 * prof.zeta;
        for (let i = 0; i < 12; i++) {
          const k = keys[i];
          const goal = target[k] || 0;
          const omega = C.baseK[i] * scale * (C.isHead[i] ? prof.headBoost : 1);
          const x = state[k] - goal;
          const acc = -omega * omega * x - zeta2 * omega * vel[k];
          vel[k] += acc * dt;
          state[k] += vel[k] * dt;
        }
      }

      // Micro-vida única por figura (evita estatuas congeladas entre poses)
      const sec = nowMs * 0.001 + (fig.userData._poseSeed || 0);
      const microBreath = Math.sin(sec * 1.9) * 0.009;
      const microSway = Math.sin(sec * 1.1) * 0.011;
      const microNod = Math.sin(sec * 1.4 + 1.2) * 0.010;

      const u = fig.userData?._animUniforms;
      if (u) {
        u.uBreath.value = state.uBreath + microBreath;
        u.uTorsoYaw.value = state.uTorsoYaw + microSway;
        u.uTorsoPitch.value = state.uTorsoPitch;
        u.uTorsoRoll.value = state.uTorsoRoll + microSway * 0.55;
        u.uHeadYaw.value = state.uHeadYaw - microSway * 0.6;
        u.uHeadPitch.value = state.uHeadPitch + microNod;
        u.uLeftArmX.value = state.uLeftArmX;
        u.uLeftArmZ.value = state.uLeftArmZ;
        u.uRightArmX.value = state.uRightArmX;
        u.uRightArmZ.value = state.uRightArmZ;
        if (u.uLeftLegX) u.uLeftLegX.value = state.uLeftLegX;
        if (u.uRightLegX) u.uRightLegX.value = state.uRightLegX;
      }
      if (fig.upperBody) {
        fig.upperBody.rotation.set(state.uTorsoPitch, state.uTorsoYaw + microSway, state.uTorsoRoll + microSway * 0.55);
      }
      if (fig.headGroup) {
        fig.headGroup.rotation.set(state.uHeadPitch + microNod, state.uHeadYaw - microSway * 0.6, 0);
      }
      if (fig.leftArm) {
        fig.leftArm.rotation.set(state.uLeftArmX, 0, state.uLeftArmZ);
      }
      if (fig.rightArm) {
        fig.rightArm.rotation.set(state.uRightArmX, 0, state.uRightArmZ);
      }
      return state;
    },

    /**
     * Espejo exacto en JS de la cinemática de palmas de `david_real_rig_v1`
     * para anclar props reales (pergaminos, tablets, escudos, lupas, libros) a la mano exacta.
     */
    evalDavidHandLocal(side, scaleVal, p = {}, out = null) {
      const rot2D = (vx, vy, a) => {
        const s = Math.sin(a);
        const c = Math.cos(a);
        return [c * vx - s * vy, s * vx + c * vy];
      };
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

      const az = side === "left" ? (p.uLeftArmZ || 0) : (p.uRightArmZ || 0);
      const ax = side === "left" ? (p.uLeftArmX || 0) : (p.uRightArmX || 0);
      [cx, cy] = rot2D(cx, cy, az);
      [cy, cz] = rot2D(cy, cz, ax);
      px = cx + pivX;
      py = cy + pivY;
      pz = cz + pivZ;

      py += (p.uBreath || 0) * 0.10 * THREE.MathUtils.smoothstep(py, 0.90, 1.55);

      let tx = px;
      let ty = py - 1.08;
      let tz = pz;
      [tx, ty] = rot2D(tx, ty, p.uTorsoRoll || 0);
      [ty, tz] = rot2D(ty, tz, p.uTorsoPitch || 0);
      [tx, tz] = rot2D(tx, tz, p.uTorsoYaw || 0);
      if (out) return out.set(tx * s, (ty + 1.08) * s, tz * s);
      return new THREE.Vector3(tx * s, (ty + 1.08) * s, tz * s);
    },

    /**
     * Lupa clásica de latón y cristal (prop para Davids bibliotecarios / investigadores)
     */
    createMagnifyingGlass(scale = 1.0) {
      const lupa = new THREE.Group();
      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.022, 0.18, 16),
        this.graniteMat(0x4a2511, 0.45, 0.12)
      );
      handle.position.y = 0.06;
      lupa.add(handle);

      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.020, 0.03, 16),
        this.brassMat(0xd4af37)
      );
      collar.position.y = 0.16;
      lupa.add(collar);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.014, 14, 36),
        this.brassMat(0xe0ba56)
      );
      rim.position.y = 0.265;
      lupa.add(rim);

      const lens = new THREE.Mesh(
        new THREE.CylinderGeometry(0.084, 0.084, 0.014, 28),
        this.glassMat(0xbae6fd, { opacity: 0.45, roughness: 0.05 })
      );
      lens.rotation.x = Math.PI / 2;
      lens.position.y = 0.265;
      lupa.add(lens);

      lupa.scale.setScalar(scale);
      return lupa;
    }
  };
})();
