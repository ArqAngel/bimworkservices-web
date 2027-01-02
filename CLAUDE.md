# Web de BIM WORK — instrucciones para cada chat

El usuario es arquitecto en Argentina, dueño de BIM WORK (servicios BIM). Respondé en español rioplatense ("vos"), corto y claro. Muchas veces escribe desde el celular: respuestas breves.

## Qué es
- Sitio estático en **https://bimworkservices.com** (Hostinger).
- Este repo (**ArqAngel/bimworkservices-web**, rama `main`) es la fuente de la verdad.
- Hostinger despliega solo a `public_html` unos 20 s después de cada push a `main`. No se suben archivos a mano.

## Cómo está armado
- Las páginas (index, servicios, proyectos, nosotros, blog, contacto .html) se **generan** con `python _build/build.py` desde `_build/partes/*.html`. El menú, el pie y las portadas de cada página están en `build.py`. **Editar las partes y regenerar; no editar los .html de la raíz.**
- `privacidad.html` es una página suelta (build.py no la genera): actualizar a mano su `styles.css?v=N`.
- Al cambiar `styles.css` o `main.js`, subir `VERSION` en `build.py` (cache busting `?v=N`).
- Los datos editables están al principio de `main.js`:
  - `CONTACTO`;
  - `SERVICIOS`: textos de la ventana de cada servicio;
  - `PROYECTOS`: `dest:1` a `dest:4` = destacado en Inicio, en ese orden; tags ARQ, EST, MEP, CAP, VIV, EDI; imágenes en `img/` o `img/bh/` con miniaturas en `img/bh/th` y `img/bh/mini`;
  - `POSTS`: el blog.
- El formulario de contacto usa `contacto.php` (mail() de PHP).
- Estilo: minimalista, escala de grises. Tipografías: Cormorant Garamond en títulos y párrafos; Manrope en botones, menú y etiquetas.

## Cómo trabajar (preferencia del usuario)
- **Textos: esperar el OK del usuario antes de publicar.** Vale para todo texto nuevo o modificado que se vea en la web (títulos, descripciones, botones, preguntas, notas, proyectos, lo que muestra Google) y para secciones nuevas. Mostrarle en el chat el texto exacto, y el anterior si reemplaza a otro; commit y push sólo cuando lo apruebe. Mientras tanto no dejarlo en `main`. Si él dictó el texto exacto, eso ya es su OK.
- **Arreglos técnicos: publicar directo**, sin preguntar y sin vista previa (errores, diseño, velocidad, archivos internos, fotos que él mandó poner). Siempre en `main`, sin ramas aparte ni pull requests. El orden para publicar es:
  1. `git pull` en `main` para no pisar cambios;
  2. editar;
  3. `python _build/build.py`;
  4. `git add -A`, commit y `git push origin main`;
  5. si hay acceso a internet, comprobar con `curl https://bimworkservices.com/...?nc=$RANDOM` que el cambio ya está publicado;
  6. decirle que recargue la página (en PC con **Ctrl + F5**).
- Si la sesión trabaja en otra rama (por ejemplo en la nube), igual llevar el cambio a `main` y pushearlo.
- Si un cambio es grande o arriesgado (borrar secciones, cambiar la estructura), avisar antes en una línea.
- Si el usuario dice que va a pasar varios ajustes juntos, anotarlos y aplicarlos cuando lo pida.
- Para deshacer, revertir el commit.

## Fuera del repo (solo en la PC del usuario)
- Originales del portfolio y logos están en su Google Drive; desde la nube no hay acceso. Si hace falta una imagen nueva, pedirle que la mande o que la suba al repo.
- La configuración del CDN de imágenes de Hostinger la cambia el usuario en hPanel.
