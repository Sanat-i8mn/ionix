# IONIX - AI Business Solutions Landing Page

A premium, production-ready landing page for an AI consultancy built with React, TypeScript, Tailwind CSS, and modern animation libraries.

## 🚀 Features

- **Mobile-First Responsive Design** - Optimized for all devices (phone, tablet, laptop, desktop)
- **Premium UI/UX** - Soft lavender and peach color palette with glass morphism effects
- **Advanced Animations** - Framer Motion, AOS scroll animations, and custom CSS animations
- **SEO Optimized** - Complete meta tags, structured data, and semantic HTML
- **Accessibility** - WCAG compliant with proper contrast ratios and keyboard navigation
- **Performance** - Optimized assets and animations with reduced-motion support

## 🎨 Design System

The project uses a comprehensive design system defined in `src/index.css` and `tailwind.config.ts`:

- **Colors**: Soft lavender (#9B84D8), peach (#FFD8C2), soft navy (#24324A), muted gold (#E4C07A)
- **Typography**: Inter (primary), Playfair Display (headlines)
- **Components**: Glass cards, gradient buttons, animated sections
- **Animations**: Fade-in, scale, hover effects with spring physics

See `STYLE_GUIDE.md` for complete design documentation.

## 📋 Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Navigation with mobile menu
│   ├── Hero.tsx             # Hero section with animated background
│   ├── PainPoints.tsx       # Problem statement cards
│   ├── Benefits.tsx         # Benefit cards with icons
│   ├── Impact.tsx           # Metrics and KPIs
│   ├── Services.tsx         # Service offerings
│   ├── WhyIONIX.tsx         # Differentiators
│   ├── Process.tsx          # 6-step process timeline
│   ├── SocialProof.tsx      # Testimonials and trust logos
│   ├── CTA.tsx              # Contact form modal
│   └── Footer.tsx           # Footer with links
├── pages/
│   └── Index.tsx            # Main landing page
├── assets/
│   └── hero-bg.jpg          # Generated hero background
└── index.css                # Design system & global styles
```

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Advanced animations
- **AOS** - Scroll animations
- **Three.js** - 3D backgrounds (lightweight)
- **Shadcn/ui** - UI components
- **Lucide React** - Icons

## 🏃‍♂️ How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/6fe313de-0c61-403f-83e6-14c38f3d5b92) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/6fe313de-0c61-403f-83e6-14c38f3d5b92) and click on Share -> Publish.

## 📱 Sections Included

1. **Hero** - Attention-grabbing headline with CTAs and animated background
2. **Pain Points** - 7 key problems businesses face
3. **Benefits** - 6 value propositions with toggle cards
4. **Impact** - 4 key metrics with animated counters
5. **Services** - 7 service offerings with descriptions
6. **Why IONIX** - 6 differentiators
7. **Process** - 6-step timeline (horizontal on desktop, accordion on mobile)
8. **Social Proof** - Testimonials and trust indicators
9. **CTA** - Contact form with validation
10. **Footer** - Links, contact info, social media

## 🔧 Customization

### Change Colors
Edit `src/index.css` and update the CSS variables:
```css
:root {
  --primary: 256 51% 68%;  /* Your primary color in HSL */
  --accent: 41 65% 68%;    /* Your accent color in HSL */
  /* etc... */
}
```

### Update Content
All copy is preserved exactly as specified. To modify:
- Header: `src/components/Header.tsx`
- Hero text: `src/components/Hero.tsx`
- Section content: Edit respective component files

### Add/Remove Sections
Edit `src/pages/Index.tsx` to reorder or remove sections.

## 🌐 SEO Configuration

The site includes:
- **Meta Title**: "AI Business Solutions | IONIX – AI That Grows Your Business"
- **Meta Description**: Optimized for search engines
- **Meta Keywords**: Comprehensive keyword list
- **Structured Data**: JSON-LD Organization schema
- **Open Graph**: Social media sharing optimization
- **Canonical URLs**: Prevent duplicate content

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast >= 4.5:1
- Focus states on all interactive elements
- Reduced motion support via `prefers-reduced-motion`

## 📊 Performance

- Lazy-loaded images
- Optimized animations (GPU-accelerated)
- Compressed assets
- Mobile-optimized Three.js scenes
- Responsive images with proper sizing

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is built with Lovable. All rights reserved.

## 🤝 Support

For questions or support, contact:
- **Email**: hello@ionix.ai
- **Phone**: +1 (555) 000-0000

## 🎨 Design Assets

See `STYLE_GUIDE.md` for:
- Complete color palette
- Typography specifications
- Component examples
- Animation guidelines
- Spacing and layout rules

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
