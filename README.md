# Adam Vasik — Interactive 3D Developer Studio

An interactive 3D developer portfolio built with React, Three.js, React Three Fiber, and TypeScript. Explore a real-time WebGL studio featuring an animated 3D avatar, a morphing Holographic Forge, dynamic lighting moods, interactive workstation hotspots, and a responsive glassmorphic HUD.

## Highlights

- **3D Avatar & Workstation (`Avatar.glb`)**: Seated animated developer character with upper-body typing channels, gaze tracking, and interactive desk hotspots (including an espresso boost).
- **Holographic Forge**: Morphing 3D project visualizer and stack-tier hologram synchronized with live desk screen telemetry.
- **Dynamic Lighting Moods**: Switch seamlessly between **Cyber Twilight**, **Deep Focus**, and **Warm Dawn** presets with selective HDR bloom and procedural studio reflections.
- **Procedural Web Audio Synth**: Optional synthesized UI chimes and click feedback with zero external audio assets.
- **Keyboard Shortcuts & Free Orbit**:
  - `1`–`5`: Navigate between **Studio**, **About**, **Works**, **Stack**, and **Contact**
  - `O`: Toggle free 3D camera orbit
  - `H`: Cycle the active Holographic Forge project
  - `Esc`: Close the active project case study modal
- **Responsive HUD**: Collapsible editorial panels and touch-friendly controls across desktop and mobile viewports.

## Tech Stack

- **Core**: React 18, TypeScript, Vite 6
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **UI & Motion**: Framer Motion, Lucide React, custom glassmorphic CSS

## Quick Start

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Free Deployment with GitHub Pages

This repository includes a preconfigured GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that builds and publishes the app to GitHub Pages for free.

1. Create a **public** repository on GitHub and push the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run via **Actions → Deploy to GitHub Pages → Run workflow**) will automatically build `dist/` with the correct base path and publish your site.

The build uses `actions/configure-pages` (`VITE_BASE_PATH`) alongside relative asset fallback (`./`), so it works out of the box on both project URLs (`https://<your-username>.github.io/<your-repo>/`) and custom domains.

## License

Licensed under the [MIT License](LICENSE).
