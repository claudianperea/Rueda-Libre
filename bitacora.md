# BITÁCORA DEL PROYECTO: RUEDA LIBRE

> Sitio web de alquiler de bicicletas en Medellín y campaña complementaria Rueda Nocturna.

> Este documento registra el proceso de construcción, las decisiones técnicas, los problemas encontrados y los aprendizajes. Los datos que dependen de una prueba manual (tiempos, tamaños descargados, resultados de contraste y pruebas en dispositivos) se dejan pendientes hasta medirlos; no se deben completar con valores inventados.

---

## 1. Datos generales

| Campo | Información |
|---|---|
| Proyecto | Rueda Libre |
| Producto principal | Sitio informativo y de reservas para alquiler de bicicletas |
| Producto complementario | Landing de la campaña Rueda Nocturna |
| Repositorio | GitHub, rama `main` |
| Tecnologías del sitio principal | HTML5, CSS3, Bootstrap 5.3.3 y JavaScript para componentes y demostraciones locales |
| Tecnologías de la campaña | HTML y Tailwind CSS (en desarrollo) |
| Idioma | Español (`lang="es"`) |
| Estado registrado | 5 de noviembre de 2026 |
| Versión del sitio principal | v1.5 en desarrollo; la base anterior fue Rueda Libre v1.0 |
| Carpeta de la campaña en el ZIP original | `Nocturna/` (con N mayúscula) |
| Carpeta indicada por los retos | `nocturna/` |

## 2. Objetivo del proyecto

Construir gradualmente un sitio para que los clientes puedan conocer Rueda Libre, consultar las bicicletas disponibles, revisar las tarifas y los recorridos, y solicitar una reserva.

En la tercera semana se amplía el proyecto con **Rueda Nocturna**, una campaña de recorridos guiados en bicicleta por Medellín durante la noche. Esta campaña se desarrollará con Tailwind CSS y después se integrará con el sitio principal.

## 3. Función de las tecnologías

| Tecnología | Función en Rueda Libre | Ejemplo en el proyecto |
|---|---|---|
| HTML | Organiza el contenido y define la estructura de las páginas. | Encabezados, secciones, tarjetas de bicicletas, tablas y formulario de reservas. |
| CSS | Define la presentación visual del sitio principal. | Colores de marca, tipografías, tarjetas, tablas, menú, espaciados y diseño responsive en `css/styles.css`. |
| JavaScript | Agrega comportamientos interactivos. | Bootstrap lo utiliza para el menú desplegable y el carrusel; `js/reserva-demo.js` y `nocturna/src/formulario.js` muestran confirmaciones locales después de validar los formularios. |
| Bootstrap | Facilita la construcción de interfaces mediante componentes y clases prediseñadas. | Página de pruebas `catalogo-bootstrap.html`, con la cuadrícula de tarjetas de bicicletas. |
| Tailwind CSS | Permite construir la interfaz mediante clases de utilidad directamente en el HTML. | Prototipo inicial de la campaña `Rueda Nocturna` en `nocturna/prototipo.html`. |

## 4. Estructura del proyecto

La carpeta contiene, entre otros, estos archivos:

```text
Rueda-Libre/
├── index.html
├── bitacora.txt
├── css/
│   └── styles.css
├── imagenes/
│   ├── imágenes de bicicletas
│   ├── imágenes de rutas
│   └── imágenes de identidad de marca
├── paginas/
│   ├── tarifas.html
│   └── reservas.html
├── nocturna/
|   ├──node_modules
|   ├──src
│   └── prototipo.html
└── pruebas/
    ├── catalogo-bootstrap.html
    └── catalogo.css
```

**Observación de organización y corrección aplicada:** el ZIP original contenía la carpeta `Nocturna/` (mayúscula) y `pruebas-bootstrap/`. En esta copia de trabajo se normalizaron a `nocturna/` y `pruebas/`, tal como solicitan los ejercicios. Se actualizaron los enlaces relativos afectados.

---

# PARTE I. SEMANA 1 — CONSTRUCCIÓN DEL SITIO WEB

## 5. Propósito de la semana 1

Durante esta semana se construyó la base de Rueda Libre. Se pasó de una página HTML inicial a un sitio con tres páginas: inicio, tarifas y rutas, y reservas. Después se trabajaron la semántica, el formulario, la accesibilidad y la identidad visual con CSS.

### Día 1 — Estructura y navegación

#### MiniReto 1. Kilómetro 0: el repositorio y la página base

**Objetivo:** preparar el entorno, crear la estructura inicial del proyecto y entender cómo el navegador solicita una página.

**Trabajo registrado:** se creó el repositorio y la estructura base de Rueda Libre. Se trabajó con `index.html`, carpetas para páginas e imágenes y el archivo de bitácora. La página inicial incorporó la estructura HTML y el título del negocio.

**Conceptos trabajados:** `<!DOCTYPE html>`, `html`, `head`, `meta`, `title`, `body`, `h1`, `p`, Live Server, DevTools, Network y Git.

**Registro de la petición local que aparece en la bitácora anterior:**

| Dato | Valor registrado |
|---|---|
| URL de prueba | `http://127.0.0.1:3000/Rueda-Libre/index.html` |
| Protocolo | `http` |
| Host | `127.0.0.1` |
| Puerto | `3000` |
| Ruta | `/Rueda-Libre/index.html` |
| Método | `GET` |
| Estado del documento | `200 OK` |
| Ruta inexistente | `promociones.html` |
| Estado de la ruta inexistente | `404 – File not found` |

**Aprendizaje:** el navegador realiza una petición al servidor para solicitar el documento. Cuando el recurso existe, el servidor puede responder con estado 200; cuando no existe, puede responder con 404.

#### MiniReto 2. La vitrina de Rueda Libre

**Objetivo:** completar la página de inicio con el contenido del negocio.

**Trabajo registrado:** se agregaron secciones de presentación, información del negocio, servicios, imágenes, listas y enlaces. La página empezó a mostrar la identidad y los servicios de Rueda Libre.

**Aprendizaje:** el contenido debe organizarse con títulos, párrafos, listas, imágenes con texto alternativo y enlaces que permitan recorrer el sitio.

#### MiniReto 3. Tarifas claras: tablas y rutas relativas

**Objetivo:** presentar las tarifas de alquiler y los recorridos mediante tablas, y enlazar páginas ubicadas en carpetas diferentes.

**Trabajo registrado:** se creó `paginas/tarifas.html` con información de tarifas y recorridos. Se utilizaron enlaces relativos entre el inicio y la página de tarifas, además de imágenes desde la carpeta de recursos.

**Datos definidos por el cliente:**

| Bicicleta | 1 hora | Medio día (4 h) | Día completo |
|---|---:|---:|---:|
| Urbana | $10.000 | $30.000 | $50.000 |
| Montaña | $15.000 | $45.000 | $70.000 |
| Eléctrica | $25.000 | $70.000 | $110.000 |

| Recorrido | Distancia | Duración | Nivel | Precio |
|---|---:|---:|---|---:|
| Río y Parques | 12 km | 2 h | Fácil | $45.000 |
| Sabores de Barrio | 18 km | 3 h | Medio | $60.000 |
| Reto Las Palmas | 25 km | 4 h | Difícil | $85.000 |

**Aprendizaje:** las rutas relativas dependen de la ubicación del archivo. Desde la raíz se entra a `paginas/`; desde una página dentro de esa carpeta se utiliza `../` para regresar al nivel superior.

#### MiniReto 4. Rueda Libre v0.1: un sitio navegable

**Objetivo:** integrar inicio, tarifas y reservas con una navegación compartida.

**Trabajo registrado:** se creó `paginas/reservas.html`, se incorporó el menú de navegación y se agregó un pie de página con información del negocio y contacto.

**Aprendizaje:** un sitio multipágina necesita rutas correctas desde cada ubicación. El menú debe permitir que el usuario llegue a las demás páginas sin depender del botón Atrás del navegador.

### Día 2 — Semántica y formulario

#### MiniReto 5. Estructura con significado

**Objetivo:** reorganizar las tres páginas con etiquetas semánticas sin perder su contenido ni su navegación.

**Trabajo registrado:** se estructuraron regiones con `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`.

**Aprendizaje:** las etiquetas semánticas describen la función de cada región y mejoran la comprensión del documento por navegadores, buscadores y tecnologías de asistencia.

#### MiniReto 6. El formulario de reservas

**Objetivo:** construir un formulario que recoja los datos necesarios para solicitar el alquiler.

**Trabajo registrado:** se incorporaron campos para datos personales, tipo de bicicleta, cantidad, fecha, plan, comentarios y aceptación de condiciones. Los campos se organizaron en grupos con `fieldset` y `legend`.

**Decisiones de controles:**

| Dato | Control | Motivo |
|---|---|---|
| Nombre | `input type="text"` | Permite escribir el nombre completo. |
| Correo | `input type="email"` | El navegador reconoce el formato de correo. |
| Celular | `input type="tel"` | Está destinado a números telefónicos. |
| Fecha | `input type="date"` | Permite seleccionar una fecha. |
| Tipo de bicicleta | `select` | Permite escoger una opción de una lista. |
| Plan | `radio` | Permite seleccionar una sola opción. |
| Comentarios | `textarea` | Permite escribir un mensaje más extenso. |
| Aceptación | `checkbox` | Permite aceptar o no las condiciones. |

**Aprendizaje:** cada control debe tener una etiqueta asociada y un nombre (`name`) para identificar el dato enviado.

#### MiniReto 7. Reservas sin errores: validación y teclado

**Objetivo:** aplicar las reglas de validación del cliente y revisar la navegación con teclado.

**Reglas solicitadas:** nombre obligatorio con mínimo tres caracteres; documento de seis a diez números; correo válido; celular de diez dígitos que comience por 3; fecha entre el 1 de noviembre y el 31 de diciembre de 2026; bicicleta y plan obligatorios; cantidad entre 1 y 6; comentarios opcionales con máximo 300 caracteres; aceptación obligatoria de políticas.

**Trabajo registrado:** se agregaron atributos de validación nativa como `required`, `minlength`, `maxlength`, `pattern`, `min` y `max`.

**Aprendizaje:** la validación nativa evita que el formulario se envíe cuando los datos no cumplen las reglas definidas. La navegación debe poder realizarse con Tab, Shift + Tab, las flechas y la barra espaciadora.

**Pendiente de revalidación:** la revisión del código actual encontró que el patrón del celular no comprueba exactamente diez dígitos y que hay identificadores repetidos en algunos controles. Consultar la sección 9 antes de considerar el formulario completamente validado.

#### MiniReto 8. Rueda Libre v0.2 en línea: accesibilidad y publicación

**Objetivo:** revisar accesibilidad, contraste de marca y publicación en GitHub Pages.

**Trabajo registrado en la bitácora anterior:** se definió la paleta de cinco colores y se documentaron revisiones de navegación, encabezados, enlaces e imágenes.

| Color de marca | Código | Uso propuesto |
|---|---|---|
| Verde Ruta | `#1E7A4F` | Botones y enlaces |
| Naranja Pedal | `#F39A2B` | Destacados y botones secundarios |
| Azul Noche | `#14213D` | Títulos y encabezado |
| Crema | `#FAF6EF` | Fondo general |
| Gris Asfalto | `#5B6470` | Texto secundario |

**Aprendizaje:** no basta con que una combinación de colores se vea bien; se debe comprobar el contraste. Las imágenes informativas necesitan textos alternativos descriptivos y las decorativas pueden utilizar `alt=""`.

### Día 3 — Identidad visual y CSS

#### MiniReto 9. La identidad de Rueda Libre

**Objetivo:** centralizar los estilos en una hoja externa y utilizar variables para la marca.

**Trabajo registrado:** se creó `css/styles.css`, con variables de color, familias tipográficas y escala de espaciado. La hoja se conectó a las páginas del sitio.

**Aprendizaje:** las variables CSS permiten reutilizar valores y hacer cambios globales desde `:root`. Las fuentes de títulos y párrafos se pueden definir mediante `font-family` y fuentes de respaldo.

#### MiniReto 10. Navegación con estados y sin conflictos

**Objetivo:** aplicar selectores, pseudoclases y resolver conflictos de especificidad.

**Trabajo registrado:** se definieron estilos para enlaces, navegación, botones y campos, incluyendo estados como `:hover` y `:focus-visible`.

**Aprendizaje:** un selector con mayor especificidad puede prevalecer sobre otro. En DevTools se pueden observar las declaraciones que pierden la cascada porque aparecen tachadas.

#### MiniReto 11. Todo en su lugar: modelo de caja

**Objetivo:** controlar dimensiones y espacios de los elementos.

**Trabajo registrado:** se utilizó `box-sizing: border-box`, relleno, bordes, márgenes, anchos máximos y unidades relativas. También se trabajó la presentación de tarjetas, tablas y formulario.

**Aprendizaje:** el modelo de caja permite comprender cómo el contenido, el relleno, el borde y el margen afectan el tamaño final de un elemento.

#### MiniReto 12. Rueda Libre v1.0: lanzamiento

**Objetivo:** consolidar los estilos y aplicar posicionamiento a los últimos componentes.

**Trabajo registrado:** se consolidó la hoja de estilos compartida y se organizaron los componentes visuales del sitio.

**Pendiente de comprobar en el código actual:** la hoja tiene reglas para `.enlace-whatsapp`, pero no se encontró el enlace correspondiente en las páginas HTML revisadas. Por tanto, no se debe registrar el botón flotante como implementado hasta agregarlo y comprobarlo.

**Aprendizaje general de la semana 1:** el sitio se construyó de forma progresiva. Cada reto agregó una parte que después fue utilizada por los siguientes: primero la estructura, luego el contenido y la navegación, después el formulario y la semántica, y finalmente los estilos.

---

# PARTE II. SEMANA 2 — FLEXBOX, GRID, RESPONSIVE Y BOOTSTRAP

## 6. Propósito de la semana 2

En esta semana se trabajó la distribución del contenido con Flexbox y Grid, la adaptación a diferentes tamaños de pantalla y una primera comparación con Bootstrap.

### Día 1 — MiniReto 1. Un encabezado que se acomoda: Flexbox

**Objetivo:** distribuir el encabezado, el menú y el pie de página en una dimensión.

**Implementación observada:**
- El encabezado utiliza `display: flex`, `justify-content: space-between`, `align-items: center` y `flex-wrap: wrap`.
- La lista del menú utiliza Flexbox y `gap` para separar sus enlaces.
- El pie de página utiliza Flexbox para distribuir sus tres bloques y permitir que bajen de línea cuando el espacio no alcanza.

**Registro de comportamiento que ya estaba en la bitácora:**

| Ancho probado | Encabezado | Pie de página |
|---|---|---|
| 1280 px | Nombre y menú en una fila | Tres bloques en fila |
| 900 px | Nombre y menú en una fila | Tres bloques en fila |
| 500 px | El menú puede bajar de línea | Los bloques se apilan |
| 360 px | El menú puede bajar de línea | Los bloques se apilan |

**Aprendizaje:** Flexbox funciona bien para distribuir elementos en una sola dimensión, como una fila o una columna.

### Día 1 — MiniReto 2. La flota en cuadrícula: Grid

**Objetivo:** mostrar las bicicletas en tarjetas que se acomoden según el espacio disponible.

**Implementación observada:**
- Se agregó la sección `Nuestra flota` en `index.html`.
- Hay siete tarjetas: Urbana Clásica, Urbana Plegable, Montaña Trail, Gravel Aventura, Eléctrica Urbana, Infantil y Tándem.
- `.flota-grid` utiliza `display: grid`, `repeat()`, `auto-fit`, `minmax()` y `gap`.
- Cada tarjeta utiliza Flexbox en columna.
- El enlace de reserva usa `margin-top: auto` para mantenerse al final de la tarjeta.

**Columnas registradas en la bitácora anterior:**

| Ancho | Columnas observadas |
|---|---:|
| 1280 px | 4 |
| 900 px | 3 |
| 500 px | 1 |

**Aprendizaje:** Grid permite distribuir elementos en filas y columnas. Con `auto-fit` y `minmax()` la cuadrícula puede adaptarse a la cantidad de tarjetas sin escribir una media query para cada cantidad.

### Día 1 — MiniReto 3. Layout en dos dimensiones

**Objetivo:** combinar Grid y Flexbox para construir la portada, la galería de rutas y la distribución de reservas.

**Implementación observada:**
- La portada `.portada` tiene una cuadrícula de dos columnas en escritorio.
- La sección de rutas utiliza `.rutas-grid` para distribuir las tarjetas.
- Las tarjetas utilizan Flexbox en columna.

**Estado:** parcial. En la versión revisada no se identifica una distribución completa del formulario y el bloque de contacto en proporción 2:1. Tampoco se identifica claramente una fila de dos campos cortos dentro del formulario, como pide el reto.

**Decisión técnica que se aprende:** Grid se utiliza cuando se necesita organizar contenido en dos dimensiones; Flexbox se utiliza cuando basta distribuirlo en una dimensión.

| Elemento | Herramienta prevista | Justificación |
|---|---|---|
| Portada | Grid | Texto e imagen en dos columnas. |
| Galería de rutas | Grid | Varias tarjetas distribuidas en una cuadrícula. |
| Reservas | Grid | Formulario e información en proporción 2:1. |
| Fila del formulario | Flexbox o Grid | Dos campos cortos en una misma fila. |
| Encabezado | Flexbox | Nombre y menú en una fila. |
| Pie de página | Flexbox | Tres bloques distribuidos en una fila. |

### Día 1 — MiniReto 4. Rueda Libre v1.5: mobile-first

**Objetivo:** adaptar el sitio a celular, tablet y escritorio.

**Implementación observada:** existen reglas para pantallas pequeñas y reglas `min-width` para tablet y escritorio. El código adapta la portada, el encabezado, las tablas y algunos espacios.

**Estado:** parcial respecto al enfoque solicitado. En la hoja actual hay una media query `max-width: 40rem` y reglas `min-width` para el encabezado. El ejercicio solicita que los estilos base sean móviles y que los cambios se agreguen progresivamente con `min-width` en 768 px y 1200 px. Se debe revisar y reorganizar esa parte antes de afirmar que toda la hoja está en mobile-first.

**Tabla de pruebas que debe conservarse y actualizarse después de una nueva revisión:**

| Ancho | Qué se debe comprobar | Resultado |
|---|---|---|
| 360 px | Una columna, imágenes dentro del contenedor y sin desplazamiento horizontal | Revalidar |
| 768 px | Distribución de tablet y legibilidad de las secciones | Revalidar |
| 1280 px | Distribución de escritorio y uso del espacio disponible | Revalidar |

**Aprendizaje:** mobile-first significa comenzar con los estilos para celular y agregar mejoras para pantallas más anchas. No significa solamente agregar una regla para celular al final del CSS.

### Día 2 y Día 3 — MiniReto 5. La flota en Bootstrap: primera comparación

**Objetivo:** reconstruir la cuadrícula de bicicletas con Bootstrap 5.3 y comparar el resultado con la versión de CSS propio.

**Implementación observada:** existe `catalogo-bootstrap.html` con Bootstrap por CDN. Las tarjetas utilizan las clases:
- `container` para centrar el contenido.
- `row` para crear la fila.
- `col-12` para una columna en celular.
- `col-sm-6` para dos columnas desde el breakpoint `sm`.
- `col-lg-4` para tres columnas desde `lg`.
- `col-xl-3` para cuatro columnas desde `xl`.
- `g-4` para separar las columnas y filas.

**Datos que faltan en la comparación:**

| Dato solicitado | Registro |
|---|---|
| Tiempo invertido en reconstruir la flota | [No recuerdo cuanto tipo me tomo jeje] |
| Líneas de CSS de distribución en la versión propia | [MEDIR en `css/styles.css`] |
| Clases de Bootstrap usadas para distribuir la flota | `row`, `g-4`, `col-12`, `col-sm-6`, `col-lg-4`, `col-xl-3` |
| Qué facilitó Bootstrap | La cuadrícula responsive mediante clases prediseñadas. |
| Qué control se pierde | La distribución depende de los breakpoints y reglas definidos por Bootstrap; la personalización fina requiere otras clases o CSS adicional. |

**Aprendizaje:** Bootstrap ofrece clases prediseñadas para construir rápidamente una cuadrícula. En CSS propio se tiene control directo sobre las reglas; con Bootstrap se reutiliza un sistema ya definido.

---

# PARTE III. SEMANA 3 — TAILWIND CSS Y LANZAMIENTO DE RUEDA NOCTURNA

## 7. Semana 3 — Tailwind CSS y campaña Rueda Nocturna

La tercera semana amplía el sitio con una landing para la campaña **Rueda Nocturna**, recorridos guiados por Medellín de jueves a sábado a las 7:30 p. m. La carpeta del proyecto se normalizó a `nocturna/` para respetar las rutas solicitadas y evitar diferencias de mayúsculas en GitHub Pages.

### Día 1 — Sesión 7: introducción a Tailwind CSS

#### MiniReto 1. Prototipo nocturno con Play CDN

**Implementado en:** `nocturna/prototipo.html`.

- Se conserva el prototipo construido con el Play CDN de Tailwind CSS 4.
- Incluye etiqueta de campaña, un único `h1`, subtítulo, los datos “3 rutas” y “Desde $55.000”, y el enlace “Inscríbete”.
- El enlace ahora apunta a `index.html#inscripcion`, que existe en la landing final.
- El estilo está escrito con utilidades de Tailwind; no hay `<style>` ni atributos `style`.

**Comparación del botón con Bootstrap:** en Bootstrap se usan clases de componente como `btn` y `btn-primary`; con Tailwind se combinan utilidades como `bg-*`, `px-*`, `py-*`, `font-bold`, `rounded-*`, `hover:*` y `focus-visible:*`. Bootstrap entrega una apariencia de componente lista; Tailwind permite decidir cada propiedad combinando utilidades.

**Estado de archivos:** implementado. La revisión visual final del prototipo en el navegador queda como comprobación manual.

#### MiniReto 2. Del prototipo al proyecto real: CLI y botones

**Archivos creados:**
- `nocturna/package.json`: dependencias declaradas para `tailwindcss` y `@tailwindcss/cli`, versión 4.1.10.
- `nocturna/.gitignore`: excluye `node_modules/`.
- `nocturna/src/input.css`: importa Tailwind y contiene los tokens de marca y las tres clases de botón.
- `nocturna/src/output.css`: CSS generado para que la landing pueda servirse como archivo estático.
- `nocturna/index.html`: incorpora el hero del prototipo y la campaña completa.

**Comandos utilizados para ejecutar desde `nocturna/`:**

```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
npm run dev
```
**Botones implementados:** `btn-primary`, `btn-secondary` y `btn-outline`. Los tres incluyen estilos `hover:` y foco visible con utilidades `focus-visible:ring-*`. El CSS fuente tiene exactamente tres reglas con `@apply`, dentro de `@layer components`.

**Comprobación de generación:** se encontraron utilidades utilizadas en `src/output.css`, por ejemplo `bg-azul-noche` y `grid-cols-1`. La clase de prueba `bg-pink-500`, que no se utiliza en las páginas de la campaña, no se genera. El archivo no incluye `node_modules`.

**Estado:** archivos y botones implementados; instalación del CLI y prueba de teclado en el equipo local pendientes.

#### MiniReto 3. Cards de rutas nocturnas

**Implementado en:** sección `#rutas` de `nocturna/index.html`.

| Ruta | Distancia | Duración | Nivel | Precio |
|---|---:|---:|---|---:|
| Luces del Centro | 10 km | 2 h | Fácil | $55.000 |
| Miradores de la Ciudad | 16 km | 3 h | Medio | $75.000 |
| Luna en Las Palmas | 22 km | 3,5 h | Difícil | $95.000 |

Las tres tarjetas reutilizan las mismas clases base, muestran imagen, nivel textual y por color, descripción, distancia, duración, sede de encuentro, precio y botón principal. Se reutilizan `imagenes/ruta1.jpg`, `imagenes/ruta2.jpg` e `imagenes/ruta3.jpg`. El efecto hover cambia borde y sombra; no aplica desplazamiento ni transformación al contenido.

**Estado:** cards implementadas. La comprobación manual del efecto hover queda pendiente.

#### MiniReto 4. Kit de componentes Rueda Nocturna v0.1

**Implementado en:** `nocturna/componentes.html`.

La página reúne los tres botones, una card de ruta, tres alertas (información, éxito y advertencia) y dos campos de formulario (correo y celular), con etiquetas asociadas, texto de ayuda y foco visible. La alerta de éxito utiliza `role="status"` y `aria-live="polite"`.

**Reglas del kit aplicadas:**

| Regla | Decisión aplicada |
|---|---|
| Bordes | `rounded-xl` en botones, cards, alertas y campos; `rounded-full` solo para etiquetas tipo píldora. |
| Espaciado | Escala de utilidades Tailwind como `p-4`, `p-5`, `p-6`, `gap-3`, `gap-4`, `gap-6` y `gap-8`. |
| Colores | Tokens de marca definidos en `@theme`; blanco se conserva como superficie clara. |
| Sombras | `shadow-md` en cards y botones; hover aumenta la sombra de las cards. |
| Foco | Anillos visibles con utilidades `focus-visible:ring-*`. |

**Estado:** kit implementado. La página puede revisarse en local; la publicación en GitHub Pages está pendiente.

### Día 2 — Sesión 8: layout, responsive y comparación

#### MiniReto 5. Maquetación de la landing

**Implementado en:** `nocturna/index.html`.

La landing incluye encabezado, hero, rutas, sección “¿Cómo funciona?” con cuatro pasos, planes, franja de inscripción y pie de página. Las secciones comparten un contenedor centrado con ancho máximo y relleno lateral. El cuerpo reserva espacio inferior (`pb-24`) para que el enlace fijo de WhatsApp no cubra el final de la página.

**Decisiones de distribución registradas:**
- Encabezado: Flexbox, porque organiza logo, enlaces y acciones en una dimensión.
- Cards de rutas: Grid, porque organiza tarjetas en columnas y filas.
- Cuatro pasos: Grid, porque se necesita distribuir elementos en una cuadrícula de varias columnas.
- Pie de página: Flexbox, porque distribuye tres bloques en una sola fila que puede apilarse en móvil.

Los botones y el estilo de las cards reutilizan el kit de componentes. Las anclas del menú llevan a las secciones de la landing.

**Estado:** layout implementado; revisión visual de anclas pendiente.

#### MiniReto 6. La noche cabe en tu celular: responsive

El HTML utiliza enfoque mobile-first. Las rutas pasan de una columna a dos desde `sm` y a tres desde `lg`; los pasos pasan de una a dos y después a cuatro columnas. El encabezado se apila en móvil y pasa a fila desde `md`. Los enlaces internos de navegación se ocultan en móvil y permanece visible “Inscríbete”; “Reserva tu bici” se muestra desde `md`.

| Ancho de prueba | Clases previstas | Resultado de navegador |
|---|---|---|
| 360 px | Una columna | Pendiente de confirmar en DevTools |
| 768 px | Dos columnas de rutas y pasos | Pendiente de confirmar en DevTools |
| 1024 px | Tres columnas de rutas y cuatro de pasos | Pendiente de confirmar en DevTools |
| 1280 px | Layout completo de escritorio | Pendiente de confirmar en DevTools |

**Estado:** clases responsive implementadas; las pruebas de ancho real y scroll horizontal deben registrarse en DevTools.

#### MiniReto 7. Marca nocturna: tema propio y modo oscuro

En `nocturna/src/input.css` se declararon seis colores y dos familias tipográficas con `@theme`. Las mismas fuentes de Google Fonts se cargan en el sitio principal y en la landing.

| Token | Código |
|---|---|
| Verde Ruta | `#1E7A4F` |
| Naranja Pedal | `#F39A2B` |
| Azul Noche | `#14213D` |
| Crema | `#FAF6EF` |
| Gris Asfalto | `#5B6470` |
| Amarillo Farol | `#FFD166` |

La variante `dark:` utiliza la preferencia `prefers-color-scheme` del sistema, comportamiento predeterminado de Tailwind CSS 4. La landing y el kit usan colores de marca; se evita utilizar gris de texto sobre el fondo azul oscuro.

**Contrastes calculados para las combinaciones usadas (fórmula WCAG):**

| Texto | Fondo | Relación aproximada | Resultado para texto normal |
|---|---|---:|---|
| Crema `#FAF6EF` | Azul Noche `#14213D` | 14.83:1 | Apta |
| Amarillo Farol `#FFD166` | Azul Noche `#14213D` | 11.08:1 | Apta |
| Blanco `#FFFFFF` | Verde Ruta `#1E7A4F` | 5.31:1 | Apta |
| Azul Noche `#14213D` | Naranja Pedal `#F39A2B` | 7.20:1 | Apta |
| Verde Ruta `#1E7A4F` | Crema `#FAF6EF` | 4.93:1 | Apta |
| Gris Asfalto `#5B6470` | Crema `#FAF6EF` | 5.57:1 | Apta |

Combinaciones que se evitan para texto normal: Naranja Pedal sobre Crema (2.06:1), Amarillo Farol sobre Crema (1.34:1), Verde Ruta sobre Azul Noche (3.01:1) y Gris Asfalto sobre Azul Noche (2.66:1). Los valores se deben contrastar también en WebAIM o DevTools cuando se realice la revisión en navegador.

**Estado:** tema, fuentes y clases dark implementados; emulación de modo oscuro y verificación con herramienta externa pendientes.

#### MiniReto 8. Código legible y veredicto: Bootstrap vs Tailwind

Las clases de los botones se centralizaron en tres componentes `@apply`; las cards mantienen su marcado utilitario y comparten sus clases visuales. Se ordenaron las utilidades por layout, espaciado, tipografía, color y estados.

**Medición local del archivo:** `nocturna/src/output.css` pesa **25.384 bytes** (25,4 kB decimales). Es el archivo generado y entregado dentro del ZIP. La medición de CSS y JavaScript de Bootstrap debe completarse en DevTools → Network, porque el tamaño transferido depende de la descarga y compresión del recurso CDN y no se obtuvo una captura verificable en este entorno.

| Criterio | Bootstrap | Tailwind CSS |
|---|---|---|
| Curva de aprendizaje | La grilla y componentes dan una estructura rápida al comenzar. | Requiere aprender y combinar nombres de utilidades; la CLI agrega el paso de compilación. |
| Personalización | Se adapta mediante variables y CSS complementario; parte de patrones predefinidos. | El marcado permite controlar cada propiedad de forma directa y definir tokens con `@theme`. |
| Tamaño final | Falta medir CSS y JS descargados en Network. | `output.css` local: 25.384 bytes; falta confirmar la salida definitiva de `npm run build --minify` en el equipo. |
| Casos de uso | Catálogos y sitios que aprovechan componentes y grillas prediseñadas. | Landing de campaña con un sistema visual muy particular y utilidades precisas. |

**Recomendación provisional:** mantener Bootstrap para los componentes de navegación y carrusel que se integraron al sitio principal, y utilizar Tailwind en la landing Rueda Nocturna. No se recomienda migrar todo el sitio solamente por esta campaña. La recomendación debe revisarse cuando se mida Bootstrap en Network y se confirme la compilación CLI local.

**Estado:** refactorización y medición de output.css implementadas; comparativa de tamaños reales de Bootstrap pendiente.

### Día 3 — Sesión 9: entrega, sustentación y repaso

#### MiniReto 9. Contrarreloj 1: inscripción a Rueda Nocturna

**Implementado en:** formulario `#form-inscripcion` en `nocturna/index.html`.

| Dato | Control y validación |
|---|---|
| Nombre | `type="text"`, `required`, `minlength="3"` |
| Correo | `type="email"`, `required` |
| Celular | `type="tel"`, `required`, `pattern="3[0-9]{9}"` y título de ayuda |
| Ruta | `select` obligatorio con tres rutas |
| Día | Radios obligatorios: jueves, viernes o sábado |
| Acompañantes | `type="number"`, `min="0"`, `max="3"`, `required` |
| Experiencia | Radios obligatorios: principiante, intermedio o avanzado |
| Bicicleta propia | Radios obligatorios: sí o no |
| Condiciones | Checkbox obligatorio |

El formulario está agrupado con `fieldset` y `legend`, y cada control tiene etiqueta asociada. Los campos cortos se organizan en dos columnas desde `md`. `src/formulario.js` intercepta un envío válido y muestra un mensaje de demostración; **no envía datos a un servidor**, porque todavía no existe un backend conectado.

**Tiempo máximo del reto:** 40 minutos. **Tiempo real:** pendiente de registrar por la coder; no se inventa.

**Estado:** formulario y validaciones nativas implementados; pruebas de formulario vacío, inválido, completo y teclado pendientes de ejecutar en navegador.

#### MiniReto 10. Contrarreloj 2: un solo ecosistema

**Integración implementada:**
- Se agregó “Rueda Nocturna” al menú de `index.html`, `paginas/tarifas.html` y `paginas/reservas.html`.
- Se agregó Bootstrap 5.3.3 a las tres páginas principales para la navegación y el carrusel.
- En inicio se creó el carrusel con cuatro diapositivas; la cuarta dirige a `nocturna/index.html`.
- El logo de Rueda Nocturna lleva a `../index.html`.
- La landing tiene el botón “Reserva tu bici” hacia `../paginas/reservas.html`.
- Se igualaron los tokens de color de Bootstrap en `css/styles.css` con los seis tokens de `@theme` de Tailwind. El botón de la cuarta diapositiva utiliza los colores Amarillo Farol y Naranja Pedal de la marca. Montserrat y Open Sans se cargan en ambos productos.
- Se unificó el correo `comunicaciones@ruedalibre.com` y el teléfono/WhatsApp `+57 345 123 4567`.

**Aclaración:** el sitio principal mantiene su CSS propio original y ahora incorpora Bootstrap para Navbar y Carousel; no se reescribieron todas sus tarjetas y secciones con Bootstrap, para conservar el diseño previo.

**Tiempo máximo del reto:** 40 minutos. **Tiempo real:** pendiente de registrar por la coder.

**Estado:** enlaces y componentes añadidos; prueba completa en navegador local y GitHub Pages pendiente.

#### MiniReto 11. Contrarreloj 3: requerimiento de última hora

**Implementado en:** sección `#planes` de `nocturna/index.html`.

| Plan | Precio | Contenido |
|---|---:|---|
| Individual | $55.000 por persona | Bicicleta y casco, luces LED y chaleco, guía certificado e hidratación. |
| Pareja | $99.000 las dos personas | Todo lo individual, foto del recorrido, snack para dos y prioridad en la ruta. |
| Grupo (4 a 8) | $45.000 por persona | Todo lo individual, guía exclusivo, horario a elección y fotos del grupo. |

La sección usa Grid (una columna en móvil y tres desde `lg`) y Flexbox en columna dentro de cada tarjeta. `justify` no se usa para crear separaciones manuales: la lista `flex-1` deja el botón al final. El plan Pareja tiene `relative` y la etiqueta “Más elegido” con posicionamiento absoluto, para no desplazar el contenido de las otras tarjetas. Las tres tarjetas usan el mismo relleno `p-6`.

**Tiempo máximo del reto:** 45 minutos. **Tiempo real:** pendiente de registrar por la coder. Las medidas de ancho y relleno deben verificarse en DevTools → Computed.

**Estado:** sección implementada; medición visual de las tres tarjetas y prueba en modo oscuro pendientes.

#### MiniReto 12. Lanzamiento Rueda Nocturna: entrega y demo

**Documentación creada:** `README.md` en la raíz del repositorio, con descripción, estructura, tecnologías, comandos, rutas previstas, mapa de construcción y lista de verificación.

**Comprobaciones estáticas realizadas en los archivos de esta entrega:**
- Se revisaron 7 páginas HTML; cada una tiene un título y un único `h1`.
- Los archivos locales enlazados, las anclas internas y las imágenes existen.
- No se encontraron identificadores repetidos ni etiquetas `label` que apunten a controles inexistentes.
- Todas las imágenes tienen atributo `alt` (vacío cuando son decorativas).
- No se encontraron atributos `style` ni etiquetas `<style>` en las 7 páginas.
- Los dos archivos JavaScript superaron `node --check`.
- El catálogo Bootstrap contiene exactamente 7 tarjetas.
- Tailwind compiló 177 candidatos de clase encontrados en la landing y el kit; la clase de prueba `bg-pink-500` no se generó porque no se utiliza.
- `nocturna/src/output.css` mide 25.384 bytes y no se incluye `node_modules/`.
- Las hojas CSS se revisaron mediante el compilador Tailwind; la validación visual y el validador HTML del W3C siguen pendientes.

**Pendiente de la coder antes de la entrega pública:**
1. Ejecutar `npm install` y `npm run build` dentro de `nocturna/`; confirmar que `node_modules/` no se sube y que `src/output.css` sí.
2. Probar responsive en 360, 768, 1024 y 1280 px; probar modo oscuro, teclado, hover, formulario y el carrusel.
3. Medir CSS y JS de Bootstrap en Network y completar la comparativa.
4. Pasar `index.html`, `paginas/reservas.html`, `nocturna/index.html` y `nocturna/componentes.html` por el validador W3C.
5. Agregar capturas de escritorio, celular y modo oscuro al README.
6. Publicar en GitHub Pages y comprobar los enlaces desde la URL pública.
7. Ensayar la demostración de tres minutos y registrar la retroalimentación real.

No se registra una publicación, prueba W3C ni demo como realizada porque no se ejecutó ni se verificó desde esta entrega. Tampoco se hizo `git commit` ni `git push`; el ZIP queda preparado para que la coder revise el resultado y realice sus commits desde su equipo.

## 8. Cambios técnicos realizados en esta revisión

También se añadió un único `h1` a las páginas principales (inicio, tarifas y reservas). Antes el primer encabezado visible era `h2`, lo que dejaba sin un título principal semántico a esas páginas. Se utilizó la clase `titulo-pagina` para mantener una apariencia cercana a la que ya tenía el encabezado.

| Archivo | Cambio | Motivo |
|---|---|---|
| `index.html` | Se agregó menú Bootstrap con enlace de campaña y carrusel de cuatro diapositivas; se añadió un `h1` semántico. | Integrar Rueda Libre con Rueda Nocturna y cumplir el MiniReto 10, conservando la jerarquía de la portada. |
| `paginas/tarifas.html` | Se agregaron captions, scopes, ancla `#recorridos`, menú común y enlaces reales. | Mejorar accesibilidad de tablas y navegación. |
| `paginas/reservas.html` | Se corrigieron identificadores y etiquetas; se añadieron reglas del formulario, selección de plan y recorrido. | Resolver los errores de asociación y validación que existían en el HTML. |
| `css/styles.css` | Se retiraron proporciones fijas del formulario/contacto, se mapearon variables Bootstrap a colores de marca y se creó el estilo de campaña para el botón del carrusel. | Evitar recortes y unificar identidad visual. |
| `imagenes/bicicleta-montana.jpg` | Se normalizó el nombre de la foto de montaña. | El nombre anterior incluía `#`, que en una URL inicia el fragmento y puede impedir la carga del archivo. |
| `pruebas/catalogo-bootstrap.html` | Se movió a `pruebas/`, se ajustó la lista a los siete modelos y se igualó Bootstrap CSS/JS a 5.3.3. | Coincidir con la instrucción y corregir el conteo de tarjetas. |
| `nocturna/` | Se normalizó el nombre de carpeta y se crearon landing, componentes, CLI, fuentes CSS y JavaScript de demostración. | Completar la estructura de la campaña y permitir GitHub Pages con CSS generado. |
| `README.md` | Se creó la documentación inicial de entrega. | Preparar la entrega final del módulo. |

## 9. Comandos para continuar en el equipo local

Desde la carpeta raíz del repositorio:

```bash
cd nocturna
npm install
npm run watch
```

Para regenerar el CSS optimizado al finalizar cambios:

```bash
npm run build
```

Después, vuelve a la raíz, revisa los archivos y el estado de Git:

```bash
cd ..
git status
git add .
git commit -m "feat: completa campaña Rueda Nocturna con Tailwind"
git push origin main
```

## 10. Estado global después de la revisión

| Parte | Estado de implementación | Verificación pendiente |
|---|---|---|
| Semana 1 | Sitio base, navegación, páginas, formulario, estilos y publicación descritos en la bitácora histórica. | Revisar que la publicación histórica continúe activa y completar comprobaciones W3C si se requieren. |
| Semana 2, día 1 | Flexbox, Grid, layout y responsive presentes en el CSS y HTML. | Confirmar mediciones del navegador indicadas en el reto. |
| Semana 2, ejercicio Bootstrap | Catálogo de siete modelos en `pruebas/catalogo-bootstrap.html`. | Medir tiempo y verificar breakpoints con DevTools. |
| Semana 3, día 1 | Prototipo, CLI preparada, botones, cards y kit de componentes creados. | Instalar CLI localmente y probar teclado/publicación. |
| Semana 3, día 2 | Landing, responsive por clases, tema, modo oscuro y comparación preliminar creados. | Probar resoluciones/contraste y medir recursos Bootstrap en Network. |
| Semana 3, día 3 | Formulario, integración, planes y README creados. | Ejecutar pruebas, validador W3C, publicación y demo. |


# Trayectoria 2

## Semana 1: Dia 1

## Reto 1
### Contexto
“un sitio informa; un sitio con JavaScript responde”
Rueda Libre v2.0 ya tiene tres páginas con Bootstrap (Inicio, Tarifas y rutas, Reservas). El cliente quiere que, antes de tocar la interfaz, el equipo prepare la lógica del cotizador: cuánto paga un cliente según el tipo de bicicleta, el plan y la cantidad.

### Objetivo
Conectar JavaScript al sitio de Rueda Libre y calcular cotizaciones en consola con las tarifas reales del cliente.

### Desarrollo
Para el desarrolo de la activida utilice constantes arrays y objetos.

#### Tabla de trarifas
| (índice) | bicicleta | hora | medioDia | diaCompleto |
|---:|---|---:|---:|---:|
| 0 | Urbana | 10000 | 30000 | 50000 |
| 1 | Montaña | 15000 | 45000 | 70000 |
| 2 | Eléctrica | 25000 | 70000 | 110000 |

### Evidencia de desarrollo

**Ejecucion en consola de git:**
- ![alt text](image.png)


**Ejecucion de codigo en la consola de navegador:**
- ![alt text](image-1.png)