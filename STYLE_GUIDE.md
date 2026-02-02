# IONIX Style Guide

## Color Palette

### Primary Colors
- **Soft Lavender**: `#9B84D8` (HSL: 256, 51%, 68%)
  - Used for primary CTAs, accents, and brand elements
  - Light variant: `hsl(256, 45%, 85%)`
  - Dark variant: `hsl(256, 55%, 55%)`

- **Peach**: `#FFD8C2` (HSL: 23, 100%, 88%)
  - Used for secondary accents and warm touches
  - Dark variant: `hsl(23, 90%, 75%)`

- **Soft Navy**: `#24324A` (HSL: 219, 33%, 22%)
  - Primary text color and footer background
  - Light variant: `hsl(219, 25%, 35%)`

- **Muted Gold**: `#E4C07A` (HSL: 41, 65%, 68%)
  - Accent color for highlights and success states
  - Light variant: `hsl(41, 60%, 80%)`

### Semantic Colors
- **Background**: White (`hsl(0, 0%, 100%)`)
- **Foreground**: Soft Navy (`hsl(219, 33%, 22%)`)
- **Muted**: Very light lavender tint (`hsl(256, 30%, 96%)`)
- **Border**: Light lavender (`hsl(256, 20%, 90%)`)

## Typography

### Fonts
- **Primary**: Inter (sans-serif)
  - Body text, UI elements, navigation
  - Weights: 300, 400, 500, 600, 700, 800

- **Display/Headlines**: Playfair Display (serif)
  - Hero headlines, section titles
  - Weights: 600, 700, 800, 900

### Font Sizes
- Base: 16px
- Mobile H1: 2.25rem (36px)
- Desktop H1: 4.5rem (72px)
- H2: 3rem (48px) desktop, 2.25rem (36px) mobile
- Body Large: 1.25rem (20px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)

## Component Examples

### Buttons

**Primary CTA**
```tsx
<Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
  Book a Discovery Call
</Button>
```

**Secondary**
```tsx
<Button variant="outline" className="border-2 border-primary/30 hover:border-primary">
  See Services
</Button>
```

### Cards

**Glass Card** (semi-transparent with backdrop blur)
```tsx
<div className="glass-card p-8 rounded-2xl hover-lift">
  {/* Content */}
</div>
```

**Feature Card**
```tsx
<div className="glass-card p-8 rounded-2xl hover-lift">
  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
    <Icon className="w-8 h-8 text-white" />
  </div>
  <h3 className="text-xl font-bold mb-4">Title</h3>
  <p className="text-foreground/70">Description</p>
</div>
```

## Gradients

### Primary Gradient
```css
background: linear-gradient(135deg, hsl(256 51% 68%) 0%, hsl(256 55% 55%) 100%);
```

### Hero Background Gradient
```css
background: linear-gradient(135deg, hsl(256 51% 68% / 0.1) 0%, hsl(23 100% 88% / 0.1) 100%);
```

### Card Gradient
```css
background: linear-gradient(135deg, hsl(0 0% 100% / 0.8) 0%, hsl(256 30% 96% / 0.6) 100%);
```

## Shadows

### Soft Shadow
```css
box-shadow: 0 4px 24px hsl(256 51% 68% / 0.08);
```

### Card Shadow
```css
box-shadow: 0 8px 32px hsl(256 30% 50% / 0.12);
```

### Hover Shadow
```css
box-shadow: 0 12px 48px hsl(256 51% 68% / 0.16);
```

## Animations

### Transitions
- Smooth: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1)`
- Spring: `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`

### Keyframe Animations
- **Fade In**: Fade with slight Y translation
- **Fade In Up**: Stronger Y translation effect
- **Scale In**: Fade with scale effect
- **Float**: Gentle up/down movement
- **Pulse Soft**: Gentle opacity pulse

### Usage Examples
```tsx
// Framer Motion
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

```tsx
// Tailwind utility
<div className="animate-fade-in hover-lift">
```

## Spacing Scale

- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 3rem (48px)
- 3xl: 4rem (64px)
- 4xl: 6rem (96px)

## Border Radius

- sm: 0.5rem (8px)
- md: 0.75rem (12px)
- lg: 1rem (16px)
- xl: 1.5rem (24px)
- 2xl: 2rem (32px)
- full: 9999px (pill shape)

## Accessibility

- Minimum color contrast: 4.5:1 for body text
- Focus states: Visible ring using primary color
- Semantic HTML: Use proper heading hierarchy
- Alt text: All images have descriptive alt attributes
- Keyboard navigation: All interactive elements are accessible

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: 1024px - 1440px
- Large Desktop: > 1440px

## Best Practices

1. **Use semantic tokens** - Always use CSS variables from the design system
2. **Mobile-first** - Design for mobile, enhance for desktop
3. **Performance** - Lazy load images, optimize animations
4. **Consistency** - Reuse components and patterns
5. **Accessibility** - Test with keyboard navigation and screen readers
6. **Dark mode** - Design system supports dark mode out of the box
