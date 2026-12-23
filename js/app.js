/**
 * =============================================================================
 * CONTROLADOR PRINCIPAL — APLICACIÓN DE PRESENTACIÓN DE TESINA (20 FILMINAS)
 * Universidad Nacional del Comahue — CURZAS
 * Autor: Tec. Sup. en RRHH Héctor Daniel Ayarachi Fuentes
 * =============================================================================
 * Administra la navegación a través de las 20 filminas, el visor de diagramas
 * vectoriales SVG, el cronómetro de 30 minutos, el modo enfoque de texto
 * y el panel de respaldo metodológico de 7 pestañas para el jurado.
 */

class PresentationApp {
  constructor(data) {
    this.data = data;
    this.currentSlideIndex = 0;
    this.totalSlides = data.slides.length;

    // Cronómetro de 15 minutos (Defensa Oficial SIA)
    this.totalSeconds = data.timing.totalMinutos * 60;
    this.elapsedSeconds = 0;
    this.timerRunning = false;
    this.timerInterval = null;
    this.timerMilestoneYellowTriggered = false;
    this.timerMilestoneRedTriggered = false;

    // Estado del modo enfoque de texto (atenuación del fondo 3D)
    this.is3dDimmed = false;

    // Catálogo de Diagramas Vectoriales SVG Oficiales del TFG
    this.catalogoSVGs = [
      {
        id: "longo_oficial",
        titulo: "Subsistemas de la Gestión de Recursos Humanos",
        autor: "Francisco Longo (2006)",
        archivo: "assets/Sistemas-longo.svg",
        descripcion: "Diagrama arquitectónico central que modela la alineación estratégica, la planificación y la retroalimentación continua entre el Rendimiento y el Desarrollo Docente."
      },
      {
        id: "modelo_360_curzas",
        titulo: "Arquitectura Circular del Modelo de Retroalimentación 360°",
        autor: "Héctor Daniel Ayarachi Fuentes (2026)",
        archivo: "assets/modelo_360.svg",
        descripcion: "Triangulación formativa de 4 cuadrantes (Autoevaluación, Pares, Estudiantes, Dirección) con blindaje de anonimato y desacoplamiento estatutario del Art. 75."
      },
      {
        id: "red_nodos_territorio",
        titulo: "Mapeo Territorial y Red de Nodos de Docencia Híbrida",
        autor: "CURZAS-UNCo (Res. CD-CURZA N° 196/2022)",
        archivo: "assets/red_territorial.svg",
        descripcion: "Distribución geográfica de la Sede Cabecera Viedma y los Nodos Territoriales de Sierra Grande, Valcheta, Los Menucos y Ramos Mexía con mediaciones tecnológicas."
      },
      {
        id: "subsistemas_operativos",
        titulo: "Estrategia y Subsistemas de RRHH (Detalle Operativo)",
        autor: "Francisco Longo (2006)",
        archivo: "assets/subsistemas_longo.svg",
        descripcion: "Desglose técnico ampliado de las relaciones laborales, condiciones de compensación y organización del trabajo en el sector público."
      }
    ];

    // Elementos del DOM
    this.initDOMElements();

    // Restaurar última filmina vista al reiniciar o recargar la página
    let initialSlide = 0;
    try {
      const savedIndex = localStorage.getItem("sia_current_slide_index");
      if (savedIndex !== null) {
        const parsed = parseInt(savedIndex, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < this.totalSlides) {
          initialSlide = parsed;
        }
      }
    } catch (_) { }

    // Inicializar Motor 3D (ahora solo construye la escena inicial bajo demanda -> arranque rápido)
    const canvas = document.getElementById("webgl-canvas");
    this.engine3D = new window.Presentation3D(canvas);

    // Configurar Eventos y pintar de inmediato la filmina activa (antes de hidratar drawers pesados)
    this.bindEvents();
    this.renderStationsIndicator();
    this.renderSlide(initialSlide);
    this.updateTimerDisplay();

    // Ocultar Boot Loader con transición suave respetando ~900ms (1ra carga) o ~450ms (recarga)
    let minBootMs = 900;
    try {
      if (sessionStorage.getItem("sia_booted") === "1") minBootMs = 450;
      sessionStorage.setItem("sia_booted", "1");
    } catch (_) { }

    const waitMs = Math.max(0, minBootMs - performance.now());
    setTimeout(() => {
      requestAnimationFrame(() => {
        const loader = document.getElementById("boot-loader");
        if (loader) {
          loader.classList.add("hidden");
          setTimeout(() => loader.remove(), 520);
        }
      });
    }, waitMs);

    // Hidratar índice en tiempo libre y lanzar carga progresiva escalonada en segundo plano
    const deferIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 60));
    deferIdle(() => {
      this.renderSlidesIndex();
    });
    this.startProgressivePreload();
  }

  /** Carga en segundo plano los módulos diferidos por oleadas (~0.45s, 1.1s, 1.75s, 2.4s) */
  startProgressivePreload() {
    if (!window.loadScriptOnce) return;
    setTimeout(() => window.loadScriptOnce("js/objetos/bloque2.js?v=11.8"), 450);
    setTimeout(() => window.loadScriptOnce("js/objetos/bloque3.js?v=11.8"), 1100);
    setTimeout(() => {
      window.loadScriptOnce("js/objetos/bloque4.js?v=11.6");
      window.loadScriptOnce("js/objetos/bloque5.js?v=11.6");
    }, 1750);
    setTimeout(() => this.ensureRespaldoLoaded(), 2400);
  }

  /** Carga bajo demanda (una sola vez) las fichas de respaldo, bibliografía y catálogo de docs */
  ensureRespaldoLoaded() {
    if (this._respaldoLoaded) return Promise.resolve();
    if (this._respaldoPromise) return this._respaldoPromise;
    if (!window.loadScriptOnce) return Promise.resolve();

    const files = [
      "data/presentacion/respaldo_fichas.js?v=10.5",
      "data/presentacion/respaldo_bibliografia.js?v=10.3",
      "data/catedra/normativa.js?v=10.1",
      "data/catedra/estado_del_arte.js?v=10.1",
      "data/catedra/unidades_1_2.js?v=10.1",
      "data/catedra/unidades_3_4.js?v=10.1",
      "data/catedra/tfg_reglamentacion.js?v=10.1",
      "data/catedra/redaccion_actividades.js?v=10.1"
    ];

    this._respaldoPromise = Promise.all(files.map((f) => window.loadScriptOnce(f))).then(() => {
      const P = window.PRESENTACION_PARTS || {};
      this.data.fichasRespaldo = Object.assign({}, P.fichasRespaldoBase || {}, {
        bibliografia: P.bibliografia || []
      });
      const C = window.CATEDRA_PARTS || {};
      this.normativaData = C.normativa || [];
      this.estadoArteData = C.estadoDelArte || [];
      window.CATEDRA_MATERIAL_DATA = [].concat(
        C.normativa || [],
        C.estadoDelArte || [],
        C.unidades12 || [],
        C.unidades34 || [],
        C.tfg || [],
        C.redaccionActividades || []
      );
      this.catedraData = window.CATEDRA_MATERIAL_DATA;
      this._respaldoLoaded = true;
      this.populateDrawerContent();
    }).catch(() => { });

    return this._respaldoPromise;
  }

  initDOMElements() {
    this.cardElement = document.getElementById("slide-card");
    this.badgeElement = document.getElementById("slide-badge");
    this.bloqueBadgeElement = document.getElementById("slide-bloque-badge");
    this.titleElement = document.getElementById("slide-title");
    this.subtitleElement = document.getElementById("slide-subtitle");
    this.bulletsElement = document.getElementById("slide-bullets");
    this.footerMetaElement = document.getElementById("slide-footer-meta");

    this.slideCounter = document.getElementById("slide-counter");
    this.slideCounterBadge = document.getElementById("slide-counter-badge");
    this.slidesIndexPanel = document.getElementById("slides-index-panel");
    this.slidesIndexBackdrop = document.getElementById("slides-index-backdrop");
    this.slidesIndexBody = document.getElementById("slides-index-body");
    this.btnCloseSlidesIndex = document.getElementById("btn-close-slides-index");

    this.timerContainer = document.getElementById("timer-container");
    this.timerDialArc = document.getElementById("timer-dial-arc");
    this.timerDialHand = document.getElementById("timer-dial-hand");
    this.timerDisplay = document.getElementById("timer-display");
    this.btnTimerToggle = document.getElementById("btn-timer-toggle");
    this.btnTimerReset = document.getElementById("btn-timer-reset");

    this.btnPrev = document.getElementById("btn-prev");
    this.btnNext = document.getElementById("btn-next");
    this.stationsContainer = document.getElementById("stations-indicator");

    this.notesModal = document.getElementById("notes-modal");
    this.notesBody = document.getElementById("notes-body");
    this.btnToggleNotes = document.getElementById("btn-toggle-notes");
    this.btnCloseNotes = document.getElementById("btn-close-notes");

    this.drawerBackdrop = document.getElementById("drawer-backdrop");
    this.drawerPanel = document.getElementById("drawer-panel");
    this.btnToggleDrawer = document.getElementById("btn-toggle-drawer");
    this.btnCloseDrawer = document.getElementById("btn-close-drawer");
    this.drawerContent = document.getElementById("drawer-content");

    this.canvas = document.getElementById("webgl-canvas");
    this.timerToast = document.getElementById("timer-toast");

    // Barra de Progreso Superior
    this.progressBar = document.getElementById("presentation-progress-bar");

    // Nuevos Controles: Pantalla Completa y Atajos de Teclado
    this.btnFullscreen = document.getElementById("btn-toggle-fullscreen");
    this.btnShortcuts = document.getElementById("btn-toggle-shortcuts");
    this.shortcutsModal = document.getElementById("shortcuts-modal");
    this.shortcutsBackdrop = document.getElementById("shortcuts-backdrop");
    this.btnCloseShortcuts = document.getElementById("btn-close-shortcuts");

    // Controles de enfoque visual y vistas
    this.btnFloatingCardToggle = document.getElementById("btn-floating-card-toggle");
    this.mainStage = document.getElementById("main-stage");
    this.isCardMinimized = false;
    this.currentViewMode = "default"; // "default" | "text" | "object"
    this.btnViewText = document.getElementById("btn-view-text");
    this.btnView3d = document.getElementById("btn-view-3d");

    // Modal Visor SVG Interactivo con Zoom y Pan
    this.svgModal = document.getElementById("svg-modal");
    this.svgModalBackdrop = document.getElementById("svg-modal-backdrop");
    this.svgModalTitle = document.getElementById("svg-modal-title");
    this.svgModalImg = document.getElementById("svg-modal-img");
    this.btnCloseSvg = document.getElementById("btn-close-svg");
    this.svgViewport = document.getElementById("svg-viewport");
    this.svgZoomLevel = document.getElementById("svg-zoom-level");
    this.btnSvgZoomIn = document.getElementById("btn-svg-zoom-in");
    this.btnSvgZoomOut = document.getElementById("btn-svg-zoom-out");
    this.btnSvgReset = document.getElementById("btn-svg-reset");
    this.btnSvgFit = document.getElementById("btn-svg-fit");
    this.btnSvgMaximize = document.getElementById("btn-svg-maximize");
    this.btnSvgNewTab = document.getElementById("btn-svg-newtab");

    // Estado de Zoom y Desplazamiento (Pan) del SVG
    this.isSvgDragging = false;
    this.svgDragStartX = 0;
    this.svgDragStartY = 0;
    this.isSvgMaximized = false;

    // Catálogo y Visor de Material de Cátedra (95 Documentos)
    this.catedraData = (typeof window !== 'undefined' && window.CATEDRA_MATERIAL_DATA) || (typeof CATEDRA_MATERIAL_DATA !== 'undefined' ? CATEDRA_MATERIAL_DATA : []);
    this.docModal = document.getElementById("doc-modal");
    this.docModalBackdrop = document.getElementById("doc-modal-backdrop");
    this.docModalFrame = document.getElementById("doc-modal-frame");
    this.docModalImg = document.getElementById("doc-modal-img");
    this.docModalFallback = document.getElementById("doc-modal-fallback");
    this.docFallbackTitle = document.getElementById("doc-fallback-title");
    this.docFallbackDesc = document.getElementById("doc-fallback-desc");
    this.btnDocFallbackDownload = document.getElementById("btn-doc-fallback-download");
    this.btnDocFallbackOpen = document.getElementById("btn-doc-fallback-open");
    this.docModalTitle = document.getElementById("doc-modal-title");
    this.docModalBadge = document.getElementById("doc-modal-badge");
    this.docModalBreadcrumb = document.getElementById("doc-modal-breadcrumb");
    this.btnDocMaximize = document.getElementById("btn-doc-maximize");
    this.btnDocNewtab = document.getElementById("btn-doc-newtab");
    this.btnDocDownload = document.getElementById("btn-doc-download");
    this.btnCloseDoc = document.getElementById("btn-close-doc");
    this.isDocMaximized = false;
    this._pdfBlobCache = new Map();
    this._pdfBlobPending = new Map();
    this._activeDocKey = null;
    this._docLoadTimer = null;
    this.currentCatedraFilter = "all";
    this.currentCatedraSearch = "";

    this.btnReset3d = document.getElementById("btn-reset-3d");

  }

  bindEvents() {
    // Botones de Navegación
    this.btnPrev.addEventListener("click", () => this.prevSlide());
    this.btnNext.addEventListener("click", () => this.nextSlide());

    // Clic en el logo UNCo - CURZAS lleva siempre a la primera filmina (Filmina 1)
    const brandHome = document.getElementById("brand-home-btn");
    if (brandHome) {
      brandHome.addEventListener("click", () => {
        if (this.currentSlideIndex !== 0) {
          this.renderSlide(0, -1);
        }
      });
    }

    // Cronómetro
    this.btnTimerToggle.addEventListener("click", () => this.toggleTimer());
    this.btnTimerReset.addEventListener("click", () => this.resetTimer());

    // Modal de Notas de Orador (Atril Digital / Teleprómpter Lateral)
    this.btnToggleNotes.addEventListener("click", () => this.toggleNotes());
    this.btnCloseNotes.addEventListener("click", () => this.toggleNotes(false));

    // Ajuste de tamaño de fuente para lectura cómoda de pie
    const btnFontSmaller = document.getElementById("btn-font-smaller");
    const btnFontLarger = document.getElementById("btn-font-larger");
    if (btnFontSmaller && btnFontLarger) {
      btnFontSmaller.addEventListener("click", () => this.adjustNotesFontSize(-0.1));
      btnFontLarger.addEventListener("click", () => this.adjustNotesFontSize(0.1));
    }

    // Drawer de Respaldo Metodológico
    this.btnToggleDrawer.addEventListener("click", () => this.toggleDrawer());
    this.btnCloseDrawer.addEventListener("click", () => this.toggleDrawer(false));
    this.drawerBackdrop.addEventListener("click", () => this.toggleDrawer(false));

    // Visor de Documentos de Cátedra / TFG
    if (this.btnCloseDoc) {
      this.btnCloseDoc.addEventListener("click", () => this.closeDocModal());
    }
    if (this.docModalBackdrop) {
      this.docModalBackdrop.addEventListener("click", () => this.closeDocModal());
    }
    if (this.btnDocMaximize) {
      this.btnDocMaximize.addEventListener("click", () => this.toggleDocMaximize());
    }

    // Pantalla Completa
    if (this.btnFullscreen) {
      this.btnFullscreen.addEventListener("click", () => this.toggleFullscreen());
    }
    document.addEventListener("fullscreenchange", () => {
      const isFull = !!document.fullscreenElement;
      if (this.btnFullscreen) {
        this.btnFullscreen.classList.toggle("active", isFull);
        const text = this.btnFullscreen.querySelector(".tool-text");
        if (text) text.textContent = isFull ? "Restaurar" : "Pantalla Completa";
      }
    });

    // Modal de Atajos de Teclado
    if (this.btnShortcuts) {
      this.btnShortcuts.addEventListener("click", () => this.toggleShortcuts());
    }
    if (this.btnCloseShortcuts) {
      this.btnCloseShortcuts.addEventListener("click", () => this.toggleShortcuts(false));
    }
    if (this.shortcutsBackdrop) {
      this.shortcutsBackdrop.addEventListener("click", () => this.toggleShortcuts(false));
    }

    // Modal Índice Canónico de los 3 Grandes Ejes
    if (this.slideCounterBadge) {
      this.slideCounterBadge.addEventListener("click", () => this.toggleSlidesIndex());
    }
    if (this.btnCloseSlidesIndex) {
      this.btnCloseSlidesIndex.addEventListener("click", () => this.toggleSlidesIndex(false));
    }
    if (this.slidesIndexBackdrop) {
      this.slidesIndexBackdrop.addEventListener("click", () => this.toggleSlidesIndex(false));
    }

    // Enfoque visual dual: Ver Texto (D) y Ver Objeto 3D (O)
    if (this.btnViewText) {
      this.btnViewText.addEventListener("click", () => this.setViewMode("text"));
    }
    if (this.btnView3d) {
      this.btnView3d.addEventListener("click", () => this.setViewMode("object"));
    }

    if (this.btnFloatingCardToggle) {
      this.btnFloatingCardToggle.addEventListener("click", () => {
        // Forzar reset a modo default
        this.currentViewMode = "object";
        this.setViewMode("default");
        this.toggleMobile3dView(false);
      });
    }

    // Gestos Táctiles (Swipe Izquierda / Derecha) para Celulares y Tablets
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;

    if (this.mainStage) {
      this.mainStage.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchStartTime = Date.now();
        }
      }, { passive: true });

      this.mainStage.addEventListener("touchend", (e) => {
        if (e.changedTouches.length === 1) {
          const touchEndX = e.changedTouches[0].clientX;
          const touchEndY = e.changedTouches[0].clientY;
          const diffX = touchEndX - touchStartX;
          const diffY = touchEndY - touchStartY;
          const elapsed = Date.now() - touchStartTime;

          // Desplazamiento horizontal claro: más de 45px y al menos 1.3 veces mayor que el vertical
          if (Math.abs(diffX) > 45 && Math.abs(diffX) > 1.3 * Math.abs(diffY) && elapsed < 650) {
            if (diffX < 0) {
              this.nextSlide();
            } else {
              this.prevSlide();
            }
          }
        }
      }, { passive: true });
    }

    // Modal Visor SVG y Controles de Zoom / Desplazamiento
    if (this.btnCloseSvg) {
      this.btnCloseSvg.addEventListener("click", () => this.closeSvgModal());
    }
    if (this.svgModalBackdrop) {
      this.svgModalBackdrop.addEventListener("click", () => this.closeSvgModal());
    }
    if (this.btnSvgZoomIn) {
      this.btnSvgZoomIn.addEventListener("click", () => this.zoomSvg(0.25));
    }
    if (this.btnSvgZoomOut) {
      this.btnSvgZoomOut.addEventListener("click", () => this.zoomSvg(-0.25));
    }
    if (this.btnSvgReset) {
      this.btnSvgReset.addEventListener("click", () => this.resetSvgTransform());
    }
    if (this.btnSvgFit) {
      this.btnSvgFit.addEventListener("click", () => this.fitSvgTransform());
    }
    if (this.btnSvgMaximize) {
      this.btnSvgMaximize.addEventListener("click", () => this.toggleSvgMaximize());
    }

    // Interacciones gestuales y de ratón en el viewport del SVG
    if (this.svgViewport) {
      // Zoom progresivo mediante rueda del mouse
      this.svgViewport.addEventListener("wheel", (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        this.zoomSvg(delta);
      }, { passive: false });

      // Doble clic para alternar entre tamaño normal (100%) y ampliado (200%)
      this.svgViewport.addEventListener("dblclick", (e) => {
        e.preventDefault();
        if (this.svgZoom > 1.25) {
          this.resetSvgTransform();
        } else {
          this.setSvgZoom(2.0);
        }
      });

      // Arrastre libre (Pan) con clic sostenido
      this.svgViewport.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return; // Solo clic izquierdo
        this.isSvgDragging = true;
        this.svgDragStartX = e.clientX - this.svgPanX;
        this.svgDragStartY = e.clientY - this.svgPanY;
        this.svgViewport.classList.add("dragging");
        this.svgViewport.setPointerCapture(e.pointerId);
      });

      this.svgViewport.addEventListener("pointermove", (e) => {
        if (!this.isSvgDragging) return;
        this.svgPanX = e.clientX - this.svgDragStartX;
        this.svgPanY = e.clientY - this.svgDragStartY;
        this.updateSvgTransform();
      });

      const finalizarArrastre = (e) => {
        if (this.isSvgDragging) {
          this.isSvgDragging = false;
          this.svgViewport.classList.remove("dragging");
          try {
            this.svgViewport.releasePointerCapture(e.pointerId);
          } catch (_) { }
        }
      };

      this.svgViewport.addEventListener("pointerup", finalizarArrastre);
      this.svgViewport.addEventListener("pointercancel", finalizarArrastre);
    }

    // Restablecer y Centrar Vista 3D
    if (this.btnReset3d) {
      this.btnReset3d.addEventListener("click", () => this.engine3D?.resetUserControls());
    }

    // Pestañas del Drawer (8 categorías)
    document.querySelectorAll(".drawer-tab").forEach((tab) => {
      tab.addEventListener("click", (e) => {
        document.querySelectorAll(".drawer-tab").forEach((t) => t.classList.remove("active"));
        e.currentTarget.classList.add("active");
        this.renderDrawerTab(e.currentTarget.dataset.tab);
      });
    });

    // Atajos de Teclado Profesionales
    window.addEventListener("keydown", (e) => {
      // No interceptar atajos cuando el usuario escribe en el buscador u otros campos editables
      const targetTag = e.target?.tagName;
      const isTyping = targetTag === "INPUT" || targetTag === "TEXTAREA" || targetTag === "SELECT" || e.target?.isContentEditable;
      if (isTyping) {
        if (e.key === "Escape") {
          e.target.blur();
        }
        return;
      }

      // Si el modal de documentos de cátedra está abierto, priorizar sus controles
      if (this.docModal && this.docModal.classList.contains("open")) {
        if (e.key === "Escape") {
          this.closeDocModal();
        } else if (e.key.toLowerCase() === "m") {
          this.toggleDocMaximize();
        }
        return;
      }

      // Si el modal SVG está abierto, priorizar atajos de lupa y escape sin pasar filminas detrás
      if (this.svgModal && this.svgModal.classList.contains("open")) {
        if (e.key === "+" || e.key === "=") {
          this.zoomSvg(0.25);
        } else if (e.key === "-" || e.key === "_") {
          this.zoomSvg(-0.25);
        } else if (e.key === "0") {
          this.resetSvgTransform();
        } else if (e.key.toLowerCase() === "m") {
          this.toggleSvgMaximize();
        } else if (e.key === "Escape") {
          this.closeSvgModal();
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        if (e.repeat) {
          const now = performance.now();
          if (now - (this.lastRepeatKeyTime || 0) < 180) {
            e.preventDefault();
            return;
          }
          this.lastRepeatKeyTime = now;
        }
        e.preventDefault();
        this.nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (e.repeat) {
          const now = performance.now();
          if (now - (this.lastRepeatKeyTime || 0) < 180) {
            e.preventDefault();
            return;
          }
          this.lastRepeatKeyTime = now;
        }
        e.preventDefault();
        this.prevSlide();
      } else if (e.key.toLowerCase() === "n") {
        this.toggleNotes();
      } else if (e.key.toLowerCase() === "m") {
        this.toggleDrawer();
      } else if (e.key.toLowerCase() === "b") {
        this.toggleCatedraShortcut();
      } else if (e.key.toLowerCase() === "r") {
        this.engine3D?.resetUserControls();
      } else if (e.key.toLowerCase() === "v") {
        // Atajo V: Ver diagrama SVG de la filmina actual si existe
        const slide = this.data.slides[this.currentSlideIndex];
        if (slide.diagramaSVG) {
          this.openSvgModal(slide.diagramaSVG, slide.titulo);
        } else {
          this.toggleDrawer(true);
          document.querySelector('[data-tab="svgs"]')?.click();
        }
      } else if (e.key.toLowerCase() === "a") {
        const slide = this.data.slides[this.currentSlideIndex];
        if (slide?.anexoInteractivo) {
          this.openAnexoModal(slide.anexoInteractivo);
        }
      } else if (e.key.toLowerCase() === "d") {
        this.setViewMode("text");
      } else if (e.key.toLowerCase() === "o") {
        this.setViewMode("object");
      } else if (e.key.toLowerCase() === "t") {
        this.toggleTimer();
      } else if (e.key.toLowerCase() === "f") {
        this.toggleFullscreen();
      } else if (e.key.toLowerCase() === "i") {
        this.toggleSlidesIndex();
      } else if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        this.toggleShortcuts();
      } else if (e.key === "Escape") {
        this.closeDocModal();
        this.closeSvgModal();
        this.toggleNotes(false);
        this.toggleDrawer(false);
        this.toggleShortcuts(false);
        this.toggleSlidesIndex(false);
      }
    });

  }


  getDefenseSections() {
    return [
      {
        id: "apertura",
        code: "APERTURA",
        shortLabel: "Carátula e Índice",
        title: "Apertura: Carátula Oficial e Índice General",
        range: [0, 1], // Filminas 1 y 2
        isEje: false
      },
      {
        id: "eje1",
        code: "EJE 1",
        shortLabel: "1-El Problema",
        title: "EJE 1: El Problema (Ubicación CURZAS, Situación Actual, 5 Dimensiones y Objetivos)",
        range: [2, 6], // Filminas 3 a 7
        isEje: true,
        ejeNumber: 1
      },
      {
        id: "eje2",
        code: "EJE 2",
        shortLabel: "2-Estado de la Cuestión y Marco Teórico",
        title: "EJE 2: Estado de la Cuestión y Marco Teórico (De la Garza, Longo, Cao y Blutman, Oszlak, Matus y Estado del Arte)",
        range: [7, 10], // Filminas 8 a 11
        isEje: true,
        ejeNumber: 2
      },
      {
        id: "eje3",
        code: "EJE 3",
        shortLabel: "3-Metodología",
        title: "EJE 3: Metodología (Enfoque Mixto, Muestras, Ética, Cronograma 2027 y Viabilidad del Estudio)",
        range: [11, 14], // Filminas 12 a 15
        isEje: true,
        ejeNumber: 3
      },
      {
        id: "cierre",
        code: "CIERRE",
        shortLabel: "Cierre y Respaldo",
        title: "Cierre: Sentido del Proyecto, Gratitud y Bibliografía APA 7",
        range: [15, 17], // Filminas 16 a 18
        isEje: false
      }
    ];
  }

  renderStationsIndicator() {
    if (!this.stationsContainer) return;
    this.stationsContainer.innerHTML = "";
    const sections = this.getDefenseSections();

    sections.forEach((sec, sIdx) => {
      if (sIdx > 0) {
        const divider = document.createElement("div");
        divider.className = "station-group-divider";
        divider.setAttribute("aria-hidden", "true");
        this.stationsContainer.appendChild(divider);
      }

      const groupEl = document.createElement("div");
      groupEl.className = `station-group ${sec.isEje ? "station-group-eje" : ""}`;
      groupEl.setAttribute("data-section", sec.id);
      groupEl.setAttribute("title", sec.title);

      for (let i = sec.range[0]; i <= sec.range[1]; i++) {
        const slide = this.data.slides[i];
        const dot = document.createElement("button");
        dot.className = `station-dot ${i === this.currentSlideIndex ? "active" : ""}`;
        dot.setAttribute("data-slide-index", i + 1);
        const tooltipText = `[${sec.code} • F${i + 1}] ${slide.esquema}`;
        dot.setAttribute("data-tooltip", tooltipText);
        dot.setAttribute("aria-label", `Ir a ${tooltipText}`);

        dot.innerHTML = `
          <span class="station-dot-hitbox" aria-hidden="true"></span>
          <span class="station-dot-core" aria-hidden="true"></span>
        `;

        dot.addEventListener("click", () => this.goToSlide(i));
        groupEl.appendChild(dot);
      }

      this.stationsContainer.appendChild(groupEl);
    });
  }

  renderSlidesIndex() {
    if (!this.slidesIndexBody) return;
    this.slidesIndexBody.innerHTML = "";
    const sections = this.getDefenseSections();

    sections.forEach((sec) => {
      const card = document.createElement("div");
      const isEjeActive = this.currentSlideIndex >= sec.range[0] && this.currentSlideIndex <= sec.range[1];
      card.className = `index-section-card ${sec.isEje ? "section-eje" : ""} ${isEjeActive ? "active-eje" : ""}`;

      const count = sec.range[1] - sec.range[0] + 1;
      card.innerHTML = `
        <div class="index-section-header">
          <span class="index-section-badge ${sec.isEje ? "badge-eje" : ""}">${sec.code}</span>
          <h4 class="index-section-title">${sec.title}</h4>
          <span class="index-section-count">${count} filmina${count > 1 ? "s" : ""}</span>
        </div>
      `;

      const grid = document.createElement("div");
      grid.className = "index-slide-grid";

      for (let i = sec.range[0]; i <= sec.range[1]; i++) {
        const slide = this.data.slides[i];
        const isCurrent = i === this.currentSlideIndex;
        const btn = document.createElement("button");
        btn.className = `index-slide-btn ${isCurrent ? "active" : ""}`;
        btn.setAttribute("data-slide-idx", i);
        btn.innerHTML = `
          <span class="index-slide-num">${i + 1 < 10 ? "0" + (i + 1) : i + 1}</span>
          <span class="index-slide-content">
            <strong class="index-slide-esquema">${slide.esquema}</strong>
            <span class="index-slide-titulo">${slide.titulo}</span>
          </span>
          ${isCurrent ? '<span class="index-slide-current-pill">Actual</span>' : ""}
        `;
        btn.addEventListener("click", () => {
          this.goToSlide(i);
          this.toggleSlidesIndex(false);
        });
        grid.appendChild(btn);
      }

      card.appendChild(grid);
      this.slidesIndexBody.appendChild(card);
    });
  }

  toggleSlidesIndex(force) {
    if (!this.slidesIndexPanel) return;
    const isCurrentlyOpen = this.slidesIndexPanel.classList.contains("open");
    const willOpen = force !== undefined ? force : !isCurrentlyOpen;

    if (willOpen) {
      this.slidesIndexPanel.classList.add("open");
      this.slidesIndexBackdrop?.classList.add("open");
      this.slideCounterBadge?.classList.add("active");
      this.renderSlidesIndex();
      setTimeout(() => {
        if (this.currentSlideIndex <= 4) {
          if (this.slidesIndexBody) this.slidesIndexBody.scrollTop = 0;
        } else {
          const activeCard = this.slidesIndexBody?.querySelector(".index-section-card.active-eje");
          if (activeCard) {
            activeCard.scrollIntoView({ block: "start", behavior: "smooth" });
          }
        }
      }, 80);
    } else {
      this.slidesIndexPanel.classList.remove("open");
      this.slidesIndexBackdrop?.classList.remove("open");
      this.slideCounterBadge?.classList.remove("active");
    }
  }

  applySlideDOM(slide, index) {
    // Identificar sección activa para acento cromático institucional (Guía de Exposición)
    const sections = this.getDefenseSections();
    const activeSec = sections.find((s) => index >= s.range[0] && index <= s.range[1]);
    const secId = activeSec ? activeSec.id : "apertura";

    if (this.cardElement) {
      this.cardElement.setAttribute("data-section", secId);
      this.cardElement.classList.toggle("is-cover-slide", Boolean(slide.esPortada));
      this.cardElement.classList.toggle("is-index-slide", Boolean(slide.esIndice));
      this.cardElement.classList.toggle("has-general-obj", Boolean(slide.objetivoGeneral));

      // Cabecera limpia sin caja pesada exclusiva para Filmina 1 (Portada)
      let coverHeader = this.cardElement.querySelector(".cover-crest-banner");
      if (slide.esPortada) {
        if (!coverHeader) {
          coverHeader = document.createElement("div");
          coverHeader.className = "cover-crest-banner";
          this.cardElement.insertBefore(coverHeader, this.cardElement.firstChild);
        }
        coverHeader.innerHTML = `
          <div class="cover-crest-left">
            <img src="assets/CURZAS.png" alt="Escudo CURZAS UNCo" class="cover-crest-logo">
            <span class="cover-crest-uni">UNIVERSIDAD NACIONAL DEL COMAHUE · CURZAS</span>
          </div>
          <span class="cover-crest-pill">SIA 2026</span>
        `;
      } else if (coverHeader) {
        coverHeader.remove();
      }
    }

    this.badgeElement.textContent = slide.badge || "";
    if (this.bloqueBadgeElement) {
      this.bloqueBadgeElement.textContent = slide.bloque || "SIA 2026";
    }
    this.titleElement.textContent = slide.titulo;
    this.subtitleElement.textContent = slide.subtitulo;

    // Actualizar barra de progreso superior de la presentación
    if (this.progressBar) {
      const pct = Math.round(((index + 1) / this.totalSlides) * 100);
      this.progressBar.style.width = `${pct}%`;
      this.progressBar.setAttribute("aria-valuenow", index + 1);
    }

    this.bulletsElement.innerHTML = "";

    if (slide.esPortada && Array.isArray(slide.fichaPortada)) {
      // Portada limpia y despejada (sin cajas anidadas)
      const metaList = document.createElement("div");
      metaList.className = "cover-clean-meta";

      slide.fichaPortada.forEach((item) => {
        const row = document.createElement("div");
        row.className = "cover-clean-row cover-anim-item";
        row.innerHTML = `
          <span class="cover-clean-label">${item.etiqueta}</span>
          <span class="cover-clean-value">${item.valor}</span>
        `;
        metaList.appendChild(row);
      });
      this.bulletsElement.appendChild(metaList);
    } else if (slide.esIndice && Array.isArray(slide.seccionesIndice)) {
      // Índice General minimalista en 3 filas limpias
      const indexList = document.createElement("div");
      indexList.className = "general-index-list";

      slide.seccionesIndice.forEach((sec) => {
        const secCard = document.createElement("button");
        secCard.type = "button";
        secCard.className = `general-index-row tone-${sec.tono || "b1"} cover-anim-item`;
        secCard.title = `Ir a ${sec.titulo}`;
        secCard.innerHTML = `
          <span class="gi-num">${sec.romano}</span>
          <span class="gi-body">
            <strong class="gi-title">${sec.titulo}</strong>
            <span class="gi-desc">${sec.resumen}</span>
          </span>
          <span class="gi-arrow">→</span>
        `;
        secCard.addEventListener("click", () => {
          if (typeof sec.targetSlide === "number") {
            this.goToSlide(sec.targetSlide);
          }
        });
        indexList.appendChild(secCard);
      });

      this.bulletsElement.appendChild(indexList);
    } else if (slide.epistemologiaData) {
      this.renderEpistemologiaLayout(slide.epistemologiaData);
    } else if (slide.longoVisual) {
      this.renderLongoVisualLayout(slide.longoVisual);
    } else if (Array.isArray(slide.autoresComplementarios)) {
      this.renderAutoresComplementariosLayout(slide.autoresComplementarios);
    } else if (slide.estadoArteData) {
      this.renderEstadoArteLayout(slide.estadoArteData);
    } else {
      // Si la filmina distingue Objetivo General + Específicos, jerarquizar ambos niveles limpiamente
      if (slide.objetivoGeneral) {
        const ogBlock = document.createElement("div");
        ogBlock.className = "obj-general-block cover-anim-item";
        ogBlock.innerHTML = `
          <span class="obj-level-kicker">Objetivo General</span>
          <p class="obj-general-text">${slide.objetivoGeneral}</p>
        `;
        this.bulletsElement.appendChild(ogBlock);

        const oeHeader = document.createElement("div");
        oeHeader.className = "obj-specific-kicker cover-anim-item";
        oeHeader.textContent = slide.etiquetaEspecificos || "Objetivos Específicos";
        this.bulletsElement.appendChild(oeHeader);
      }

      // Puntos clave limpios y aireados (sin cajas pesadas ni emojis redundantes)
      const leadingEmojiRegex = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s+/u;
      slide.puntosClave.forEach((punto) => {
        const li = document.createElement("li");
        const cleanHtml = typeof punto === "string" ? punto.replace(leadingEmojiRegex, "") : punto;
        if (cleanHtml.indexOf("<") !== -1) {
          li.innerHTML = cleanHtml;
        } else {
          li.textContent = cleanHtml;
        }
        this.bulletsElement.appendChild(li);
      });
    }

    if (slide.diagramaSVG || slide.anexoInteractivo || slide.abrirTabDrawer) {
      const actionBox = document.createElement("div");
      actionBox.className = "slide-svg-action";
      if ((slide.diagramaSVG ? 1 : 0) + (slide.anexoInteractivo ? 1 : 0) + (slide.abrirTabDrawer ? 1 : 0) > 1) {
        actionBox.classList.add("has-dual");
      }

      if (slide.diagramaSVG) {
        const svgBtn = document.createElement("button");
        svgBtn.type = "button";
        svgBtn.className = "btn-open-svg";
        svgBtn.title = "Agrandar y Explorar Mapa SVG en Alta Definición (Atajo: V)";
        svgBtn.innerHTML = `
          <span>🔍 Agrandar y Explorar Mapa Conceptual (SVG)</span>
          <span class="shortcut-pill">V</span>
        `;
        svgBtn.addEventListener("click", () => {
          this.openSvgModal(slide.diagramaSVG, slide.titulo);
        });
        actionBox.appendChild(svgBtn);
      }

      if (slide.anexoInteractivo) {
        const anexo = slide.anexoInteractivo;
        const anexoBtn = document.createElement("button");
        anexoBtn.type = "button";
        anexoBtn.className = "btn-open-svg btn-open-anexo";
        anexoBtn.title = `Abrir ${anexo.titulo || "Anexo Interactivo"} (Atajo: ${anexo.atajo || "A"})`;
        anexoBtn.innerHTML = `
          <span>${anexo.etiqueta || "🗺️ Ver Anexo Interactivo"}</span>
          <span class="shortcut-pill">${anexo.atajo || "A"}</span>
        `;
        anexoBtn.addEventListener("click", () => {
          this.openAnexoModal(anexo);
        });
        actionBox.appendChild(anexoBtn);
      }

      if (slide.abrirTabDrawer) {
        const tabKey = slide.abrirTabDrawer;
        const drawerBtn = document.createElement("button");
        drawerBtn.type = "button";
        drawerBtn.className = "btn-open-svg btn-open-anexo";
        drawerBtn.title = "Abrir Sección Completa de Bibliografía APA 7 en el Panel de Respaldo (Atajo: M)";
        drawerBtn.innerHTML = `
          <span>📚 Explorar Bibliografía Completa (APA 7)</span>
          <span class="shortcut-pill">M</span>
        `;
        drawerBtn.addEventListener("click", () => {
          this.toggleDrawer(true);
          document.querySelector(`.drawer-tab[data-tab="${tabKey}"]`)?.click();
        });
        actionBox.appendChild(drawerBtn);
      }

      this.bulletsElement.appendChild(actionBox);
    }

    this.footerMetaElement.innerHTML = `
      <span>${slide.metadatosFooter}</span>
      <span>${slide.tiempoSugerido || "1:00 min"}</span>
    `;

    if (this.slideCounter) {
      this.slideCounter.textContent = `${index + 1} / ${this.totalSlides}`;
    }

    // Sincronizar tiempo sugerido en el Atril del Orador (~1.0 min por filmina)
    const timePill = document.getElementById("notes-time-pill");
    if (timePill) {
      const tiempoEst = slide.tiempoSugerido || "~1.0 min";
      timePill.innerHTML = `⏱️ ${tiempoEst}`;
    }

    // Formateo oratorio profesional: párrafos, saltos internos limpios, ámbitos diferenciados y chips visuales
    const ambitosNotesHtml = Array.isArray(slide.notasAmbitos)
      ? `<div class="notes-ambitos-list">
          ${slide.notasAmbitos.map((item) => {
            if (Array.isArray(item.estudios) && item.estudios.length > 0) {
              return `
                <section class="notes-ambito-card notes-ambito-${item.id}">
                  <div class="notes-ambito-head">
                    <span class="notes-ambito-badge">${item.ambito}</span>
                  </div>
                  <div class="notes-estudio-list">
                    ${item.estudios.map((est) => `
                      <article class="notes-estudio-item">
                        <div class="notes-estudio-title">${est.titulo}</div>
                        <div class="notes-estudio-author">${est.autor}</div>
                        <p class="notes-estudio-row"><strong>Trata:</strong> ${est.trata}</p>
                        <p class="notes-estudio-row notes-ambito-why"><strong>Por qué lo elegimos:</strong> ${est.porQue}</p>
                      </article>
                    `).join("")}
                  </div>
                  ${item.notaPotencial ? `<p class="notes-ambito-potencial">${item.notaPotencial}</p>` : ""}
                </section>
              `;
            }
            return `
              <section class="notes-ambito-card notes-ambito-${item.id}">
                <div class="notes-ambito-head">
                  <span class="notes-ambito-badge">${item.ambito}</span>
                  <p class="notes-ambito-refs">${item.referentes || ""}</p>
                </div>
                <p class="notes-ambito-row"><strong>Aportan:</strong> ${item.queTratan || ""}</p>
                <p class="notes-ambito-row notes-ambito-why"><strong>Por qué:</strong> ${item.porQue || ""}</p>
              </section>
            `;
          }).join("")}
        </div>`
      : "";

    const rawSpeech = slide.guionOrador || "";
    const hasAmbitosPlaceholder = rawSpeech.includes("{{AMBITOS}}");
    const formattedSpeech = rawSpeech
      .replace(/\[Pausa de 2 segundos\]/g, '<span class="notes-cue-pill notes-cue-pause">⏱️ Pausa de 2s</span>')
      .replace(/\[(.*?)\]/g, '<span class="notes-cue-pill notes-cue-emphasis">💡 $1</span>')
      .split('\n\n')
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => (p === "{{AMBITOS}}" ? ambitosNotesHtml : `<p>${p.replace(/\n/g, '<br>')}</p>`))
      .join('');

    this.notesBody.innerHTML = `
      <div class="notes-target-badge">🎯 Objetivo Filmina ${index + 1}: ${slide.esquema}</div>
      <div class="notes-speech-text">${formattedSpeech}${hasAmbitosPlaceholder ? "" : ambitosNotesHtml}</div>
    `;
  }

  /**
   * Crea la píldora transversal "¿Por qué lo elegimos?" para los marcos y autores del Eje 2.
   */
  createWhyChosenBlock(label, text) {
    const box = document.createElement("div");
    box.className = "eje2-why-box";
    box.innerHTML = `
      <span class="eje2-why-kicker">${label}</span>
      <span class="eje2-why-text">${text}</span>
    `;
    return box;
  }

  /**
   * Renderiza la Filmina 8 (De la Garza Toledo, 2001): Epistemología crítica y espacio de lo viable.
   */
  renderEpistemologiaLayout(data) {
    const grid = document.createElement("div");
    grid.className = "epist-grid";

    (data.pilares || []).forEach((pilar) => {
      const card = document.createElement("div");
      card.className = "epist-card cover-anim-item";
      card.innerHTML = `
        <span class="epist-card-kicker">${pilar.etiqueta}</span>
        <p class="epist-card-text">${pilar.texto}</p>
      `;
      grid.appendChild(card);
    });
    this.bulletsElement.appendChild(grid);

    if (Array.isArray(data.flujoPiramide) && data.flujoPiramide.length > 0) {
      const flow = document.createElement("div");
      flow.className = "epist-pyramid cover-anim-item";
      const stepsHtml = data.flujoPiramide
        .map((step, idx) => `
          <span class="epist-step">${step}</span>
          ${idx < data.flujoPiramide.length - 1 ? '<span class="epist-arrow" aria-hidden="true">→</span>' : ""}
        `)
        .join("");
      flow.innerHTML = `
        <div class="epist-flow-row">${stepsHtml}</div>
        ${data.flujoNota ? `<span class="epist-flow-note">${data.flujoNota}</span>` : ""}
      `;
      this.bulletsElement.appendChild(flow);
    }

    if (data.porQue) {
      const whyBox = this.createWhyChosenBlock("¿Por qué lo elegimos?", data.porQue);
      whyBox.classList.add("cover-anim-item");
      this.bulletsElement.appendChild(whyBox);
    }
  }

  /**
   * Renderiza la Filmina 9 (Francisco Longo, 2006): Contraste limpio + núcleo 360° conectado a 3 subsistemas.
   */
  renderLongoVisualLayout(data) {
    const { contraste, centro, satelites, porQue } = data;

    if (contraste) {
      const contrastBar = document.createElement("div");
      contrastBar.className = "longo-contrast cover-anim-item";
      contrastBar.innerHTML = `
        <span class="longo-contrast-from">${contraste.desde}</span>
        <span class="longo-contrast-arrow" aria-hidden="true">→</span>
        <span class="longo-contrast-to">${contraste.hacia}</span>
      `;
      this.bulletsElement.appendChild(contrastBar);
    }

    const diagram = document.createElement("div");
    diagram.className = "longo-tree-wrap cover-anim-item";
    diagram.innerHTML = `
      <div class="longo-hub">
        <strong class="longo-hub-title">${centro.titulo}</strong>
        <span class="longo-hub-sub">${centro.detalle}</span>
      </div>
      <svg class="longo-tree-svg" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
        <line x1="300" y1="0" x2="300" y2="14" stroke="#94a3b8" stroke-width="1.5" />
        <line x1="100" y1="14" x2="500" y2="14" stroke="#94a3b8" stroke-width="1.5" />
        <line x1="100" y1="14" x2="100" y2="30" stroke="#0f625a" stroke-width="1.6" />
        <line x1="300" y1="14" x2="300" y2="30" stroke="#1d4ed8" stroke-width="1.6" />
        <line x1="500" y1="14" x2="500" y2="30" stroke="#d97706" stroke-width="1.6" />
      </svg>
      <div class="longo-branches-grid">
        ${(satelites || []).map((sat) => `
          <div class="longo-branch longo-branch-${sat.id}">
            <strong class="longo-branch-title">${sat.titulo}</strong>
            <span class="longo-branch-desc">${sat.detalle}</span>
          </div>
        `).join("")}
      </div>
    `;
    this.bulletsElement.appendChild(diagram);

    if (porQue) {
      const whyBox = this.createWhyChosenBlock("¿Por qué lo elegimos?", porQue);
      whyBox.classList.add("cover-anim-item");
      this.bulletsElement.appendChild(whyBox);
    }
  }

  /**
   * Renderiza la Filmina 10: Desarrollo individual limpio de Cao y Blutman, Oszlak y Matus.
   */
  renderAutoresComplementariosLayout(autores) {
    const list = document.createElement("div");
    list.className = "autores-comp-list";

    autores.forEach((autor) => {
      const card = document.createElement("article");
      card.className = `autor-comp-card autor-tone-${autor.id} cover-anim-item`;
      card.innerHTML = `
        <div class="autor-comp-head">
          <h3 class="autor-comp-name">${autor.nombre}</h3>
          <span class="autor-comp-tag">· ${autor.etiqueta}</span>
        </div>
        <p class="autor-comp-line"><strong>Temario:</strong> ${autor.temario}</p>
        <p class="autor-comp-line autor-comp-why"><strong>${autor.porQueLabel || "¿Por qué lo elegimos?"}:</strong> ${autor.porQue}</p>
      `;
      list.appendChild(card);
    });

    this.bulletsElement.appendChild(list);
  }

  /**
   * Renderiza la Filmina 11: Estado del Arte con estrategia de búsqueda, pestañas por ámbito,
   * tarjetas jerarquizadas (Título → Autor → Trata → Por qué lo elegimos) y posible vacancia preliminar.
   */
  renderEstadoArteLayout(data) {
    if (data.busqueda) {
      const searchBar = document.createElement("div");
      searchBar.className = "estado-arte-search-bar cover-anim-item";
      searchBar.innerHTML = `
        <span class="ea-search-kicker">${data.busqueda.etiqueta}</span>
        <span class="ea-search-text">${data.busqueda.detalle}</span>
      `;
      this.bulletsElement.appendChild(searchBar);
    }

    const ambitos = Array.isArray(data.ambitos) ? data.ambitos : [];
    if (ambitos.length > 0) {
      const tabsBar = document.createElement("div");
      tabsBar.className = "estado-arte-tabs cover-anim-item";
      tabsBar.setAttribute("role", "tablist");
      tabsBar.setAttribute("aria-label", "Ámbitos del Estado del Arte");

      const panelsWrap = document.createElement("div");
      panelsWrap.className = "estado-arte-panels cover-anim-item";

      const activateAmbito = (targetId) => {
        tabsBar.querySelectorAll(".ea-tab").forEach((btn) => {
          const active = btn.dataset.ambito === targetId;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });
        panelsWrap.querySelectorAll(".ea-panel").forEach((panel) => {
          const active = panel.dataset.ambito === targetId;
          panel.classList.toggle("is-active", active);
          panel.hidden = !active;
        });
      };

      ambitos.forEach((amb, idx) => {
        const isFirst = idx === 0;
        const estudios = Array.isArray(amb.estudios) ? amb.estudios : [];

        const tabBtn = document.createElement("button");
        tabBtn.type = "button";
        tabBtn.className = `ea-tab ea-tab-${amb.id}${isFirst ? " is-active" : ""}`;
        tabBtn.dataset.ambito = amb.id;
        tabBtn.setAttribute("role", "tab");
        tabBtn.setAttribute("aria-selected", isFirst ? "true" : "false");
        tabBtn.innerHTML = `${amb.titulo} <span class="ea-tab-count">(${estudios.length})</span>`;
        tabBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          activateAmbito(amb.id);
        });
        tabsBar.appendChild(tabBtn);

        const panel = document.createElement("section");
        panel.className = `ea-panel ea-panel-${amb.id}${isFirst ? " is-active" : ""}`;
        panel.dataset.ambito = amb.id;
        panel.setAttribute("role", "tabpanel");
        panel.hidden = !isFirst;

        const grid = document.createElement("div");
        grid.className = `ea-cards-grid ea-grid-${estudios.length}`;

        estudios.forEach((est) => {
          const card = document.createElement("article");
          card.className = "ea-card";
          card.innerHTML = `
            <h4 class="ea-card-title">${est.titulo}</h4>
            <p class="ea-card-author">${est.autor}</p>
            <p class="ea-card-desc"><strong>Trata:</strong> ${est.trata}</p>
            <p class="ea-card-why"><strong>Por qué:</strong> ${est.porQue}</p>
          `;
          grid.appendChild(card);
        });

        panel.appendChild(grid);

        if (amb.vacancia) {
          const vacBox = document.createElement("div");
          vacBox.className = "estado-arte-vacancia";
          vacBox.innerHTML = `
            <p class="vacancia-text"><strong>Posible vacancia (plano regional y local):</strong> ${amb.vacancia}</p>
          `;
          panel.appendChild(vacBox);
        }

        if (amb.notaAmbito) {
          const note = document.createElement("p");
          note.className = "ea-ambito-note";
          note.textContent = amb.notaAmbito;
          panel.appendChild(note);
        }

        panelsWrap.appendChild(panel);
      });

      this.bulletsElement.appendChild(tabsBar);
      this.bulletsElement.appendChild(panelsWrap);
    }

    if (data.vacancia) {
      const vacBox = document.createElement("div");
      vacBox.className = "estado-arte-vacancia cover-anim-item";
      vacBox.innerHTML = `
        <p class="vacancia-text"><strong>Posible vacancia:</strong> ${data.vacancia}</p>
      `;
      this.bulletsElement.appendChild(vacBox);
    }

    if (data.notaPie) {
      const foot = document.createElement("p");
      foot.className = "estado-arte-footnote cover-anim-item";
      foot.textContent = `* ${data.notaPie}`;
      this.bulletsElement.appendChild(foot);
    }
  }

  renderSlide(index, direction = 1) {
    const slide = this.data.slides[index];
    if (!slide) return;

    this.currentSlideIndex = index;

    // Guardar filmina activa en localStorage para recordarla al recargar
    try {
      localStorage.setItem("sia_current_slide_index", index.toString());
    } catch (_) { }

    // Actualizar visibilidad de HUD de red territorial (visible en mapa de territorio y red híbrida anim_06 / anim_07)
    const nodePill = document.getElementById("node-radar-pill");
    if (nodePill && slide.escena3D !== "anim_06" && slide.escena3D !== "anim_07") {
      nodePill.style.display = "none";
    }

    // Actualizar botones de navegación
    this.btnPrev.disabled = index === 0;
    this.btnNext.disabled = index === this.totalSlides - 1;

    // Sincronizar indicador de estaciones y grupos de Ejes
    const dots = this.stationsContainer.querySelectorAll(".station-dot");
    dots.forEach((dot) => {
      const dotIdx = parseInt(dot.getAttribute("data-slide-index"), 10) - 1;
      const isActive = dotIdx === index;
      dot.classList.toggle("active", isActive);
      dot.classList.toggle("passed", dotIdx < index);
      if (isActive && window.gsap) {
        const core = dot.querySelector(".station-dot-core");
        if (core) {
          gsap.fromTo(core, { scale: 0.85 }, { scale: 1.35, duration: 0.32, ease: "back.out(2)" });
        }
      }
    });

    const sections = this.getDefenseSections();
    const groups = this.stationsContainer.querySelectorAll(".station-group");
    groups.forEach((group, sIdx) => {
      const sec = sections[sIdx];
      const isGroupActive = sec && index >= sec.range[0] && index <= sec.range[1];
      group.classList.toggle("active-group", isGroupActive);
    });

    // Actualizar botones del modal índice si está en el DOM
    if (this.slidesIndexBody) {
      this.slidesIndexBody.querySelectorAll(".index-slide-btn").forEach((btn) => {
        const bIdx = parseInt(btn.getAttribute("data-slide-idx"), 10);
        btn.classList.toggle("active", bIdx === index);
      });
      this.slidesIndexBody.querySelectorAll(".index-section-card").forEach((card, sIdx) => {
        const sec = sections[sIdx];
        card.classList.toggle("active-eje", sec && index >= sec.range[0] && index <= sec.range[1]);
      });
    }

    // Notificar al motor 3D con la dirección exacta (1 = adelante, -1 = atrás)
    this.engine3D.switchScene(slide.escena3D, direction);

    // Preconstruir silenciosamente la próxima filmina en tiempo libre para 0ms de lag al avanzar
    const nextSlideObj = this.data.slides[index + 1];
    if (nextSlideObj?.escena3D && this.engine3D?.prefetchScene) {
      clearTimeout(this._prefetchTimer);
      this._prefetchTimer = setTimeout(() => {
        const idle = window.requestIdleCallback || ((cb) => cb());
        idle(() => this.engine3D.prefetchScene(nextSlideObj.escena3D));
      }, 140);
    }

    if (!window.gsap) {
      this.applySlideDOM(slide, index);
      return;
    }

    // Si es la primera carga inicial
    if (!this.hasRenderedFirst) {
      this.hasRenderedFirst = true;
      this.applySlideDOM(slide, index);
      gsap.set(this.bulletsElement, { x: 0, opacity: 1, clearProps: "transform,opacity" });
      gsap.fromTo(this.cardElement, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
      const bullets = this.bulletsElement.querySelectorAll("li, .cover-anim-item");
      gsap.fromTo(bullets, { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: "power2.out" });
      return;
    }

    // Detectar si el usuario está realizando una transición rápida (< 280ms)
    const now = performance.now();
    const isRapidNav = (now - (this.lastSlideRenderTime || 0)) < 280;
    this.lastSlideRenderTime = now;

    // Cancelar cualquier línea temporal o animación de filmina previa para evitar colisiones
    if (this.currentSlideTimeline) {
      this.currentSlideTimeline.kill();
      this.currentSlideTimeline = null;
    }

    const bulletsBefore = this.bulletsElement.querySelectorAll("li, .cover-anim-item, .slide-svg-action");
    const coverCrestBefore = this.cardElement?.querySelector(".cover-crest-banner");
    const exitTargets = [
      ...(coverCrestBefore ? [coverCrestBefore] : []),
      this.badgeElement,
      this.bloqueBadgeElement,
      this.titleElement,
      this.subtitleElement,
      ...bulletsBefore,
      this.footerMetaElement
    ];
    gsap.killTweensOf(exitTargets);

    const outX = direction >= 0 ? -22 : 22;
    const inX = direction >= 0 ? 26 : -26;

    if (isRapidNav) {
      // MODO NAVEGACIÓN RÁPIDA: Inyección inmediata sin esperar la fase de salida
      this.applySlideDOM(slide, index);
      gsap.set(this.bulletsElement, { x: 0, opacity: 1, clearProps: "transform,opacity" });

      const coverCrestNow = this.cardElement?.querySelector(".cover-crest-banner");
      const headerTargets = [
        ...(coverCrestNow ? [coverCrestNow] : []),
        this.badgeElement,
        this.bloqueBadgeElement,
        this.titleElement,
        this.subtitleElement,
        this.footerMetaElement
      ];
      gsap.set(headerTargets, { x: inX * 0.5, opacity: 0 });

      const rapidTl = gsap.timeline({ defaults: { ease: "power2.out" } });
      this.currentSlideTimeline = rapidTl;

      rapidTl.to(headerTargets, {
        x: 0,
        opacity: 1,
        duration: 0.16,
        stagger: 0.015
      });

      const bullets = this.bulletsElement.querySelectorAll("li, .cover-anim-item");
      if (bullets.length > 0) {
        gsap.set(bullets, { x: inX * 0.4, opacity: 0 });
        rapidTl.to(bullets, {
          x: 0,
          opacity: 1,
          duration: 0.16,
          stagger: 0.015,
          clearProps: "transform"
        }, "-=0.08");
      }

      if (this.slideCounter) {
        gsap.fromTo(this.slideCounter, { y: direction >= 0 ? -4 : 4, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 });
      }
      return;
    }

    // MODO INSTANTÁNEO Y FLUIDO: cambio de DOM inmediato sin esperar fase de salida
    this.applySlideDOM(slide, index);
    gsap.set(this.bulletsElement, { x: 0, opacity: 1, clearProps: "transform,opacity" });

    const coverCrestNow = this.cardElement?.querySelector(".cover-crest-banner");
    const headerTargets = [
      ...(coverCrestNow ? [coverCrestNow] : []),
      this.badgeElement,
      this.bloqueBadgeElement,
      this.titleElement,
      this.subtitleElement,
      this.footerMetaElement
    ];
    gsap.set(headerTargets, { x: inX * 0.45, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    this.currentSlideTimeline = tl;

    tl.to(headerTargets, {
      x: 0,
      opacity: 1,
      duration: 0.18,
      stagger: 0.014,
      clearProps: "transform"
    });

    const bullets = this.bulletsElement.querySelectorAll("li, .cover-anim-item");
    if (bullets.length > 0) {
      gsap.set(bullets, { x: inX * 0.35, opacity: 0 });
      tl.to(bullets, {
        x: 0,
        opacity: 1,
        duration: 0.18,
        stagger: 0.018,
        clearProps: "transform"
      }, "-=0.12");
    }

    const svgBtn = this.bulletsElement.querySelector(".slide-svg-action");
    if (svgBtn) {
      gsap.set(svgBtn, { scale: 0.96, opacity: 0 });
      tl.to(svgBtn, { scale: 1, opacity: 1, duration: 0.16, clearProps: "transform" }, "-=0.10");
    }

    if (this.slideCounter) {
      gsap.fromTo(this.slideCounter, { y: direction >= 0 ? -4 : 4, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 });
    }
  }

  nextSlide() {
    if (this.currentSlideIndex < this.totalSlides - 1) {
      this.goToSlide(this.currentSlideIndex + 1);
    }
  }

  prevSlide() {
    if (this.currentSlideIndex > 0) {
      this.goToSlide(this.currentSlideIndex - 1);
    }
  }

  goToSlide(index) {
    if (index === this.currentSlideIndex || index < 0 || index >= this.totalSlides) return;
    const direction = index >= this.currentSlideIndex ? 1 : -1;
    this.currentSlideIndex = index;
    this.renderSlide(index, direction);
  }

  // ─── CRONÓMETRO REGRESIVO DE 15 MINUTOS ──────────────────────────────────
  toggleTimer() {
    if (this.timerRunning) {
      this.pauseTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    if (!this.timerRunning) {
      this.timerRunning = true;
      this.timerContainer?.classList.add("is-running");
      this.btnTimerToggle.title = "Pausar cronómetro (T)";

      this.timerInterval = setInterval(() => {
        this.elapsedSeconds++;
        this.updateTimerDisplay();

        if (this.elapsedSeconds >= this.totalSeconds) {
          this.pauseTimer();
          this.timerDisplay?.classList.add("finished");
          this.triggerTimerBounce();
          this.showTimerToast("Los 15 minutos estipulados para la defensa han concluido.");
        }
      }, 1000);
    }
  }

  showTimerToast(message) {
    if (!this.timerToast) return;
    this.timerToast.textContent = message;
    this.timerToast.classList.add("visible");
    clearTimeout(this._timerToastTimeout);
    this._timerToastTimeout = setTimeout(() => {
      this.timerToast?.classList.remove("visible");
    }, 6500);
  }

  pauseTimer() {
    this.timerRunning = false;
    this.timerContainer?.classList.remove("is-running");
    this.btnTimerToggle.title = "Iniciar cronómetro (T)";
    clearInterval(this.timerInterval);
  }

  resetTimer() {
    this.pauseTimer();
    this.elapsedSeconds = 0;
    this.timerMilestoneYellowTriggered = false;
    this.timerMilestoneRedTriggered = false;
    this.timerDisplay?.classList.remove("finished");
    this.timerContainer?.classList.remove("timer-bounce");
    this.timerToast?.classList.remove("visible");
    clearTimeout(this._timerToastTimeout);
    clearTimeout(this._timerBounceTimeout);
    this.updateTimerDisplay();
  }

  triggerTimerBounce() {
    if (!this.timerContainer) return;
    this.timerContainer.classList.remove("timer-bounce");
    void this.timerContainer.offsetWidth;
    this.timerContainer.classList.add("timer-bounce");
    clearTimeout(this._timerBounceTimeout);
    this._timerBounceTimeout = setTimeout(() => {
      this.timerContainer?.classList.remove("timer-bounce");
    }, 850);
  }

  updateTimerDisplay() {
    const remainingSeconds = Math.max(0, this.totalSeconds - this.elapsedSeconds);
    const m = Math.floor(remainingSeconds / 60);
    const s = remainingSeconds % 60;
    this.timerDisplay.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;

    const totalMin = this.totalSeconds / 60;
    const elapsedMin = Math.min(totalMin, this.elapsedSeconds / 60);
    const yellowMin = 5; // 5 min transcurridos (10:00 restantes) -> amarillo cálido
    const redMilestoneMin = 12; // 12 min transcurridos (3:00 restantes) -> tramo rojo final

    // Paleta viva pero refinada (Esmeralda 148° -> Ámbar dorado 42° a los 5 min -> Rojo vivo 3° a los 15 min)
    let hue, sat, light, textLight;
    if (elapsedMin <= yellowMin) {
      const t = Math.max(0, Math.min(1, elapsedMin / yellowMin));
      const ease = t * t * (3 - 2 * t);
      hue = 148 + (42 - 148) * ease;
      sat = 74 + (95 - 74) * ease;
      light = 40 + (47 - 40) * ease;
      textLight = 24 + (32 - 24) * ease;
    } else {
      const t = Math.max(0, Math.min(1, (elapsedMin - yellowMin) / Math.max(1, totalMin - yellowMin)));
      const ease = t * t * (3 - 2 * t);
      hue = 42 + (3 - 42) * ease;
      sat = 95 + (86 - 95) * ease;
      light = 47 + (48 - 47) * ease;
      textLight = 32 + (40 - 32) * ease;
    }

    const h = hue.toFixed(1);
    const satStr = sat.toFixed(1);
    const lStr = light.toFixed(1);

    if (this.timerContainer) {
      this.timerContainer.style.setProperty("--timer-accent", `hsl(${h}, ${satStr}%, ${lStr}%)`);
      this.timerContainer.style.setProperty("--timer-accent-soft", `hsla(${h}, ${satStr}%, ${lStr}%, 0.13)`);
      this.timerContainer.style.setProperty("--timer-wash", `hsla(${h}, ${satStr}%, 52%, 0.14)`);
      this.timerContainer.style.setProperty("--timer-border", `hsla(${h}, ${Math.min(88, sat * 0.92).toFixed(1)}%, ${lStr}%, 0.48)`);
      this.timerContainer.style.setProperty("--timer-text", `hsl(${h}, ${Math.min(82, sat * 0.84).toFixed(1)}%, ${textLight.toFixed(1)}%)`);
    }

    // Dial horológico SVG: arco (circunferencia r=11 -> 69.115) + aguja (0° -> 360°)
    const progress = Math.max(0, Math.min(1, this.elapsedSeconds / this.totalSeconds));
    if (this.timerDialArc) {
      const circumference = 2 * Math.PI * 11;
      this.timerDialArc.style.strokeDashoffset = (circumference * (1 - progress)).toFixed(2);
    }
    if (this.timerDialHand) {
      this.timerDialHand.style.transform = `rotate(${(progress * 360).toFixed(1)}deg)`;
    }

    // Rebotes visuales al cruzar los hitos (5 min -> amarillo, 12 min -> tramo rojo)
    if (elapsedMin >= yellowMin && !this.timerMilestoneYellowTriggered) {
      this.timerMilestoneYellowTriggered = true;
      this.triggerTimerBounce();
    }
    if (elapsedMin >= redMilestoneMin && !this.timerMilestoneRedTriggered) {
      this.timerMilestoneRedTriggered = true;
      this.triggerTimerBounce();
    }

    this.timerDisplay.classList.remove("warning", "critical");
    if (elapsedMin >= redMilestoneMin) {
      this.timerDisplay.classList.add("critical");
    } else if (elapsedMin >= yellowMin) {
      this.timerDisplay.classList.add("warning");
    }
  }

  // ─── HERRAMIENTAS LATERALES Y DRAWERS ───────────────────────────────────
  adjustNotesFontSize(delta) {
    if (!this.notesBody) return;
    const currentSize = parseFloat(getComputedStyle(this.notesBody).fontSize) || 16;
    const newSize = Math.max(13, Math.min(26, currentSize + delta * 16));
    this.notesBody.style.setProperty("--notes-font-size", `${newSize}px`);
    this.notesBody.style.fontSize = `${newSize}px`;
  }

  toggleNotes(forceState) {
    const isOpen = this.notesModal.classList.contains("open");
    const newState = forceState !== undefined ? forceState : !isOpen;

    this.notesModal.classList.toggle("open", newState);
    this.btnToggleNotes.classList.toggle("active", newState);
    document.body.classList.toggle("notes-open", newState);

    // Ocultar o restaurar pill 3D de nodos y píldora de interacción 3D según estado
    const radarPill = document.getElementById("node-radar-pill");
    const currentSlide = this.data.slides[this.currentSlideIndex];
    const isRadarSlide = currentSlide && (currentSlide.escena3D === "anim_06" || currentSlide.escena3D === "anim_07");
    if (radarPill) {
      if (newState || this.currentViewMode === "text" || !isRadarSlide) {
        radarPill.style.display = "none";
      } else if (radarPill.querySelector("#node-radar-title")?.textContent) {
        radarPill.style.display = "inline-flex";
      }
    }
    const hint3d = document.getElementById("canvas-3d-hint");
    if (hint3d) {
      hint3d.style.display = (newState || this.currentViewMode === "text") ? "none" : "";
    }

    // Reajustar inmediatamente el encuadre de la cámara 3D para centrar la escultura
    if (this.engine3D && typeof this.engine3D.updateCameraViewOffset === "function") {
      this.engine3D.updateCameraViewOffset();
    }
  }

  toggleDrawer(forceState) {
    const isOpen = this.drawerPanel.classList.contains("open");
    const newState = forceState !== undefined ? forceState : !isOpen;
    this.drawerPanel.classList.toggle("open", newState);
    this.drawerBackdrop.classList.toggle("open", newState);
    this.btnToggleDrawer.classList.toggle("active", newState);
    if (newState && !this._respaldoLoaded) {
      this.ensureRespaldoLoaded();
    }
  }


  /**
   * Controlador Maestro de Enfoque y Prioridad Visual:
   * - 'default': vista balanceada (texto a la izquierda 45vw, escultura a la derecha x:1.6)
   * - 'text': texto expandido a lo ancho (86vw / 980px centrado, tipografía amplia, 3D atenuado)
   * - 'object': solo objeto (texto oculto, escultura 3D centrada x:0 y ampliada +48%)
   */
  setViewMode(targetMode) {
    const newMode = (this.currentViewMode === targetMode) ? "default" : targetMode;
    this.currentViewMode = newMode;

    // 1. Estados CSS en la tarjeta de filmina y en body
    if (this.cardElement) {
      this.cardElement.classList.toggle("focus-text", newMode === "text");
      this.cardElement.classList.toggle("focus-object", newMode === "object");
      this.cardElement.classList.toggle("minimized", newMode === "object");
    }
    document.body.classList.toggle("view-focus-text", newMode === "text");
    document.body.classList.toggle("view-focus-object", newMode === "object");

    // 2. Atenuación atmosférica del lienzo 3D
    if (this.canvas) {
      this.canvas.classList.toggle("dimmed", newMode === "text");
    }

    // 3. Ocultar o restaurar indicador de radar 3D y píldora 3D
    const radarPill = document.getElementById("node-radar-pill");
    const currentSlide = this.data.slides[this.currentSlideIndex];
    const isRadarSlide = currentSlide && (currentSlide.escena3D === "anim_06" || currentSlide.escena3D === "anim_07");
    if (radarPill) {
      if (newMode === "text" || document.body.classList.contains("notes-open") || !isRadarSlide) {
        radarPill.style.display = "none";
      } else if (radarPill.querySelector("#node-radar-title")?.textContent) {
        radarPill.style.display = "inline-flex";
      }
    }
    const hint3d = document.getElementById("canvas-3d-hint");
    if (hint3d) {
      hint3d.style.display = (newMode === "text" || document.body.classList.contains("notes-open")) ? "none" : "";
    }

    // 4. Botón flotante para restaurar a filmina:
    // ¡SOLO visible en modo "object" cuando la tarjeta fue ocultada para ver el 3D libre!
    // En modo "text" o "default", la filmina ya está visible y JAMÁS debe taparla.
    if (this.btnFloatingCardToggle) {
      const showFloating = (newMode === "object");
      this.btnFloatingCardToggle.classList.toggle("visible", showFloating);
      const span = this.btnFloatingCardToggle.querySelector("span");
      if (span) span.textContent = "Volver a la Filmina";
    }

    // 5. Estados activos de los botones
    if (this.btnViewText) {
      this.btnViewText.classList.toggle("active", newMode === "text");
    }
    if (this.btnView3d) {
      this.btnView3d.classList.toggle("active", newMode === "object");
    }

    // 6. Animación fluida de la escultura 3D en WebGL
    if (this.engine3D && typeof this.engine3D.setFocusMode === "function") {
      this.engine3D.setFocusMode(newMode);
    }
  }

  toggle3dDim() {
    this.is3dDimmed = !this.is3dDimmed;
    this.canvas.classList.toggle("dimmed", this.is3dDimmed);
    if (this.btnDim3d) {
      this.btnDim3d.classList.toggle("active", this.is3dDimmed);
      this.btnDim3d.title = this.is3dDimmed
        ? "Modo Enfoque Texto Activo (D)"
        : "Atenuar Fondo 3D / Enfoque Texto (D)";
    }
  }

  toggleShortcuts(forceState) {
    if (!this.shortcutsModal) return;
    const isOpen = this.shortcutsModal.classList.contains("open");
    const newState = forceState !== undefined ? forceState : !isOpen;
    this.shortcutsModal.classList.toggle("open", newState);
    if (this.shortcutsBackdrop) {
      this.shortcutsBackdrop.classList.toggle("open", newState);
    }
    if (this.btnShortcuts) {
      this.btnShortcuts.classList.toggle("active", newState);
    }
  }

  toggleMobile3dView(forceState) {
    if (!this.cardElement) return;
    const isMin = this.cardElement.classList.contains("minimized");
    const newState = forceState !== undefined ? forceState : !isMin;
    this.isCardMinimized = newState;
    this.cardElement.classList.toggle("minimized", newState);

    if (this.btnFloatingCardToggle) {
      this.btnFloatingCardToggle.classList.toggle("visible", newState);
    }
    if (this.btnToggle3dView) {
      this.btnToggle3dView.classList.toggle("active", newState);
      const text = this.btnToggle3dView.querySelector(".tool-text");
      if (text) text.textContent = newState ? "Ver Texto" : "Ver 3D";
    }
  }

  populateDrawerContent() {
    const activeTab = document.querySelector(".drawer-tab.active")?.dataset.tab || "objetivos";
    this.renderDrawerTab(activeTab);
  }

  renderDrawerTab(tabType) {
    this.drawerContent.innerHTML = "";
    const f = this.data.fichasRespaldo;

    if (tabType === "autores" && f.autores) {
      f.autores.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        card.innerHTML = `
          <h4>🧠 ${item.autor}</h4>
          <p>${item.concepto}</p>
        `;
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "normativa" && f.normativa) {
      const normDocs = this.normativaData || (window.CATEDRA_PARTS && window.CATEDRA_PARTS.normativa) || [];
      f.normativa.forEach((item, idx) => {
        const doc = normDocs[idx];
        const card = document.createElement("div");
        card.className = "ref-card";
        card.innerHTML = `
          <h4>📜 ${item.norma}</h4>
          <p>${item.descripcion}</p>
          ${doc ? `
            <div class="catedra-doc-actions" style="margin-top: 0.65rem;">
              <button class="btn-catedra-read" title="Abrir norma en el visor interactivo">
                👁️ ${doc.ext === ".pdf" ? "Ver PDF" : "Ver Norma"}
              </button>
              <a class="btn-catedra-ext" href="${encodeURI(doc.ruta)}" target="_blank" title="Abrir en pestaña nueva">
                ↗ Pestaña
              </a>
            </div>
          ` : ""}
        `;
        if (doc) {
          card.querySelector(".btn-catedra-read").addEventListener("click", () => {
            this.openDocModal(doc);
          });
        }
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "objetivos" && (f.objetivos || f.matrizObjetivos)) {
      const lista = f.objetivos || f.matrizObjetivos;
      lista.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        card.innerHTML = `
          <h4>🎯 ${item.nivel}</h4>
          <p>${item.texto}</p>
        `;
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "dimensiones" && f.dimensiones) {
      f.dimensiones.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        card.innerHTML = `
          <h4>⚙️ ${item.dim}</h4>
          <p>${item.detalle}</p>
        `;
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "territorio" && f.territorio) {
      f.territorio.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        card.innerHTML = `
          <h4>📍 ${item.sede}</h4>
          <p>${item.detalle}</p>
        `;
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "faq" && f.faq) {
      f.faq.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card faq-card";
        card.innerHTML = `
          <h4>❓ ${item.pregunta}</h4>
          <p><strong>R:</strong> ${item.respuesta}</p>
        `;
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "svgs") {
      this.catalogoSVGs.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card svg-ref-card";
        card.innerHTML = `
          <h4>📐 ${item.titulo}</h4>
          <p><strong>Fuente:</strong> ${item.autor}</p>
          <p style="margin-top: 0.4rem;">${item.descripcion}</p>
          <button class="btn-inspect-svg" style="margin-top: 0.8rem; width: 100%; padding: 0.55rem; background: var(--gold-dim); border: 1px solid var(--gold-main); color: var(--gold-light); border-radius: 4px; cursor: pointer; font-family: var(--font-serif); font-size: 0.76rem; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700;">
            🔍 Abrir Diagrama en Pantalla Completa
          </button>
        `;
        card.querySelector(".btn-inspect-svg").addEventListener("click", () => {
          this.openSvgModal(item.archivo, item.titulo);
        });
        this.drawerContent.appendChild(card);
      });
    } else if (tabType === "catedra") {
      this.renderCatedraMaterialTab();
    } else if (tabType === "trabajo_final") {
      this.renderTrabajoFinalTab();
    } else if (tabType === "estado_arte") {
      this.renderEstadoArteTab();
    } else if (tabType === "bibliografia" && f.bibliografia) {
      const uniqueCount = new Set(f.bibliografia.map((item) => item.fuenteId || item.cita)).size;
      const summary = document.createElement("div");
      summary.className = "ref-card";
      summary.innerHTML = `
        <h4>📑 Corpus Bibliográfico Completo del TFG (${uniqueCount} fuentes únicas APA 7)</h4>
        <p>Referencias de <code>trabajo_final/quarto/final_proyecto_tfg.qmd</code> organizadas según los autores y normas citados en cada sección (las fuentes transversales figuran en todas las secciones donde intervienen).</p>
      `;
      this.drawerContent.appendChild(summary);

      const grupos = {};
      f.bibliografia.forEach((item) => {
        if (!grupos[item.categoria]) grupos[item.categoria] = [];
        grupos[item.categoria].push(item);
      });
      Object.keys(grupos).forEach((cat) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        const itemsHtml = grupos[cat]
          .map((item) => {
            const tag = item.filminas || item.jerarquia
              ? `<span style="display:inline-block; margin-right:0.35rem; padding:0.1rem 0.4rem; border-radius:4px; background:rgba(15,45,89,0.08); color:#0f2d59; font-weight:700; font-size:0.72rem;">${[item.filminas, item.jerarquia].filter(Boolean).join(" • ")}</span>`
              : "";
            return `<li style="margin-bottom: 0.55rem; line-height: 1.45;">${tag}${item.cita}</li>`;
          })
          .join("");
        card.innerHTML = `
          <h4>📚 ${cat} (${grupos[cat].length})</h4>
          <ol style="padding-left: 1.25rem; margin-top: 0.5rem; font-size: 0.84rem; color: var(--text-dim, #334155);">
            ${itemsHtml}
          </ol>
        `;
        this.drawerContent.appendChild(card);
      });
    }
  }

  // ─── VISOR Y MODAL SVG INTERACTIVO (ZOOM, PAN Y MAXIMIZAR) ─────────────
  openSvgModal(url, title) {
    if (!this.svgModal) return;
    if (this.docModal?.classList.contains("open")) {
      this.closeDocModal();
    }
    if (this.svgModalTitle) {
      this.svgModalTitle.textContent = title ? `📐 ${title}` : "📐 Diagrama Conceptual SVG";
    }
    if (this.svgModalImg) {
      this.svgModalImg.src = url;
    }
    if (this.btnSvgNewTab) {
      this.btnSvgNewTab.href = url;
    }
    this.resetSvgTransform();

    const isDrawerOpen = this.drawerPanel?.classList.contains("open");
    const wasOpen = this.svgModal.classList.contains("open");
    this.svgModal.classList.toggle("docked-left", Boolean(isDrawerOpen));
    if (this.svgModalBackdrop) {
      this.svgModalBackdrop.classList.toggle("docked-left", Boolean(isDrawerOpen));
    }

    this.svgModal.classList.add("open");
    if (this.svgModalBackdrop) {
      this.svgModalBackdrop.classList.add("open");
    }
    if (window.gsap && !isDrawerOpen && !wasOpen) {
      gsap.fromTo(this.svgModal,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.30, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  }

  closeSvgModal() {
    if (!this.svgModal) return;
    this.svgModal.classList.remove("open", "maximized", "docked-left");
    if (this.svgModalBackdrop) {
      this.svgModalBackdrop.classList.remove("open", "docked-left");
    }
    this.isSvgMaximized = false;
    if (this.btnSvgMaximize) {
      this.btnSvgMaximize.textContent = "⛶ Maximizar";
    }
    this.resetSvgTransform();
    setTimeout(() => {
      if (!this.svgModal.classList.contains("open") && this.svgModalImg) {
        this.svgModalImg.src = "";
      }
    }, 280);
  }

  setSvgZoom(newZoom) {
    this.svgZoom = Math.min(Math.max(newZoom, 0.4), 6.0);
    this.updateSvgTransform();
  }

  zoomSvg(delta) {
    this.setSvgZoom(this.svgZoom + delta);
  }

  resetSvgTransform() {
    this.svgZoom = 1.0;
    this.svgPanX = 0;
    this.svgPanY = 0;
    this.updateSvgTransform();
  }

  fitSvgTransform() {
    this.svgZoom = 1.0;
    this.svgPanX = 0;
    this.svgPanY = 0;
    this.updateSvgTransform();
  }

  toggleSvgMaximize() {
    this.isSvgMaximized = !this.isSvgMaximized;
    if (this.svgModal) {
      this.svgModal.classList.toggle("maximized", this.isSvgMaximized);
    }
    if (this.btnSvgMaximize) {
      this.btnSvgMaximize.textContent = this.isSvgMaximized ? "🗗 Restaurar" : "⛶ Maximizar";
    }
    this.resetSvgTransform();
  }

  updateSvgTransform() {
    if (this.svgModalImg) {
      this.svgModalImg.style.transform = `translate(${this.svgPanX}px, ${this.svgPanY}px) scale(${this.svgZoom})`;
    }
    if (this.svgZoomLevel) {
      this.svgZoomLevel.textContent = `${Math.round(this.svgZoom * 100)}%`;
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => { });
      }
    }
  }

  // ─── VISOR Y EXPLORADOR DE MATERIAL DE CÁTEDRA ──────────────────────────
  openCatedraDrawer() {
    this.toggleDrawer(true);
    const catedraTabBtn = document.querySelector('.drawer-tab[data-tab="catedra"]');
    if (catedraTabBtn) {
      document.querySelectorAll(".drawer-tab").forEach((t) => t.classList.remove("active"));
      catedraTabBtn.classList.add("active");
      this.renderDrawerTab("catedra");
    }
  }

  toggleCatedraShortcut() {
    const isDrawerOpen = this.drawerPanel?.classList.contains("open");
    const isCatedraActive = document.querySelector('.drawer-tab[data-tab="catedra"]')?.classList.contains("active");
    if (isDrawerOpen && isCatedraActive) {
      this.toggleDrawer(false);
    } else {
      this.openCatedraDrawer();
    }
  }

  renderCatedraMaterialTab() {
    this.drawerContent.innerHTML = "";

    if (!this.catedraData || this.catedraData.length === 0) {
      this.catedraData = (typeof window !== 'undefined' && window.CATEDRA_MATERIAL_DATA) || (typeof CATEDRA_MATERIAL_DATA !== 'undefined' ? CATEDRA_MATERIAL_DATA : []);
    }

    // 1. Encabezado con métricas
    const headerBox = document.createElement("div");
    headerBox.className = "catedra-header-box";
    headerBox.innerHTML = `
      <div class="catedra-header-title">
        <span>📚 Repositorio Bibliográfico Oficial</span>
        <span class="catedra-total-badge">${this.catedraData.length} Docs</span>
      </div>
      <p class="catedra-header-desc">
        Compendio completo de textos metodológicos, resoluciones del TFG, ordenanzas del CURZA, reglamentos y guías APA para consulta inmediata del tribunal y tesistas.
      </p>
    `;
    this.drawerContent.appendChild(headerBox);

    // 2. Buscador en tiempo real
    const searchWrapper = document.createElement("div");
    searchWrapper.className = "catedra-search-wrapper";
    searchWrapper.innerHTML = `
      <svg class="catedra-search-icon" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="8.5" cy="8.5" r="5"/>
        <path d="M17.5 17.5l-3.8-3.8"/>
      </svg>
      <input type="search" class="catedra-search-input" id="catedra-search-input" placeholder="Buscar por autor, tema, resolución (ej: Sampieri, Sautu, 266-23)...">
      <button class="catedra-search-clear" id="catedra-search-clear" title="Borrar búsqueda">✕</button>
    `;
    this.drawerContent.appendChild(searchWrapper);

    const searchInput = searchWrapper.querySelector("#catedra-search-input");
    const searchClear = searchWrapper.querySelector("#catedra-search-clear");
    searchInput.value = this.currentCatedraSearch || "";
    if (this.currentCatedraSearch) {
      searchClear.style.display = "block";
    }

    searchInput.addEventListener("input", (e) => {
      this.currentCatedraSearch = e.target.value.trim().toLowerCase();
      searchClear.style.display = this.currentCatedraSearch ? "block" : "none";
      this.updateCatedraList();
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      this.currentCatedraSearch = "";
      searchClear.style.display = "none";
      this.updateCatedraList();
      searchInput.focus();
    });

    // 3. Pastillas de filtrado por Unidad y Área
    const categories = [
      { id: "all", label: "Todos", count: this.catedraData.length },
      { id: "normativa", label: "Normativa", count: this.catedraData.filter(d => d.categoriaSlug === 'normativa').length },
      { id: "estado_arte", label: "Estado del Arte", count: this.catedraData.filter(d => d.categoriaSlug === 'estado_arte').length },
      { id: "u1", label: "Unidad I", count: this.catedraData.filter(d => d.categoriaSlug === 'u1').length },
      { id: "u2", label: "Unidad II", count: this.catedraData.filter(d => d.categoriaSlug === 'u2').length },
      { id: "u3", label: "Unidad III", count: this.catedraData.filter(d => d.categoriaSlug === 'u3').length },
      { id: "u4", label: "Unidad IV", count: this.catedraData.filter(d => d.categoriaSlug === 'u4').length },
      { id: "tfg", label: "Recursos TFG & Normas", count: this.catedraData.filter(d => d.categoriaSlug === 'tfg').length },
      { id: "redaccion", label: "Redacción & Defensa", count: this.catedraData.filter(d => d.categoriaSlug === 'redaccion').length },
      { id: "actividades", label: "Actividades", count: this.catedraData.filter(d => d.categoriaSlug === 'actividades').length },
      { id: "general", label: "Programa", count: this.catedraData.filter(d => d.categoriaSlug === 'general').length }
    ];

    const pillsWrapper = document.createElement("div");
    pillsWrapper.className = "catedra-filter-pills";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `catedra-pill ${this.currentCatedraFilter === cat.id ? "active" : ""}`;
      btn.dataset.category = cat.id;
      btn.innerHTML = `${cat.label} <span class="catedra-pill-count">(${cat.count})</span>`;
      btn.addEventListener("click", () => {
        pillsWrapper.querySelectorAll(".catedra-pill").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        this.currentCatedraFilter = cat.id;
        this.updateCatedraList();
      });
      pillsWrapper.appendChild(btn);
    });
    this.drawerContent.appendChild(pillsWrapper);

    // 4. Barra informativa de resultados
    const resultsInfo = document.createElement("div");
    resultsInfo.className = "catedra-results-info";
    resultsInfo.id = "catedra-results-info";
    this.drawerContent.appendChild(resultsInfo);

    // 5. Contenedor de lista de tarjetas
    const listContainer = document.createElement("div");
    listContainer.className = "catedra-docs-list";
    listContainer.id = "catedra-docs-list";
    this.drawerContent.appendChild(listContainer);

    this.updateCatedraList();
  }

  updateCatedraList() {
    const listContainer = document.getElementById("catedra-docs-list");
    const resultsInfo = document.getElementById("catedra-results-info");
    if (!listContainer || !resultsInfo) return;

    listContainer.innerHTML = "";

    const filtered = this.catedraData.filter(doc => {
      if (this.currentCatedraFilter !== "all" && doc.categoriaSlug !== this.currentCatedraFilter) {
        return false;
      }
      if (this.currentCatedraSearch) {
        const text = `${doc.titulo} ${doc.nombre} ${doc.seccion} ${doc.subseccion} ${doc.categoriaLabel}`.toLowerCase();
        if (!text.includes(this.currentCatedraSearch)) {
          return false;
        }
      }
      return true;
    });

    resultsInfo.innerHTML = `
      <span>Mostrando <strong>${filtered.length}</strong> de ${this.catedraData.length} documentos</span>
      <span>${this.currentCatedraFilter !== "all" ? "Filtro activo" : "Catálogo general"}</span>
    `;

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1rem; color: #64748b; background: #f8fafc; border-radius: 6px; border: 1px dashed #cbd5e1;">
          <div style="font-size: 2.2rem; margin-bottom: 0.5rem;">🔍</div>
          <p style="font-size: 0.9rem; font-weight: 600; color: var(--oxford-blue); margin-bottom: 0.25rem;">No se encontraron documentos</p>
          <p style="font-size: 0.78rem;">Probá buscando con otros términos o seleccionando otra categoría.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(doc => {
      const ext = doc.ext.replace('.', '').toLowerCase();
      let icon = "📄";
      if (ext === "pdf") icon = "📕";
      else if (ext === "docx" || ext === "doc") icon = "📘";
      else if (ext === "htm" || ext === "html") icon = "🌐";
      else if (["jpg", "jpeg", "png", "webp", "svg", "gif"].includes(ext)) icon = "🖼️";

      const card = document.createElement("div");
      card.className = `catedra-doc-card ${ext}`;
      card.innerHTML = `
        <div class="catedra-doc-header">
          <div class="catedra-card-icon">${icon}</div>
          <div class="catedra-card-main">
            <h4 class="catedra-doc-title" title="${doc.nombre}">${doc.titulo}</h4>
            <div class="catedra-doc-meta">
              <span class="catedra-meta-tag cat">${doc.categoriaLabel}</span>
              ${doc.subseccion ? `<span class="catedra-meta-tag sub" title="${doc.subseccion}">${doc.subseccion}</span>` : ''}
              <span class="catedra-meta-tag size">${doc.tamano}</span>
            </div>
          </div>
        </div>
        <div class="catedra-doc-actions">
          <button class="btn-catedra-read" title="Abrir en el visor interactivo de la defensa">
            👁️ Ver Documento
          </button>
          <a class="btn-catedra-ext" href="${encodeURI(doc.ruta)}" target="_blank" title="Abrir en pestaña nueva">
            ↗ Pestaña
          </a>
        </div>
      `;

      card.dataset.docRuta = doc.ruta;
      if (this.activeDocRuta && this.activeDocRuta === doc.ruta) {
        card.classList.add("active-doc");
      }

      card.querySelector(".btn-catedra-read").addEventListener("click", () => {
        this.openDocModal(doc);
      });

      listContainer.appendChild(card);
    });
  }

  // ─── SECCIÓN DEDICADA: TRABAJO FINAL (TFG) CON VISOR PDF Y SALTOS ──────
  renderTrabajoFinalTab() {
    this.drawerContent.innerHTML = "";

    if (!this.catedraData || this.catedraData.length === 0) {
      this.catedraData = (typeof window !== 'undefined' && window.CATEDRA_MATERIAL_DATA) || (typeof CATEDRA_MATERIAL_DATA !== 'undefined' ? CATEDRA_MATERIAL_DATA : []);
    }

    const tfgDoc = this.catedraData.find((d) => d.categoriaSlug === "trabajo_final") || {
      nombre: "Final_Proyecto_TFG_Ayarachi_Fuentes.pdf",
      titulo: "Proyecto Final TFG — Ayarachi Fuentes (Documento Completo)",
      ext: ".pdf",
      tamano: "852.6 KB",
      ruta: "trabajo_final/Final_Proyecto_TFG_Ayarachi_Fuentes.pdf",
      categoriaSlug: "trabajo_final",
      categoriaLabel: "Trabajo Final (TFG)",
      subseccion: "Anteproyecto Completo (CURZAS–UNCo)"
    };
    const safeUrl = encodeURI(tfgDoc.ruta);
    // Precargar el PDF en memoria apenas se abre la pestaña verde para saltos instantáneos
    this.prefetchPdfBlob(safeUrl);

    // 1. Encabezado destacado en tono verde esmeralda editorial
    const headerBox = document.createElement("div");
    headerBox.className = "catedra-header-box tfg-header-box";
    headerBox.innerHTML = `
      <div class="catedra-header-title">
        <span>🎓 Proyecto Final de Graduación (TFG)</span>
        <span class="catedra-total-badge tfg-badge">PDF Oficial • 43 págs.</span>
      </div>
      <p class="catedra-header-desc">
        Anteproyecto completo compilado desde Quarto/Typst (Res. CD-CURZA N° 266/23) para consulta rápida del tribunal en el visor interactivo.
      </p>
    `;
    this.drawerContent.appendChild(headerBox);

    // 2. Tarjeta principal con visor, pestaña y descarga
    const docCard = document.createElement("div");
    docCard.className = "catedra-doc-card tfg-doc-card pdf";
    docCard.dataset.docRuta = tfgDoc.ruta;
    if (this.activeDocRuta && this.activeDocRuta === tfgDoc.ruta) {
      docCard.classList.add("active-doc");
    }
    docCard.innerHTML = `
      <div class="catedra-doc-header">
        <div class="catedra-card-icon">📗</div>
        <div class="catedra-card-main">
          <h4 class="catedra-doc-title" title="${tfgDoc.nombre}">${tfgDoc.titulo}</h4>
          <div class="catedra-doc-meta">
            <span class="catedra-meta-tag cat">${tfgDoc.categoriaLabel}</span>
            ${tfgDoc.subseccion ? `<span class="catedra-meta-tag sub">${tfgDoc.subseccion}</span>` : ""}
            <span class="catedra-meta-tag size">${tfgDoc.tamano}</span>
          </div>
        </div>
      </div>
      <div class="catedra-doc-actions">
        <button type="button" class="btn-catedra-read btn-tfg-read" title="Abrir TFG en el visor interactivo acoplado">
          👁️ Abrir PDF en Visor
        </button>
        <a class="btn-catedra-ext" href="${safeUrl}" target="_blank" rel="noopener noreferrer" title="Abrir PDF en pestaña nueva">
          ↗ Pestaña
        </a>
        <a class="btn-catedra-ext" href="${safeUrl}" download="${tfgDoc.nombre}" title="Descargar PDF del TFG">
          ⬇ Descargar
        </a>
      </div>
    `;
    docCard.querySelector(".btn-tfg-read").addEventListener("click", () => {
      this.openDocModal(tfgDoc);
    });
    this.drawerContent.appendChild(docCard);

    // 3. Accesos directos a las 3 partes oficiales del TFG + secciones complementarias
    const parts = [
      { page: 3, tag: "Parte 1 • Pág. 3", label: "El Problema y Objetivos", desc: "Planteo, 5 dimensiones de factibilidad y Tabla 1" },
      { page: 11, tag: "Parte 2 • Pág. 11", label: "Marco Teórico y Estado del Arte", desc: "Longo, poligobernanza, Matus, Oszlak y antecedentes" },
      { page: 22, tag: "Parte 3 • Pág. 22", label: "Metodología y Cronograma", desc: "Diseño, muestra, operacionalización, ética y 2027" }
    ];
    const extras = [
      { page: 2, label: "Índice (Pág. 2)" },
      { page: 35, label: "Referencias (Pág. 35)" },
      { page: 38, label: "Anexos (Pág. 38)" }
    ];

    const jumpsCard = document.createElement("div");
    jumpsCard.className = "ref-card tfg-jumps-card";
    jumpsCard.innerHTML = `
      <h4>⚡ Ir a las 3 Partes del TFG</h4>
      <p>Abrí directamente la parte que quieras en el visor PDF sin perder este panel:</p>
      <div class="tfg-parts-list">
        ${parts.map((j) => `
          <button type="button" class="tfg-jump-btn" data-page="${j.page}">
            <span class="tfg-jump-page">${j.tag}</span>
            <span class="tfg-jump-label">${j.label}</span>
            <span class="tfg-jump-desc">${j.desc}</span>
          </button>
        `).join("")}
      </div>
      <div class="tfg-extra-jumps">
        ${extras.map((e) => `
          <button type="button" class="tfg-extra-btn" data-page="${e.page}">${e.label}</button>
        `).join("")}
      </div>
    `;
    const activePageMatch = this._activeDocKey && this._activeDocKey.startsWith(`${safeUrl}#`)
      ? Number(this._activeDocKey.split("#")[1]) || null
      : null;

    jumpsCard.querySelectorAll("[data-page]").forEach((btn) => {
      const page = Number(btn.dataset.page);
      btn.classList.toggle("active", activePageMatch === page);
      btn.addEventListener("click", () => {
        this.openDocModal(tfgDoc, page);
      });
    });
    this.drawerContent.appendChild(jumpsCard);
  }

  // ─── SECCIÓN DEDICADA: ESTADO DEL ARTE (CON VISOR PDF INTEGRADO) ────────
  renderEstadoArteTab() {
    this.drawerContent.innerHTML = "";

    if (!this.estadoArteData || this.estadoArteData.length === 0) {
      this.estadoArteData = (window.CATEDRA_PARTS && window.CATEDRA_PARTS.estadoDelArte) || [];
    }
    if (!this.currentEstadoArteFilter) {
      this.currentEstadoArteFilter = "all";
    }

    const pdfCount = this.estadoArteData.filter((d) => d.ext === ".pdf").length;

    const headerBox = document.createElement("div");
    headerBox.className = "catedra-header-box";
    headerBox.innerHTML = `
      <div class="catedra-header-title">
        <span>🧭 Estado del Arte — Antecedentes</span>
        <span class="catedra-total-badge">${pdfCount} PDFs • ${this.estadoArteData.length} Docs</span>
      </div>
      <p class="catedra-header-desc">
        Corpus de antecedentes internacionales, nacionales y regionales/locales (UNCo - CURZAS) con visor PDF integrado y fichas de enlace para consulta inmediata.
      </p>
    `;
    this.drawerContent.appendChild(headerBox);

    const searchWrapper = document.createElement("div");
    searchWrapper.className = "catedra-search-wrapper";
    searchWrapper.innerHTML = `
      <svg class="catedra-search-icon" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="8.5" cy="8.5" r="5"/>
        <path d="M17.5 17.5l-3.8-3.8"/>
      </svg>
      <input type="search" class="catedra-search-input" id="estado-arte-search-input" placeholder="Buscar por autor, año, norma (ej: Sifuentes, Marquina, 0988, 196)...">
      <button class="catedra-search-clear" id="estado-arte-search-clear" title="Borrar búsqueda">✕</button>
    `;
    this.drawerContent.appendChild(searchWrapper);

    const searchInput = searchWrapper.querySelector("#estado-arte-search-input");
    const searchClear = searchWrapper.querySelector("#estado-arte-search-clear");
    searchInput.value = this.currentEstadoArteSearch || "";
    if (this.currentEstadoArteSearch) {
      searchClear.style.display = "block";
    }

    searchInput.addEventListener("input", (e) => {
      this.currentEstadoArteSearch = e.target.value.trim().toLowerCase();
      searchClear.style.display = this.currentEstadoArteSearch ? "block" : "none";
      this.updateEstadoArteList();
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      this.currentEstadoArteSearch = "";
      searchClear.style.display = "none";
      this.updateEstadoArteList();
      searchInput.focus();
    });

    const niveles = [
      { id: "all", label: "Todos", count: this.estadoArteData.length },
      { id: "pdf", label: "Solo PDFs", count: pdfCount },
      { id: "internacional", label: "Internacional", count: this.estadoArteData.filter((d) => d.nivelSlug === "internacional").length },
      { id: "nacional", label: "Nacional", count: this.estadoArteData.filter((d) => d.nivelSlug === "nacional").length },
      { id: "regional", label: "Regional y Local", count: this.estadoArteData.filter((d) => d.nivelSlug === "regional").length },
      { id: "indice", label: "Índice", count: this.estadoArteData.filter((d) => d.nivelSlug === "indice").length }
    ];

    const pillsWrapper = document.createElement("div");
    pillsWrapper.className = "catedra-filter-pills";
    niveles.forEach((niv) => {
      const btn = document.createElement("button");
      btn.className = `catedra-pill ${this.currentEstadoArteFilter === niv.id ? "active" : ""}`;
      btn.dataset.nivel = niv.id;
      btn.innerHTML = `${niv.label} <span class="catedra-pill-count">(${niv.count})</span>`;
      btn.addEventListener("click", () => {
        pillsWrapper.querySelectorAll(".catedra-pill").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        this.currentEstadoArteFilter = niv.id;
        this.updateEstadoArteList();
      });
      pillsWrapper.appendChild(btn);
    });
    this.drawerContent.appendChild(pillsWrapper);

    const resultsInfo = document.createElement("div");
    resultsInfo.className = "catedra-results-info";
    resultsInfo.id = "estado-arte-results-info";
    this.drawerContent.appendChild(resultsInfo);

    const listContainer = document.createElement("div");
    listContainer.className = "catedra-docs-list";
    listContainer.id = "estado-arte-docs-list";
    this.drawerContent.appendChild(listContainer);

    this.updateEstadoArteList();
  }

  updateEstadoArteList() {
    const listContainer = document.getElementById("estado-arte-docs-list");
    const resultsInfo = document.getElementById("estado-arte-results-info");
    if (!listContainer || !resultsInfo) return;

    listContainer.innerHTML = "";

    const filtered = this.estadoArteData.filter((doc) => {
      if (this.currentEstadoArteFilter === "pdf") {
        if (doc.ext.toLowerCase() !== ".pdf") return false;
      } else if (this.currentEstadoArteFilter !== "all" && doc.nivelSlug !== this.currentEstadoArteFilter) {
        return false;
      }
      if (this.currentEstadoArteSearch) {
        const text = `${doc.titulo} ${doc.nombre} ${doc.nivelLabel} ${doc.subseccion}`.toLowerCase();
        if (!text.includes(this.currentEstadoArteSearch)) return false;
      }
      return true;
    });

    resultsInfo.innerHTML = `
      <span>Mostrando <strong>${filtered.length}</strong> de ${this.estadoArteData.length} documentos</span>
      <span>${this.currentEstadoArteFilter !== "all" ? "Filtro activo" : "Estado del Arte completo"}</span>
    `;

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1rem; color: #64748b; background: #f8fafc; border-radius: 6px; border: 1px dashed #cbd5e1;">
          <div style="font-size: 2.2rem; margin-bottom: 0.5rem;">🔍</div>
          <p style="font-size: 0.9rem; font-weight: 600; color: var(--oxford-blue); margin-bottom: 0.25rem;">No se encontraron antecedentes</p>
          <p style="font-size: 0.78rem;">Probá buscando con otros términos o seleccionando otro nivel.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((doc) => {
      const ext = doc.ext.replace(".", "").toLowerCase();
      const icon = ext === "pdf" ? "📕" : "📘";

      const card = document.createElement("div");
      card.className = `catedra-doc-card ${ext}`;
      card.innerHTML = `
        <div class="catedra-doc-header">
          <div class="catedra-card-icon">${icon}</div>
          <div class="catedra-card-main">
            <h4 class="catedra-doc-title" title="${doc.nombre}">${doc.titulo}</h4>
            <div class="catedra-doc-meta">
              <span class="catedra-meta-tag cat">${doc.nivelLabel || doc.subseccion}</span>
              <span class="catedra-meta-tag size">${doc.tamano}</span>
            </div>
          </div>
        </div>
        <div class="catedra-doc-actions">
          <button class="btn-catedra-read" title="Abrir en el visor interactivo de la defensa">
            👁️ ${ext === "pdf" ? "Ver PDF" : "Ver Documento"}
          </button>
          <a class="btn-catedra-ext" href="${encodeURI(doc.ruta)}" target="_blank" title="Abrir en pestaña nueva">
            ↗ Pestaña
          </a>
        </div>
      `;

      card.dataset.docRuta = doc.ruta;
      if (this.activeDocRuta && this.activeDocRuta === doc.ruta) {
        card.classList.add("active-doc");
      }

      card.querySelector(".btn-catedra-read").addEventListener("click", () => {
        this.openDocModal(doc);
      });

      listContainer.appendChild(card);
    });
  }

  // ─── MODAL VISOR DE ANEXO INTERACTIVO (HTML 3D / PDF OFICIAL) ───────────
  openAnexoModal(anexo) {
    if (!anexo?.archivo) return;
    const fileName = anexo.archivo.split("/").pop() || "anexo.html";
    const ext = fileName.includes(".") ? "." + fileName.split(".").pop().toLowerCase() : ".html";
    this.openDocModal({
      titulo: anexo.titulo || "Anexo Interactivo",
      nombre: fileName,
      ext,
      ruta: anexo.archivo,
      tamano: ext === ".pdf" ? "Documento PDF Oficial" : "Anexo Interactivo"
    });
  }

  // Precarga el PDF en RAM como Blob URL para que los saltos entre páginas sean instantáneos
  prefetchPdfBlob(safeUrl) {
    if (!window.fetch || window.location.protocol === "file:") {
      return Promise.resolve(safeUrl);
    }
    if (this._pdfBlobCache.has(safeUrl)) {
      return Promise.resolve(this._pdfBlobCache.get(safeUrl));
    }
    if (this._pdfBlobPending.has(safeUrl)) {
      return this._pdfBlobPending.get(safeUrl);
    }
    const p = fetch(safeUrl)
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error("HTTP " + res.status))))
      .then((buf) => {
        const blobUrl = URL.createObjectURL(new Blob([buf], { type: "application/pdf" }));
        this._pdfBlobCache.set(safeUrl, blobUrl);
        this._pdfBlobPending.delete(safeUrl);
        return blobUrl;
      })
      .catch(() => {
        this._pdfBlobPending.delete(safeUrl);
        return safeUrl;
      });
    this._pdfBlobPending.set(safeUrl, p);
    return p;
  }

  // Reemplaza limpiamente el <iframe> (evita el bug de pantalla en blanco de PDFium con about:blank + rAF)
  mountDocFrame(url, loadingLabel = "Cargando documento…") {
    const body = document.getElementById("doc-modal-body");
    let loader = body ? body.querySelector(".doc-modal-loading") : null;
    if (body && !loader) {
      loader = document.createElement("div");
      loader.className = "doc-modal-loading";
      loader.setAttribute("aria-live", "polite");
      loader.innerHTML = `<span class="doc-loading-spinner" aria-hidden="true"></span><span class="doc-loading-text"></span>`;
      body.appendChild(loader);
    }
    const hideLoader = () => {
      if (this._docLoadTimer) {
        clearTimeout(this._docLoadTimer);
        this._docLoadTimer = null;
      }
      if (loader) loader.classList.remove("visible");
    };
    if (loader) {
      const labelEl = loader.querySelector(".doc-loading-text");
      if (labelEl) labelEl.textContent = loadingLabel;
      loader.classList.add("visible");
    }
    if (this._docLoadTimer) clearTimeout(this._docLoadTimer);
    this._docLoadTimer = setTimeout(hideLoader, 1600);

    const fresh = document.createElement("iframe");
    fresh.id = "doc-modal-frame";
    fresh.title = "Visor de Documento";
    fresh.style.display = "block";
    fresh.addEventListener("load", hideLoader, { once: true });
    fresh.src = url;

    if (this.docModalFrame && this.docModalFrame.parentNode) {
      this.docModalFrame.replaceWith(fresh);
    } else if (body) {
      body.prepend(fresh);
    }
    this.docModalFrame = fresh;
  }

  // ─── MODAL VISOR DE DOCUMENTO (PDF & OFFICE) ───────────────────────────
  openDocModal(doc, page = null) {
    if (!this.docModal) return;
    if (this.svgModal?.classList.contains("open")) {
      this.closeSvgModal();
    }

    const ext = doc.ext.replace('.', '').toLowerCase();
    const safeUrl = encodeURI(doc.ruta);
    const frameUrl = page ? `${safeUrl}#page=${page}` : safeUrl;
    const targetKey = `${safeUrl}#${page || ""}`;

    // Si ya está abierto exactamente ese documento y página, no recargar el iframe
    if (this.docModal.classList.contains("open") && this._activeDocKey === targetKey) {
      const isDrawerOpen = this.drawerPanel?.classList.contains("open");
      this.docModal.classList.toggle("docked-left", Boolean(isDrawerOpen));
      if (this.docModalBackdrop) {
        this.docModalBackdrop.classList.toggle("docked-left", Boolean(isDrawerOpen));
      }
      return;
    }

    // Titulo y badges
    if (this.docModalTitle) {
      this.docModalTitle.textContent = doc.titulo;
      this.docModalTitle.title = doc.nombre;
    }
    if (this.docModalBadge) {
      this.docModalBadge.textContent = ext.toUpperCase();
      this.docModalBadge.className = `doc-modal-badge ${ext}`;
    }
    if (this.docModalBreadcrumb) {
      const parts = doc.ruta.split('/');
      this.docModalBreadcrumb.textContent = parts.join(' › ') + (page ? ` (Pág. ${page})` : "");
    }

    // Botones de acción directa
    if (this.btnDocNewtab) {
      this.btnDocNewtab.href = frameUrl;
    }
    if (this.btnDocDownload) {
      this.btnDocDownload.href = safeUrl;
      this.btnDocDownload.setAttribute('download', doc.nombre);
    }

    // Comportamiento según tipo de archivo
    const isImage = ["jpg", "jpeg", "png", "webp", "svg", "gif"].includes(ext);
    if (ext === "pdf") {
      if (!this._pdfBlobCache.has(safeUrl)) {
        this.prefetchPdfBlob(safeUrl);
      }
      const baseSrc = this._pdfBlobCache.get(safeUrl) || safeUrl;
      const resolvedFrameUrl = page ? `${baseSrc}#page=${page}` : baseSrc;
      this.mountDocFrame(resolvedFrameUrl, page ? `Abriendo página ${page}…` : "Cargando documento…");
      if (this.docModalImg) {
        this.docModalImg.style.display = "none";
        this.docModalImg.removeAttribute("src");
      }
      if (this.docModalFallback) {
        this.docModalFallback.style.display = "none";
      }
    } else if (ext === "htm" || ext === "html") {
      this.mountDocFrame(frameUrl, "Cargando anexo…");
      if (this.docModalImg) {
        this.docModalImg.style.display = "none";
        this.docModalImg.removeAttribute("src");
      }
      if (this.docModalFallback) {
        this.docModalFallback.style.display = "none";
      }
    } else if (isImage && this.docModalImg) {
      const loader = document.querySelector("#doc-modal-body .doc-modal-loading");
      if (loader) loader.classList.remove("visible");
      if (this.docModalFrame) {
        this.docModalFrame.style.display = "none";
        this.docModalFrame.src = "about:blank";
      }
      this.docModalImg.style.display = "block";
      this.docModalImg.src = safeUrl;
      this.docModalImg.alt = doc.titulo;
      if (this.docModalFallback) {
        this.docModalFallback.style.display = "none";
      }
    } else {
      // Documentos Word (.docx, .doc) u otros
      const loader = document.querySelector("#doc-modal-body .doc-modal-loading");
      if (loader) loader.classList.remove("visible");
      if (this.docModalFrame) {
        this.docModalFrame.style.display = "none";
        this.docModalFrame.src = "about:blank";
      }
      if (this.docModalImg) {
        this.docModalImg.style.display = "none";
        this.docModalImg.removeAttribute("src");
      }
      if (this.docModalFallback) {
        this.docModalFallback.style.display = "flex";
      }
      if (this.docFallbackTitle) {
        this.docFallbackTitle.textContent = doc.titulo;
      }
      if (this.docFallbackDesc) {
        this.docFallbackDesc.textContent = `Este archivo es un documento de oficina (${doc.ext.toUpperCase()}, ${doc.tamano}). Podés descargarlo directamente para editarlo o revisarlo en tu aplicación de oficina.`;
      }
      if (this.btnDocFallbackDownload) {
        this.btnDocFallbackDownload.href = safeUrl;
        this.btnDocFallbackDownload.setAttribute('download', doc.nombre);
      }
      if (this.btnDocFallbackOpen) {
        this.btnDocFallbackOpen.href = safeUrl;
      }
    }

    // Si el drawer derecho está abierto, acoplar el visor al lado izquierdo sin chocar ni tapar el catálogo
    const isDrawerOpen = this.drawerPanel?.classList.contains("open");
    this.docModal.classList.toggle("docked-left", Boolean(isDrawerOpen));
    if (this.docModalBackdrop) {
      this.docModalBackdrop.classList.toggle("docked-left", Boolean(isDrawerOpen));
    }

    // Resaltar la tarjeta activa y el botón de salto de página activo
    this.activeDocRuta = doc.ruta;
    this._activeDocKey = targetKey;
    document.querySelectorAll(".catedra-doc-card").forEach((el) => {
      const isCurrent = el.dataset.docRuta === doc.ruta;
      el.classList.toggle("active-doc", isCurrent);
      const btn = el.querySelector(".btn-catedra-read");
      if (btn) btn.textContent = isCurrent ? "✓ Viendo ahora" : "👁️ Ver Documento";
    });
    document.querySelectorAll(".tfg-jump-btn, .tfg-extra-btn").forEach((btn) => {
      btn.classList.toggle("active", Boolean(page) && Number(btn.dataset.page) === Number(page));
    });

    this.docModal.classList.add("open");
    if (this.docModalBackdrop) {
      this.docModalBackdrop.classList.add("open");
    }
  }

  closeDocModal() {
    if (!this.docModal) return;
    this.docModal.classList.remove("open", "maximized", "docked-left");
    if (this.docModalBackdrop) {
      this.docModalBackdrop.classList.remove("open", "docked-left");
    }
    this.activeDocRuta = null;
    this._activeDocKey = null;
    if (this._docLoadTimer) {
      clearTimeout(this._docLoadTimer);
      this._docLoadTimer = null;
    }
    const loader = document.querySelector("#doc-modal-body .doc-modal-loading");
    if (loader) loader.classList.remove("visible");
    document.querySelectorAll(".catedra-doc-card.active-doc").forEach((el) => {
      el.classList.remove("active-doc");
      const btn = el.querySelector(".btn-catedra-read");
      if (btn) btn.textContent = "👁️ Ver Documento";
    });
    document.querySelectorAll(".tfg-jump-btn.active, .tfg-extra-btn.active").forEach((btn) => {
      btn.classList.remove("active");
    });
    this.isDocMaximized = false;
    if (this.btnDocMaximize) {
      this.btnDocMaximize.textContent = "⛶ Maximizar";
    }
    if (this.docModalFrame) {
      this.docModalFrame.src = "about:blank";
    }
    if (this.docModalImg) {
      this.docModalImg.removeAttribute("src");
      this.docModalImg.style.display = "none";
    }
  }

  toggleDocMaximize() {
    this.isDocMaximized = !this.isDocMaximized;
    if (this.docModal) {
      this.docModal.classList.toggle("maximized", this.isDocMaximized);
    }
    if (this.btnDocMaximize) {
      this.btnDocMaximize.textContent = this.isDocMaximized ? "🗗 Restaurar" : "⛶ Maximizar";
    }
  }

}


// Inicializar la aplicación al cargar el DOM
window.addEventListener("DOMContentLoaded", () => {
  if (window.PRESENTACION_DATA) {
    window.app = new PresentationApp(window.PRESENTACION_DATA);
  } else {
    console.error("No se encontraron los metadatos de PRESENTACION_DATA.");
  }
});

// Actualizador de HUD sobrio para el radar de la Red Territorial (escenas anim_06 y anim_07)
window.updateNodeHUD = function (node) {
  const pill = document.getElementById("node-radar-pill");
  const title = document.getElementById("node-radar-title");
  const desc = document.getElementById("node-radar-desc");
  if (!pill) return;

  const currentSlide = window.app?.data.slides[window.app.currentSlideIndex];
  if (currentSlide && (currentSlide.escena3D === "anim_06" || currentSlide.escena3D === "anim_07")) {
    // Si estamos en modo texto o con notas abiertas, no mostrar el radar para evitar superposiciones
    if (window.app?.currentViewMode === "text" || document.body.classList.contains("notes-open")) {
      pill.style.display = "none";
      return;
    }
    pill.style.display = "inline-flex";
    if (title) title.textContent = node.nombre;
    if (desc) desc.textContent = `${node.tipo} • ${node.subtitulo}`;
  } else {
    pill.style.display = "none";
  }
};
