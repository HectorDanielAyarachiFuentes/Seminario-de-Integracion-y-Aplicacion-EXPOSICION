/**
 * =============================================================================
 * OBJETOS 3D — PALETA DE MATERIALES EDITORIALES MATE (OPCIÓN A • DISEÑO INDUSTRIAL)
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * Fábrica de materiales PBR equilibrados (cerámica arquitectónica mate, basalto
 * micro-granulado, latón champán cepillado y acrílico óptico esmerilado).
 */

(function () {
  let _ceramicTexture = null;
  let _brushedMetalTexture = null;
  let _slateTexture = null;

  function applyAnisotropy(tex) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  /** Textura sutil de cerámica arquitectónica mate (sin vetas ni ruido repetitivo) */
  function getCeramicTexture() {
    if (_ceramicTexture) return _ceramicTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f7f5f0";
    ctx.fillRect(0, 0, 512, 512);

    // Micro-calidez mineral casi imperceptible (2% variación) para tactilidad sin patrón 90s
    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 0.8 + Math.random() * 1.6;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255, 255, 255, 0.035)" : "rgba(100, 116, 139, 0.025)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    _ceramicTexture = applyAnisotropy(new THREE.CanvasTexture(canvas));
    return _ceramicTexture;
  }

  /** Textura de satinado lineal fino para latón champán y aluminio arquitectónico */
  function getBrushedMetalTexture() {
    if (_brushedMetalTexture) return _brushedMetalTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#b8b8b8";
    ctx.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 1) {
      const v = 184 + Math.floor((Math.random() - 0.5) * 18);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 512, 1);
    }

    _brushedMetalTexture = applyAnisotropy(new THREE.CanvasTexture(canvas));
    return _brushedMetalTexture;
  }

  /** Micro-relieve suave de pizarra anodizada / basalto industrial */
  function getSlateTexture() {
    if (_slateTexture) return _slateTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 0.6 + Math.random() * 1.4;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    _slateTexture = applyAnisotropy(new THREE.CanvasTexture(canvas));
    return _slateTexture;
  }

  /** Suaviza el amarillo neón saturado (#ffd700) hacia oro champán de diseño industrial */
  function harmonizeMetalHex(color) {
    if (color === 0xffd700) return 0xe2b84a;
    if (color === 0xfff8dc || color === 0xffea00) return 0xe5c770;
    if (color === 0xdcb54b || color === 0xd4af37) return 0xdcb246;
    return color;
  }

  /** Evita blancos clínicos quemados, manteniéndolos en marfil editorial suave */
  function harmonizeCeramicHex(color) {
    if (color === 0xffffff || color === 0xf8fafc) return 0xf6f2ea;
    return color;
  }

  /** Unifica viejos chasis marrón caoba con la base pizarra editorial de la presentación */
  function harmonizeChassisHex(color) {
    if (color === 0x2e1204 || color === 0x3b1806) return 0x1e293b;
    return color;
  }

  /**
   * Realza y armoniza las túnicas de los Davids hacia pigmentos joya vivos y profundos
   * (cobalto real, jade esmeralda, ámbar bruñido, rubí carmesí, amatista imperial),
   * evitando tanto tonos pastel lavados como fucsias neón bajo ACESFilmic.
   */
  function harmonizeTogaHex(color) {
    if (color === undefined || color === null) return 0x184ea8;
    const c = new THREE.Color(color);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);

    // Respetar tonos neutros/pizarra intencionales (p. ej. docente abrumado en anim_09)
    if (hsl.s < 0.28) return color;

    let h = hsl.h;
    // Evitar que los carmesíes fríos (be123c / e11d48) viren a rosa fucsia bajo la luz
    if (h >= 0.91 && h <= 0.985) {
      h = 0.982; // Rubí carmesí noble y vivo
    }
    // Calibrar amarillos/ocres hacia ámbar dorado cálido y rico
    if (h >= 0.08 && h <= 0.145) {
      h = Math.min(h, 0.112);
    }

    const s = THREE.MathUtils.clamp(Math.max(hsl.s, 0.72), 0.70, 0.88);
    let l = hsl.l;
    if (l < 0.28) l = 0.31; // Levanta azul UNCo muy oscuro para que se lea vivo y luminoso
    else if (l > 0.45) l = 0.42; // Evita pastel/lavado bajo ACESFilmic
    else l = Math.min(0.42, Math.max(0.32, l));

    c.setHSL(h, s, l);
    return c.getHex();
  }

  /** Armoniza cristales y gemas como vidrio joya vibrante (sin llegar a LED neón) */
  function harmonizeGlassHex(color) {
    if (color === undefined || color === null) return 0xf6f2ea;
    if (color === 0xffffff || color === 0xf8fafc || color === 0xbae6fd) {
      return harmonizeCeramicHex(color);
    }
    if (color === 0xffd700) return 0xe5b93c;

    const c = new THREE.Color(color);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    if (hsl.s < 0.20) return color;

    let h = hsl.h;
    if (h >= 0.91 && h <= 0.985) h = 0.982;
    const s = THREE.MathUtils.clamp(hsl.s, 0.56, 0.82);
    const l = THREE.MathUtils.clamp(hsl.l, 0.36, 0.54);
    c.setHSL(h, s, l);
    return c.getHex();
  }

  /** Armoniza el color de acento tipográfico de las cartelas con la paleta joya */
  function harmonizeLabelColor(cssColor) {
    if (!cssColor || typeof cssColor !== "string" || !cssColor.startsWith("#")) return cssColor;
    try {
      const c = new THREE.Color(cssColor);
      const hsl = { h: 0, s: 0, l: 0 };
      c.getHSL(hsl);
      if (hsl.s < 0.25) return cssColor;

      let h = hsl.h;
      if (h >= 0.91 && h <= 0.985) h = 0.982;
      const s = THREE.MathUtils.clamp(hsl.s, 0.58, 0.82);
      const l = THREE.MathUtils.clamp(hsl.l, 0.24, 0.38);
      c.setHSL(h, s, l);
      return `#${c.getHexString()}`;
    } catch (_) {
      return cssColor;
    }
  }

  window.Scene3DMaterials = {
    harmonizeMetalHex,
    harmonizeCeramicHex,
    harmonizeChassisHex,
    harmonizeTogaHex,
    harmonizeGlassHex,
    harmonizeLabelColor,

    /** Basalto / pizarra arquitectónica mate micro-texturada */
    graniteMat(color = 0x1e293b, roughness = 0.56, metalness = 0.14) {
      const tex = getSlateTexture();
      return new THREE.MeshStandardMaterial({
        color,
        roughness: Math.max(0.42, roughness),
        metalness,
        bumpMap: tex,
        bumpScale: 0.004,
        envMapIntensity: 0.72
      });
    },

    /** Latón champán satinado con reflejos de estudio IBL */
    brassMat(color = 0xcfa346, roughness = 0.28, metalness = 0.88) {
      const tex = getBrushedMetalTexture();
      return new THREE.MeshStandardMaterial({
        color: harmonizeMetalHex(color),
        roughness: Math.max(0.24, roughness),
        metalness,
        roughnessMap: tex,
        envMapIntensity: 1.20
      });
    },

    /** Oro satinado armónico (sin brillo neón plástico) */
    goldMat(color = 0xe2b84a) {
      const tex = getBrushedMetalTexture();
      return new THREE.MeshStandardMaterial({
        color: harmonizeMetalHex(color),
        roughness: 0.22,
        metalness: 0.92,
        roughnessMap: tex,
        envMapIntensity: 1.26
      });
    },

    /** Cerámica / porcelana mate editorial cálida */
    marbleMat(color = 0xf6f2ea, roughness = 0.58) {
      const tex = getCeramicTexture();
      return new THREE.MeshStandardMaterial({
        color: harmonizeCeramicHex(color),
        roughness: Math.max(0.50, roughness),
        metalness: 0.02,
        map: tex,
        bumpMap: tex,
        bumpScale: 0.0025,
        envMapIntensity: 0.56
      });
    },

    /** Acrílico óptico / vidrio joya de estudio */
    glassMat(color = 0xf6f2ea, opts = {}) {
      const cleanOpts = { ...opts };
      delete cleanOpts.transmission;
      delete cleanOpts.thickness;
      delete cleanOpts.ior;

      return new THREE.MeshPhysicalMaterial({
        color: harmonizeGlassHex(color),
        roughness: cleanOpts.roughness !== undefined ? cleanOpts.roughness : 0.14,
        metalness: 0.08,
        transparent: true,
        opacity: cleanOpts.opacity !== undefined ? cleanOpts.opacity : 0.68,
        clearcoat: 0.94,
        clearcoatRoughness: 0.08,
        reflectivity: 0.85,
        envMapIntensity: 1.22,
        ...cleanOpts,
        transmission: 0
      });
    }
  };
})();
