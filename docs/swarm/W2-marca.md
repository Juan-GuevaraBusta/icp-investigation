# W2 · Marca 30X (Gemini / Antigravity)

Lee `docs/swarm/00-contrato.md`.

Objetivo: extraer la identidad visual REAL de 30X (https://30x.com y subpáginas; también su Instagram/LinkedIn si la web no basta). 30X es la comunidad/escuela de emprendimiento de Latinoamérica.

1. Descarga el HTML y los CSS (`curl -sL`), busca variables CSS, colores hex/rgb más usados, fuentes (`font-family`, Google Fonts / @font-face), radios, sombras, estilo de botones. Cuenta frecuencias de colores para separar primario, secundario, fondo, texto y acentos.
2. Escribe `docs/brand/30x-brand.md`: paleta con hex y rol, tipografías (y alternativa libre en Google Fonts si son de pago), tono visual (ej. oscuro/claro, contraste, geometría), 3-5 rasgos distintivos, fuentes de evidencia (URLs de CSS y líneas).
3. Escribe `src/styles/tokens.css` con `:root{ --color-*; --font-display; --font-body; --radius-*; --space-*; --shadow-*; --ease-out; --dur-fast:180ms; --dur-base:280ms }`. Contraste AA para texto sobre fondo (verifícalo y anótalo).
4. NO inventes colores: si algo no se puede verificar, márcalo como "inferido".
5. Di "LISTO W2" al terminar.
