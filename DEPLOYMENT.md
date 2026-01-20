# Get Well Soon Husna 💕

A heartwarming mobile H5 application designed to send get-well-soon wishes to Husna through interactive messages and Bollywood-themed visuals.

## Features

- 🌸 Beautiful pink-themed design with romantic atmosphere
- 💐 Interactive pink flower on start screen (tap or swipe to begin)
- 📱 Mobile-first responsive design
- 🎬 10 sequential messages with Bollywood movie references
- 🖼️ Beautiful Bollywood actor photos and movie scenes
- ⬅️➡️ Left/right navigation between messages
- 🌺 Decorative flower designs on screen edges
- ✨ Smooth animations and transitions

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd app-923ooyfptqf5
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Start development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
pnpm build
# or
npm run build
```

The built files will be in the `dist` directory.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

#### Manual Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

#### Configuration

The project includes a `vercel.json` configuration file that:
- Sets up SPA routing (all routes redirect to index.html)
- Configures build commands
- Optimizes asset caching

### Deploy to GitHub Pages

1. Update `vite.config.ts` with your repository name:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. Build and deploy:
```bash
pnpm build
# Deploy the dist folder to gh-pages branch
```

## Project Structure

```
app-923ooyfptqf5/
├── src/
│   ├── components/       # Reusable UI components
│   │   └── ui/          # shadcn/ui components
│   ├── pages/           # Application pages
│   │   ├── StartScreen.tsx    # Landing page with flower
│   │   └── MessageScreen.tsx  # Message display page
│   ├── routes.tsx       # Route configuration
│   ├── App.tsx          # Main app component
│   ├── index.css        # Global styles & theme
│   └── main.tsx         # Application entry point
├── public/              # Static assets
├── vercel.json          # Vercel deployment config
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── package.json         # Dependencies and scripts
```

## Customization

### Theme Colors

The pink color theme is defined in `src/index.css`. You can customize the colors by modifying the CSS variables:

```css
:root {
  --primary: 330 85% 55%;      /* Hot pink */
  --secondary: 340 75% 75%;    /* Light pink */
  --accent: 350 90% 88%;       /* Blush pink */
  /* ... more colors */
}
```

### Messages

Edit the messages array in `src/pages/MessageScreen.tsx`:

```typescript
const messages = [
  {
    text: "Your message here",
    image: "image-url-here",
  },
  // ... more messages
];
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created with love for Husna. Feel free to use and modify as needed.

## Acknowledgments

- Bollywood movie references and quotes
- Pink flower imagery
- shadcn/ui component library
- Tailwind CSS for styling

---

Made with 💕 for Husna - Get well soon! 🌸
