# Personal Portfolio Website

A clean, modern, and professional personal portfolio website built with **React** and **Vite**.

## 🎨 Features

- **Modern Design**: White and blue minimal theme with smooth animations
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Component-Based Architecture**: Modular React components for easy customization
- **Clean CSS**: Well-organized CSS files with consistent styling
- **Fast Performance**: Built with Vite for optimal build speed and production performance
- **TypeScript Support**: Full TypeScript support for type-safe development

## 📁 Project Structure

```
src/
├── components/          # React components for each section
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── styles/             # CSS files for each component
│   ├── Navbar.css
│   ├── Hero.css
│   ├── About.css
│   ├── Skills.css
│   ├── Experience.css
│   ├── Projects.css
│   ├── Education.css
│   ├── Certifications.css
│   ├── Contact.css
│   └── Footer.css
├── App.tsx            # Main application component
├── App.css            # App-level styles
├── index.css          # Global styles and CSS variables
└── main.tsx           # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Dependencies are already installed. If needed, reinstall:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The website will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## 🎯 Available Sections

### 1. **Navbar**
- Sticky navigation bar with smooth scrolling links
- Logo/branding area
- Links to all portfolio sections

### 2. **Hero**
- Large hero section with headline and call-to-action button
- Welcoming introduction area
- Gradient background for visual appeal

### 3. **About**
- Personal introduction section
- Statistics cards (projects, experience, clients)
- Brief bio area

### 4. **Skills**
- Categorized skill listing (Frontend, Backend, Tools)
- Grid-based skill categories
- Clean, organized presentation

### 5. **Experience**
- Professional work experience timeline
- Job titles, companies, and date ranges
- Job descriptions and key responsibilities

### 6. **Projects**
- Portfolio project showcase
- Project cards with images, descriptions, and tags
- Links to project demos and source code

### 7. **Education**
- Educational background
- Degrees, institutions, and graduation dates
- Field of study and achievements

### 8. **Certifications**
- Professional certifications and credentials
- Issue dates and verification links
- Certification descriptions

### 9. **Contact**
- Contact information (email, phone, location)
- Contact form for inquiries
- Social media links
- Two-column layout on desktop

### 10. **Footer**
- Site navigation links
- Company/personal information
- Social media links
- Copyright information

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#0066cc` - Main brand color
- **Light Blue**: `#f0f7ff` - Background sections
- **White**: `#ffffff` - Content background
- **Dark Gray**: `#333333` - Primary text
- **Gray**: `#666666` - Secondary text
- **Footer Dark**: `#1a1a1a` - Footer background

### Typography
- **Headings**: Bold weight (700), sans-serif
- **Body Text**: Regular weight (400), sans-serif
- **Font Family**: System font stack for optimal performance

### Spacing System
Consistent spacing scale used throughout:
- `--spacing-xs`: 4px
- `--spacing-sm`: 8px
- `--spacing-md`: 16px
- `--spacing-lg`: 20px
- `--spacing-xl`: 40px
- `--spacing-2xl`: 60px
- `--spacing-3xl`: 80px

### Responsive Breakpoints
- **Desktop**: Full width
- **Tablet**: 768px and below
- **Mobile**: 480px and below

## 🛠️ Customization Guide

### Updating Content

1. **Navbar**: Edit `src/components/Navbar.tsx` to update navigation links
2. **Hero**: Modify `src/components/Hero.tsx` for headline and CTA button
3. **About**: Update `src/components/About.tsx` with your bio and stats
4. **Skills**: Add/remove skills in `src/components/Skills.tsx`
5. **Experience**: Update jobs in `src/components/Experience.tsx`
6. **Projects**: Add projects in `src/components/Projects.tsx`
7. **Education**: Update education details in `src/components/Education.tsx`
8. **Certifications**: Add certifications in `src/components/Certifications.tsx`
9. **Contact**: Update contact info in `src/components/Contact.tsx`
10. **Footer**: Customize footer in `src/components/Footer.tsx`

### Styling

- Each component has a corresponding CSS file in `src/styles/`
- Global styles are in `src/index.css` with CSS variables
- Colors and spacing use CSS custom properties for easy theming
- Hover effects and transitions are minimal and smooth

### Adding New Sections

1. Create a new component file in `src/components/NewSection.tsx`
2. Create corresponding CSS file in `src/styles/NewSection.css`
3. Import the component in `src/App.tsx`
4. Add the component to the JSX in App component

## 📱 Responsive Design

The portfolio is fully responsive with:
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons and links
- Optimized typography for different screen sizes
- Hamburger menu ready (can be added to Navbar)

## ⚡ Performance

- Built with Vite for fast development and production builds
- Minimal CSS and JavaScript
- Optimized asset loading
- Production build includes gzip compression support

## 🔧 Available npm Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 📝 Notes

- This template provides the layout and structure only
- Content is currently placeholders - replace with your actual information
- No external content APIs are included (you can add them as needed)
- Form submission in Contact section needs backend integration
- Consider adding a contact form service (e.g., Formspree, Netlify Forms)

## 🚀 Deployment

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to Vercel
1. Import your GitHub repository
2. Framework: React
3. Build command: `npm run build`
4. Output directory: `dist`

### Deploy to GitHub Pages
1. Update `vite.config.ts` with your repository name
2. Run `npm run build`
3. Push `dist` folder to GitHub Pages branch

## 💡 Tips for Best Results

1. **Keep it updated**: Regularly update your portfolio with new projects and experiences
2. **Optimize images**: Use compressed images for faster loading
3. **Mobile testing**: Test on actual mobile devices
4. **SEO**: Add meta tags and descriptions for better search engine visibility
5. **Analytics**: Consider adding Google Analytics or similar
6. **Accessibility**: Ensure proper alt text for images and semantic HTML

---

Happy building! 🎉
