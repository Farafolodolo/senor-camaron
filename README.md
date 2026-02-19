# 🦐 Señor Camarón - Landing Page

Landing Page moderna y responsive para la marisquería más famosa de Chihuahua, México.

## 🎨 Stack Tecnológico

- **Framework**: React 18 con Vite
- **Estilos**: TailwindCSS 3.4
- **Componentes UI**: DaisyUI 4.7
- **Iconos**: Lucide React
- **Tipografía**: Poppins (display) + Inter (body)

## 🎨 Paleta de Colores

La identidad visual está basada en colores tropicales y marítimos:

- **Brand Yellow** (`#FFC107`): Color principal, amarillo intenso tipo sol
- **Brand Blue** (`#003366`): Azul marino profundo para textos y contrastes
- **Brand Cyan** (`#00BFFF`): Azul celeste brillante para detalles del mar
- **Brand Red** (`#FF4500`): Naranja rojizo crustáceo para acentos

## 🏗️ Estructura del Proyecto

```
senor_camaron/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación sticky
│   │   ├── Hero.jsx            # Sección hero principal
│   │   ├── MenuSection.jsx     # Showcase del menú
│   │   ├── BranchLocator.jsx   # ⭐ Selector interactivo de sucursales
│   │   └── Footer.jsx          # Footer con información de contacto
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx               # Entry point
│   └── index.css              # Estilos globales de Tailwind
├── index.html
├── tailwind.config.js         # Configuración con colores personalizados
├── vite.config.js
└── package.json
```

## ✨ Características Principales

### 1. **Navbar Sticky**
- Logo interactivo con tipografía divertida
- Navegación smooth scroll a secciones
- Menú hamburguesa responsive para móviles
- Botón CTA "Pedir Ahora" con estilos de DaisyUI

### 2. **Hero Section**
- Diseño vibrante con gradiente Brand Yellow → Brand Cyan
- Call-to-actions prominentes
- Características destacadas (Calidad, Velocidad, Frescura)
- Placeholder para imagen principal
- Badge de "15 años de tradición"

### 3. **MenuSection**
- 4 categorías principales:
  - Ceviches
  - Especialidades
  - Cócteles
  - Tostadas
- Cards interactivas con hover effects
- Banner CTA con botones de acción

### 4. **BranchLocator** ⭐ (Componente Crítico)
Selector interactivo de sucursales con:

- **Tabs (Desktop)** / **Dropdown (Mobile)** para selección
- **6 Sucursales hardcodeadas**:
  1. 20 de Noviembre - 614 412 0404
  2. San Felipe - 614 426 6946
  3. Saucito - 614 425 5902
  4. Tecnológico - 614 389 12 70
  5. Pacheco - 614 346 0370
  6. Cantera - 614 415 8435

- **Información dinámica por sucursal**:
  - Teléfono (con link `tel:`)
  - Dirección
  - Horario: Lunes a Domingo 11:00 AM - 9:00 PM
  - Botones CTA (Llamar / Cómo Llegar)

- **Mapa de Google Maps**:
  - Iframe preparado con placeholder
  - **ACCIÓN REQUERIDA**: Reemplazar el atributo `src` de cada iframe con las URLs reales de Google Maps embeds
  - Overlay instructivo visible hasta reemplazar URLs

- **Vista rápida de todas las sucursales**:
  - Grid responsive con cards clickeables
  - Auto-scroll al seleccionar una sucursal

### 5. **Footer**
- Sección de marca con redes sociales
- Enlaces rápidos
- Información de contacto
- Horarios generales
- Copyright dinámico

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 18+ y npm

### Instalación

```bash
# 1. Clonar el repositorio (si aplica)
cd senor_camaron

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:5173/`

### Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Preview de Producción

```bash
npm run preview
```

## 📝 Personalización Pendiente

### 1. Mapas de Google Maps

Para cada sucursal en [BranchLocator.jsx](src/components/BranchLocator.jsx):

1. Ve a [Google Maps](https://www.google.com/maps)
2. Busca la dirección exacta de la sucursal
3. Haz clic en "Compartir" → "Insertar un mapa"
4. Copia la URL del atributo `src` del iframe
5. Reemplaza el `mapPlaceholder` en el array `branches`:

```javascript
{
  id: 1,
  name: '20 de Noviembre',
  phone: '614 412 0404',
  mapPlaceholder: 'TU_URL_DE_GOOGLE_MAPS_AQUÍ', // ← Cambiar esto
  address: 'Av. 20 de Noviembre, Chihuahua'
}
```

### 2. Imágenes Reales

Reemplazar placeholders en:

- **Hero Section** ([Hero.jsx](src/components/Hero.jsx)): Línea ~60 - Agregar imagen de platillos
- **MenuSection** ([MenuSection.jsx](src/components/MenuSection.jsx)): Opcional - Agregar fotos de platos

### 3. Menú Completo

Expandir [MenuSection.jsx](src/components/MenuSection.jsx) con el menú completo o vincular a un PDF/página externa.

### 4. Redes Sociales

Actualizar enlaces en [Footer.jsx](src/components/Footer.jsx):

```javascript
<a href="https://facebook.com/TUPAGINA" target="_blank" ...>
<a href="https://instagram.com/TUPAGINA" target="_blank" ...>
```

## 🎯 Deploy

### Opción 1: Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Opción 2: Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Opción 3: GitHub Pages

1. Instalar `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Agregar scripts en `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Configurar `base` en `vite.config.js`:
```javascript
export default defineConfig({
  base: '/nombre-del-repo/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

## 📱 Responsive Design

El diseño sigue el principio **Mobile First** con breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Todos los componentes son completamente responsive.

## 🎨 Tema DaisyUI Personalizado

Configurado en [tailwind.config.js](tailwind.config.js):

```javascript
daisyui: {
  themes: [{
    senorcamaron: {
      "primary": "#FFC107",    // Brand Yellow
      "secondary": "#00BFFF",  // Brand Cyan
      "accent": "#FF4500",     // Brand Red
      "neutral": "#003366",    // Brand Blue
      ...
    }
  }]
}
```

## 🐛 Troubleshooting

### Error: Module not found
```bash
npm install
```

### Puerto 5173 en uso
```bash
npm run dev -- --port 3000
```

### Build falla
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📄 Licencia

© 2026 Señor Camarón. Todos los derechos reservados.

---

**Desarrollado con ❤️ y 🦐**
