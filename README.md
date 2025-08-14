# Shinjan Verma Portfolio - React Version

A futuristic, cyberpunk-themed personal portfolio website rebuilt in React with the exact same design, animations, and functionality as the original HTML/CSS/JS version.

## 🚀 Features

### Visual Design
- **Cyberpunk Theme**: Dark background with neon purple, blue, pink, and cyan accents
- **Futuristic HUD**: Animated scanlines, drifting grid patterns, and glowing corner accents
- **Neon Effects**: Glowing text, buttons, and interactive elements with subtle flicker animations
- **Responsive Layout**: Optimized for mobile, tablet, and desktop devices

### Interactive Elements
- **Animated Hero**: Rotating radar background, drifting HUD icons, and particle canvas
- **Skill Cards**: Interactive progress bars with hover effects and edge flicker
- **Project Showcase**: Holographic scan animations and microchip-style icons
- **Timeline**: Pulsing neon lines with glitch-in animations on scroll
- **Contact Form**: Typing effect heading and glowing input fields

### Audio Features
- **Background Music**: Loops from 13 seconds with volume fade-in
- **Floating Audio Control**: Fixed position toggle button for music control
- **Autoplay Handling**: Follows browser autoplay policies with user interaction

### Performance Optimizations
- **Mobile-First**: Reduced particle density and simplified animations on small screens
- **Canvas Optimization**: Frame rate reduction and simplified rendering for mobile
- **Responsive Design**: Single-column layout on mobile with touch-friendly controls
- **Accessibility**: Reduced motion support and proper ARIA labels

## 🛠️ Technical Stack

- **React 18**: Functional components with hooks
- **CSS3**: Custom properties, animations, and responsive design
- **Canvas API**: Particle animations and background effects
- **Web Audio API**: Background music management
- **Intersection Observer**: Scroll-triggered animations
- **CSS Grid & Flexbox**: Modern layout techniques

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js              # Navigation and audio controls
│   ├── Hero.js                # Hero section with canvas animation
│   ├── About.js               # About me section
│   ├── Skills.js              # Skills and tools with progress bars
│   ├── Projects.js            # Project showcase
│   ├── Experience.js          # Timeline for education/work
│   ├── Certifications.js      # Certification cards
│   ├── Contact.js             # Contact form and social links
│   ├── Footer.js              # Footer section
│   ├── BackgroundMusic.js     # Background music management
│   └── *.css                  # Component-specific styles
├── hooks/
│   └── useIntersectionObserver.js  # Custom hook for scroll animations
├── App.js                     # Main app component
├── App.css                    # App-specific styles
├── index.js                   # React entry point
└── index.css                  # Global styles and CSS variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shinjan-verma-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add background music**
   - Place `bg-music.mp3` in the `public/` folder
   - The music will start from 13 seconds and loop infinitely

4. **Start development server**
   ```bash
   npm start
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🎵 Audio Setup

### Background Music
- File: `public/bg-music.mp3`
- Starts from 13 seconds into the track
- Loops infinitely without gaps
- Volume: 0.3 (30%)
- Autoplay with muted start, fades in after 2 seconds

### Audio Controls
- **Floating Music Toggle** (♪): Fixed position button in top-right corner
- Shows active state with glowing indicators
- Handles browser autoplay restrictions gracefully

## 📱 Responsive Breakpoints

- **Mobile**: < 768px - Single column, simplified animations
- **Tablet**: 768px - 900px - Adaptive grids
- **Desktop**: > 900px - Full multi-column layout

## 🌐 Browser Support

- **Chrome**: Full support with Web Audio API
- **Firefox**: Full support with Web Audio API
- **Edge**: Full support with Web Audio API
- **Safari**: Limited Web Audio API support
- **Mobile Browsers**: Optimized performance with reduced animations

## 📱 Mobile Performance

- **Particle Count**: Reduced from 120 to 40 on mobile
- **Frame Rate**: 30fps instead of 60fps on small screens
- **Animations**: Simplified radar and HUD elements
- **Touch Targets**: Minimum 44px height for all interactive elements
- **Memory Usage**: Optimized canvas rendering and reduced shadow effects

## 🚀 Deployment

### Vercel (Recommended)
1. **Connect your GitHub repository to Vercel**
2. **Set build command**: `npm run build`
3. **Set output directory**: `build`
4. **Deploy automatically on push to main branch**

### Other Platforms
- **Netlify**: Use `npm run build` and set `build` as publish directory
- **GitHub Pages**: Use `npm run build` and deploy from `build` folder
- **AWS S3**: Build and upload `build` folder contents

## 🎨 Customization

### Colors
Edit CSS custom properties in `src/index.css`:
```css
:root {
  --neon-pink: #ff2bd1;
  --neon-cyan: #29ffc6;
  --neon-blue: #34a1ff;
  --neon-purple: #b039ff;
}
```

### Animations
Adjust timing in component CSS files:
```css
@keyframes radarSpin { 
  0% { transform: translate(-50%, -50%) rotate(0deg); } 
  100% { transform: translate(-50%, -50%) rotate(360deg); } 
}
```

### Performance
Modify mobile breakpoints in CSS:
```css
@media (max-width: 767px) {
  /* Mobile optimizations */
}
```

## 🔧 Troubleshooting

### Audio Issues
- **No Background Music**: Check if `bg-music.mp3` exists in `public/` folder
- **Autoplay Blocked**: Click anywhere on the page to enable audio
- **Volume Too Low**: Adjust volume in browser or modify JavaScript volume values

### Performance Issues
- **Slow on Mobile**: Ensure device has sufficient RAM and processing power
- **Canvas Lag**: Reduce particle count in Hero component for lower-end devices
- **Animation Stuttering**: Check if device supports hardware acceleration

### Build Issues
- **CSS Modules**: All styling uses regular CSS files, not CSS modules
- **Import Errors**: Ensure all component files are in the correct `src/components/` folder
- **Missing Dependencies**: Run `npm install` to install all required packages

## 📄 License

This portfolio is created for personal use. Feel free to modify and adapt for your own projects.

## 👨‍💻 Author

**Shinjan Verma**
- Frontend Developer
- React JS Enthusiast
- Integrated M.Tech in CSE (AI & ML) from VIT Bhopal

---

*Built with React, HTML, CSS & JavaScript • Cyberpunk HUD Interface*
