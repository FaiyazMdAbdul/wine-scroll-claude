# Premium Wine Bottle Scroll Experience

A fully immersive, scroll-based website featuring a 3D wine bottle with PBR materials, smooth animations, and rich premium content. Built with Three.js, React Three Fiber, and GSAP.

![Wine Scroll Experience](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## Features

- **3D Wine Bottle Rendering** - High-quality PBR materials with realistic glass, cork, and label
- **Scroll-Reactive Animations** - Bottle rotates, scales, and moves based on scroll position
- **Smooth Scrolling** - Buttery-smooth Lenis integration for premium feel
- **6 Immersive Sections** - Hero, Heritage, Craftsmanship, Tasting Notes, Awards, and CTA
- **Glass Morphism UI** - Modern backdrop-blur text cards with excellent readability
- **Premium Lighting** - 4-point lighting system with HDRI environment mapping
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Performance Optimized** - Efficient rendering with React Three Fiber

## Tech Stack

- **React 18** - UI framework
- **Vite** - Lightning-fast build tool
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Lenis** - Smooth scroll library
- **GSAP** - Animation library (ready for advanced timelines)

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wine-scroll-claude
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5174
```

### Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
wine-scroll-claude/
├── public/
│   └── wine_bottle.glb          # 3D wine bottle model
├── src/
│   ├── components/
│   │   ├── Scene.jsx            # Three.js scene setup with lighting
│   │   ├── WineBottle.jsx       # 3D bottle with PBR materials & animations
│   │   └── ScrollContent.jsx    # HTML content sections
│   ├── styles/
│   │   └── global.css           # Premium styling with glass morphism
│   ├── App.jsx                  # Main app with Lenis smooth scroll
│   └── main.jsx                 # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Scroll Sections

### 1. Hero (0-16% scroll)
- Brand introduction with elegant typography
- Bottle subtle rotation and scale up

### 2. Heritage (16-33% scroll)
- Vineyard story and legacy
- Bottle rotates 180° to show back label

### 3. Craftsmanship (33-50% scroll)
- Aging process and technical details
- Bottle tilts with zoom effect
- Stats grid with vintage information

### 4. Tasting Notes (50-66% scroll)
- Flavor profile and characteristics
- Elegant bottle positioning with center focus

### 5. Awards & Recognition (66-83% scroll)
- Accolades and ratings
- Spotlight rotation effect
- Medal stats showcase

### 6. Call to Action (83-100% scroll)
- Shop/explore button
- Return to center position

## Customization

### Changing Wine Bottle Model

Replace `public/wine_bottle.glb` with your own GLB/GLTF model. Adjust material properties in [WineBottle.jsx](src/components/WineBottle.jsx):

```javascript
// Glass material settings
child.material = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color(0x1a3a1a),
  metalness: 0.1,
  roughness: 0.05,
  transmission: 0.9,
  // ... customize properties
});
```

### Adjusting Scroll Animations

Modify scroll-based animations in [WineBottle.jsx](src/components/WineBottle.jsx) within the `useFrame` hook:

```javascript
// Example: Hero section animation
if (progress < 0.16) {
  bottleRef.current.rotation.y = Math.PI * 0.1 * sectionProgress;
  bottleRef.current.scale.setScalar(0.7 + sectionProgress * 0.15);
}
```

### Styling

Update colors, fonts, and styles in [global.css](src/styles/global.css):

```css
:root {
  --gold: #D4AF37;
  --dark: #0a0a0a;
  --dark-gray: #1a1a1a;
}
```

### Content

Edit section content in [ScrollContent.jsx](src/components/ScrollContent.jsx).

## Performance Tips

- The 3D model is preloaded for instant rendering
- Shadows and anti-aliasing are optimized for 60fps
- Lenis smooth scroll is configured for performance
- Device pixel ratio is capped at 2 for retina displays

## Future Enhancements

- [ ] Post-processing effects (bloom, depth of field)
- [ ] Particle system for premium ambiance
- [ ] Sound effects on scroll milestones
- [ ] Advanced GSAP timeline animations
- [ ] Custom cursor with wine glass icon
- [ ] Liquid simulation inside bottle
- [ ] Mobile-specific optimizations

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

WebGL 2.0 required for best experience.

## License

MIT License - feel free to use for your projects!

## Credits

- Fonts: Playfair Display, Montserrat (Google Fonts)
- 3D Rendering: Three.js
- Smooth Scroll: Lenis
- Build Tool: Vite

---

Built with ❤️ and premium attention to detail.
