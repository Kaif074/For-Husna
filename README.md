# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-923ooyfptqf5

# Get Well Soon Husna 💕

A heartwarming mobile H5 application designed to send get-well-soon wishes to Husna through interactive messages and Bollywood-themed visuals.

## 🌟 Features

- 🌸 Beautiful pink-themed design with romantic atmosphere
- 💐 Interactive pink flower on start screen (tap or swipe to begin)
- 📱 Mobile-first responsive design
- 🎬 10 sequential messages with Bollywood movie references
- 🖼️ Beautiful Bollywood actor photos and movie scenes
- ⬅️➡️ Left/right navigation between messages
- 🌺 Decorative flower designs on screen edges
- ✨ Smooth animations and transitions

## 🚀 Quick Deploy

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the settings
6. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `pnpm build:vercel` or `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

## 📦 Local Development

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation & Running

```bash
# Install dependencies
pnpm install
# or
npm install

# Start development server
pnpm dev
# or
npm run dev

# Build for production
pnpm build
# or
npm run build

# Preview production build
pnpm preview
# or
npm run preview
```

## 📁 Project Structure

```
├── README.md                 # Documentation
├── DEPLOYMENT.md            # Detailed deployment guide
├── vercel.json              # Vercel configuration
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── src/
│   ├── pages/
│   │   ├── StartScreen.tsx      # Landing page with flower
│   │   └── MessageScreen.tsx    # Message display page
│   ├── components/ui/           # shadcn/ui components
│   ├── routes.tsx               # Route configuration
│   ├── App.tsx                  # Main app component
│   ├── index.css                # Global styles & theme
│   └── main.tsx                 # Entry point
└── public/                      # Static assets
```

## 🎨 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## 🛠️ Customization

### Theme Colors

Edit `src/index.css` to customize the pink color theme:

```css
:root {
  --primary: 330 85% 55%;      /* Hot pink */
  --secondary: 340 75% 75%;    /* Light pink */
  --accent: 350 90% 88%;       /* Blush pink */
}
```

### Messages

Edit `src/pages/MessageScreen.tsx` to customize messages:

```typescript
const messages = [
  {
    text: "Your message here",
    image: "image-url-here",
  },
];
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

Made with 💕 for Husna - Get well soon! 🌸

---

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

