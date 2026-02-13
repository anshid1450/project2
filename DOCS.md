# Zain Technology Redesign - Documentation

## 🚀 Overview
The new Zain Technology website is built with a modern, high-performance stack focusing on user engagement and futuristic aesthetics. It uses **Vite** for the build pipeline, **Three.js** for interactive 3D visuals, and **GSAP** for sophisticated scroll-triggered animations.

## 🛠 Tech Stack
-   **HTML5 / CSS3**: Semantic structure and custom glassmorphism design system.
-   **Three.js**: Network-themed 3D animation in the Hero section.
-   **GSAP (GreenSock)**: ScrollTrigger animations and staggered reveals.
-   **Lenis**: Smooth scrolling engine.
-   **Vite**: Fast development and optimized production builds.

## 📂 File Structure
-   `index.html`: Home page with Three.js hero.
-   `about.html`: Company mission, vision, and values.
-   `services.html`: Detailed service categories.
-   `portfolio.html`: Filterable case studies.
-   `blog.html`: Tech insights and articles.
-   `careers.html`: Job listings.
-   `contact.html`: Inquiry form and contact details.
-   `main.js`: Core logic for animations and interactivity.
-   `style.css`: Design system and component styles.

## 🎨 Design System
-   **Primary Color**: Deep Nebula Blue (#0A192F)
-   **Secondary Color**: Cyber Cyan (#64FFDA)
-   **Glassmorphism**: Used for cards and navigation to create a futuristic depth effect.
-   **Typography**: 'Outfit' for headings (modern/tech) and 'Inter' for body (highly readable).

## 🔧 Deployment & Development
1.  **Install Dependencies**: `npm install`
2.  **Run Dev Server**: `npm run dev`
3.  **Build for Production**: `npm run build`

## 💡 Integrating New Content
### Adding a Service Page
1.  Create a new HTML file (e.g., `services/elv.html`).
2.  Copy the structure from `about.html`.
3.  Update the content and ensure `main.js` and `style.css` are correctly linked.
4.  Add the link to the `services-grid` in `index.html`.

### Adding a Blog Post
1.  Open `blog.html`.
2.  Duplicate a `blog-card` article element.
3.  Update the image URL, title, date, and description.

### Updating the 3D Hero
The 3D hero logic is in `initThreeHero` within `main.js`. You can adjust the `pointsCount`, `color`, and `size` to change the density and look of the network animation.

## 📈 Performance Considerations
-   Assets are lazily loaded where possible.
-   GSAP ScrollTrigger handles animation triggers efficiently without overhead.
-   Three.js uses a low-poly point-based system to ensure high FPS even on mobile devices.
