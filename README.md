# 🚀 Mounish Senisetty - Portfolio Website

A modern, sleek, and highly interactive portfolio website showcasing AI engineering expertise, full-stack development skills, and research contributions. Built as a **data-driven, zero-dependency TypeScript app** using the latest web-platform features — installable as a PWA and Vercel-ready.

## ✨ Features

### Advanced / latest web-platform features
- **⌨️ Command Palette** — `⌘K` / `Ctrl+K` opens a fuzzy-searchable palette to jump to any section, link, or action with full keyboard navigation
- **🎨 Light / Dark theme** — persisted in `localStorage`, respects `prefers-color-scheme`, no flash of incorrect theme, and animated with the **View Transitions API**
- **✨ Animated constellation background** — lightweight `<canvas>` particle network (auto-disabled under `prefers-reduced-motion`)
- **📊 Count-up KPIs** — numbers animate when scrolled into view via `IntersectionObserver`
- **🧭 Scrollspy nav + scroll-progress bar + back-to-top** — live section highlighting as you scroll
- **🖱️ 3D tilt + pointer spotlight** — project cards react to the cursor
- **🔍 Project filtering** — filter featured work by category tag
- **⌨️ Typewriter hero** — cycles through roles
- **📱 PWA** — installable with offline support via a service worker + web app manifest
- **♿ A11y & SEO** — JSON-LD structured data, semantic landmarks, skip link, `noscript` fallback, reduced-motion support

### Foundations
- **Data-driven** — all content lives in typed arrays in `portfolio.ts`; the DOM is generated from a single source of truth (no duplicated markup)
- **Modern CSS** — `color-mix()`, `@property` animated gradients, custom-property theming, fluid `clamp()` typography, glassmorphism
- **Responsive** — mobile-first, fully responsive across devices
- **Fast** — vanilla TS, minified, ~7 KB gzipped JS

## 📁 Project Structure

```
├── portfolio.ts            # Data + app: content model, render & all interactive features
├── styles.css              # Modern CSS (imported & bundled by Vite)
├── index.html              # Minimal shell: SEO meta, JSON-LD, no-FOUC theme init
├── public/
│   ├── manifest.webmanifest  # PWA manifest
│   ├── sw.js                 # Offline service worker
│   └── icon.svg              # App icon / favicon
├── package.json            # Project dependencies and scripts
├── vite.config.ts          # Vite build configuration
├── tsconfig.json           # TypeScript configuration
├── vercel.json             # Vercel deployment config
├── .gitignore              # Git ignore patterns
└── README.md               # This file
```

## 🛠️ Tech Stack

- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **CSS3** - Modern styling with animations and gradients
- **HTML5** - Semantic markup

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MounishS-hue/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The site will open at `http://localhost:3000`

## 📦 Build for Production

Build the project for deployment:

```bash
npm run build
```

Output files will be in the `dist` directory.

Preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment on Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Using GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "Add New" → "Project"
5. Select your portfolio repository
6. Click "Deploy"

Vercel will automatically:
- Install dependencies
- Build the project
- Deploy to a live URL
- Set up automatic deployments on git push

## 📝 Customization

### Update Personal Information

All content is data-driven. Edit the typed arrays at the top of `portfolio.ts`:

- **`NAME` / `ROLES`** - Name and the roles cycled by the typewriter
- **`KPIS`** - CGPA, rankings, and animated metrics
- **`SOCIALS`** - Email and social profile links (also feed the command palette)
- **`SKILLS` / `EXPERTISE`** - Skill groups and core-expertise chips
- **`PROJECTS`** - Project details and filter tags
- **`EDUCATION` / `RESEARCH` / `ACHIEVEMENTS`** - Background sections

The DOM is generated from these — there is no duplicated markup to keep in sync.

### Customize Colors

The color scheme is defined in CSS custom properties (variables):

```css
:root {
  --cyan: #06b6d4;
  --accent: #8b5cf6;
  --success: #10b981;
  --amber: #fbbf24;
}
```

Modify these colors in the `<style>` section to match your brand.

## 🎨 Design Features

- **Glassmorphism** - Frosted glass effect cards with blur
- **Gradient Text** - Eye-catching gradient headings
- **Smooth Animations** - Staggered reveal animations on load
- **Hover Effects** - Interactive card lifts and glow effects
- **Responsive Grid** - Auto-adjusting layout for all screen sizes

## ⚡ Performance Optimizations

- Minified CSS and JavaScript
- No external frameworks (vanilla JS)
- Lightweight animation library (CSS animations)
- Optimized font loading from Google Fonts
- Single-file component for faster loading

## 🔒 SEO & Meta Tags

The portfolio includes:
- Open Graph meta tags for social sharing
- Meta description for search results
- Responsive viewport configuration
- Theme color specification
- Schema markup ready

## 📱 Mobile Optimized

- Responsive design works on all devices
- Touch-friendly interactive elements
- Optimized typography for readability
- Mobile-first responsive breakpoints

## 🚢 Continuous Deployment

Once deployed on Vercel, the portfolio will automatically redeploy whenever you:
1. Push to the main branch
2. Create a pull request (preview deployment)
3. Merge a pull request

## 📞 Contact

- **Email**: senisettymounish@gmail.com
- **GitHub**: https://github.com/MounishS-hue
- **LinkedIn**: https://linkedin.com/in/mounish-senisetty
- **LeetCode**: https://leetcode.com/u/Mounish_Mou/

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Google Fonts for beautiful typography
- Vercel for hosting and deployment
- Inspiration from modern portfolio designs

## 🎯 Next Steps

To deploy your portfolio:

1. **Push to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Enhanced portfolio with new design"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Visit https://vercel.com/import
   - Connect your GitHub account
   - Select your portfolio repository
   - Click Deploy

3. **Custom Domain** (Optional):
   - Go to Vercel project settings
   - Add your custom domain
   - Update DNS records as instructed

Your portfolio will be live in seconds! 🎉

---

**Made with ❤️ by Mounish Senisetty**
