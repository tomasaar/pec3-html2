# Memoria Técnica - PEC 3: Herramientas HTML y CSS II
**Autor:** Tomás Acosta  
**Fecha:** Junio 2026  
**Asignatura:** Herramientas de desarrollo HTML y CSS II  
**Grado:** Máster en Desarrollo de Sitios y Aplicaciones Web (UOC)

## 1. Datos del proyecto y Enlaces
*   **Repositorio GitHub (PEC 3):** [URL_AQUI]
*   **Despliegue Netlify (PEC 3):** [URL_AQUI]  
*   **Despliegue PEC 2 (Comparativa):** https://tomasaar.github.io/pec2_herramientas_htm_2/
*   **Vídeo explicativo:** [URL_AQUI] (Duración aprox. 5 min)

## 2. Guía de instalación y entorno
El proyecto utiliza el **UOC Boilerplate** como base, integrado con **Tailwind CSS v3**. Se ha eliminado Bootstrap y Stylelint para cumplir con el requisito de un entorno "limpio" enfocado en utilidades.

### Pasos para ejecución local:
1.  **Clonar repositorio:** `git clone [URL_REPOSITORIO]`
2.  **Instalación de módulos:** `npm install` (Instala PostCSS, Tailwind y PostHTML).
3.  **Desarrollo:** `npm start`. Este comando levanta el compilador de Tailwind en modo *watch* y procesa los cambios en tiempo real hacia `src/css/main.css`.
4.  **Producción:** `npm run build`. Genera una versión minificada del CSS, purgando todas las clases no utilizadas para optimizar el rendimiento.

## 3. Respuestas a las preguntas específicas

### enfoque Semántico (PEC 2) vs. Utility-first (PEC 3)
La transición del modelo semántico al de utilidades ha supuesto un cambio de paradigma total. 
*   **En la PEC 2 (Semántico):** Me centraba en "qué es" el elemento (una `.news-card`). Esto generaba un CSS con mucha especificidad y propenso al "crecimiento infinito" del archivo `.scss`.
*   **En la PEC 3 (Utilidades):** Me centro en "cómo se ve" el elemento (`flex gap-4 rounded bg-white`). 

**Impacto en el desarrollo:** Aunque el HTML se vuelve más denso, he eliminado casi por completo el *context switching* (saltar constantemente entre el HTML y el archivo de estilos). La velocidad de maquetación ha aumentado drásticamente y el archivo CSS final es mucho más ligero gracias al sistema de purga de Tailwind.

### Librería de componentes vs. Librería de utilidades
Bootstrap es una librería de **componentes con opinión**. Proporciona soluciones visuales ya decididas (botones, navbars, modales). Es excelente para prototipar rápido, pero difícil de personalizar sin "pelear" contra el framework mediante sobrescritura de estilos.

Tailwind es una **caja de herramientas atómica**. No impone un diseño. Me permite construir mi propio lenguaje visual desde el HTML. La principal ventaja aquí es la **flexibilidad absoluta**: no hay dos sitios de Tailwind que se vean iguales, mientras que con Bootstrap es fácil caer en una estética genérica.

### Justificación de extracciones
Para evitar la repetición innecesaria y mantener un código "DRY" (*Don't Repeat Yourself*), he realizado las siguientes extracciones:

*   **Clases con @apply:**
    1.  `.btn-primary`: Centraliza el diseño de los botones (colores, espaciado, transiciones). Es más mantenible cambiar un `@apply` que 50 clases en 10 botones.
    2.  `.hero-copy-panel`: Encapsula el efecto de *glassmorphism* (backdrop-filter, bordes semitransparentes). Es una clase compleja que saturaría el HTML.
    3.  `.speaker-avatar-circle`: Define el contenedor circular de las imágenes de ponentes, asegurando consistencia visual en el Grid.

*   **Componentes con posthtml-include (HTML):**
    1.  `feature-item.html`: Utilizado en la Home para las secciones de "Tradición, Tecnología y Sostenibilidad". Permite pasar datos mediante `locals`.
    2.  `note-card.html`: Un componente de tarjeta lateral para la página de noticias, reutilizable para cualquier aviso informativo.
    3.  `social-item.html`: Abstrae la lógica de los iconos de redes sociales, facilitando la adición de nuevas plataformas en el futuro.

### Análisis de la IA
Para la página de `ponentes.html` utilicé una IA generativa con un prompt estructurado (ver `PROMPTS_IA.md`).

**Análisis del código generado:**
*   **Aciertos:** La IA estructuró correctamente el sistema de cuadrícula (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) y aplicó con éxito las clases personalizadas que le indiqué en el prompt.
*   **Errores:** El error más común fue la tendencia a usar **valores arbitrarios** (ej. `bg-[#eff5fb]`) en lugar de aprovechar los alias de mi `tailwind.config.js` (`bg-surface`). También incluyó algunos márgenes redundantes que no seguían la jerarquía visual del resto del sitio.
*   **Dificultad de corrección:** Corregir el código fue significativamente más rápido que escribirlo desde cero. Solo tuve que reemplazar unos pocos valores hexadecimales por mis variables de tema. 

**Opinión personal:** Creo que las herramientas de IA son potentes catalizadores de productividad, pero peligrosas en manos inexpertas. Si no conoces bien Tailwind, podrías terminar con un proyecto lleno de "magic numbers" (colores y tamaños arbitrarios) que rompen la consistencia del sistema de diseño.

## 4. Decisiones de Diseño y Problemáticas
Durante el desarrollo, me encontré con la dificultad de recrear el *Navbar* transparente de Bootstrap solo con utilidades. Decidí usar `sticky top-0` y una transición de opacidad basada en capas de Tailwind para asegurar que el contenido fuera legible en todo el scroll. 

Otra decisión clave fue la configuración de la **paleta de colores**. En lugar de usar los nombres por defecto de Tailwind (blue-900, etc.), renombré mis colores de la PEC 2 como `primary`, `secondary` y `aqua`. Esto me permitió trabajar con un lenguaje mucho más natural y alineado con la marca del evento.

---
*Este documento ha sido redactado siguiendo los criterios de evaluación de la asignatura.*