# Jornadas de Artesanía - PEC 3 (Utility-first CSS)

Proyecto de modernización web para las "Jornadas de Artesanía", migrando un diseño previo a una arquitectura **Utility-first** utilizando **Tailwind CSS v3**. El objetivo principal es lograr un código altamente eficiente, modular y sin dependencias de frameworks pesados como Bootstrap.

## 📋 Información del Proyecto

**PEC3 - Herramientas HTML y CSS II**  
**Máster en Desarrollo de Sitios y Aplicaciones Web**  
**Universitat Oberta de Catalunya (UOC)**

El objetivo es recrear la experiencia de usuario mediante utilidades atómicas, garantizando un código ligero, responsive y mantenible.

## 📁 Estructura del Proyecto

```
pec2-herramientas-html-css/
├── src/
│   ├── assets/               # Imágenes locales
│   ├── css/                  # CSS fuente y compilado
│   │   ├── input.css         # Entrada Tailwind
│   │   └── main.css          # CSS optimizado
│   ├── index.html            # Página inicio
│   ├── ponentes.html         # Página ponentes
│   └── noticia.html          # Página agenda
├── package.json              # Dependencias
├── netlify.toml              # Configuración Netlify
└── README.md                 # Esta documentación
```

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run build` | Compila Tailwind CSS y genera `src/css/main.css` |
| `npm start` | Ejecuta Tailwind en modo watch para desarrollo |

## 🎨 Paleta de Colores

| Color | HEX | Uso |
|-------|-----|-----|
| Azul Principal | `#1e3967` | Identidad principal |
| Azul Secundario | `#2c6d90` | Bordes, navegación |
| Verde Agua | `#4ab5b1` | Estados, acentos |
| Amarillo | `#f7c64b` | Llamadas a acción |
| Naranja | `#e67a4c` | Gradientes, footer |

## 📱 Páginas del Sitio

### 🏠 Inicio (`index.html`)
- Hero con imagen local y glassmorphism
- Navegación transparente
- Botones con hover effects

### 👥 Ponentes (`ponentes.html`)
- Grid de 6 ponentes
- Avatares circulares (165px)
- Información estructurada

### 📅 Agenda (`noticia.html`)
- Artículo con hero visual
- Blockquotes y figuras
- Aside informativo

## 🏗️ Tecnologías Principales

- **HTML5** - Estructura semántica
- **Tailwind CSS v3** - Sistema utility-first
- **CSS Grid & Flexbox** - Layouts modernos
- **Container Queries** - Diseño adaptativo
- **PostCSS/Autoprefixer** - Compatibilidad

## 🔧 Desarrollo

### Prerrequisitos
- Node.js ≥ 16
- npm ≥ 7
- Git

### Build Process
1. **Tailwind** procesa `input.css` y genera `src/css/main.css`.
2. **PostHTML** procesa los `<include>` y genera el HTML final.
3. El resultado listo para producción se guarda en la carpeta `dist/`.

## 🚀 Despliegue

### Opción 1: GitHub Pages
1. Push a rama `main`
2. Settings → Pages → Source: `main`
3. URL: `https://tomasaar.github.io/pec2_herramientas_htm_2/`

### Opción 2: Netlify
1. Conectar repo en Netlify
2. **Build command**: `npm run build`
3. **Publish directory**: `src/`
4. El archivo `netlify.toml` configura automáticamente estos settings

## 👨‍💻 Autor

**Tomás A. Rodríguez**  
*Máster Desarrollo Web - UOC*  
PEC2 - Herramientas HTML y CSS

## 📄 Licencia

Proyecto académico - UOC 2026

---

**Estado del proyecto**: ✅ Completo y funcional  
**Última actualización**: Mayo 2026  
**Repositorio**: [GitHub](https://github.com/tomasaar/pec2_herramientas_htm_2)
