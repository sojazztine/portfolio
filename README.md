# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Features beautiful animations, dark/light mode toggle, and interactive project showcases.

## Features

### 🎨 Design
- **Glassmorphism UI** - Modern glass-effect design with backdrop blur
- **Dark/Light Mode** - Seamless theme switching with smooth transitions
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations** - Powered by Framer Motion for fluid interactions
- **Particle Background** - Interactive particle effects in the hero section

### 🚀 Components
- **Interactive Navbar** - Floating pill-style navbar with hamburger menu for mobile
- **Hero Section** - Dynamic typing effect and animated introduction
- **About Section** - Showcasing skills and expertise
- **Projects Showcase** - Filterable project cards with detailed modal views
- **Skills Display** - Animated progress bars showing proficiency levels
- **Stats Counter** - Animated counters displaying achievements
- **Testimonials Carousel** - Client testimonials with smooth transitions
- **Contact Section** - Easy-to-use contact information and social links
- **Scroll Progress** - Visual indicator of page scroll progress
- **Floating Action Button** - Quick access to key actions

### 💡 Key Highlights
- **Project Modal System** - Click any project to view detailed information including:
  - Project images
  - Technologies used
  - Key features
  - Links to GitHub and live demos
- **Theme Toggle** - Sun/moon icon button for switching between dark and light modes
- **Scroll-Based Animations** - Particles fade out when scrolling past hero section
- **Filter Projects** - Filter projects by category (Web, Full Stack, AI/ML, Design)

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Particles.js** - Particle background effects

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The build files will be in the `dist` directory.

## Project Structure

```
portfolio/
├── src/
│   ├── components/         # Reusable components
│   │   ├── CustomCursor.jsx
│   │   ├── FloatingActionButton.jsx
│   │   ├── ParticlesBackground.jsx
│   │   ├── ProjectFilter.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── StatsCounter.jsx
│   │   ├── TestimonialCarousel.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── TypingEffect.jsx
│   ├── layouts/            # Layout components
│   │   └── navbar.jsx
│   ├── pages/              # Page components
│   │   └── home.jsx
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json
├── tailwind.config.js      # Tailwind configuration
└── vite.config.js          # Vite configuration
```

## Customization

### Update Personal Information

Edit the data in `src/pages/home.jsx`:

- **Projects** - Update the `projects` array with your own projects
- **Skills** - Modify the `skills` array with your skill set
- **Stats** - Change the `stats` array to reflect your achievements
- **Testimonials** - Update the `testimonials` array with client feedback
- **Social Links** - Replace placeholder links with your actual social media URLs

### Change Theme Colors

Modify the theme colors in:
- `src/pages/home.jsx` - Update the gradient backgrounds in the main container
- `tailwind.config.js` - Customize the Tailwind color palette

### Add New Sections

Follow the existing section structure in `src/pages/home.jsx` and use Framer Motion for animations.

## Features in Detail

### Dark/Light Mode
The theme toggle button is located in the top-right corner. It smoothly transitions all colors and backgrounds between dark and light modes.

### Project Modal
Click "View Details" on any project card to open a modal showing:
- Project image
- Detailed description
- Technologies used
- Key features
- Links to GitHub repository and live demo

### Responsive Navbar
- Desktop: Centered pill-style navigation
- Mobile: Hamburger menu with smooth slide-in animation

### Particle Effects
Particles are visible only in the hero section and automatically fade out when scrolling down for better performance and focus.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading for components
- Optimized animations with Framer Motion
- Conditional particle rendering based on scroll position
- CSS transitions with GPU acceleration

## Contributing

Feel free to fork this project and customize it for your own portfolio!

## License

MIT License - feel free to use this template for your own portfolio.

## Contact

- Portfolio: [your-portfolio-url.com]
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)
- Email: your.email@example.com

---

Built with ❤️ using React, Vite, and Tailwind CSS
