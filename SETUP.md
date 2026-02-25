# Setup & Deployment Guide for AlterCaps

## Step 1: Prepare Your GitHub Repository

### Option A: Create a New Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top right → **New repository**
3. Name it: `altercaps`
4. Choose Public or Private
5. **Don't** initialize with README, .gitignore, or license (we have these)
6. Click **Create repository**

### Option B: Use an Existing Repository

Skip to Step 2

---

## Step 2: Upload Files to GitHub

### Using Git CLI (Recommended)

```bash
# Navigate to your project directory
cd /path/to/altercaps

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: AlterCaps PWA"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO with your actual GitHub username and repo name
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Using GitHub Desktop

1. Open GitHub Desktop
2. Click **File** → **New Repository**
3. Name: `altercaps`
4. Local Path: Select your project folder
5. Initialize Repository
6. Click **Publish repository**
7. Choose Public or Private
8. Click **Publish Repository**

### Manual Upload (No Git)

1. Go to your GitHub repository
2. Click **Add file** → **Upload files**
3. Drag and drop all the files from the `altercaps` folder
4. Add commit message: "Initial commit: AlterCaps PWA"
5. Click **Commit changes**

Repeat for the `.github/workflows/` folder structure

---

## Step 3: Deploy to Netlify

### Quick Deploy (1 minute)

1. Go to [netlify.com](https://netlify.com)
2. Click **Sign up** (or log in)
3. Click **New site from Git**
4. Choose GitHub
5. Search for your repository: `altercaps`
6. Click it to select
7. **Build settings should auto-populate** (Netlify reads `netlify.toml`)
8. Click **Deploy site**

**That's it!** Your site is live!

### After Deployment

1. You'll see a random URL like: `https://elegant-unicorn-abc123.netlify.app`
2. Update this URL in your GitHub repository:
   - Go to repository settings
   - Add the Netlify URL in the website field
   - This helps people find it

3. **(Optional)** Set up a custom domain:
   - In Netlify dashboard
   - Click **Domain settings**
   - Add your domain (e.g., `altercaps.com`)
   - Netlify provides free HTTPS

---

## Step 4: Configure Auto-Deployment

Netlify automatically redeploys when you push to GitHub!

### Automatic Updates

1. Make changes locally to any file
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update feature description"
   git push
   ```
3. Netlify automatically deploys within 1-2 minutes
4. Visit your site URL to see changes live

### Monitor Deployments

1. Go to your Netlify dashboard
2. Click your site
3. Go to **Deploys**
4. See deployment history and logs
5. Click any deploy to see details

---

## Step 5: Test on iOS

### Mobile Testing

1. Open your Netlify URL on an iPhone or iPad
2. Tap the **Share** button at the bottom
3. Scroll and tap **Add to Home Screen**
4. Name: `AlterCaps` (or whatever you prefer)
5. Tap **Add**
6. The app now appears on your home screen!

### Test Offline

1. Installed the app? Close Safari completely
2. Go to Airplane Mode
3. Open the AlterCaps app from home screen
4. It should work perfectly offline! ✅

---

## Development Workflow

### Making Updates

1. Edit files locally (no build step needed!)
2. Test in browser: `npm start`
3. Commit changes: `git commit -am "Description of changes"`
4. Push to GitHub: `git push`
5. Netlify auto-deploys

### Common Changes

**Add a new feature:**
- HTML changes → `index.html`
- Styling → `styles.css`
- Behavior → `app.js`

**Update caching:**
- Service worker logic → `service-worker.js`
- Increment `CACHE_NAME` version (e.g., v1 → v2)

**Update PWA metadata:**
- App name, description → `manifest.json`
- Netlify config → `netlify.toml`

---

## Troubleshooting

### Site won't deploy

**Check:**
1. Is `netlify.toml` present in root?
2. Do all files have correct names?
3. Check Netlify deploy logs for errors

**Fix:**
1. Go to Netlify Dashboard
2. Click your site → **Site settings**
3. Go to **Build & deploy**
4. Check the build log

### Service worker not updating

**Clear cache:**
1. iPhone/iPad: Settings → Safari → Advanced → Website Data → Delete
2. Android: Settings → Apps → Chrome → Storage → Clear

**Or:**
- Increment `CACHE_NAME` in `service-worker.js`
- Users get fresh cache on next visit

### Manifest errors in console

**Solution:**
- Verify `manifest.json` is valid JSON
- Test at [jsonlint.com](https://jsonlint.com)

### iOS app won't install

**Check:**
1. HTTPS is enabled (Netlify provides this free)
2. `manifest.json` is correctly linked in `index.html`
3. Using Safari (not Chrome or Firefox)
4. Device has enough storage

---

## File Structure Reference

```
altercaps/
├── index.html              # Main page
├── styles.css             # All CSS styling
├── app.js                 # Core functionality
├── service-worker.js      # Offline caching
├── manifest.json          # PWA configuration
├── netlify.toml           # Deployment config
├── package.json           # Project metadata
├── README.md              # Documentation
├── .gitignore             # Git exclusions
└── .github/
    └── workflows/
        └── deploy.yml     # CI/CD (optional)
```

---

## Environment Variables (if needed)

AlterCaps doesn't use any environment variables, but if you add features that do:

1. Go to Netlify Dashboard → **Site settings**
2. **Build & deploy** → **Environment**
3. Add variables (they're injected during build)

---

## Performance Tips

### Monitor Performance

1. Netlify Dashboard → **Analytics**
2. See build times, deploy history
3. Check **Functions** for serverless API usage

### Optimize Further

- All images are SVG (no external images)
- No external dependencies
- CSS is minified by Netlify
- Service worker handles caching

---

## Security Checklist

✅ HTTPS enabled (Netlify free)
✅ No external APIs or dependencies
✅ CSP headers configured in `netlify.toml`
✅ No sensitive data in code
✅ Service worker validates fetches

---

## Next Steps

1. **Customize:** Update app name, colors, features
2. **Share:** Send your Netlify URL to friends
3. **Monitor:** Check Netlify analytics
4. **Update:** Make improvements and push changes

---

## Support

**Netlify Help:**
- [Netlify Docs](https://docs.netlify.com)
- [Netlify Support](https://support.netlify.com)

**PWA Resources:**
- [Web.dev PWA Guide](https://web.dev/progressive-web-apps/)
- [MDN Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

**GitHub Help:**
- [GitHub Docs](https://docs.github.com)

---

**You're all set! 🚀**

Your AlterCaps PWA is production-ready and can be deployed in minutes!
