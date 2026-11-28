# FITFORGE — Landing Page Comercial

Landing page moderna y responsiva desarrollada para **FITFORGE**, un gimnasio ubicado en **Esquina, Corrientes, Argentina**. El proyecto está diseñado con una estética industrial oscura y acentos en amarillo vibrante para presentar la identidad del gimnasio, centralizar su información operativa (horarios, tarifas, reglamento y ubicación) y facilitar el contacto directo con potenciales alumnos a través de WhatsApp.

🔗 **Demo en vivo:** [fitforgeprueba.netlify.app](https://fitforgeprueba.netlify.app/)

---

## Características principales

- **Identidad visual industrial:** Paleta oscura (`#0A0A0A` / carbón) combinada con amarillo de alto contraste y tipografías **Anton** y **Montserrat**.
- **Conversión directa a WhatsApp:** Botón flotante y accesos directos desde las tarjetas de planes/membresías con mensajes preconfigurados.
- **Información operativa clara:**
  - Modalidades de entrenamiento (musculación libre y guiado con Coach).
  - Grilla completa de horarios semanales (lunes a domingo).
  - Planes y valores actualizados (Pase Diario, Semanal y Mensual).
  - Reglamento interno del gimnasio.
- **Contenido multimedia optimizado:** Integración de videos verticales (`9:16`) con tour por las instalaciones y experiencia de la comunidad.
- **Ubicación y redes:** Dirección exacta en Esquina (*Sargento Cabral y Los Aromos*) y enlaces directos a Instagram y Google Maps.
- **SEO técnico y rendimiento:** Etiquetas semánticas, metadatos Open Graph, datos estructurados (`Schema.org` `ExerciseGym`), `robots.txt` y `sitemap.xml`, alcanzando puntajes superiores a 90/100 en todas las métricas de Google Lighthouse.

---

## Tecnologías utilizadas

- **Framework:** [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Animaciones:** [Framer Motion](https://www.framer.com/motion/)
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Despliegue:** [Netlify](https://www.netlify.com/)

---

## Estructura del proyecto

```text
├── public/
│   ├── robots.txt          # Directivas para rastreadores web
│   ├── sitemap.xml         # Mapa del sitio para indexación
│   └── ...                 # Recursos estáticos, imágenes (.avif/.webp) y videos
├── src/
│   ├── components/
│   │   ├── Experience.tsx  # Sección de videos (tour del gym y vlog)
│   │   ├── Footer.tsx      # Pie de página con ubicación, redes y créditos
│   │   ├── Hero.tsx        # Portada principal con llamado a la acción
│   │   ├── Icon.tsx        # Wrapper de íconos
│   │   ├── Location.tsx    # Mapa y dirección en Esquina, Corrientes
│   │   ├── Modalities.tsx  # Modalidades de entrenamiento
│   │   ├── Navbar.tsx      # Navegación superior responsiva
│   │   ├── PreviewBadge.tsx# Etiqueta de vista previa para demostración comercial
│   │   ├── Pricing.tsx     # Planes y tarifas con contacto a WhatsApp
│   │   ├── Rules.tsx       # Normas y convivencia del gimnasio
│   │   └── Schedule.tsx    # Horarios de apertura de lunes a domingo
│   ├── App.tsx             # Composición principal de la landing page
│   ├── index.css           # Variables de tema, fuentes y estilos globales
│   └── main.tsx            # Punto de entrada de la aplicación
├── index.html              # Documento base con meta tags SEO y Schema.org
├── package.json
└── vite.config.ts
