# Desglose de Correcciones — Anteproyecto TFG (CURZAS-UNCo)

- **Archivo revisado:** `correciones/Final_Proyecto_TFG_Ayarachi_Fuentes.pdf` (43 páginas)
- **Docente evaluadora:** Esp. María Cecilia Aguirre
- **Total de anotaciones en el PDF:** **3 observaciones** (que implican **3 cambios concretos** en el documento fuente `.qmd` y posterior recompilación del PDF con Quarto/Typst).

---

## Corrección 1 — Formato: quitar negritas de los párrafos

- **Ubicación en PDF:** Página 1 (Carátula)
- **Texto resaltado:** `Daniel Ayarachi Fuentes`
- **Comentario textual de la docente:**
  > «Daniel agrega la información que observe y quita las negritas de los párrafos porque no es pertinente resaltar palabras en la producción únicamente los títulos poseen esa facultad.»
- **Acción requerida:**
  - Eliminar los resaltados en **negrita** (`**...**`) dentro del cuerpo de los párrafos narrativos en todo el anteproyecto (manteniendo las negritas únicamente en títulos, subtítulos y encabezados de tabla/estructura donde corresponda).
- **Archivos fuente implicados:**
  - `trabajo_final/quarto/secciones/_01_caratula_e_indice.qmd`
  - `trabajo_final/quarto/secciones/_02_problema_y_objetivos.qmd`
  - `trabajo_final/quarto/secciones/_03_marco_teorico_y_antecedentes.qmd`
  - `trabajo_final/quarto/secciones/_04_metodologia_y_cronograma.qmd`
  - `trabajo_final/quarto/secciones/_05_referencias_y_anexos.qmd`

---

## Corrección 2 — Incorporar Preguntas de Investigación (antes del supuesto y de Metodología)

- **Ubicación en PDF:** Página 20 (numeración impresa: pág. 18 — sección *Síntesis Integradora y Posible Vacancia Preliminar*, cierre del Eje 2, antes de iniciar Metodología)
- **Texto resaltado:** `abierto del proyecto,`
- **Comentario textual de la docente:**
  > «Antes de iniciar con el apartado de la metodología es pertinente establecer las preguntas de investigación que otorgan coherencia con los objetivos especificos. Agrega antes del supuesto.
  >
  > ¿Cuáles son los instrumentos normativos, procedimientos y prácticas vigentes aplicados a la evaluación del desempeño docente en el Departamento de Administración Pública del CURZAS-UNCo?
  >
  > ¿Qué diferencias se identifican entre las prescripciones estatutarias y la implementación efectiva de la evaluación del desempeño docente?
  >
  > ¿Qué percepciones, disposiciones y representaciones tienen los docentes, estudiantes y autoridades departamentales respecto de la retroalimentación multiactoral (360°) y las condiciones de confianza institucional requeridas?
  >
  > ¿Qué condicionantes técnico-organizacionales, normativos y de gobernanza multinivel inciden en la factibilidad de implementar un modelo de retroalimentación multiactoral (360°)?
  >
  > ¿Qué lineamientos orientativos pueden proponerse para una eventual implementación del modelo, en función de las condiciones y límites de factibilidad identificados?»
- **Acción requerida:**
  - Agregar el bloque de **Preguntas de Investigación** (las 5 preguntas sugeridas, articuladas con los objetivos específicos) **antes del supuesto** y **antes de iniciar el apartado de Metodología**.
- **Archivo fuente implicado:**
  - `trabajo_final/quarto/secciones/_03_marco_teorico_y_antecedentes.qmd` (cierre del Eje 2, justo antes de `_04_metodologia_y_cronograma.qmd`)

---

## Corrección 3 — Incorporar Supuesto de Investigación

- **Ubicación en PDF:** Página 20 (numeración impresa: pág. 18 — mismo párrafo final de *Síntesis Integradora y Posible Vacancia Preliminar*)
- **Texto resaltado:** `hipótesis`
- **Comentario textual de la docente:**
  > «Agrega un supuesto:
  > Desde este enfoque se construye el siguiente supuesto: La factibilidad de implementar un modelo de retroalimentación multiactoral (360°) en la evaluación del desempeño docente del Departamento de Administración Pública del CURZAS-UNCo depende de la articulación entre las condiciones organizacionales, técnicas, normativas, culturales y de gobernanza multinivel presentes durante el ciclo lectivo 2027.»
- **Acción requerida:**
  - Agregar explícitamente el **Supuesto de Investigación** a continuación de las preguntas de investigación y antes de dar inicio al apartado de Metodología.
- **Archivo fuente implicado:**
  - `trabajo_final/quarto/secciones/_03_marco_teorico_y_antecedentes.qmd`

---

## Resumen rápido de checklist

- [ ] **1.** Quitar negritas (`**...**`) del interior de los párrafos narrativos en todas las secciones `.qmd` (dejándolas solo en títulos/subtítulos).
- [ ] **2.** Agregar las **5 Preguntas de Investigación** al cierre del Eje 2 (antes del supuesto y antes de Metodología).
- [ ] **3.** Agregar el **Supuesto de Investigación** inmediatamente después de las preguntas de investigación y antes de Metodología.
- [ ] **4.** Recompilar `trabajo_final/Final_Proyecto_TFG_Ayarachi_Fuentes.pdf` con `quarto render final_proyecto_tfg.qmd --to typst`.
