# ProPaint - Premium Painting Company Website Template

A modern, premium Next.js 14 website template for painting companies with 4 switchable color themes, GSAP animations, smooth scrolling, and a stunning multi-step contact wizard.

## 🎨 Features

### Core Features
- **4 Premium Color Themes** - Navy & Gold, Forest & Copper, Charcoal & Blush, Teal & Coral
- **Theme Switcher** - Toggle themes from the navbar
- **GSAP Animations** - Premium scroll-triggered animations throughout
- **Lenis Smooth Scrolling** - Buttery smooth scroll experience
- **Hidden Scrollbar** - Clean, modern look without native scrollbar
- **Premium Unsplash Images** - High-quality stock photography
- **Swiper Carousel** - Premium testimonials slider
- **Multi-Step Wizard Form** - Stunning contact form with progress indicator
- **Curved Underlines** - Animated SVG underlines for headings
- **Fully Responsive** - Works beautifully on all devices

### Pages
1. **Home** - Hero, Services, About preview, Gallery, Testimonials, CTA
2. **Services** - Detailed service listings with pricing
3. **Gallery** - Filterable masonry layout with lightbox
4. **About** - Company story, team, values, timeline
5. **Contact** - Multi-step wizard form with FAQs

### Components
- `Navbar` - Fixed navigation with theme switcher
- `Footer` - Comprehensive footer with animations
- `Hero` - Animated hero section with floating elements
- `Services` - Service cards with hover effects
- `About` - Company overview with stats
- `Gallery` - Filterable gallery with lightbox
- `Testimonials` - Swiper carousel with coverflow effect
- `CTA` - Call-to-action section
- `ContactWizard` - 4-step form wizard
- `CurvedUnderline` - Animated SVG underline component

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Extract the zip file
unzip painting-template.zip
cd painting-template

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
painting-template/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── services/page.tsx   # Services page
│   ├── gallery/page.tsx    # Gallery page
│   ├── about/page.tsx      # About page
│   └── contact/page.tsx    # Contact page with wizard
├── components/
│   ├── Navbar.tsx          # Navigation with theme switcher
│   ├── Footer.tsx          # Footer component
│   ├── Hero.tsx            # Hero section
│   ├── Services.tsx        # Services grid
│   ├── About.tsx           # About preview
│   ├── Gallery.tsx         # Gallery with lightbox
│   ├── Testimonials.tsx    # Swiper carousel
│   ├── CTA.tsx             # Call-to-action
│   ├── ContactWizard.tsx   # Multi-step form
│   └── CurvedUnderline.tsx # SVG underline
├── context/
│   └── ThemeContext.tsx    # Theme state management
├── hooks/
│   ├── useAnimations.ts    # GSAP animation utilities
│   └── useSmoothScroll.ts  # Lenis smooth scroll
├── utils/
│   └── themes.ts           # Theme configurations
├── tailwind.config.js      # Tailwind with CSS variables
├── package.json
└── tsconfig.json
```

## 🎨 Color Themes

### Navy & Gold (Default)
- Primary: `#1A2E4C`
- Secondary: `#C9A227`
- Best for: Established, luxury brands

### Forest & Copper
- Primary: `#2D4A3E`
- Secondary: `#B87333`
- Best for: Natural, artisan brands

### Charcoal & Blush
- Primary: `#2E2E2E`
- Secondary: `#C4A484`
- Best for: Modern, boutique brands

### Teal & Coral
- Primary: `#0D5C63`
- Secondary: `#E07A5F`
- Best for: Bold, creative brands

## 🔧 Customization

### Changing Theme Colors
Edit `/utils/themes.ts` to modify colors for any theme.

### Adding New Sections
1. Create component in `/components/`
2. Import and add to relevant page
3. Use `useTheme()` hook for theme colors
4. Use `gsap` for animations

### Modifying Animations
Edit `/hooks/useAnimations.ts` for global animation utilities or add custom GSAP animations directly in components.

## 📦 Dependencies

- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **GSAP** - Animations
- **Lenis** - Smooth scrolling
- **Swiper** - Carousel
- **Lucide React** - Icons
- **Framer Motion** - Additional animations

## 📝 Fonts

- **Headings**: Playfair Display (Google Fonts)
- **Body**: Inter (Google Fonts)

## 🖼️ Images

All images are from [Unsplash](https://unsplash.com) - free for commercial use.

## 📄 License

This template is free to use for personal and commercial projects.

---

Built with ❤️ for premium painting companies
