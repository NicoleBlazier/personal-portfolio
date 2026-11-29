# Personal Portfolio | Nicole Blazier
A responsive personal portfolio showcasing my professional experience in front-end engineering, UX/UI development, and accessible web applications.

## Live Demo
[View Personal Portfolio](https://nicole-blazier.netlify.app/)

## Technology Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API
- SVG
- WebP
- Netlify

## Key Features
- Responsive layouts for desktop, tablet, and mobile
- Semantic HTML and accessible navigation
- Reusable CSS design tokens
- Custom Canvas-based particle animation
- Reduced-motion preference support
- Visibility-aware animation lifecycle
- Optimized image assets
- SEO and Open Graph metadata
- Downloadable résumé
- Cross-browser compatibility

## Technical Decisions

### Native Web Technologies
The portfolio was intentionally developed without external JavaScript frameworks or UI libraries to maintain a lightweight architecture and minimize dependencies.

### Design System
CSS custom properties establish consistent colors, typography, spacing, and layout values throughout the application.

### Accessibility
The interface incorporates semantic HTML, keyboard navigation, visible focus states, skip navigation, alternative text, and reduced-motion support.

### Performance
Performance considerations include:

- WebP image compression
- Lightweight SVG icons
- Deferred JavaScript execution
- Lazy loading of secondary imagery
- Device pixel ratio limits for Canvas rendering
- Animation suspension when the document is hidden


## Project Structure

```text
portfolio/
├── assets/
│   ├── projects/
│   │   ├── grid-sight.webp
│   │   └── nicole-design-system.webp
│   ├── codepen.svg
│   ├── download.svg
│   ├── favicon.png
│   ├── favicon.svg
│   ├── github.svg
│   ├── linkedin.svg
│   └── nicole.webp
├── docs/
│   └── NicoleBlazierResume.pdf
├── .gitignore
├── README.md
├── index.html
├── styles.css
└── particles.js
```

## Local Development
No package installation or build process is required.

Start a local development server from the project root:

```bash
python3 -m http.server 8000
```

Open the application at:

http://localhost:8000

## Testing
- Responsive layout testing
- Chrome and Safari compatibility
- Keyboard navigation
- Accessibility testing
- Reduced-motion support
- Asset loading and rendering
- Résumé download functionality

## Deployment
The portfolio is designed for static hosting and is deployed through Netlify.

## Author

**Nicole Blazier**
Front-End Engineer & UX/UI Developer

