# Landing page de EzFile

Landing page para una app de escritorio y móvil de manejo de archivos que
- Permite manejar archivos y carpetas (crear, renombrar, mover, etc), tanto en escritorio como en móvil y tablet
- Permite buscar y ordenar archivos y carpetas al instante en todo el dispositivo y en carpetas.
- Puede mostrar todos los archivos y carpetas en el dispositivo por tamaño, para ver qué ocupa espacio.

## Uso de IA

Todo el código ha sido generado por IA: Claude, modelo Sonnet 5.5 con esfuerzo medio. El prompt original incluía:
- La tarea y la rúbrica.
- Una lista de buenas prácticas a seguir, tanto de HTML-CSS-JS como de React, cogidas de la teoría.
- Una explicación de cómo hacerlo.

Así es cómo le pedí a la IA que trabaje:

>1. Diseño: diseñar la aplicación y su funcionalidad
>2. Arquitectura: definir cómo será la implementación, con prototipos y pseudo-código
>3. Planificación: no se va a implementar todo de golpe, así que hay que dividir la implementación en pasos. Cada uno será un commit.
>4. Implementación: escribir el código.
>
>Debes hacer los pasos uno a uno, para que yo pueda validar lo que has hecho, corregir cosas, pedir cambios, etc, antes de pasar al siguiente. Igual para...

La app, el producto de la landing page, lo decidí yo.

## Autopsia

### 1. El modo oscuro se hace con tokens en `.dark`, no con `dark:` en cada componente

**Qué hice:** `@custom-variant dark` apunta a la clase `.dark` en `<html>`, y los componentes usan `bg-surface`, `text-ink`, etc. El tema oscuro solo redefine los valores de los tokens. `dark:` aparece en dos sitios puntuales de `ManageIllustration`.

**Alternativa descartada:** poner `dark:` en cada elemento (`bg-white dark:bg-slate-900`), que es lo que el enunciado dice literalmente ("modo oscuro con `dark:`").

**Por qué es discutible:** el enunciado puntúa "`dark:` aplicado con criterio", y un evaluador que busque la variante en el código encuentra muy poca. Yo defendí los tokens porque evitan duplicar clases y hacen imposible olvidarse de un elemento. Además, la regla del propio documento dice que, si te ves añadiendo valores sueltos, debes definir tokens. Pero es un compromiso: es mejor ingeniería y peor ajuste literal al criterio.

### 2. El tema es un estado de React que cambia una clase en `<html>`

**Qué hice:** un script inline en `index.html` decide el tema inicial (la preferencia guardada en `localStorage` o, si no hay, la del sistema) y pone la clase `dark` en `<html>`. `App` lee esa clase para inicializar `isDark`, y un `useLayoutEffect` la mantiene sincronizada. El toggle cambia el estado y guarda la elección en `localStorage`. Tras cargar, la página no reacciona a cambios del tema del sistema.

**Alternativa descartada:** hacerlo solo con CSS, con `@media (prefers-color-scheme: dark)` para el valor por defecto y un atributo `data-theme` para forzarlo, sin estado de React para el valor inicial.

**Por qué es discutible:** la solución con CSS sería más robusta, pero el toggle obliga a combinar la media query con el atributo en el CSS, y la preferencia guardada requeriría igualmente JavaScript. Elegí el estado de React por simplicidad.

**Sobre el flash:** al cargar se veía un fondo blanco antes del contenido. Un primer script que solo aplicaba la clase no lo cambió. Lo que lo eliminó fue `<meta name="color-scheme" content="light dark">`, que indica al navegador el esquema de color antes de que cargue el CSS. El script actual está por la persistencia, no por el flash.

## Verificación
He verificado la página con el navegador y sus devtools: modo responsive y devtools de accesibilidad.
- **Viewports revisados:** 360, 768 y 1280 px, en ambos temas.
- **Contraste:** todos los textos cumplen WCAG AA y la mayoría AAA. El botón de descarga cumple AAA en ambos modos.
- **Movimiento reducido:** con `prefers-reduced-motion` activado no hay animaciones y el contenido se ve directamente.
- **Teclado:** todos los enlaces y el toggle son alcanzables con Tab y muestran anillo de foco.
