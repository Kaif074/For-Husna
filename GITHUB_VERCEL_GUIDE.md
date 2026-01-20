# GitHub and Vercel Deployment Guide

## Step 1: Push to GitHub

### Initialize Git Repository (if not already done)

```bash
cd /workspace/app-923ooyfptqf5
git init
git add .
git commit -m "Initial commit: Get Well Soon Husna app"
```

### Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name your repository (e.g., "get-well-soon-husna")
5. Choose visibility (Public or Private)
6. Do NOT initialize with README (we already have one)
7. Click "Create repository"

### Push Code to GitHub

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push code to GitHub
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Easiest)

1. Go to [Vercel](https://vercel.com)
2. Sign in with your GitHub account
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Vercel will auto-detect the settings:
   - **Framework Preset**: Vite
   - **Build Command**: `pnpm build:vercel` (or `npm run build`)
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install` (or `npm install`)
6. Click "Deploy"
7. Wait for deployment to complete (usually 1-2 minutes)
8. Your app will be live at: `https://your-project-name.vercel.app`

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - What's your project's name? get-well-soon-husna
# - In which directory is your code located? ./
# - Want to override the settings? No

# For production deployment
vercel --prod
```

## Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)

## Deployment Configuration Files

The following files are already configured for deployment:

### `vercel.json`
```json
{
  "buildCommand": "pnpm install && pnpm build:vercel",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### `package.json` (build scripts)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "build:vercel": "vite build",
    "preview": "vite preview"
  }
}
```

### `.gitignore`
Configured to exclude:
- `node_modules/`
- `dist/`
- `.env` files
- `.vercel/`
- Build artifacts

## Troubleshooting

### Build Fails on Vercel

**Issue**: TypeScript errors during build

**Solution**: 
```bash
# Test build locally first
npm run build

# If it works locally but fails on Vercel, check:
# 1. Node.js version (should be 18+)
# 2. All dependencies are in package.json
# 3. No missing environment variables
```

### 404 Errors on Routes

**Issue**: Direct navigation to routes shows 404

**Solution**: The `vercel.json` file already includes SPA rewrites. If still having issues:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Images Not Loading

**Issue**: Images show broken links

**Solution**: 
- All images are using absolute URLs from CDN
- No changes needed for deployment
- If using local images, ensure they're in the `public/` folder

## Environment Variables (if needed)

If you add environment variables in the future:

1. Create `.env.local` file locally (already in .gitignore)
2. In Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add your variables
   - Redeploy the project

## Continuous Deployment

Once connected to GitHub, Vercel automatically:
- Deploys on every push to `main` branch
- Creates preview deployments for pull requests
- Runs build checks before deployment

## Monitoring

After deployment, you can:
- View deployment logs in Vercel dashboard
- Monitor performance and analytics
- Set up custom alerts
- View real-time visitor data

## Support

- Vercel Documentation: https://vercel.com/docs
- GitHub Documentation: https://docs.github.com
- Vite Documentation: https://vitejs.dev

---

Your app is now ready for deployment! 🚀
