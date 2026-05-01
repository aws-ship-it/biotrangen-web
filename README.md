# Biotrangen - Sitio Web de Renting Vehicular

Sitio web moderno para Biotrangen S.A., empresa de renting vehicular corporativo y personal en Argentina.

## 🚀 Stack Técnico

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilos responsive
- **GSAP** - Animaciones avanzadas (fase 2)
- **Framer Motion** - Animaciones UI
- **Swiper.js** - Carruseles responsivos

## 📁 Estructura del Proyecto

```
biotrangen-web/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # Homepage
│   │   ├── vehiculos/    # Páginas de vehículos
│   │   ├── planes/       # Página de planes
│   │   ├── blog/         # Página del blog
│   │   ├── contacto/     # Formulario de contacto
│   │   └── layout.tsx    # Layout global
│   ├── components/       # Componentes React
│   │   ├── hero/         # Componentes del hero
│   │   ├── fleet/        # Componentes de flota
│   │   ├── sections/     # Secciones del sitio
│   │   └── ui/           # Componentes UI generales
│   ├── lib/              # Utilidades y datos
│   └── styles/           # Estilos globales
├── public/               # Assets estáticos
└── package.json          # Dependencias
```

## 🛠️ Instalación y Setup

### Prerrequisitos
- Node.js 18+ (instala desde https://nodejs.org/)
- npm o yarn

### Pasos

1. **Instala las dependencias:**
```bash
cd "6. Digital IA/biotrangen-web"
npm install
```

2. **Ejecuta el servidor de desarrollo:**
```bash
npm run dev
```

3. **Abre en tu navegador:**
```
http://localhost:3000
```

## 📄 Páginas

| URL | Descripción |
|-----|-------------|
| `/` | Homepage con hero, catálogo, planes y CTA |
| `/vehiculos` | Catálogo completo de vehículos con filtros |
| `/vehiculos/[id]` | Detalle de vehículo con visor y selector de plan |
| `/planes` | Comparador de planes de renting |
| `/contacto` | Formulario de cotización |
| `/blog` | Blog con artículos sobre renting |

## 🎨 Paleta de Colores

- **Primario**: `#1B2B4B` - Azul profundo (confianza)
- **Acento**: `#E8A020` - Ámbar dorado (premium)
- **CTA**: `#FF5C35` - Naranja (acción)
- **Fondo**: `#F8F9FB` - Blanco cálido
- **Texto**: `#1A1A2E` - Gris oscuro

## 📱 Características Implementadas (Fase 1)

✅ Homepage completa con 5 secciones principales  
✅ Navbar sticky responsivo  
✅ Catálogo de vehículos con filtros por categoría  
✅ Página de detalle de vehículos  
✅ Selector de plazo interactivo  
✅ Formulario de contacto  
✅ Página de planes  
✅ Blog con estructura  
✅ Footer con info corporativa  

## 🎬 Próximas Fases

### Fase 2 - Animaciones
- [ ] Animaciones GSAP en hero section (slides, text reveal)
- [ ] Scroll triggers para entrada de elementos
- [ ] Transiciones suaves entre secciones

### Fase 3 - Backend
- [ ] API de cotizaciones
- [ ] Integración con CMS (Payload o Sanity)
- [ ] Base de datos para vehiculos y planes

### Fase 4 - 360/3D + Blog
- [ ] Visor 360° con photo-sphere-viewer
- [ ] Visor 3D con Three.js
- [ ] Blog completo con contenido dinámico
- [ ] SEO (meta tags, sitemap, Open Graph)

## 🔄 Datos Mock

El archivo `src/lib/fleet-data.ts` contiene datos mock de vehículos para el desarrollo. En producción, estos datos vendrían de:
- El archivo `biotrangen_flota.json` (datos reales de la empresa)
- Una API/CMS
- Una base de datos

## 🚀 Deployment

El sitio está listo para deployarse en **Vercel**:

```bash
# En el futuro (después de configurar Vercel)
npm run build
npm run start
```

O simplemente conecta tu repo a Vercel y auto-deploya.

## 📞 Contacto del Cliente

**Biotrangen S.A.**
- CUIT: 30-71216370-0
- Ubicación: Calle 52 Nº 1096, Colón, Bs. As.
- Representante: Mario Bernardo Aguer (Presidente)

## 📝 Notas

- Todos los datos de vehículos son placeholders/mock
- Las imágenes aún no están integradas (usar placeholders en desarrollo)
- El formulario de contacto está funcional pero sin backend
- Las animaciones GSAP se agregarán en Fase 2
- Los visores 360/3D son placeholders

## 🆘 Troubleshooting

**Node.js no encontrado:**
- Instala desde https://nodejs.org/ y reinicia tu terminal

**Puerto 3000 en uso:**
```bash
npm run dev -- -p 3001
```

**Errores de tipado TypeScript:**
```bash
npm run lint
```
