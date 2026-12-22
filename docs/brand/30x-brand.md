# Identidad Visual de 30X

Análisis extraído directamente del HTML y CSS en producción de **https://30x.com** (y subpáginas `/programas`, `/nosotros`, `/diagnostico-30x`) el 2026-12-22.

> [!NOTE]
> El sitio de 30X está construido en Framer: las hojas de estilo se incrustan en etiquetas `<style>` dentro del HTML junto con variables `--token-*` y estilos inline por componente. Los números de línea citados corresponden a la extracción concatenada de los `<style>` de `https://30x.com`.

---

## 1. Paleta de Colores (con frecuencias observadas)

### Colores de Marca y Acento
| Rol | Hex | Frecuencia (4 páginas) | Token en 30x.com | Uso real observado |
|---|---|---|---|---|
| **Primario / Acento Signature** | `#e9ff7b` (variante `#ebff6f`) | `12x` hex + `25x` `rgb(233,255,123)` + `59x` `rgb(235,255,111)` | `--token-19e7a84f-9c9f-4761-ac3b-54ec81f5f8e0` | Botones CTA principales ("Aplica Ahora", "Ver Programas" hero, "Conoce el método"), badges destacados, glow sutil |
| **Acento Hover / Highlight** | `#efff8f` / `#f1ffa5` | `8x` `#efff8f`, `4x` `#f1ffa5` | `--token-1040f8d9-3970-4a2c-ae06-e13c6ea87df7`, `--token-75b7d4a0-a314-463c-87c1-e902945bdd46` | Variantes claras del verde-lima eléctrico para estados activos/hover |
| **Acento Apagado / Oliva oscuro** | `#d9db6d` / `#babe60` | Definidos en tabla de tokens | `--token-28cc4de2-3586-4ef2-8734-414fe4a9a48e`, `--token-9a304d00-cb1a-42f9-bc01-b60711bc5a64` | Tonos secundarios derivados del lima para bordes o estados presionados |

### Fondos y Superficies (Dark-First + Bloques Claros de Contraste)
| Rol | Hex | Frecuencia (4 páginas) | Token en 30x.com | Uso real observado |
|---|---|---|---|---|
| **Fondo Negro Puro** | `#000000` | `176x` hex + `123x` `rgb(0,0,0)` | `--token-4e51a838-5a7f-47b2-9f3e-bfbaa1d96a76` | `html body { background: rgb(0, 0, 0); }`, overlays de gradiente, texto sobre botón lima |
| **Canvas Oscuro Principal** | `#0a0a0a` | `14x` hex + `60x` `rgb(10,10,10)` | `--token-39aa803b-3b59-49e7-a23c-39e99d4d298f` / `--token-35fcbc83-...` | Secciones principales oscuras y tarjetas base |
| **Superficie Elevada** | `#141414` / `#1c1c1c` | `8x` `#141414`, `12x` `#1c1c1c` | `--token-03727511-...`, `--token-3b67b4b0-...` | Tarjetas de programas, paneles y contenedores sobre `#0a0a0a` |
| **Borde Oscuro Sutil** | `#222222` / `#262626` | `7x` `#222222`, `5x` `#262626` | `--token-313dd4d6-...`, `--token-408fa117-...` | Divisores, bordes de tarjetas oscuras |
| **Superficie Clara / Botón Secundario** | `#fafafa` / `#ffffff` | `52x` `#ffffff` + `705x` `rgb(255,255,255)` + `11x` `#fafafa` + `34x` `rgb(250,250,250)` | `--token-5ad92ab4-...`, `--token-5702a013-...` | Texto principal sobre oscuro, botones secundarios ("Acceso Alumnos", "Ver Programas"), secciones claras |
| **Superficie Cálida Editorial** | `#f7f5f2` | `10x` hex + `6x` ref de token | `--token-a4e65ca0-792c-4329-8bc6-e3a4528447c3` | Secciones editoriales claras (alternancia blanco cálido / negro) |

### Textos y Neutrales
| Rol | Hex / RGBA | Frecuencia | Token en 30x.com | Uso real observado |
|---|---|---|---|---|
| **Texto Principal (sobre oscuro)** | `#fafafa` / `#ffffff` | `705x` `rgb(255,255,255)` | `--token-5702a013-7903-4859-9364-b5d6c80df88d` | Titulares y copy principal en modo oscuro |
| **Texto Secundario (sobre oscuro)** | `rgba(255,255,255,0.7)` / `#a3a3a3` | `32x` `rgba(255,255,255,0.7)`, `104x` `0.5` | `--token-359a71ad-bdeb-421f-b585-02294270f354` | Subtítulos, metadata, placeholders |
| **Texto Principal (sobre claro / sobre lima)** | `#000000` / `#171717` | `176x` `#000000`, `4x` `#171717` | `--token-552adb8b-8fd4-42dc-bc1d-34852ad4459c` | Texto sobre CTA `#e9ff7b` y en secciones `#fafafa` / `#f7f5f2` |
| **Texto Secundario (sobre claro)** | `#525252` | `23x` `#525252` + `10x` `rgb(82,82,82)` | `--token-588d831e-4614-492e-8a7f-93871ce4854f` | Párrafos de apoyo sobre fondos claros (token más referenciado en presets) |
| **Semánticos (inferido para estados de formulario)** | `#1d895a` (éxito), `#ffcc6e` (aviso), `#0080ff` (info) | Presentes en tabla de tokens de Framer | `--token-13c3b174-...`, `--token-a75f8342-...`, `--token-a042497d-...` | En `30x.com` existen como tokens; su uso específico para validación de formularios es **inferido** (error `#ef4444` es **inferido** al no aparecer en la paleta extraída). |

---

## 2. Tipografías

| Rol | Fuente en 30x.com | Frecuencia de uso | Fuente libre en Google Fonts | Notas |
|---|---|---|---|---|
| **Display / Titulares** | `"Inter Display"` (Inter v4 Display optical size, pesos 400–900, `letter-spacing: -0.04em`, `line-height: 1.2em`) | `133x` + todos los `.framer-styles-preset-*` | **`Inter Tight`** o **`Inter`** (Google Fonts, licencia OFL gratuita) | `Inter Display` es parte del proyecto open-source Inter de Rasmus Andersson; en Google Fonts `Inter Tight` (o `Inter`) reproduce fielmente el tracking cerrado de titulares. |
| **Body / UI** | `"Inter Variable"` / `"Inter"` (pesos 400, 500, 600, 700) | `189x` (`Inter Variable`) + `20x` (`Inter`) | **`Inter`** (Google Fonts, licencia OFL gratuita) | Misma familia abierta; `font-feature-settings: "tnum" on` observado para cifras tabulares. |
| **Secundarias puntuales** | `"Manrope"` (`36x`), `"Inter Tight"` (`18x`), `"Poppins"` (`9x`) | Uso minoritario en bloques específicos | Ya son de Google Fonts (`fonts.gstatic.com`) | No se requieren como fuentes principales; `Inter` + `Inter Tight` cubren el sistema. |

---

## 3. Tono Visual, Geometría y Sombras

- **Polaridad y Contraste**: Estética **dark-first** de alto contraste (`#000000` / `#0a0a0a` con texto `#ffffff` / `#fafafa`), combinada con bloques editoriales en blanco cálido (`#f7f5f2`) y acentos quirúrgicos en **lima eléctrico (`#e9ff7b` / `#ebff6f`)**.
- **Geometría**: Bordes **squircle** suaves en botones (`border-radius: 8px` con `corner-shape: superellipse(1.5)`), tarjetas con `12px` (`8x`) y `18px`–`24px` en contenedores mayores, y pills `9999px` para badges/etiquetas.
- **Sombras y Profundidad**: Muy contenida y limpia. Predomina separación por cambio de tono de superficie (`#0a0a0a` → `#141414` → `#1c1c1c`) y gradientes lineales verticales (`rgba(0,0,0,0)` → `#000000`). Sombras observadas: `0 1px 22px #0000000d` (tarjetas claras) y glow sutil `0 30px 90px -40px #e9ff7b59` (acento lima).
- **Botones**:
  - **Primario**: Fondo `#e9ff7b` / `#ebff6f`, texto `#000000`, sin borde, `border-radius: 8px` (`superellipse(1.5)`).
  - **Secundario**: Fondo `#fafafa`, texto `#000000`, sin borde, `border-radius: 8px`.

---

## 4. Rasgos Distintivos de 30X (para la encuesta ICP)

1. **Lima eléctrico (`#e9ff7b`) sobre negro profundo (`#0a0a0a`)**: Es la firma visual inmediata de 30X; debe reservarse para el CTA principal, progreso activo y opción seleccionada.
2. **Tipografía Inter geométrica con tracking cerrado (`-0.04em`) en titulares** y cifras tabulares (`tnum`) para métricas e indicadores de progreso.
3. **Superficies en capas oscuras sin ruido** (`#0a0a0a` → `#141414` → `#1c1c1c` con bordes `#262626`), evitando sombras pesadas o gradientes multicolores.
4. **Esquinas squircle/moderadas (`8px` en botones, `12px`–`18px` en tarjetas)** que transmiten precisión ejecutiva moderna sin verse rígido (`0px`) ni infantil (`24px+`).

---

## 5. Fuentes de Evidencia

- **HTML en producción**:
  - `https://30x.com` (839,774 bytes, Framer SSR)
  - `https://30x.com/programas` (521,128 bytes)
  - `https://30x.com/nosotros` (545,745 bytes)
  - `https://30x.com/diagnostico-30x` (228,685 bytes)
- **Bloques `<style>` concatenados de `https://30x.com`** (1,326 líneas totales):
  - **Definición de `--token-*`**: línea `1319` (`--token-19e7a84f-9c9f-4761-ac3b-54ec81f5f8e0: #e9ff7b`, `--token-5ad92ab4-...: #fafafa`, `--token-a4e65ca0-...: #f7f5f2`, `--token-39aa803b-...: #0a0a0a`, etc.).
  - **Presets tipográficos `.framer-styles-preset-*` (`Inter Display`, `line-height: 1.2em`, `letter-spacing: -0.04em`)**: línea `1319`.
  - **Fondo `body`**: línea `1322` (`:root body { background: var(--token-5ad92ab4-..., rgb(250, 250, 250)); }`) y línea `1325` (`html body { background: rgb(0, 0, 0); }`).
  - **Fuentes `@font-face`**: líneas `1`–`1318` (`https://framerusercontent.com/assets/...` para `Inter Display`, `https://fonts.gstatic.com/s/intertight/...` para `Inter Tight`).
  - **Botones CTA (`Aplica Ahora`, `Acceso Alumnos`, `Ver Programas`)**: atributos `style` inline en el HTML de `https://30x.com` (`background-color: var(--token-19e7a84f-..., rgb(235, 255, 111))`, `corner-shape: superellipse(1.5)`, `border-radius: 8px`).
