/**
 * =============================================================================
 * OBJETOS 3D — BLOQUE II: ESCULTURAS 6 A 10
 * Presentación de Tesina • CURZAS - UNCo
 * =============================================================================
 * Representación visual concreta y pertinente de la Sección 2 (Tiempo 1):
 * 6. anim_06: Maqueta Geodésica de la República Argentina y Río Negro (Conservada Oficial)
 * 7. anim_07: Red de Aulas Híbridas y Terminales Conectadas (Res. CD-CURZA N° 196/2022)
 * 8. anim_08: Prisma de Ruptura y Refracción Epistemológica (Wainerman & Sautu, 2011)
 * 9. anim_09: Balanza Dual de Tensión Normativa (Art. 75 Cesantía vs. Art. 76 Capacitación)
 * 10. anim_10: Pentágono Orbital de Factibilidad (Núcleo Pregunta y 5 Sellos de Viabilidad)
 */

window.Presentation3D_Objects = window.Presentation3D_Objects || {};

// ──────────────────────────────────────────────────────────────────────────
// 6. EL CURZAS EN EL TERRITORIO: Maqueta Geodésica de Argentina y Río Negro
//    (Mapas continentales, Malvinas, Antártida y alto relieve de Río Negro)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_06"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.95);

    const buildShapeFromPts = (pts) => {
      const s = new THREE.Shape();
      pts.forEach(([x, z], idx) => {
        if (idx === 0) s.moveTo(x, -z);
        else s.lineTo(x, -z);
      });
      s.closePath();
      return s;
    };

    // 1. Mar Argentino / Océano Atlántico Sur (elevado sobre la meseta de mármol y = -1.0385)
    const oceanPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.88, 1.91, 0.024, 64),
      engine.graniteMat(0x071a33, 0.25, 0.45)
    );
    oceanPlate.position.y = -1.026;
    oceanPlate.receiveShadow = true;
    g.add(oceanPlate);

    const oceanRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.89, 0.022, 16, 64),
      engine.brassMat(0xd4af37)
    );
    oceanRim.rotation.x = Math.PI / 2;
    oceanRim.position.y = -1.015;
    g.add(oceanRim);

    const seaWater = new THREE.Mesh(
      new THREE.CylinderGeometry(1.86, 1.86, 0.016, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0369a1,
        emissive: 0x072642,
        emissiveIntensity: 0.35,
        roughness: 0.16,
        metalness: 0.18,
        transparent: true,
        opacity: 0.86
      })
    );
    seaWater.position.y = -1.012;
    seaWater.receiveShadow = true;
    g.add(seaWater);

    // Cartela cartográfica técnica en latón grabado con pie anclado limpiamente dentro del plato oceánico
    const cartoucheGroup = new THREE.Group();
    cartoucheGroup.position.set(-1.00, -0.71, 0.86);
    cartoucheGroup.rotation.y = Math.PI * 0.12;

    const cartouche = engine.createEngravedPlaque(
      0.98,
      0.38,
      "CURZAS — UNCo (2027)",
      "Sede Viedma + Red de 10 Nodos (Res. 135/22)",
      ["HORIZONTE: MAYO–NOVIEMBRE 2027", "RÍO NEGRO"],
      { theme: "dark" }
    );
    cartouche.rotation.x = -Math.PI * 0.16;
    cartoucheGroup.add(cartouche);

    const plaqueFoot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.020, 0.028, 0.29, 16),
      engine.brassMat(0xd4af37)
    );
    plaqueFoot.position.set(0, -0.16, -0.02);
    cartoucheGroup.add(plaqueFoot);

    const plaqueBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.105, 0.022, 24),
      engine.brassMat(0xd4af37)
    );
    plaqueBase.position.set(0, -0.295, -0.02);
    cartoucheGroup.add(plaqueBase);
    g.add(cartoucheGroup);

    // Rosa de los vientos / Dial de orientación geodésica despejado + aguja dorada móvil
    const compassRose = engine.createGraduatedDial(0.24, {
      title: "N",
      sub: "SUR",
      divisions: 36,
      theme: "dark"
    });
    compassRose.position.set(-1.14, -0.986, -0.68);
    g.add(compassRose);

    const compassNeedle = new THREE.Group();
    compassNeedle.position.set(-1.14, -0.964, -0.68);
    const nRed = new THREE.Mesh(
      new THREE.ConeGeometry(0.018, 0.145, 4),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.25 })
    );
    nRed.rotation.x = Math.PI / 2;
    nRed.position.z = 0.072;
    const nGold = new THREE.Mesh(
      new THREE.ConeGeometry(0.016, 0.115, 4),
      engine.goldMat(0xe2b84a)
    );
    nGold.rotation.x = -Math.PI / 2;
    nGold.position.z = -0.058;
    const nPin = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), engine.goldMat(0xe2b84a));
    compassNeedle.add(nRed, nGold, nPin);
    g.add(compassNeedle);
    engine.anim06_compassNeedle = compassNeedle;

    // 1.B. Territorio Continental Argentino + Tierra del Fuego (Coordenadas Geodésicas 50m)
    const argPts = [[0.626, -0.6913], [0.6044, -0.6561], [0.5904, -0.5654], [0.574, -0.539], [0.5705, -0.4475], [0.5513, -0.4343], [0.5392, -0.3859], [0.5484, -0.3393], [0.5384, -0.3296], [0.5539, -0.2962], [0.6302, -0.2363], [0.6119, -0.1888], [0.6308, -0.1536], [0.6557, -0.1457], [0.6512, -0.0955], [0.5867, 0.0039], [0.5412, 0.0347], [0.3377, 0.0831], [0.2538, 0.0664], [0.2559, 0.1051], [0.2727, 0.1166], [0.2638, 0.1174], [0.2664, 0.157], [0.2475, 0.1896], [0.2568, 0.231], [0.2471, 0.2503], [0.1652, 0.2741], [0.082, 0.2371], [0.0687, 0.2433], [0.0754, 0.3568], [0.1127, 0.3858], [0.1335, 0.3823], [0.125, 0.3674], [0.1537, 0.3577], [0.1646, 0.4096], [0.1374, 0.4254], [0.1082, 0.3929], [0.0772, 0.407], [0.1194, 0.4334], [0.0603, 0.4862], [0.0588, 0.5557], [0.0367, 0.5821], [0.038, 0.6129], [0.0037, 0.6094], [-0.0421, 0.6349], [-0.0799, 0.7044], [-0.0729, 0.7387], [-0.0268, 0.7889], [0.0293, 0.8021], [0.0349, 0.8382], [0.0088, 0.861], [0.0333, 0.8707], [-0.0605, 0.9596], [-0.0813, 1.0502], [-0.1005, 1.0608], [-0.1255, 1.03], [-0.1239, 1.0467], [-0.1417, 1.052], [-0.1092, 1.0661], [-0.1372, 1.0854], [-0.1566, 1.1426], [-0.148, 1.1391], [-0.1369, 1.1884], [-0.1586, 1.191], [-0.1306, 1.1998], [-0.0967, 1.2553], [-0.1828, 1.2289], [-0.2922, 1.2245], [-0.3203, 1.1875], [-0.325, 1.1118], [-0.3696, 1.1171], [-0.396, 1.0626], [-0.4066, 1.015], [-0.4027, 0.9913], [-0.3845, 0.9904], [-0.3812, 0.9649], [-0.3592, 0.9455], [-0.3619, 0.9218], [-0.346, 0.8962], [-0.3629, 0.8654], [-0.3559, 0.8311], [-0.3329, 0.8056], [-0.338, 0.773], [-0.3251, 0.7572], [-0.3403, 0.7141], [-0.3268, 0.6956], [-0.3373, 0.663], [-0.3155, 0.6322], [-0.3635, 0.5918], [-0.3136, 0.5909], [-0.3089, 0.5733], [-0.3518, 0.5574], [-0.3467, 0.5178], [-0.3662, 0.4668], [-0.3568, 0.4571], [-0.3846, 0.4351], [-0.3883, 0.37], [-0.3664, 0.3524], [-0.3891, 0.2327], [-0.3768, 0.2054], [-0.3832, 0.1403], [-0.3713, 0.1368], [-0.3666, 0.0778], [-0.3318, 0.0488], [-0.3588, -0.0251], [-0.3664, -0.1061], [-0.3593, -0.1342], [-0.3153, -0.1747], [-0.3314, -0.246], [-0.2998, -0.3296], [-0.2857, -0.3366], [-0.2882, -0.4194], [-0.3077, -0.4264], [-0.3049, -0.4546], [-0.3342, -0.525], [-0.3266, -0.5355], [-0.3533, -0.5698], [-0.3532, -0.5918], [-0.3359, -0.6182], [-0.3284, -0.6737], [-0.3043, -0.693], [-0.3227, -0.7678], [-0.2981, -0.8479], [-0.262, -0.891], [-0.2398, -0.9588], [-0.1988, -0.9746], [-0.2216, -1.0186], [-0.2084, -1.0468], [-0.2254, -1.1049], [-0.2091, -1.1401], [-0.2208, -1.1806], [-0.1293, -1.2334], [-0.1038, -1.324], [-0.1196, -1.3398], [-0.0808, -1.3926], [-0.0524, -1.4023], [-0.0414, -1.4296], [-0.0043, -1.4032], [0.0911, -1.3918], [0.114, -1.339], [0.1465, -1.4094], [0.2346, -1.412], [0.3076, -1.3187], [0.3792, -1.258], [0.4702, -1.2281], [0.6451, -1.119], [0.6506, -1.1014], [0.6051, -1.0442], [0.5622, -0.9447], [0.7298, -0.9236], [0.753, -0.9438], [0.7868, -0.9359], [0.8683, -1.0134], [0.8853, -1.097], [0.9222, -1.1022], [0.9419, -1.089], [0.955, -1.0345], [0.9358, -0.9614], [0.8555, -0.9236], [0.7814, -0.8664], [0.7834, -0.8506], [0.768, -0.8514], [0.626, -0.6913]];
    const tdfPts = [[-0.0956, 1.4788], [-0.1072, 1.2852], [-0.0841, 1.323], [-0.0943, 1.3213], [-0.0964, 1.3389], [-0.0787, 1.3433], [-0.0696, 1.3653], [-0.03, 1.4084], [0.0256, 1.4506], [0.08, 1.4638], [0.0656, 1.4841], [0.0134, 1.4946], [-0.0184, 1.4832], [-0.0956, 1.4788]];

    const argExtrudeOpts = {
      depth: 0.048,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2
    };
    const argMat = engine.marbleMat(0xdce6f2, 0.35);
    const argEdgeMat = new THREE.LineBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.5 });

    [argPts, tdfPts].forEach((pts) => {
      const geo = new THREE.ExtrudeGeometry(buildShapeFromPts(pts), argExtrudeOpts);
      const mesh = new THREE.Mesh(geo, argMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = -1.010;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 24), argEdgeMat));
      g.add(mesh);
    });

    // 1.C. Islas Malvinas (Gran Malvina e Isla Soledad en relieve alabastro con borde dorado sobre el Mar Argentino)
    const malvGranPts = [[0.4005, 1.1517], [0.4122, 1.1541], [0.4304, 1.1427], [0.4404, 1.1504], [0.4669, 1.1453], [0.4728, 1.1389], [0.4818, 1.1478], [0.4263, 1.2168], [0.4011, 1.2193], [0.3882, 1.2397], [0.3645, 1.2448], [0.3441, 1.2282], [0.3603, 1.2142], [0.3738, 1.2142], [0.4025, 1.1913], [0.3996, 1.1849], [0.3819, 1.19], [0.376, 1.1836], [0.4033, 1.1746], [0.3828, 1.1555], [0.3789, 1.1389], [0.4005, 1.1517]];
    const malvSolPts = [[0.5166, 1.1275], [0.5281, 1.135], [0.5497, 1.1338], [0.5532, 1.1402], [0.5504, 1.1466], [0.5416, 1.1466], [0.5419, 1.1541], [0.56, 1.1657], [0.5623, 1.1669], [0.5596, 1.1517], [0.5623, 1.1466], [0.5849, 1.1427], [0.597, 1.1594], [0.5845, 1.1669], [0.5973, 1.1746], [0.5926, 1.1836], [0.524, 1.2129], [0.5249, 1.2333], [0.4824, 1.2232], [0.4914, 1.2423], [0.4699, 1.2461], [0.4644, 1.2601], [0.4549, 1.2512], [0.4462, 1.2384], [0.4468, 1.2307], [0.4562, 1.2168], [0.4541, 1.2104], [0.4801, 1.1874], [0.4963, 1.181], [0.4949, 1.1555], [0.5127, 1.1389], [0.5111, 1.1275], [0.5166, 1.1275]];

    const malvinasGroup = new THREE.Group();
    const malvExtrudeOpts = {
      depth: 0.056,
      bevelEnabled: true,
      bevelThickness: 0.010,
      bevelSize: 0.007,
      bevelSegments: 2
    };
    const malvMat = engine.marbleMat(0xfef9e7, 0.22);
    const malvEdgeMat = new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.92 });

    [malvGranPts, malvSolPts].forEach((pts) => {
      const geo = new THREE.ExtrudeGeometry(buildShapeFromPts(pts), malvExtrudeOpts);
      const islandMesh = new THREE.Mesh(geo, malvMat);
      islandMesh.rotation.x = -Math.PI / 2;
      islandMesh.position.y = -1.010;
      islandMesh.castShadow = true;
      islandMesh.receiveShadow = true;
      islandMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 16), malvEdgeMat));
      malvinasGroup.add(islandMesh);
    });

    // Plataforma submarina sutil alrededor de Malvinas para resaltarlas sobre el Mar Argentino
    const malvHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.14, 0.165, 36),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    malvHalo.rotation.x = -Math.PI / 2;
    malvHalo.position.set(0.47, -1.002, 1.19);
    malvinasGroup.add(malvHalo);
    g.add(malvinasGroup);

    // 1.D. Sector Antártico Argentino (Carta Bicontinental encuadrada y completa)
    const antGroup = new THREE.Group();
    const antApexX = 1.02;
    const antApexZ = 1.24;
    const antRadius = 0.74;
    const antHalfAng = 0.46; // ~26° semiapertura del huso 74°W–25°W

    // Base triangular con arco polar superior (60°S) en relieve oceánico azul profundo
    const sectorShape = new THREE.Shape();
    sectorShape.moveTo(antApexX, -antApexZ);
    const arcSteps = 20;
    for (let i = 0; i <= arcSteps; i++) {
      const ang = -antHalfAng + (i / arcSteps) * (antHalfAng * 2);
      const px = antApexX + Math.sin(ang) * antRadius;
      const pz = antApexZ - Math.cos(ang) * antRadius;
      sectorShape.lineTo(px, -pz);
    }
    sectorShape.closePath();

    const sectorGeo = new THREE.ExtrudeGeometry(sectorShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2
    });
    const sectorMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.30,
      metalness: 0.14
    });
    const sectorMesh = new THREE.Mesh(sectorGeo, sectorMat);
    sectorMesh.rotation.x = -Math.PI / 2;
    sectorMesh.position.y = -1.010;
    sectorMesh.receiveShadow = true;
    sectorMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(sectorGeo, 20),
      new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.90 })
    ));
    antGroup.add(sectorMesh);

    // Península Antártica (escalada 0.82 dentro del sector para que no sobresalga del vértice dorado)
    const rawPeninsulaPts = [
      [0.86, 0.72], [0.89, 0.68], [0.92, 0.65], [0.93, 0.69],
      [0.90, 0.76], [0.93, 0.82], [1.00, 0.85], [1.09, 0.85],
      [1.17, 0.88], [1.21, 0.96], [1.15, 1.08], [1.06, 1.16],
      [0.97, 1.08], [0.89, 0.95], [0.84, 0.83]
    ];
    const peninsulaPts = rawPeninsulaPts.map(([px, pz]) => [
      1.02 + (px - 1.02) * 0.82,
      0.86 + (pz - 0.90) * 0.82
    ]);
    const iceShelfGeo = new THREE.ExtrudeGeometry(buildShapeFromPts(peninsulaPts), {
      depth: 0.044,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2
    });
    const iceMat = engine.marbleMat(0xf8fafc, 0.20);
    const iceMesh = new THREE.Mesh(iceShelfGeo, iceMat);
    iceMesh.rotation.x = -Math.PI / 2;
    iceMesh.position.y = -0.992;
    iceMesh.castShadow = true;
    iceMesh.receiveShadow = true;
    iceMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(iceShelfGeo, 22),
      new THREE.LineBasicMaterial({ color: 0x1e3a8a, transparent: true, opacity: 0.65 })
    ));
    antGroup.add(iceMesh);

    // Pareja de pingüinos antárticos esculpidos sobre la plataforma polar
    const makePenguin = (px, pz, yaw, scale = 1.0) => {
      const p = new THREE.Group();
      const darkFeather = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.1 });
      const whiteBelly = engine.marbleMat(0xffffff, 0.35);
      const orangeBeak = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 14), darkFeather);
      body.scale.set(0.95, 1.38, 0.88);
      body.position.y = 0.036;
      p.add(body);

      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.023, 14, 12), whiteBelly);
      belly.scale.set(0.84, 1.18, 0.66);
      belly.position.set(0, 0.033, 0.011);
      p.add(belly);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.019, 14, 14), darkFeather);
      head.position.set(0, 0.075, 0.004);
      p.add(head);

      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.005, 0.016, 10), orangeBeak);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.074, 0.023);
      p.add(beak);

      [-0.026, 0.026].forEach((wx) => {
        const wing = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), darkFeather);
        wing.scale.set(0.35, 1.65, 0.55);
        wing.position.set(wx, 0.038, 0);
        wing.rotation.z = wx < 0 ? 0.25 : -0.25;
        p.add(wing);
      });

      [-0.010, 0.010].forEach((fx) => {
        const foot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), orangeBeak);
        foot.scale.set(0.8, 0.45, 1.4);
        foot.position.set(fx, 0.003, 0.012);
        p.add(foot);
      });

      p.position.set(px, -0.942, pz);
      p.rotation.y = yaw;
      p.scale.setScalar(scale);
      return p;
    };

    antGroup.add(makePenguin(0.995, 0.915, 0.22, 1.06));
    antGroup.add(makePenguin(1.055, 0.930, -0.24, 0.94));

    // Mini bandera argentina ondeando en la Antártida (reemplaza el cartel flotante que tapaba la vela)
    const makeArgFlagTex = () => {
      const c = document.createElement("canvas");
      c.width = 128; c.height = 84;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(0, 0, 128, 28);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 28, 128, 28);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(0, 56, 128, 28);
      ctx.fillStyle = "#eab308";
      ctx.beginPath(); ctx.arc(64, 42, 9, 0, Math.PI * 2); ctx.fill();
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      return tex;
    };
    const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.22, 8), engine.goldMat(0xe2b84a));
    antPole.position.set(0.935, -0.835, 0.80);
    antGroup.add(antPole);
    const flagGeo = new THREE.PlaneGeometry(0.115, 0.072, 6, 2);
    flagGeo.translate(0.058, 0, 0);
    const antFlag = new THREE.Mesh(
      flagGeo,
      new THREE.MeshBasicMaterial({ map: makeArgFlagTex(), side: THREE.DoubleSide, toneMapped: false })
    );
    antFlag.position.set(0.935, -0.76, 0.80);
    antGroup.add(antFlag);
    engine.anim06_antFlag = antFlag;

    // 2 pequeñas nubes estilizadas flotando suaves sobre la Patagonia y el Atlántico
    engine.anim06_clouds = [];
    const cloudMat = engine.marbleMat(0xffffff, 0.65);
    [
      { x: -0.62, y: -0.34, z: -0.22, s: 1.0 },
      { x:  0.88, y: -0.30, z: -0.62, s: 0.82 }
    ].forEach((cl, idx) => {
      const cGrp = new THREE.Group();
      [[-0.06, 0, 0, 0.048], [0, 0.022, 0, 0.062], [0.065, -0.004, 0.01, 0.044]].forEach(([cx, cy, cz, r]) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMat);
        p.scale.set(1.2, 0.72, 0.9);
        p.position.set(cx, cy, cz);
        cGrp.add(p);
      });
      cGrp.position.set(cl.x, cl.y, cl.z);
      cGrp.scale.setScalar(cl.s);
      g.add(cGrp);
      engine.anim06_clouds.push({ mesh: cGrp, baseX: cl.x, baseY: cl.y, idx });
    });

    g.add(antGroup);

    // 2. PROVINCIA DE RÍO NEGRO EN ALTO RELIEVE DE LATÓN DORADO (ALINEADA SOBRE NORPATAGONIA)
    const rnPts = [[-0.155, -0.0418], [-0.0822, -0.0128], [0.0019, 0.0224], [0.0713, 0.0541], [0.1345, 0.0831], [0.1821, 0.121], [0.1816, 0.2002], [0.212, 0.2354], [0.2217, 0.2626], [0.1698, 0.2732], [0.1234, 0.2644], [0.0767, 0.2371], [0.0682, 0.2556], [0.0727, 0.2996], [0.0726, 0.348], [-0.3714, 0.348], [-0.379, 0.3084], [-0.3786, 0.2688], [-0.3518, 0.2556], [-0.3235, 0.2354], [-0.2709, 0.1966], [-0.2154, 0.1474], [-0.159, 0.0946], [-0.1351, 0.0796], [-0.1558, 0.018], [-0.155, -0.0418]];
    const rnGeo = new THREE.ExtrudeGeometry(buildShapeFromPts(rnPts), {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.009,
      bevelSegments: 2
    });
    const rnMesh = new THREE.Mesh(rnGeo, engine.brassMat(0xd4af37));
    rnMesh.rotation.x = -Math.PI / 2;
    rnMesh.position.y = -0.960;
    rnMesh.castShadow = true;
    rnMesh.receiveShadow = true;
    rnMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(rnGeo, 24), new THREE.LineBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.55 })));
    g.add(rnMesh);

    // 3. SEDES DEL CURZAS: Viedma y los 10 Nodos Territoriales (Res. CD N° 135/2022)
    engine.sedes06 = [
      { id: "viedma", nombre: "VIEDMA", subtitulo: "Sede Central Académica", tipo: "Sede Cabecera", x: 0.2033, z: 0.2442, isCentral: true, colorGem: 0xffd700 },
      { id: "san_antonio", nombre: "SAO / LAS GRUTAS", subtitulo: "Costa Atlántica / Golfo San Matías", tipo: "Nodo Territorial", x: 0.0773, z: 0.2318, isCentral: false, colorGem: 0x38bdf8 },
      { id: "sierra_grande", nombre: "SIERRA GRANDE", subtitulo: "Costa Atlántica Sur", tipo: "Nodo Territorial", x: 0.0505, z: 0.3137, isCentral: false, colorGem: 0x38bdf8 },
      { id: "conesa", nombre: "GENERAL CONESA", subtitulo: "Valle Conesa / Nexo Vial", tipo: "Nodo Territorial", x: 0.1097, z: 0.1808, isCentral: false, colorGem: 0x38bdf8 },
      { id: "rio_colorado", nombre: "RÍO COLORADO", subtitulo: "Valle del Río Colorado / Noreste", tipo: "Nodo Territorial", x: 0.1338, z: 0.0875, isCentral: false, colorGem: 0x38bdf8 },
      { id: "valcheta", nombre: "VALCHETA", subtitulo: "Portal Línea Sur", tipo: "Nodo Territorial", x: -0.0041, z: 0.2318, isCentral: false, colorGem: 0x38bdf8 },
      { id: "ramos_mexia", nombre: "RAMOS MEXÍA", subtitulo: "Meseta Central / RN 23", tipo: "Nodo Territorial", x: -0.0754, z: 0.2169, isCentral: false, colorGem: 0x38bdf8 },
      { id: "sierra_colorada", nombre: "SIERRA COLORADA", subtitulo: "Centro Geográfico Provincial", tipo: "Nodo Territorial", x: -0.1113, z: 0.223, isCentral: false, colorGem: 0x38bdf8 },
      { id: "los_menucos", nombre: "LOS MENUCOS", subtitulo: "Región Sur Central / RN 23", tipo: "Nodo Territorial", x: -0.1323, z: 0.2459, isCentral: false, colorGem: 0x38bdf8 },
      { id: "maquinchao", nombre: "MAQUINCHAO", subtitulo: "Línea Sur Centro-Oeste", tipo: "Nodo Territorial", x: -0.171, z: 0.282, isCentral: false, colorGem: 0x38bdf8 },
      { id: "ing_jacobacci", nombre: "ING. JACOBACCI", subtitulo: "Línea Sur Oeste / RN 23", tipo: "Nodo Territorial", x: -0.2267, z: 0.289, isCentral: false, colorGem: 0x38bdf8 }
    ];

    engine.nodeGems06 = [];
    engine.nodeArcs06 = [];
    const viedmaSede = engine.sedes06[0];
    // Origen de los 10 arcos elevado en la esfera-faro dorada (separado totalmente del David)
    const viedmaPos = new THREE.Vector3(viedmaSede.x, -0.46, viedmaSede.z);

    // Luz cálida de Sede Viedma
    const viedmaLight = new THREE.PointLight(0xffd700, 1.3, 1.8);
    viedmaLight.position.set(viedmaSede.x, -0.42, viedmaSede.z);
    g.add(viedmaLight);

    // Luz dinámica de escaneo radar
    const radarPingLight = new THREE.PointLight(0x38bdf8, 0.9, 1.2);
    radarPingLight.position.set(viedmaSede.x, -0.68, viedmaSede.z);
    g.add(radarPingLight);
    engine.anim06_radarLight = radarPingLight;

    engine.sedes06.forEach((sede) => {
      const pinGroup = new THREE.Group();
      if (sede.isCentral) {
        // Sede Central Viedma: Torre-faro clásica de mármol y latón desde cuya esfera irradian los 10 arcos
        const baseRing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.056, 0.068, 0.036, 24),
          engine.graniteMat(0x1e293b, 0.52, 0.16)
        );
        baseRing.position.y = -0.858;
        pinGroup.add(baseRing);

        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.038, 0.34, 24),
          engine.marbleMat(0xf6f2ea, 0.45)
        );
        col.position.y = -0.67;
        pinGroup.add(col);

        const capital = new THREE.Mesh(
          new THREE.CylinderGeometry(0.038, 0.024, 0.028, 24),
          engine.goldMat(0xe2b84a)
        );
        capital.position.y = -0.50;
        pinGroup.add(capital);

        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.036, 20, 20),
          new THREE.MeshStandardMaterial({
            color: 0xffd700,
            roughness: 0.08,
            metalness: 0.35,
            emissive: 0xb45309,
            emissiveIntensity: 0.48,
            transparent: true,
            opacity: 0.96
          })
        );
        orb.position.y = -0.46;
        pinGroup.add(orb);
        engine.nodeGems06.push({ mesh: orb, sede });

        const beaconHalo = engine.createBrassArmillaryRing(0.062, 0.0045);
        beaconHalo.position.y = -0.46;
        pinGroup.add(beaconHalo);
        engine.anim06_beaconHalo = beaconHalo;

        // David "Alma Mater CURZAS" apartado con pedestal propio en la terraza oriental frente a la cámara
        const davidGroup = new THREE.Group();
        davidGroup.position.set(0.34, 0, 0.02);

        const dPedBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.095, 0.112, 0.13, 28),
          engine.graniteMat(0x1e293b, 0.52, 0.16)
        );
        dPedBase.position.y = -0.845;
        dPedBase.castShadow = true;
        dPedBase.receiveShadow = true;
        davidGroup.add(dPedBase);

        const dPedTop = new THREE.Mesh(
          new THREE.CylinderGeometry(0.088, 0.092, 0.014, 28),
          engine.marbleMat(0xf6f2ea, 0.48)
        );
        dPedTop.position.y = -0.774;
        dPedTop.receiveShadow = true;
        davidGroup.add(dPedTop);

        const dPedRim = new THREE.Mesh(
          new THREE.TorusGeometry(0.093, 0.006, 10, 32),
          engine.goldMat(0xe2b84a)
        );
        dPedRim.rotation.x = Math.PI / 2;
        dPedRim.position.y = -0.772;
        davidGroup.add(dPedRim);

        const almaFig = engine.createClassicalFigure({
          scale: 0.28,
          pose: "open",
          togaColor: 0x0f2d59,
          laurel: true
        });
        almaFig.position.y = -0.767;
        almaFig.rotation.y = -0.26;
        davidGroup.add(almaFig);
        engine.anim06_almaFig = almaFig;

        pinGroup.add(davidGroup);
      } else {
        // Balizas de los 10 Nodos (proporcionadas sin colisión)
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.007, 0.14, 12), engine.brassMat());
        mast.position.y = -0.81;
        pinGroup.add(mast);

        const gem = new THREE.Mesh(
          new THREE.SphereGeometry(0.015, 16, 16),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x0284c7,
            emissiveIntensity: 0.55,
            roughness: 0.2,
            metalness: 0.1
          })
        );
        gem.position.y = -0.73;
        pinGroup.add(gem);
        engine.nodeGems06.push({ mesh: gem, sede });

        // Arco de transmisión desde la esfera-faro de Viedma
        const nodeTarget = new THREE.Vector3(sede.x, -0.73, sede.z);
        const dist = viedmaPos.distanceTo(nodeTarget);
        const mid = new THREE.Vector3().addVectors(viedmaPos, nodeTarget).multiplyScalar(0.5);
        mid.y = -0.34 + dist * 0.42;

        const curve = new THREE.QuadraticBezierCurve3(viedmaPos, mid, nodeTarget);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.0026, 6, false),
          new THREE.MeshStandardMaterial({ color: 0xe6b800, roughness: 0.2, metalness: 0.8, emissive: 0x996515, emissiveIntensity: 0.15, transparent: true, opacity: 0.78 })
        );
        g.add(tube);

        const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfffad0 }));
        pulse.position.copy(nodeTarget);
        g.add(pulse);

        engine.nodeArcs06.push({ mesh: tube, curve, pulse, target: nodeTarget });
      }

      pinGroup.position.set(sede.x, 0, sede.z);
      g.add(pinGroup);
    });

    const activeHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.016, 0.032, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
    );
    activeHalo.rotation.x = -Math.PI / 2;
    activeHalo.position.set(viedmaSede.x, -0.874, viedmaSede.z);
    g.add(activeHalo);
    engine.nodeActiveHalo06 = activeHalo;

    // Único título superior limpio (eliminando los 3 carteles flotantes que tapaban la brújula, Viedma y el velero)
    const lblTerritorio = engine.createLabelSprite(
      "UBICACIÓN ESPACIO–TEMPORAL",
      "CURZAS–UNCo • Viedma, 10 Nodos y Mapa Bicontinental (2027)",
      "#0f2d59",
      true,
      { x: 1.62 }
    );
    lblTerritorio.position.set(0.0, 0.74, -0.45);
    g.add(lblTerritorio);

    // 4. Velero con David Capitán navegando el Mar Argentino (entre Patagonia, Malvinas y Antártida)
    const seaY = -1.004;
    const shipCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, seaY, 0.80),
      new THREE.Vector3(0.48, seaY, 0.68),
      new THREE.Vector3(0.76, seaY, 0.42),
      new THREE.Vector3(1.06, seaY, 0.08),
      new THREE.Vector3(1.16, seaY, -0.38)
    ]);

    const shipGrp = new THREE.Group();
    const woodHullMat = new THREE.MeshStandardMaterial({ color: 0x7c4a1d, roughness: 0.68, metalness: 0.06 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xc2935a, roughness: 0.72, metalness: 0.04 });
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xfaf4e6, roughness: 0.55, metalness: 0.04, side: THREE.DoubleSide
    });
    const goldMatShip = engine.goldMat(0xe2b84a);

    const hullShape = new THREE.Shape();
    hullShape.moveTo(0, 0.21);
    hullShape.quadraticCurveTo(0.088, 0.09, 0.080, -0.09);
    hullShape.lineTo(0.056, -0.17);
    hullShape.lineTo(-0.056, -0.17);
    hullShape.lineTo(-0.080, -0.09);
    hullShape.quadraticCurveTo(-0.088, 0.09, 0, 0.21);
    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.072, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2
    });
    const hullMesh = new THREE.Mesh(hullGeo, woodHullMat);
    hullMesh.rotation.x = -Math.PI / 2;
    hullMesh.position.y = 0.012;
    hullMesh.castShadow = true;
    shipGrp.add(hullMesh);

    const deckMesh = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.012, 0.25), deckMat);
    deckMesh.position.set(0, 0.090, -0.015);
    shipGrp.add(deckMesh);

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.38, 10), woodHullMat);
    mast.position.set(0, 0.28, -0.06);
    mast.castShadow = true;
    shipGrp.add(mast);

    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.23, 8), goldMatShip);
    boom.rotation.z = Math.PI / 2;
    boom.position.set(0, 0.35, -0.06);
    shipGrp.add(boom);

    const sailGeo = new THREE.PlaneGeometry(0.20, 0.24, 6, 4);
    const sp = sailGeo.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const sx = sp.getX(i);
      const sy = sp.getY(i);
      sp.setZ(i, Math.cos((sy / 0.12) * Math.PI * 0.45) * 0.034 + Math.cos((sx / 0.10) * Math.PI * 0.4) * 0.014);
    }
    sailGeo.computeVertexNormals();
    const sailMesh = new THREE.Mesh(sailGeo, sailMat);
    sailMesh.position.set(0, 0.26, -0.04);
    shipGrp.add(sailMesh);

    const pennant = new THREE.Mesh(
      new THREE.ConeGeometry(0.022, 0.072, 4),
      new THREE.MeshStandardMaterial({ color: 0xb81d38, roughness: 0.48 })
    );
    pennant.rotation.z = -Math.PI / 2;
    pennant.position.set(0.034, 0.465, -0.06);
    shipGrp.add(pennant);

    const captainFig = engine.createClassicalFigure({
      scale: 0.25,
      pose: "open",
      togaColor: 0x123e96,
      laurel: true
    });
    captainFig.position.set(0, 0.096, 0.068);
    shipGrp.add(captainFig);

    shipGrp.scale.setScalar(0.92);
    shipGrp.position.copy(shipCurve.getPoint(0.25));
    g.add(shipGrp);

    const wakeDots = [];
    for (let i = 0; i < 4; i++) {
      const dot = new THREE.Mesh(
        new THREE.CircleGeometry(0.018 + i * 0.008, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62 - i * 0.13, side: THREE.DoubleSide })
      );
      dot.rotation.x = -Math.PI / 2;
      dot.position.y = seaY + 0.006;
      g.add(dot);
      wakeDots.push(dot);
    }

    engine.anim06_ship = { shipGrp, captainFig, shipCurve, wakeDots, seaY };
  },

  animate(engine, t) {
    // Aguja dorada de la brújula orientándose suavemente hacia el nodo activo de Río Negro
    if (engine.anim06_compassNeedle && engine.sedes06 && engine.sedes06.length > 0) {
      const aIdx = Math.floor(t / 3.0) % engine.sedes06.length;
      const nd = engine.sedes06[aIdx];
      const desired = Math.atan2(nd.x - (-1.14), nd.z - (-0.68));
      const d = ((desired - engine.anim06_compassNeedle.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      engine.anim06_compassNeedle.rotation.y += d * 0.06;
    }
    // Bandera argentina ondeando suave en la Antártida
    if (engine.anim06_antFlag) {
      engine.anim06_antFlag.rotation.y = -0.25 + Math.sin(t * 2.8) * 0.14;
      engine.anim06_antFlag.rotation.z = Math.sin(t * 2.1) * 0.04;
    }
    // Deriva serena de nubecitas estilizadas
    if (engine.anim06_clouds) {
      engine.anim06_clouds.forEach(({ mesh, baseX, baseY, idx }) => {
        mesh.position.x = baseX + Math.sin(t * 0.25 + idx * 2.1) * 0.14;
        mesh.position.y = baseY + Math.cos(t * 0.65 + idx) * 0.015;
      });
    }
    // Velero con David Capitán navegando el Mar Argentino
    const S = engine.anim06_ship;
    if (S) {
      const phaseU = t * 0.22;
      const u = 0.5 + Math.sin(phaseU) * 0.44;
      const dir = Math.cos(phaseU) >= 0 ? 1 : -1;
      const pos = S.shipCurve.getPoint(u);
      const tan = S.shipCurve.getTangent(u);
      const targetYaw = Math.atan2(tan.x * dir, tan.z * dir);

      S.shipGrp.position.set(pos.x, S.seaY + Math.sin(t * 2.4) * 0.008, pos.z);
      const dYaw = ((targetYaw - S.shipGrp.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      S.shipGrp.rotation.y += dYaw * 0.10;
      S.shipGrp.rotation.z = Math.sin(t * 2.0) * 0.055;
      S.shipGrp.rotation.x = Math.cos(t * 1.7) * 0.030;

      engine.applyDavidPose(S.captainFig, {
        uBreath: 0.04,
        uTorsoPitch: 0.06,
        uTorsoYaw: Math.sin(t * 1.1) * 0.14,
        uHeadPitch: -0.06,
        uHeadYaw: Math.sin(t * 0.95) * 0.22,
        uRightArmX: 0.68,
        uRightArmZ: 0.36,
        uLeftArmX: 1.48,
        uLeftArmZ: 0.24
      }, { style: "curious" });

      S.wakeDots.forEach((dot, i) => {
        const trailU = Math.max(0.02, Math.min(0.98, u - dir * (0.045 + i * 0.036)));
        const wp = S.shipCurve.getPoint(trailU);
        const pulse = 0.85 + Math.sin(t * 3.8 + i) * 0.22;
        dot.position.set(wp.x, S.seaY + 0.006, wp.z);
        dot.scale.set(pulse, pulse, 1);
      });
    }
    if (engine.anim06_beaconHalo) {
      engine.anim06_beaconHalo.rotation.y = t * 0.7;
      engine.anim06_beaconHalo.rotation.x = Math.sin(t * 0.5) * 0.25;
    }
    if (engine.anim06_almaFig) {
      // David presentador en terraza oriental: siempre de frente/3/4, presentando el faro de Viedma con serenidad
      engine.anim06_almaFig.rotation.y = -0.26 + Math.sin(t * 0.65) * 0.14;
      const present = Math.sin(t * 1.6);
      engine.applyDavidPose(engine.anim06_almaFig, {
        uBreath: 0.032,
        uTorsoPitch: 0.02,
        uTorsoYaw: -0.06 + present * 0.06,
        uTorsoRoll: Math.sin(t * 0.9) * 0.02,
        uHeadPitch: -0.02 + Math.sin(t * 1.1) * 0.03,
        uHeadYaw: -0.14 + Math.sin(t * 0.85) * 0.16,
        // Mano izquierda abierta a la altura del pecho presentando el faro; derecha relajada al costado
        uLeftArmX: 1.08 + present * 0.08,
        uLeftArmZ: 0.28,
        uRightArmX: 1.66,
        uRightArmZ: -0.24
      }, { style: "graceful" });
    }
    if (engine.sedes06 && engine.sedes06.length > 0) {
      const cycleDuration = 3.0;
      const activeIdx = Math.floor(t / cycleDuration) % engine.sedes06.length;

      if (activeIdx !== engine.activeNodeIndex06) {
        engine.activeNodeIndex06 = activeIdx;
        const activeNode = engine.sedes06[activeIdx];
        if (window.updateNodeHUD) {
          window.updateNodeHUD(activeNode);
        }
      }

      const activeNode = engine.sedes06[activeIdx];
      if (engine.nodeActiveHalo06) {
        engine.nodeActiveHalo06.position.set(activeNode.x, -0.874, activeNode.z);
        const s = 1.0 + Math.sin(t * 5) * 0.22;
        engine.nodeActiveHalo06.scale.set(s, s, s);
      }

      if (engine.anim06_radarLight) {
        engine.anim06_radarLight.position.set(activeNode.x, -0.71, activeNode.z);
        engine.anim06_radarLight.color.setHex(activeNode.isCentral ? 0xffd700 : 0x38bdf8);
        engine.anim06_radarLight.intensity = 0.85 + Math.sin(t * 5) * 0.3;
      }

      if (engine.nodeGems06) {
        engine.nodeGems06.forEach((item, idx) => {
          if (idx === activeIdx) {
            item.mesh.scale.set(1.35, 1.35, 1.35);
          } else {
            item.mesh.scale.set(1.0, 1.0, 1.0);
          }
        });
      }

      if (engine.nodeArcs06) {
        engine.nodeArcs06.forEach((item, arcIdx) => {
          const prog = (t * 0.45 + arcIdx * 0.10) % 1.0;
          if (item.curve && item.pulse) {
            item.pulse.position.copy(item.curve.getPoint(prog));
          }
        });
      }
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 7. DPTO. ADMINISTRACIÓN PÚBLICA: 3 Zonas Claras (Aula Presencial • Docente • 10 Nodos Híbridos)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_07"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.82, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    const createZoneIsland = (x, z, radius, height, sides = 48) => {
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

    const makeBoardTex = () => {
      const cw = 640, ch = 320;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#0d2346";
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = "#e2b84a";
      ctx.lineWidth = 7;
      ctx.strokeRect(12, 12, cw - 24, ch - 24);
      ctx.textAlign = "center";
      ctx.fillStyle = "#fde68a";
      ctx.font = "800 28px 'Cinzel', Georgia, serif";
      ctx.fillText("DPTO. ADMINISTRACIÓN PÚBLICA", cw / 2, 74);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 24px 'Inter', sans-serif";
      ctx.fillText("LAP  •  CCC Gestión de RR. HH.", cw / 2, 140);
      ctx.fillStyle = "#7dd3fc";
      ctx.font = "700 21px 'Inter', sans-serif";
      ctx.fillText("Sede Viedma + 10 Nodos Híbridos", cw / 2, 200);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 17px 'Inter', sans-serif";
      ctx.fillText("Estatuto UNCo • Ord. 0910/97 • CCT 1246/15", cw / 2, 260);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    const makeNodesScreenTex = () => {
      const cw = 420, ch = 260;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#0b2244";
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 5;
      ctx.strokeRect(10, 10, cw - 20, ch - 20);
      ctx.textAlign = "center";
      ctx.fillStyle = "#f4d172";
      ctx.font = "800 22px 'Inter', sans-serif";
      ctx.fillText("CURSADA SINCRÓNICA", cw / 2, 46);
      ctx.fillStyle = "#bae6fd";
      ctx.font = "700 16px 'Inter', sans-serif";
      ctx.fillText("Res. CD-CURZA N° 196/22", cw / 2, 76);

      // Grilla ordenada 5x2 representando los 10 Nodos conectados en vivo
      const names = ["MEN", "SCO", "VAL", "RME", "SAO", "CON", "RCO", "MAQ", "JAC", "SGR"];
      for (let i = 0; i < 10; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = 62 + col * 74;
        const cy = 128 + row * 68;
        ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
        ctx.fillRect(cx - 28, cy - 22, 56, 44);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 28, cy - 22, 56, 44);
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(cx, cy - 6, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px 'Inter', sans-serif";
        ctx.fillText(names[i], cx, cy + 14);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    };

    const makeMiniBubble = (text, bgHex, borderHex, textHex) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = bgHex;
      ctx.beginPath();
      ctx.arc(64, 64, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = borderHex;
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.fillStyle = textHex;
      ctx.font = "900 54px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 64, 68);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(0.001, 0.001, 1);
      return sp;
    };

    engine.anim07_data = {
      presFigs: [],
      askBubble: null,
      profFig: null,
      profStylus: null,
      remFigs: [],
      remTablet: null,
      liveBubble: null,
      nodeBeads: [],
      pulses: [],
      tmpV: new THREE.Vector3()
    };

    // ══════════════════════════════════════════════════════════════════════
    // ZONA 1 — IZQUIERDA: AULA PRESENCIAL (Estudiantes LAP / RR.HH.)
    // ══════════════════════════════════════════════════════════════════════
    const aulaIsland = createZoneIsland(-1.02, 0.24, 0.56, 0.08, 48);
    const aulaTop = aulaIsland.userData.topY;

    // Dos pupitres universitarios con cuadernos abiertos mirando hacia el Docente
    [
      { x: -0.22, z: 0.14, rotY: 0.55, col: 0x0d8c7b, role: "writer" },
      { x:  0.20, z: 0.22, rotY: 0.42, col: 0x1652c4, role: "asker" }
    ].forEach((st) => {
      const desk = new THREE.Group();
      desk.position.set(st.x + Math.sin(st.rotY) * 0.18, aulaTop, st.z - Math.cos(st.rotY) * 0.18);
      desk.rotation.y = st.rotY;

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.24, 12), brassMat);
      leg.position.y = 0.12;
      desk.add(leg);

      const dTop = new THREE.Mesh(
        engine.getRoundedBoxGeo(0.22, 0.018, 0.14, 0.004, 2),
        slateMat
      );
      dTop.position.y = 0.24;
      dTop.rotation.x = 0.16;
      desk.add(dTop);

      const nb = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.012, 0.095),
        engine.marbleMat(0xfaf5ea, 0.65)
      );
      nb.position.set(0, 0.256, 0);
      nb.rotation.x = 0.16;
      desk.add(nb);
      aulaIsland.add(desk);

      const fig = engine.createClassicalFigure({
        scale: 0.42,
        pose: "open",
        togaColor: st.col
      });
      fig.position.set(st.x, aulaTop, st.z);
      fig.rotation.y = st.rotY;
      let stylus = null;
      if (st.role === "writer") {
        stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.003, 0.135, 8), goldMat);
        fig.add(stylus);
      } else {
        const askBubble = makeMiniBubble("?", "#fef3c7", "#d98a0b", "#92400e");
        askBubble.position.set(st.x, aulaTop + 0.67, st.z);
        aulaIsland.add(askBubble);
        engine.anim07_data.askBubble = { sprite: askBubble, baseY: aulaTop + 0.67 };
      }
      aulaIsland.add(fig);
      engine.anim07_data.presFigs.push({ fig, role: st.role, scale: 0.42, stylus });
    });

    const lblPresencial = engine.createLabelSprite(
      "AULA PRESENCIAL",
      "Estudiantes LAP / RR.HH.",
      "#0d6e66",
      false,
      { x: 0.72 }
    );
    lblPresencial.position.set(-1.02, floorY + 1.02, 0.24);
    g.add(lblPresencial);

    // ══════════════════════════════════════════════════════════════════════
    // ZONA 2 — CENTRO ELEVADO: DOCENTE DE CÁTEDRA (Sede Viedma + Tutoría Virtual)
    // ══════════════════════════════════════════════════════════════════════
    const profIsland = createZoneIsland(0.0, -0.44, 0.58, 0.16, 8);
    const profTop = profIsland.userData.topY;

    // Pizarrón institucional ALTO y 100% DESPEJADO encima de la cabeza del Docente
    const boardGrp = new THREE.Group();
    boardGrp.position.set(0, profTop, -0.22);

    [-0.44, 0.44].forEach((bx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.020, 0.86, 16), brassMat);
      post.position.set(bx, 0.43, 0);
      boardGrp.add(post);
    });

    const bFrame = new THREE.Mesh(
      engine.getRoundedBoxGeo(1.06, 0.46, 0.036, 0.010, 2),
      goldMat
    );
    bFrame.position.set(0, 0.90, 0);
    bFrame.castShadow = true;
    boardGrp.add(bFrame);

    const bFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.39),
      new THREE.MeshBasicMaterial({ map: makeBoardTex(), toneMapped: false })
    );
    bFace.position.set(0, 0.90, 0.021);
    boardGrp.add(bFace);
    profIsland.add(boardGrp);

    // Escritorio de cátedra con libro + laptop de Tutoría Virtual (orientada hacia los 10 Nodos)
    const profDesk = new THREE.Group();
    profDesk.position.set(0.18, profTop, 0.22);
    profDesk.rotation.y = -0.30;

    const pPed = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.20), slateMat);
    pPed.position.y = 0.12;
    profDesk.add(pPed);
    const pTop = new THREE.Mesh(engine.getRoundedBoxGeo(0.44, 0.026, 0.26, 0.006, 2), brassMat);
    pTop.position.y = 0.25;
    profDesk.add(pTop);

    // Laptop de Tutoría Virtual con pantalla celeste
    const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.12), slateMat);
    lapBase.position.set(0.08, 0.27, 0.02);
    profDesk.add(lapBase);
    const lapScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.11, 0.010),
      engine.glassMat(0x38bdf8, { opacity: 0.92, roughness: 0.08 })
    );
    lapScreen.position.set(0.08, 0.325, -0.035);
    lapScreen.rotation.x = -0.18;
    profDesk.add(lapScreen);

    // Libro de cátedra en el otro lado del escritorio
    const profBook = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.10), engine.marbleMat(0xfaf5ea, 0.65));
    profBook.position.set(-0.11, 0.275, 0.02);
    profDesk.add(profBook);
    profIsland.add(profDesk);

    // David Docente: ubicado a la izquierda del escritorio, despejado bajo el pizarrón, con puntero dorado
    const profFig = engine.createClassicalFigure({
      scale: 0.45,
      pose: "open",
      togaColor: 0x123e96,
      laurel: true
    });
    profFig.position.set(-0.18, profTop, 0.06);
    const profStylus = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0055, 0.0085, 0.19, 10),
      goldMat
    );
    profFig.add(profStylus);
    profIsland.add(profFig);
    engine.anim07_data.profFig = profFig;
    engine.anim07_data.profStylus = profStylus;

    const lblDocente = engine.createLabelSprite(
      "DOCENTE DE CÁTEDRA",
      "Sede Viedma + Tutoría Virtual",
      "#b4690e",
      false,
      { x: 0.80 }
    );
    lblDocente.position.set(0.0, floorY + 1.56, -0.44);
    g.add(lblDocente);

    // ══════════════════════════════════════════════════════════════════════
    // ZONA 3 — DERECHA: 10 NODOS HÍBRIDOS (Cursada Sincrónica — Res. 196/22)
    // ══════════════════════════════════════════════════════════════════════
    const nodosIsland = createZoneIsland(1.02, 0.24, 0.56, 0.08, 48);
    const nodosTop = nodosIsland.userData.topY;

    // Pantalla sincrónica limpia mostrando los 10 Nodos (grilla 5x2)
    const screenGrp = new THREE.Group();
    screenGrp.position.set(0.04, nodosTop, -0.18);
    screenGrp.rotation.y = -0.32;

    [-0.18, 0.18].forEach((px) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.42, 12), brassMat);
      leg.position.set(px, 0.21, 0);
      screenGrp.add(leg);
    });
    const sFrame = new THREE.Mesh(engine.getRoundedBoxGeo(0.56, 0.36, 0.030, 0.008, 2), brassMat);
    sFrame.position.set(0, 0.42, 0);
    sFrame.castShadow = true;
    screenGrp.add(sFrame);
    const sFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.50, 0.30),
      new THREE.MeshBasicMaterial({ map: makeNodesScreenTex(), toneMapped: false })
    );
    sFace.position.set(0, 0.42, 0.018);
    screenGrp.add(sFace);
    nodosIsland.add(screenGrp);

    // 10 balizas ordenadas alrededor del borde de la isla representando los 10 Nodos de Río Negro
    engine.nodos07 = [
      { id: "los_menucos", nombre: "LOS MENUCOS", subtitulo: "Región Sur Central", tipo: "Nodo Territorial" },
      { id: "sierra_colorada", nombre: "SIERRA COLORADA", subtitulo: "Centro Geográfico", tipo: "Nodo Territorial" },
      { id: "valcheta", nombre: "VALCHETA", subtitulo: "Portal Línea Sur", tipo: "Nodo Territorial" },
      { id: "ramos_mexia", nombre: "RAMOS MEXÍA", subtitulo: "Meseta de Somuncura", tipo: "Nodo Territorial" },
      { id: "san_antonio", nombre: "SAO / LAS GRUTAS", subtitulo: "Costa Atlántica", tipo: "Nodo Territorial" },
      { id: "conesa", nombre: "GENERAL CONESA", subtitulo: "Valle Conesa", tipo: "Nodo Territorial" },
      { id: "rio_colorado", nombre: "RÍO COLORADO", subtitulo: "Valle Río Colorado", tipo: "Nodo Territorial" },
      { id: "maquinchao", nombre: "MAQUINCHAO", subtitulo: "Línea Sur", tipo: "Nodo Territorial" },
      { id: "ing_jacobacci", nombre: "ING. JACOBACCI", subtitulo: "Línea Sur Oeste", tipo: "Nodo Territorial" },
      { id: "sierra_grande", nombre: "SIERRA GRANDE", subtitulo: "Costa Atlántica Sur", tipo: "Nodo Territorial" }
    ];
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 0.12 + (i / 9) * (Math.PI * 0.76);
      const bx = Math.cos(a) * 0.50;
      const bz = Math.sin(a) * 0.50;
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 12, 12),
        engine.glassMat(0x0284c7, { opacity: 0.92, roughness: 0.10 })
      );
      bead.position.set(bx, nodosTop + 0.026, bz);
      nodosIsland.add(bead);
      engine.anim07_data.nodeBeads.push(bead);
    }

    // 2 Davids Remotos conectados en vivo desde los nodos
    [
      { x: -0.21, z: 0.14, rotY: -0.35, col: 0x0284c7, role: "remoteTablet" },
      { x:  0.22, z: 0.16, rotY: -0.78, col: 0x7c3aed, role: "remotePeer" }
    ].forEach((r) => {
      const fig = engine.createClassicalFigure({
        scale: 0.42,
        pose: "open",
        togaColor: r.col
      });
      fig.position.set(r.x, nodosTop, r.z);
      fig.rotation.y = r.rotY;
      let tablet = null;
      if (r.role === "remoteTablet") {
        tablet = new THREE.Mesh(engine.getRoundedBoxGeo(0.14, 0.17, 0.014, 0.004, 2), slateMat);
        fig.add(tablet);
        engine.anim07_data.remTablet = tablet;
        const liveBubble = makeMiniBubble("●", "#e0f2fe", "#0284c7", "#0369a1");
        liveBubble.position.set(r.x, nodosTop + 0.67, r.z);
        nodosIsland.add(liveBubble);
        engine.anim07_data.liveBubble = { sprite: liveBubble, baseY: nodosTop + 0.67 };
      }
      nodosIsland.add(fig);
      engine.anim07_data.remFigs.push({ fig, role: r.role, scale: 0.42 });
    });

    const lblHibrido = engine.createLabelSprite(
      "10 NODOS HÍBRIDOS",
      "Cursada Sincrónica (Res. 196/22)",
      "#0284c7",
      false,
      { x: 0.78 }
    );
    lblHibrido.position.set(1.02, floorY + 1.02, 0.24);
    g.add(lblHibrido);

    // ── CONEXIÓN BIDIRECCIONAL ENTRE TUTORÍA VIRTUAL (DOCENTE) Y 10 NODOS ──
    const arcPairs = [
      [new THREE.Vector3(0.24, floorY + 0.49, -0.22), new THREE.Vector3(0.58, floorY + 0.80, -0.10), new THREE.Vector3(0.84, floorY + 0.56, 0.06)],
      [new THREE.Vector3(0.24, floorY + 0.49, -0.22), new THREE.Vector3(0.66, floorY + 0.68, 0.04), new THREE.Vector3(1.04, floorY + 0.54, 0.06)],
      // Vínculo suave hacia el Aula Presencial
      [new THREE.Vector3(-0.22, floorY + 0.48, -0.28), new THREE.Vector3(-0.56, floorY + 0.74, -0.06), new THREE.Vector3(-0.84, floorY + 0.52, 0.08)]
    ];
    arcPairs.forEach(([p0, pc, p1], i) => {
      const curve = new THREE.QuadraticBezierCurve3(p0, pc, p1);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 22, 0.0055, 6, false),
        new THREE.MeshBasicMaterial({ color: i === 2 ? 0xe2b84a : 0x38bdf8, transparent: true, opacity: 0.62 })
      );
      g.add(tube);
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 12, 12),
        new THREE.MeshBasicMaterial({ color: i === 2 ? 0xfde68a : 0x7dd3fc })
      );
      g.add(pulse);
      engine.anim07_data.pulses.push({ curve, pulse, dir: i === 1 ? -1 : 1, offset: i * 0.33 });
    });

    // Placa frontal despejada y título maestro
    const frontPlaque = engine.createMountedPlaque(
      1.18,
      0.26,
      "PRÁCTICA DOCENTE SITUADA",
      "Sede Viedma y 10 Nodos • Res. CD-CURZA N° 196/22",
      ["ESTATUTO UNCo", "ORD. 0910/97", "CCT 1246/15"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.18);
    g.add(frontPlaque);

    const lblMaster = engine.createLabelSprite(
      "DPTO. DE ADMINISTRACIÓN PÚBLICA",
      "Aula Presencial • Docente de Cátedra • 10 Nodos Híbridos",
      "#0f2d59",
      true,
      { x: 1.56 }
    );
    lblMaster.position.set(0, 1.14, -0.10);
    g.add(lblMaster);
  },

  animate(engine, t) {
    const D = engine.anim07_data;
    if (!D) return;

    const tmp = D.tmpV || (D.tmpV = new THREE.Vector3());
    // Ciclo coordinado de 9s: 0-3s Aula Presencial | 3-6s Pizarrón | 6-9s Tutoría Virtual
    const cycle = t % 9.0;
    const isPresPhase = cycle < 3.0;
    const isBoardPhase = cycle >= 3.0 && cycle < 6.0;
    const isVirtualPhase = cycle >= 6.0;

    // 1. DOCENTE DE CÁTEDRA: da clase al Aula, señala el pizarrón con puntero dorado y tipea la Tutoría Virtual
    if (D.profFig) {
      let targetYaw = 0;
      let pTarget;
      if (isPresPhase) {
        targetYaw = -0.66;
        const lect = Math.sin(t * 3.0);
        const lect2 = Math.cos(t * 2.2);
        pTarget = {
          uBreath: 0.040,
          uTorsoPitch: 0.10 + lect * 0.04,
          uTorsoYaw: lect2 * 0.14,
          uTorsoRoll: lect * 0.03,
          uHeadPitch: 0.02 + lect * 0.05,
          uHeadYaw: lect2 * 0.18,
          // Gesto docente alternado con ambas manos a altura de pecho
          uLeftArmX: 1.12 - lect * 0.16,
          uLeftArmZ: 0.22,
          uRightArmX: 1.04 + lect * 0.18,
          uRightArmZ: 0.20 + lect2 * 0.08
        };
      } else if (isBoardPhase) {
        const uB = (cycle - 3.0) / 3.0;
        const sweep = Math.sin(uB * Math.PI * 2) * 0.22;
        const pointUp = Math.sin(uB * Math.PI);
        targetYaw = -0.10 + sweep * 0.45;
        pTarget = {
          uBreath: 0.036,
          uTorsoPitch: -0.08 * pointUp,
          uTorsoYaw: sweep,
          uTorsoRoll: -sweep * 0.15,
          // Mira hacia arriba al pizarrón mientras subraya con el puntero dorado
          uHeadPitch: -0.32 * pointUp,
          uHeadYaw: sweep * 1.1,
          uLeftArmX: 1.56,
          uLeftArmZ: 0.24,
          uRightArmX: 0.34 + Math.cos(uB * Math.PI * 2) * 0.08,
          uRightArmZ: 0.06 + sweep * 0.45
        };
      } else {
        const uV = (cycle - 6.0) / 3.0;
        targetYaw = 0.56;
        const wave = uV > 0.66 ? Math.sin(((uV - 0.66) / 0.34) * Math.PI) : 0;
        const type = Math.sin(t * 7.2);
        pTarget = {
          uBreath: 0.036,
          uTorsoPitch: 0.18 * (1 - wave) + 0.04 * wave,
          uTorsoYaw: Math.sin(t * 1.4) * 0.08,
          uTorsoRoll: 0,
          // Baja la mirada para tipear en la laptop de Tutoría Virtual y luego saluda a los nodos
          uHeadPitch: 0.24 * (1 - wave) - 0.06 * wave,
          uHeadYaw: Math.sin(t * 1.8) * 0.10,
          uLeftArmX: 1.24 + type * 0.06 * (1 - wave) + 0.30 * wave,
          uLeftArmZ: -0.18 * (1 - wave) + 0.22 * wave,
          uRightArmX: (1.24 - type * 0.06) * (1 - wave) + 0.46 * wave,
          uRightArmZ: 0.18 * (1 - wave) + Math.sin(t * 8.0) * 0.16 * wave
        };
      }
      D.profFig.rotation.y += (targetYaw - D.profFig.rotation.y) * 0.10;
      const actual = engine.applyDavidPose(D.profFig, pTarget, { style: isBoardPhase ? "heroic" : (isVirtualPhase ? "methodical" : "energetic") });
      if (D.profStylus) {
        const rp = engine.evalDavidHandLocal("right", 0.45, actual, tmp);
        D.profStylus.position.set(rp.x + 0.015, rp.y + 0.045, rp.z + 0.02);
        D.profStylus.rotation.set(isBoardPhase ? -0.30 : -0.82, 0, isBoardPhase ? -0.18 : -0.32);
        D.profStylus.visible = !isVirtualPhase;
      }
    }

    // 2. AULA PRESENCIAL: A toma apuntes reales y mira al docente; B levanta la mano alto (?) y pregunta
    D.presFigs.forEach(({ fig, role, scale, stylus }) => {
      if (role === "writer") {
        // Escribe rítmicamente sobre el pupitre y levanta la mirada cuando el Docente señala el pizarrón
        const lookBoard = isBoardPhase ? Math.sin(((cycle - 3.0) / 3.0) * Math.PI) : 0;
        const writeX = Math.sin(t * 5.8);
        const writeZ = Math.cos(t * 2.9);
        const actual = engine.applyDavidPose(fig, {
          uBreath: 0.034,
          uTorsoPitch: 0.22 * (1 - lookBoard) + 0.02 * lookBoard,
          uTorsoYaw: -0.06 + writeZ * 0.06 * (1 - lookBoard),
          uTorsoRoll: 0.02,
          uHeadPitch: 0.30 * (1 - lookBoard) - 0.16 * lookBoard,
          uHeadYaw: 0.08 * lookBoard,
          uLeftArmX: 1.38,
          uLeftArmZ: -0.24,
          uRightArmX: (1.28 + writeX * 0.09) * (1 - lookBoard) + 1.36 * lookBoard,
          uRightArmZ: (0.22 + writeZ * 0.09) * (1 - lookBoard) + 0.18 * lookBoard
        }, { style: "methodical" });
        if (stylus) {
          const rp = engine.evalDavidHandLocal("right", scale, actual, tmp);
          stylus.position.set(rp.x - 0.014, rp.y + 0.01, rp.z + 0.022);
          stylus.rotation.set(0.62, 0.10, -0.40);
        }
      } else {
        // Pregunta en clase: escucha asintiendo, levanta alto la mano (?) al final de la fase presencial/pizarrón
        const raiseWindow = (cycle > 1.2 && cycle < 3.4) ? Math.sin(((cycle - 1.2) / 2.2) * Math.PI) : 0;
        const nod = isBoardPhase ? Math.sin(t * 4.2) * 0.08 : 0;
        const talk = (cycle >= 3.4 && cycle < 5.0) ? Math.sin(t * 4.0) * 0.14 : 0;
        const chatPeer = isVirtualPhase ? Math.max(0, Math.sin(t * 1.4)) * 0.55 : 0;
        engine.applyDavidPose(fig, {
          uBreath: 0.038,
          uTorsoPitch: 0.08 - raiseWindow * 0.08,
          uTorsoYaw: -0.42 * chatPeer + Math.sin(t * 1.2) * 0.06,
          uTorsoRoll: Math.sin(t * 1.5) * 0.03,
          uHeadPitch: -0.04 - raiseWindow * 0.12 + nod,
          uHeadYaw: -0.34 * chatPeer,
          uLeftArmX: 1.56,
          uLeftArmZ: 0.22,
          // Mano bien alta al preguntar (uRightArmX: 0.24) y expresiva al comentar
          uRightArmX: 0.24 * raiseWindow + (1.08 + talk) * (1 - raiseWindow) * (1 - chatPeer) + 1.48 * chatPeer,
          uRightArmZ: -0.05 * raiseWindow + 0.22 * (1 - raiseWindow)
        }, { style: raiseWindow > 0.2 ? "energetic" : "curious" });
        if (D.askBubble) {
          const pop = raiseWindow > 0.15 ? Math.min(1, (raiseWindow - 0.15) * 1.6) : 0;
          const sc = 0.001 + pop * (0.14 + Math.sin(t * 6.0) * 0.012);
          D.askBubble.sprite.scale.set(sc, sc, 1);
          D.askBubble.sprite.position.y = D.askBubble.baseY + pop * 0.04 + Math.sin(t * 4.0) * 0.012 * pop;
        }
      }
    });

    // 3. 10 NODOS HÍBRIDOS: conectan en tablet, saludan a la cámara en vivo y siguen la pantalla 5x2
    D.remFigs.forEach(({ fig, role, scale }) => {
      if (role === "remoteTablet") {
        // Durante Tutoría Virtual saluda en vivo a la cámara; el resto del tiempo opera la tablet
        const wave = isVirtualPhase ? Math.sin(((cycle - 6.0) / 3.0) * Math.PI) : 0;
        const tap = Math.sin(t * 4.6) * 0.5 + 0.5;
        const actual = engine.applyDavidPose(fig, {
          uBreath: 0.038,
          uTorsoPitch: 0.14 * (1 - wave) - 0.02 * wave,
          uTorsoYaw: Math.sin(t * 1.1) * 0.10,
          uTorsoRoll: Math.sin(t * 1.7) * 0.03,
          uHeadPitch: 0.20 * (1 - wave) - 0.12 * wave,
          uHeadYaw: Math.sin(t * 1.3) * 0.12,
          uLeftArmX: 1.18,
          uLeftArmZ: -0.26,
          // Toca pantalla de la tablet; durante Tutoría Virtual saluda claro a la cámara
          uRightArmX: (1.10 + tap * 0.14) * (1 - wave) + 0.30 * wave,
          uRightArmZ: 0.28 * (1 - wave) + Math.sin(t * 7.8) * 0.20 * wave
        }, { style: wave > 0.2 ? "energetic" : "methodical" });
        if (D.remTablet) {
          const lp = engine.evalDavidHandLocal("left", scale, actual, tmp);
          D.remTablet.position.set(lp.x + 0.04, lp.y + 0.03, lp.z + 0.03);
          D.remTablet.rotation.set(-0.34, 0.22, 0);
        }
        if (D.liveBubble) {
          const pop = wave > 0.15 ? Math.min(1, (wave - 0.15) * 1.6) : 0;
          const sc = 0.001 + pop * (0.125 + Math.sin(t * 6.5) * 0.014);
          D.liveBubble.sprite.scale.set(sc, sc, 1);
          D.liveBubble.sprite.position.y = D.liveBubble.baseY + pop * 0.035 + Math.sin(t * 4.5) * 0.01 * pop;
        }
      } else {
        // Sigue la grilla de los 10 Nodos en pantalla, señala el nodo activo y responde cuando el Docente se conecta
        const nodeLook = Math.sin(t * 1.2) * 0.30;
        const pointScreen = isBoardPhase ? 0.5 : (isVirtualPhase ? 0.9 : 0.25);
        const talk = Math.sin(t * 2.8) * 0.14;
        engine.applyDavidPose(fig, {
          uBreath: 0.036,
          uTorsoPitch: 0.06,
          uTorsoYaw: -0.22 + nodeLook,
          uTorsoRoll: Math.sin(t * 1.8) * 0.03,
          uHeadPitch: -0.10 + Math.sin(t * 2.4) * 0.08,
          uHeadYaw: nodeLook * 1.15,
          uLeftArmX: 1.54,
          uLeftArmZ: 0.22,
          uRightArmX: 1.26 * (1 - pointScreen) + (0.68 + talk) * pointScreen,
          uRightArmZ: 0.20 + nodeLook * 0.25
        }, { style: "graceful" });
      }
    });

    // Pulso luminoso sobre los arcos bidireccionales y secuencia de los 10 Nodos
    D.pulses.forEach((p) => {
      const raw = (t * 0.58 + p.offset) % 1.0;
      const u = p.dir > 0 ? raw : 1.0 - raw;
      p.pulse.position.copy(p.curve.getPoint(u));
    });

    if (engine.nodos07 && engine.nodos07.length > 0) {
      const activeIdx = Math.floor(t / 2.2) % engine.nodos07.length;
      if (activeIdx !== engine.activeNodeIndex07) {
        engine.activeNodeIndex07 = activeIdx;
        if (window.updateNodeHUD) {
          window.updateNodeHUD(engine.nodos07[activeIdx]);
        }
      }
      D.nodeBeads.forEach((bead, i) => {
        const sc = i === activeIdx ? 1.6 + Math.sin(t * 6) * 0.22 : 1.0;
        bead.scale.setScalar(sc);
      });
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 8. DESNATURALIZACIÓN: Bloque de Carbón Burocrático y Prisma de Ruptura
//    (De la rutina cotidiana al objeto científico • Wainerman & Sautu)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_08"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.45, 0.22, -1.22);

    const ruptureGroup = new THREE.Group();
    ruptureGroup.position.set(0, -0.1, 0);

    // Banco de trabajo / Chasis maquinado en caoba y latón (asentado al ras del plinto)
    const benchChassis = engine.createMachinedChassis(1.76, 0.12, 0.68, { color: 0x2e1204 });
    benchChassis.position.y = -0.87;
    ruptureGroup.add(benchChassis);

    // 1. Bloque de carbón / roca opaca izquierda (La rutina administrativa cotidiana)
    const viseGroup = new THREE.Group();
    viseGroup.position.set(-0.66, 0.05, 0);

    const viseBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.08, 0.44),
      engine.graniteMat(0x0f172a)
    );
    viseBase.position.y = -0.32;
    viseGroup.add(viseBase);

    // Tornillo de banco de latón
    const viseScrew = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.25, 16),
      engine.brassMat(0xd4af37)
    );
    viseScrew.rotation.z = Math.PI / 2;
    viseScrew.position.set(-0.24, -0.22, 0);
    viseGroup.add(viseScrew);

    const viseHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.03, 24),
      engine.goldMat(0xffd700)
    );
    viseHandle.rotation.z = Math.PI / 2;
    viseHandle.position.set(-0.36, -0.22, 0);
    viseGroup.add(viseHandle);

    const routineRock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.36, 1),
      engine.graniteMat(0x1e293b, 0.85, 0.1)
    );
    routineRock.castShadow = true;
    viseGroup.add(routineRock);

    const labelLeft = engine.createLabelSprite("RUTINA COTIDIANA", "Encuesta de Papel Sumativa", "#475569", false);
    labelLeft.position.set(0, 0.62, 0);
    viseGroup.add(labelLeft);
    ruptureGroup.add(viseGroup);

    // 2. Haz de investigación que penetra hacia el centro
    const beamIn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.42, 12),
      engine.brassMat(0xffd700)
    );
    beamIn.rotation.z = Math.PI / 2;
    beamIn.position.set(-0.25, 0.05, 0);
    ruptureGroup.add(beamIn);

    // 3. Prisma de cristal óptico puro montado en soporte goniométrico de latón
    const prismGroup = new THREE.Group();
    prismGroup.position.set(0.08, 0.05, 0);

    const prismStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.06, 24),
      engine.brassMat(0xd4af37)
    );
    prismStand.position.y = -0.42;
    prismGroup.add(prismStand);

    const prismMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.75, 3),
      engine.glassMat(0xf8fafc, { transmission: 0.95, roughness: 0.05, ior: 1.65 })
    );
    prismMesh.castShadow = true;
    prismGroup.add(prismMesh);

    // Cuadrante / Dial graduado horizontal en la base del prisma (sin cruzar la geometría)
    const prismDial = engine.createGraduatedDial(0.12, {
      title: "VIGILANCIA",
      sub: "EPIST",
      divisions: 24,
      theme: "dark"
    });
    prismDial.position.set(0, -0.375, 0);
    prismDial.rotation.x = 0;
    prismGroup.add(prismDial);

    ruptureGroup.add(prismGroup);
    engine.anim08_prism = prismMesh;

    const labelCenter = engine.createLabelSprite("VIGILANCIA EPISTEMOLÓGICA", "Ruptura Científica (Wainerman & Sautu)", "#0f2d59", false);
    labelCenter.position.set(0.08, 0.78, 0);
    ruptureGroup.add(labelCenter);

    // 4. Objeto científico puro facetado emergiendo en pedestal dorado a la derecha
    const gemGroup = new THREE.Group();
    gemGroup.position.set(0.72, 0.05, 0);

    const gemPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 0.35, 24),
      engine.brassMat(0xd4af37)
    );
    gemPedestal.position.y = -0.28;
    gemGroup.add(gemPedestal);

    const scienceGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.34, 0),
      engine.glassMat(0x38bdf8, { roughness: 0.06, opacity: 0.90 })
    );
    scienceGem.position.y = 0.08;
    gemGroup.add(scienceGem);
    engine.anim08_gem = scienceGem;

    const lightGem = new THREE.PointLight(0x38bdf8, 1.4, 1.6);
    lightGem.position.y = 0.08;
    gemGroup.add(lightGem);

    const labelRight = engine.createLabelSprite("OBJETO CIENTÍFICO", "Factibilidad Situada del 360°", "#0369a1", false);
    labelRight.position.set(0, 0.65, 0);
    gemGroup.add(labelRight);

    ruptureGroup.add(gemGroup);

    // Chapa grabada en el frente del chasis
    const plaqueRupture = engine.createEngravedPlaque(
      0.72,
      0.22,
      "RUPTURA EPISTEMOLÓGICA",
      "De la Rutina al Objeto Científico (Wainerman & Sautu 2011)",
      ["FACTIBILIDAD 360° SITUADA"],
      { theme: "dark" }
    );
    plaqueRupture.position.set(0, -0.85, 0.36);
    ruptureGroup.add(plaqueRupture);

    g.add(ruptureGroup);
  },

  animate(engine, t) {
    if (engine.anim08_gem) {
      engine.anim08_gem.rotation.y = t * 1.2;
      engine.anim08_gem.rotation.x = t * 0.6;
    }
    if (engine.anim08_prism) {
      engine.anim08_prism.rotation.y = t * 0.4;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 9. PROBLEMA Y OBJETO A INDAGAR: 2 Islas Contrastadas (Art. 75 vs. Posible Modelo 360°)
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_09"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.82, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    const createIsland = (x, z, radius, height, rimHex = 0xe2b84a, sides = 48) => {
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
        new THREE.TorusGeometry(radius * 0.97, 0.011, 14, 56),
        engine.brassMat(rimHex)
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = height + 0.004;
      grp.add(rim);

      grp.userData.topY = height + 0.018;
      g.add(grp);
      return grp;
    };

    const makeSlabTex = () => {
      const cw = 512, ch = 220;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = "#b81d38";
      ctx.lineWidth = 7;
      ctx.strokeRect(10, 10, cw - 20, ch - 20);
      ctx.textAlign = "center";
      ctx.fillStyle = "#fca5a5";
      ctx.font = "800 32px 'Cinzel', Georgia, serif";
      ctx.fillText("ART. 75 INC. C", cw / 2, 68);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 24px 'Inter', sans-serif";
      ctx.fillText("2 NEGATIVAS = VACANCIA", cw / 2, 126);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 18px 'Inter', sans-serif";
      ctx.fillText("Control Anual • ¿Genera cautela?", cw / 2, 178);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      return tex;
    };

    const makeBadge = (sym, accentHex, size = 0.14) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fdfcf9";
      ctx.beginPath();
      ctx.arc(64, 64, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.strokeStyle = "#e2b84a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(64, 64, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = accentHex;
      ctx.font = "900 66px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sym, 64, 68);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(size, size, 1);
      return sp;
    };

    engine.anim09_data = {
      heavyGroup: null,
      burdenFig: null,
      observerFig: null,
      observerBadge: null,
      openFig: null,
      peers: [],
      breachBadge: null,
      rings: null
    };

    // ══════════════════════════════════════════════════════════════════════
    // ISLA 1 — IZQUIERDA: PLANTEO A DEVELAR (ART. 75 — ¿CAUTELA?)
    // ══════════════════════════════════════════════════════════════════════
    const leftIsland = createIsland(-0.98, 0.08, 0.62, 0.08, 0xb81d38, 48);
    const leftTop = leftIsland.userData.topY;

    // Docente cauteloso sosteniendo la losa Art. 75
    const burdenFig = engine.createClassicalFigure({
      scale: 0.48,
      pose: "burdened",
      togaColor: 0x334155
    });
    burdenFig.position.set(-0.18, leftTop, 0.02);
    leftIsland.add(burdenFig);
    engine.anim09_data.burdenFig = burdenFig;

    const heavyGroup = new THREE.Group();
    heavyGroup.position.set(-0.18, leftTop + 0.80, 0.02);
    const slab = new THREE.Mesh(
      engine.getRoundedBoxGeo(0.58, 0.25, 0.28, 0.014, 2),
      slateMat
    );
    slab.castShadow = true;
    heavyGroup.add(slab);
    const slabFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.52, 0.20),
      new THREE.MeshBasicMaterial({ map: makeSlabTex(), toneMapped: false })
    );
    slabFace.position.z = 0.145;
    heavyGroup.add(slabFace);
    const cage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.61, 0.28, 0.31)),
      new THREE.LineBasicMaterial({ color: 0xb81d38, transparent: true, opacity: 0.85 })
    );
    heavyGroup.add(cage);
    const lock = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.012, 12, 24, Math.PI),
      goldMat
    );
    lock.position.set(0, 0.125, 0);
    heavyGroup.add(lock);
    leftIsland.add(heavyGroup);
    engine.anim09_data.heavyGroup = heavyGroup;

    // Segundo David observando con duda (¿genera cautela?)
    const observerFig = engine.createClassicalFigure({
      scale: 0.40,
      pose: "open",
      togaColor: 0xb81d38
    });
    observerFig.position.set(0.28, leftTop, 0.18);
    observerFig.rotation.y = -0.95;
    leftIsland.add(observerFig);
    engine.anim09_data.observerFig = observerFig;

    const obsBadge = makeBadge("?", "#9f1d35", 0.13);
    obsBadge.position.set(0.28, leftTop + 0.72, 0.18);
    leftIsland.add(obsBadge);
    engine.anim09_data.observerBadge = obsBadge;

    const lblLeft = engine.createLabelSprite(
      "PLANTEO A DEVELAR (ART. 75)",
      "¿Genera cautela? • A indagar en 2027",
      "#9f1d35",
      false,
      { x: 0.90 }
    );
    lblLeft.position.set(-0.98, floorY + 1.38, 0.08);
    g.add(lblLeft);

    // ══════════════════════════════════════════════════════════════════════
    // PUENTE CENTRAL: ¿BRECHA ART. 75 vs. ART. 76?
    // ══════════════════════════════════════════════════════════════════════
    const bridgeCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.36, floorY + 0.34, 0.02),
      new THREE.Vector3(0.0, floorY + 0.96, -0.04),
      new THREE.Vector3(0.36, floorY + 0.34, 0.02)
    );
    const bridgeArc = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 28, 0.011, 10, false),
      goldMat
    );
    g.add(bridgeArc);

    const breachBadge = makeBadge("?", "#164487", 0.19);
    breachBadge.position.set(0.0, floorY + 1.00, -0.04);
    g.add(breachBadge);
    engine.anim09_data.breachBadge = breachBadge;

    // ══════════════════════════════════════════════════════════════════════
    // ISLA 2 — DERECHA: OBJETO — POSIBLE MODELO 360° (ART. 76, SIN SANCIONES)
    // ══════════════════════════════════════════════════════════════════════
    const rightIsland = createIsland(0.98, 0.08, 0.62, 0.08, 0x0d8c7b, 48);
    const rightTop = rightIsland.userData.topY;

    // Pedestal + antorcha de capacitación Art. 76 despejada atrás
    const torchPed = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.036, 0.54, 14), brassMat);
    torchPed.position.set(0.0, rightTop + 0.27, -0.26);
    rightIsland.add(torchPed);
    const torchFlame = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.072, 1),
      engine.glassMat(0xd98a0b, { opacity: 0.92, roughness: 0.06 })
    );
    torchFlame.position.set(0.0, rightTop + 0.61, -0.26);
    rightIsland.add(torchFlame);

    // Anillo armilar sutil 360° envolviendo la ronda
    const rings = new THREE.Group();
    rings.position.set(0, rightTop + 0.44, 0.02);
    const rOuter = engine.createBrassArmillaryRing(0.50, 0.008);
    rOuter.rotation.x = Math.PI / 2.25;
    rings.add(rOuter);
    rightIsland.add(rings);
    engine.anim09_data.rings = rings;

    // Docente erguido y libre en el centro del círculo formativo
    const openFig = engine.createClassicalFigure({
      scale: 0.46,
      pose: "open",
      togaColor: 0x123e96,
      laurel: true
    });
    openFig.position.set(0, rightTop, 0.0);
    rightIsland.add(openFig);
    engine.anim09_data.openFig = openFig;

    // 3 miradas colegiadas alrededor en ronda abierta (brazos naturales)
    const peerSpecs = [
      { ang: Math.PI * 0.85,  col: 0x0d8c7b, title: "PARES",       sub: "Coevaluación", lbl: [0.40, 0.82, 0.34] },
      { ang: Math.PI * 0.15,  col: 0x0284c7, title: "ESTUDIANTES", sub: "Viedma y Nodos", lbl: [1.56, 0.82, 0.34] },
      { ang: -Math.PI * 0.50, col: 0xd98a0b, title: "DIRECCIÓN",   sub: "Art. 76", lbl: [0.98, 0.96, -0.44] }
    ];
    peerSpecs.forEach((ps) => {
      const px = Math.cos(ps.ang) * 0.39;
      const pz = Math.sin(ps.ang) * 0.39;
      const pFig = engine.createClassicalFigure({
        scale: 0.34,
        pose: "open",
        togaColor: ps.col
      });
      pFig.position.set(px, rightTop, pz);
      pFig.rotation.y = Math.atan2(-px, -pz);
      rightIsland.add(pFig);
      engine.anim09_data.peers.push(pFig);

      const pLbl = engine.createLabelSprite(ps.title, ps.sub, "#164487", false, { x: 0.48, y: 0.14 });
      pLbl.position.set(ps.lbl[0], floorY + ps.lbl[1], ps.lbl[2]);
      g.add(pLbl);
    });

    const lblRight = engine.createLabelSprite(
      "OBJETO: POSIBLE MODELO 360°",
      "4 miradas para mejorar • Sin sanciones",
      "#0d6e66",
      false,
      { x: 0.92 }
    );
    lblRight.position.set(0.98, floorY + 1.38, 0.08);
    g.add(lblRight);

    // Placa frontal y título principal
    const frontPlaque = engine.createMountedPlaque(
      1.22,
      0.26,
      "PROBLEMA Y OBJETO A INDAGAR",
      "Posible tensión Art. 75 (cargo) vs. Art. 76 (capacitación)",
      ["CONTROL VIGENTE", "PLANTEO A DEVELAR", "VIABILIDAD A EVALUAR"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.18);
    g.add(frontPlaque);

    const lblMaster = engine.createLabelSprite(
      "¿BRECHA ART. 75 vs. ART. 76?",
      "¿Sería viable pasar del control a mejorar clases?",
      "#0f2d59",
      true,
      { x: 1.46 }
    );
    lblMaster.position.set(0, 1.18, -0.06);
    g.add(lblMaster);
  },

  animate(engine, t) {
    const D = engine.anim09_data;
    if (!D) return;

    const strain = Math.sin(t * 1.8) * 0.5 + 0.5;
    if (D.heavyGroup) {
      D.heavyGroup.position.y = 0.88 + strain * 0.032;
      D.heavyGroup.rotation.z = Math.sin(t * 0.9) * 0.03;
    }
    if (D.burdenFig) {
      engine.applyDavidPose(D.burdenFig, {
        uBreath: 0.06 + strain * 0.055,
        uTorsoPitch: 0.14 + (1 - strain) * 0.08,
        uTorsoYaw: Math.sin(t * 0.9) * 0.06,
        uTorsoRoll: Math.sin(t * 0.9) * 0.04,
        uHeadPitch: 0.18 + (1 - strain) * 0.07,
        uHeadYaw: Math.sin(t * 1.3) * 0.22,
        uLeftArmX: 0.05 + (1 - strain) * 0.07,
        uLeftArmZ: -0.08,
        uRightArmX: 0.05 + (1 - strain) * 0.07,
        uRightArmZ: 0.08
      }, { style: "heavy" });
    }
    if (D.observerFig) {
      const look = Math.sin(t * 1.1);
      engine.applyDavidPose(D.observerFig, {
        uBreath: 0.036,
        uTorsoPitch: 0.10,
        uTorsoYaw: look * 0.14,
        uTorsoRoll: 0.04 * look,
        uHeadPitch: -0.16 + Math.sin(t * 1.6) * 0.06, // Mira arriba la losa con duda
        uHeadYaw: look * 0.18,
        uRightArmX: 0.56,
        uRightArmZ: 1.06, // Mano al mentón
        uLeftArmX: 1.66,
        uLeftArmZ: 0.24
      }, { style: "curious" });
    }
    if (D.observerBadge) {
      D.observerBadge.position.y = 0.82 + Math.sin(t * 2.4) * 0.03;
    }
    if (D.breachBadge) {
      D.breachBadge.position.y = -0.04 + Math.sin(t * 2.0) * 0.035;
      const sc = 0.18 + Math.sin(t * 2.6) * 0.025;
      D.breachBadge.scale.set(sc, sc, 1);
    }

    // Ronda colegiada 360° por turnos (brazos a altura natural)
    const activePeer = Math.floor(t / 2.4) % 3;
    const yawTargets = [-0.55, 0.55, 0.0];
    if (D.openFig) {
      D.openFig.rotation.y += (yawTargets[activePeer] - D.openFig.rotation.y) * 0.07;
      const talk = Math.sin(t * 2.3);
      engine.applyDavidPose(D.openFig, {
        uBreath: 0.04,
        uTorsoPitch: 0.04 + talk * 0.04,
        uTorsoYaw: talk * 0.10,
        uTorsoRoll: talk * 0.03,
        uHeadPitch: -0.04,
        uHeadYaw: talk * 0.14,
        uLeftArmX: 1.54,
        uLeftArmZ: 0.22,
        uRightArmX: 1.06 + talk * 0.18,
        uRightArmZ: 0.20
      }, { style: "heroic" });
    }
    D.peers.forEach((pFig, idx) => {
      const speaking = idx === activePeer;
      const beat = Math.sin(t * 2.6 + idx * 1.3);
      engine.applyDavidPose(pFig, {
        uBreath: 0.036,
        uTorsoPitch: speaking ? 0.14 : 0.04,
        uTorsoYaw: speaking ? beat * 0.14 : 0,
        uTorsoRoll: speaking ? beat * 0.03 : 0,
        uHeadPitch: speaking ? (-0.04 + beat * 0.07) : (0.04 + Math.sin(t * 1.8 + idx) * 0.06),
        uHeadYaw: beat * 0.10,
        uLeftArmX: speaking ? 1.48 : 1.66,
        uLeftArmZ: speaking ? 0.20 : 0.24,
        uRightArmX: speaking ? (1.06 + beat * 0.20) : 1.56,
        uRightArmZ: speaking ? 0.20 : -0.22
      }, { style: speaking ? "energetic" : "graceful" });
    });
    if (D.rings) {
      D.rings.rotation.y = t * 0.48;
    }
  }
};

// ──────────────────────────────────────────────────────────────────────────
// 10. PREGUNTA CENTRAL Y 5 DIMENSIONES: Isla Central + 5 Mini-Islas con Mini-David
// ──────────────────────────────────────────────────────────────────────────
window.Presentation3D_Objects["anim_10"] = {
  build(engine, g) {
    engine.createMuseumPlinth(g, 1.84, 0.22, -1.22);
    const floorY = -1.0385;

    const ivoryMat = engine.marbleMat(0xf6f2ea, 0.50);
    const slateMat = engine.graniteMat(0x1e293b, 0.52, 0.16);
    const brassMat = engine.brassMat(0xcfa346);
    const goldMat = engine.goldMat(0xe2b84a);

    const createMiniIsland = (x, z, r, h, rimHex, sides = 36) => {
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
        new THREE.TorusGeometry(r * 0.97, 0.009, 12, sides === 8 ? 8 : 40),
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

    const makeIncognitaBadge = (sym, accentHex, size = 0.135) => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fdfcf9";
      ctx.beginPath();
      ctx.arc(64, 64, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.strokeStyle = "#e2b84a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(64, 64, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = accentHex;
      ctx.font = sym.length > 1 ? "900 48px 'Inter', Georgia, sans-serif" : "900 66px 'Inter', Georgia, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sym, 64, 68);
      const tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
      );
      sp.scale.set(size, size, 1);
      return sp;
    };

    engine.anim10_data = {
      thinker: null,
      orb: null,
      incognitas: [],
      dimFigs: [],
      emblems: []
    };

    // ── ISLA CENTRAL ELEVADA: INVESTIGADOR EN POSE PENSATIVA (MANO EN LA BOCA/MENTÓN) ──
    const centerIsland = createMiniIsland(0.0, 0.16, 0.40, 0.14, 0xe2b84a, 8);
    const cTop = centerIsland.userData.topY;

    const thinker = engine.createClassicalFigure({
      scale: 0.56,
      pose: "open",
      togaColor: 0x123e96,
      laurel: true
    });
    thinker.position.set(0, cTop, 0);
    centerIsland.add(thinker);
    engine.anim10_data.thinker = thinker;

    // Orbe de la pregunta central flotando limpio ENCIMA de su cabeza
    const orbGroup = new THREE.Group();
    orbGroup.position.set(0, floorY + cTop + 1.02, 0.16);
    const qOrb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.095, 1),
      engine.glassMat(0x0284c7, { opacity: 0.92, roughness: 0.06 })
    );
    orbGroup.add(qOrb);
    const orbHalo = engine.createBrassArmillaryRing(0.14, 0.008);
    orbGroup.add(orbHalo);
    g.add(orbGroup);
    engine.anim10_data.orb = orbGroup;

    // 5 incógnitas orbitando suavemente sobre la cabeza del Pensador
    [
      { sym: "?",  col: "#164487" },
      { sym: "¿?", col: "#0284c7" },
      { sym: "…",  col: "#b4690e" },
      { sym: "?",  col: "#0d6e66" },
      { sym: "¿",  col: "#5311c4" }
    ].forEach((spec, idx) => {
      const sp = makeIncognitaBadge(spec.sym, spec.col, 0.125);
      g.add(sp);
      engine.anim10_data.incognitas.push({ sprite: sp, baseAngle: (idx / 5) * Math.PI * 2, idx });
    });

    // ── 5 MINI-ISLAS DE FACTIBILIDAD EN SEMICÍRCULO CON SU PROPIO DAVID Y EMBLEMA ──
    const dims = [
      {
        name: "1. NORMATIVA", sub: "Cero sanciones • CCT",
        x: -1.16, z: 0.30, h: 0.08, col: 0x1652c4, css: "#164487", kind: "scales", lblY: 0.86
      },
      {
        name: "2. TÉCNICA", sub: "PEDCO / SIU / Drive",
        x: -0.74, z: -0.58, h: 0.11, col: 0x0284c7, css: "#0284c7", kind: "tablet", lblY: 0.94
      },
      {
        name: "3. ORGANIZACIONAL", sub: "Enlace Plan Art. 76",
        x: 0.00, z: -0.92, h: 0.15, col: 0xd98a0b, css: "#b4690e", kind: "gear", lblY: 1.04
      },
      {
        name: "4. CULTURAL", sub: "Confianza entre Pares",
        x: 0.74, z: -0.58, h: 0.11, col: 0x0d8c7b, css: "#0d6e66", kind: "rings", lblY: 0.94
      },
      {
        name: "5. GOBERNANZA", sub: "Cogobierno y ADUNC",
        x: 1.16, z: 0.30, h: 0.08, col: 0x7c3aed, css: "#5311c4", kind: "council", lblY: 0.86
      }
    ];

    const orbOrigin = new THREE.Vector3(0, floorY + cTop + 1.02, 0.16);
    dims.forEach((d, idx) => {
      const isl = createMiniIsland(d.x, d.z, 0.31, d.h, d.col, 32);
      const topY = isl.userData.topY;

      // Mini-David actuando su dimensión mirando hacia el centro
      const dFig = engine.createClassicalFigure({
        scale: 0.28,
        pose: "open",
        togaColor: d.col
      });
      dFig.position.set(0, topY, 0.04);
      dFig.rotation.y = Math.atan2(-d.x, 0.16 - d.z);
      isl.add(dFig);
      engine.anim10_data.dimFigs.push({ fig: dFig, kind: d.kind, idx });

      // Emblema 3D elevado atrás de cada Mini-David (sin taparlo)
      let emblem;
      if (d.kind === "scales") {
        emblem = new THREE.Group();
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.22, 10), goldMat);
        bar.rotation.z = Math.PI / 2;
        emblem.add(bar);
        [-0.10, 0.10].forEach((px) => {
          const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.028, 0.014, 14), brassMat);
          pan.position.set(px, -0.045, 0);
          emblem.add(pan);
        });
      } else if (d.kind === "tablet") {
        emblem = new THREE.Group();
        const screen = new THREE.Mesh(engine.getRoundedBoxGeo(0.20, 0.14, 0.018, 0.004, 2), engine.glassMat(d.col, { opacity: 0.90 }));
        emblem.add(screen);
      } else if (d.kind === "gear") {
        emblem = new THREE.Group();
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.020, 10, 8), goldMat);
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), engine.glassMat(d.col, { opacity: 0.92 }));
        emblem.add(ring, gem);
      } else if (d.kind === "rings") {
        emblem = new THREE.Group();
        const rA = engine.createBrassArmillaryRing(0.075, 0.008);
        rA.position.x = -0.035;
        const rB = engine.createBrassArmillaryRing(0.075, 0.008);
        rB.position.x = 0.035;
        rB.rotation.y = Math.PI / 3;
        emblem.add(rA, rB);
      } else {
        emblem = new THREE.Group();
        const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.018, 20), brassMat);
        const dome = new THREE.Mesh(new THREE.OctahedronGeometry(0.052, 0), engine.glassMat(d.col, { opacity: 0.92 }));
        dome.position.y = 0.05;
        emblem.add(tbl, dome);
      }
      emblem.position.set(0, topY + 0.50, -0.10);
      isl.add(emblem);
      engine.anim10_data.emblems.push(emblem);

      // Arco dorado conectando el Orbe Central con cada emblema de dimensión
      const targetPt = new THREE.Vector3(d.x, floorY + topY + 0.50, d.z - 0.10);
      const midPt = new THREE.Vector3().addVectors(orbOrigin, targetPt).multiplyScalar(0.5);
      midPt.y += 0.18;
      const beam = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(orbOrigin, midPt, targetPt), 18, 0.005, 6, false),
        goldMat
      );
      g.add(beam);

      const lbl = engine.createLabelSprite(d.name, d.sub, d.css, false, { x: 0.62, y: 0.16 });
      lbl.position.set(d.x * 1.06, floorY + d.lblY, d.z);
      g.add(lbl);
    });

    // Placa frontal y título principal
    const frontPlaque = engine.createMountedPlaque(
      1.20,
      0.26,
      "5 DIMENSIONES DE FACTIBILIDAD",
      "Investigación 2027 • ¿Viabilidad para años posteriores?",
      ["NORMATIVA • TÉCNICA • ORGANIZACIONAL • CULTURAL • GOBERNANZA"],
      { theme: "dark", floorY }
    );
    frontPlaque.position.set(0, 0, 1.24);
    g.add(frontPlaque);

    const lblMaster = engine.createLabelSprite(
      "PREGUNTA CENTRAL (ESTUDIO 2027)",
      "¿Serviría un modelo 360° en años posteriores?",
      "#0f2d59",
      true,
      { x: 1.50 }
    );
    lblMaster.position.set(0, 1.22, -0.10);
    g.add(lblMaster);
  },

  animate(engine, t) {
    const D = engine.anim10_data;
    if (!D) return;

    const activeDim = Math.floor(t / 2.4) % 5;
    const dimAngles = [-1.42, -2.35, Math.PI, 2.35, 1.42];

    if (D.thinker) {
      // Gesto clásico de pensarse preguntas: mano derecha calma en la boca/mentón, izquierda abajo
      const targetYaw = dimAngles[activeDim];
      let cur = D.thinker.rotation.y;
      let delta = ((targetYaw - cur + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      D.thinker.rotation.y = cur + delta * 0.05;

      const ponder = Math.sin(t * 0.9);
      const tap = Math.sin(t * 2.0) * 0.5 + 0.5;
      engine.applyDavidPose(D.thinker, {
        uBreath: 0.036 + Math.sin(t * 1.4) * 0.015,
        uTorsoPitch: 0.14 + Math.sin(t * 1.1) * 0.03,
        uTorsoYaw: ponder * 0.12,
        uTorsoRoll: 0.04 + ponder * 0.03,
        uHeadPitch: 0.08 + Math.sin(t * 1.3) * 0.05,
        uHeadYaw: ponder * 0.16,
        uRightArmX: 0.54 + tap * 0.045,
        uRightArmZ: 1.06 + Math.sin(t * 1.4) * 0.025,
        uLeftArmX: 1.66 + Math.sin(t * 1.1) * 0.04,
        uLeftArmZ: 0.24
      }, { style: "graceful" });
    }

    if (D.orb) {
      D.orb.rotation.y = -t * 0.7;
      D.orb.position.y = 0.14 + Math.sin(t * 1.6) * 0.026;
    }

    D.incognitas.forEach(({ sprite, baseAngle, idx }) => {
      const ang = baseAngle + t * 0.52;
      const isAct = idx === activeDim ? 1 : 0;
      const sc = 0.105 + isAct * 0.045 + Math.sin(t * 3.0 + idx) * 0.01;
      sprite.position.set(
        Math.cos(ang) * 0.36,
        0.16 + Math.sin(t * 2.0 + idx * 1.3) * 0.04 + isAct * 0.04,
        0.16 + Math.sin(ang) * 0.24
      );
      sprite.scale.set(sc, sc, 1);
    });

    // Los 5 Mini-Davids actúan su dimensión con brazos naturales
    D.dimFigs.forEach(({ fig, kind, idx }) => {
      const focus = idx === activeDim ? 1 : 0;
      const b = Math.sin(t * (2.0 + idx * 0.25) + idx);
      if (kind === "scales") {
        engine.applyDavidPose(fig, {
          uBreath: 0.036,
          uTorsoPitch: 0.08 + focus * 0.06,
          uTorsoRoll: b * 0.05,
          uHeadPitch: -0.06,
          uHeadYaw: b * 0.18,
          uRightArmX: 0.56,
          uRightArmZ: 1.04,
          uLeftArmX: 1.66,
          uLeftArmZ: 0.22
        }, { style: "curious" });
      } else if (kind === "tablet") {
        engine.applyDavidPose(fig, {
          uBreath: 0.034,
          uTorsoPitch: 0.16,
          uHeadPitch: 0.20 - focus * 0.24,
          uLeftArmX: 1.24,
          uLeftArmZ: -0.32,
          uRightArmX: 1.18 + b * 0.08,
          uRightArmZ: 0.28
        }, { style: "methodical" });
      } else if (kind === "gear") {
        engine.applyDavidPose(fig, {
          uBreath: 0.036,
          uTorsoPitch: 0.14,
          uHeadPitch: 0.16,
          uLeftArmX: 1.32,
          uLeftArmZ: -0.28,
          uRightArmX: 1.16 + b * 0.10,
          uRightArmZ: 0.26 + Math.cos(t * 3.0) * 0.08
        }, { style: "methodical" });
      } else if (kind === "rings") {
        engine.applyDavidPose(fig, {
          uBreath: 0.038,
          uTorsoPitch: 0.08 + focus * 0.05,
          uTorsoYaw: b * 0.20,
          uHeadPitch: -0.04,
          uLeftArmX: 1.48,
          uLeftArmZ: 0.22,
          uRightArmX: 1.08 + b * 0.16,
          uRightArmZ: 0.20
        }, { style: "graceful" });
      } else {
        engine.applyDavidPose(fig, {
          uBreath: 0.038,
          uTorsoPitch: 0.10 + focus * 0.06,
          uTorsoYaw: b * 0.16,
          uHeadPitch: -0.06,
          uLeftArmX: 1.56,
          uLeftArmZ: 0.22,
          uRightArmX: 1.04 + b * 0.20,
          uRightArmZ: 0.20
        }, { style: "energetic" });
      }
    });

    D.emblems.forEach((em, idx) => {
      em.rotation.y = t * 0.8 + idx * 0.7;
      const sc = idx === activeDim ? 1.24 + Math.sin(t * 4.2) * 0.08 : 1.0;
      em.scale.setScalar(sc);
    });
  }
};
