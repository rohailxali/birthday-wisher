# 🎉 Birthday Wisher

A production-ready, animation-forward Birthday Wisher website built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion. Send animated birthday wishes with confetti, floating balloons, and personalized greeting cards.

**Status Badge:** [![Deploy to GitHub Pages](https://github.com/yourusername/birthday-wisher/actions/workflows/deploy.yml/badge.svg)](https://github.com/yourusername/birthday-wisher/actions)

## ✨ Features

- **Animated Hero Section**: Personalized greeting with floating balloons and animated gradients
- **Create Wishes**: Beautiful form to compose birthday messages with 3 animated card templates
- **Wish Gallery**: Responsive grid displaying all wishes with reactions (hearts)
- **Confetti Animation**: Lightweight, performant confetti effect on wish submission
- **Shareable Wishes**: Each wish gets a unique URL with rich meta tags for social sharing
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Dark Mode**: Theme toggle with persistent localStorage
- **Accessibility**: WCAG compliant with keyboard navigation, ARIA labels, and reduced motion support
- **URL Personalization**: `?to=NAME` parameter to customize recipient and update meta tags
- **Storage Options**: localStorage by default, Firebase Firestore support (optional)

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion + Lottie React
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Notifications**: Sonner
- **Testing**: Vitest
- **Deployment**: GitHub Pages + GitHub Actions
- **Backend (Optional)**: Firebase Firestore

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm
- Git
- GitHub account (for deployment)

## 🚀 Quick Start

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/birthday-wisher.git
cd birthday-wisher

# Install dependencies
npm install
# or
pnpm install
```

### 2. Local Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

### 3. Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📦 Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build locally
npm run test             # Run unit tests with Vitest
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run deploy:gh-pages  # Build and deploy to GitHub Pages
```

## 🌐 Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com/new) and create a new repository named `birthday-wisher`
2. Clone your new repository locally

### Step 2: Push Code to GitHub

```bash
# Add the remote
git remote add origin https://github.com/yourusername/birthday-wisher.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository settings
2. Navigate to **Pages** section
3. Under "Build and deployment", select:
   - Source: **GitHub Actions**
   - The workflow will automatically deploy on push to `main`

### Step 4: Access Your Site

Your site will be available at: `https://yourusername.github.io/birthday-wisher`

To use a custom domain:
1. Add your domain in the Pages settings
2. Update the `cname` field in `.github/workflows/deploy.yml`

## 🔧 Configuration

### Personalize the Site

Edit `client/src/pages/Home.tsx` to change default settings:

```typescript
// Change default recipient name
const [recipientName, setRecipientName] = useState('Birthday Star');

// Customize card templates
const templates: CardTemplate[] = [
  // ... your templates
];
```

### Update Meta Tags

Edit `client/index.html` to customize:

```html
<title>Birthday Wisher - Celebrate with Animated Wishes</title>
<meta name="description" content="Your custom description" />
<meta property="og:title" content="Birthday Wisher" />
<meta property="og:description" content="Your custom description" />
```

### Customize Colors

Edit `client/src/index.css` to change the color scheme:

```css
:root {
  --primary: #FF6B6B;           /* Main brand color */
  --secondary: #A78BFA;         /* Secondary color */
  --accent: #60A5FA;            /* Accent color */
  /* ... more colors */
}
```

## 🔐 Firebase Setup (Optional)

To enable persistent storage with Firebase Firestore:

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Firestore Database
4. Set security rules to allow public read/write (for demo) or configure authentication

### 2. Configure Environment Variables

Create a `.env.local` file:

```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Enable Firebase in Storage

Edit `client/src/lib/storage.ts`:

```typescript
const USE_FIREBASE = true; // Change to true
```

## 🎨 Design System

### Color Palette

- **Primary**: #FF6B6B (Coral Red) - Main brand color
- **Secondary**: #A78BFA (Purple) - Secondary actions
- **Accent**: #60A5FA (Sky Blue) - Highlights
- **Neutral**: #F3F4F6 to #1F2937 - Backgrounds and text

### Typography

- **Display Font**: Fredoka (rounded, friendly)
- **Body Font**: Inter (clean, readable)
- **Hierarchy**: H1 (3.5rem) → H2 (2rem) → Body (1rem)

### Animations

- **Entrance**: Fade + slide animations on page load
- **Hover**: Card lift with shadow, button scale
- **Confetti**: Lightweight canvas-based animation
- **Balloons**: Continuous float with wobble
- **Reduced Motion**: All animations respect `prefers-reduced-motion`

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with UI
npm run test -- --ui

# Run specific test file
npm run test -- WishCard.test.tsx
```

### Test Examples

The project includes skeleton tests for:
- `WishCard` component rendering
- Form validation logic
- Storage functions

## ♿ Accessibility Features

- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus states on all buttons
- ✅ Color contrast > 4.5:1
- ✅ Respects `prefers-reduced-motion`
- ✅ Alt text on images
- ✅ Form error messages

## 📱 Responsive Design

- **Mobile**: Single-column layout, optimized touch targets
- **Tablet**: 2-column grid for wishes
- **Desktop**: 3-column grid, full feature set
- **Fluid Typography**: Scales with viewport

## 🚨 Troubleshooting

### Confetti Not Showing

- Check browser console for errors
- Ensure JavaScript is enabled
- On low-power devices, confetti may be disabled automatically

### Balloons Not Animating

- Check if `prefers-reduced-motion` is enabled in system settings
- Verify Framer Motion is properly imported
- Check browser console for animation errors

### Wishes Not Persisting

- Check browser localStorage is enabled
- For Firebase: verify credentials in `.env.local`
- Clear browser cache and reload

### Build Fails

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear build cache
rm -rf dist
npm run build
```

## 📚 Project Structure

```
birthday-wisher/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── client/
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedHero.tsx
│   │   │   ├── Balloon.tsx
│   │   │   ├── Confetti.tsx
│   │   │   ├── WishCard.tsx
│   │   │   └── WishForm.tsx
│   │   ├── hooks/
│   │   │   ├── useLocalStorage.ts
│   │   │   └── useReducedMotion.ts
│   │   ├── lib/
│   │   │   ├── storage.ts      # localStorage/Firebase logic
│   │   │   └── types.ts        # TypeScript types
│   │   ├── pages/
│   │   │   ├── Home.tsx        # Main page
│   │   │   └── Share.tsx       # Individual wish page
│   │   ├── App.tsx             # Routes
│   │   ├── main.tsx            # Entry point
│   │   └── index.css           # Global styles
│   └── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎯 Usage Examples

### Share a Wish

```
https://yourusername.github.io/birthday-wisher?to=Alice
```

This will:
- Display "Happy Birthday, Alice!"
- Update the page title
- Prefill the recipient name in wishes

### Share Individual Wish

After sending a wish, click on it to get a shareable URL:
```
https://yourusername.github.io/birthday-wisher/wish/abc123xyz
```

This page includes rich meta tags for social sharing (Twitter, Facebook, etc.)

## 🔒 Security & Performance

- **CSP Headers**: Recommended in deployment
- **Lazy Loading**: Images and Lottie animations load on demand
- **Code Splitting**: Vite handles automatic chunk splitting
- **Minification**: Production builds are automatically minified
- **No External CDN**: All dependencies bundled for offline support

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 💬 Support & Feedback

- Report bugs via GitHub Issues
- Suggest features via GitHub Discussions
- Check existing issues before creating new ones

## 🎊 Customization Guide

### Add Custom Card Templates

Edit `client/src/pages/Home.tsx`:

```typescript
const templates: CardTemplate[] = [
  {
    id: 'template1',
    name: 'Your Template',
    description: 'Your description',
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
      accent: '#YOUR_COLOR',
    },
    icon: '🎁',
  },
  // ... more templates
];
```

### Customize Animations

Edit component files to modify Framer Motion variants:

```typescript
const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  hover: { y: -8, boxShadow: '...' },
};
```

### Add Admin Features

Implement admin panel by:
1. Adding authentication (Firebase Auth or custom)
2. Creating admin routes in `App.tsx`
3. Using `deleteWish()` and `clearAllWishes()` from `storage.ts`

## 🎉 Next Steps

1. ✅ Deploy to GitHub Pages
2. ✅ Share the URL with friends and family
3. ✅ Customize colors and templates
4. ✅ Add Firebase for persistent storage
5. ✅ Deploy to custom domain

---

**Made with 💜 for celebrating special moments**
