# AlterCaps - Progressive Web App

A lightweight, offline-capable text formatter that converts any text to alternating capitalization (eXaMpLe TeXt YoU cAn SeE). Built as a Progressive Web App with full iOS support.

## Features

- ⚡ **Real-time formatting** - See results as you type
- 📱 **iOS optimized** - Install as a native app on your home screen
- 🚀 **Offline-first** - Works completely offline using service workers
- 📋 **One-tap copy** - Easily copy formatted text to clipboard
- 🎨 **Beautiful design** - Dark mode, smooth animations, responsive layout
- ⚙️ **Zero dependencies** - Pure HTML, CSS, and JavaScript

## Quick Start

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/altercaps.git
cd altercaps
```

2. Install dependencies (optional, for development server):
```bash
npm install
```

3. Start a local development server:
```bash
npm start
```

Or use Python:
```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`

## Deployment

### Netlify (Recommended)

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Netlify will auto-detect the settings from `netlify.toml`
6. Deploy!

The site will be live at a URL like `https://altercaps.netlify.app`

### Other Hosts

This is a static site - you can host it anywhere:
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- Any static hosting provider

Just make sure your host supports:
- Serving `index.html` for all routes (SPA routing)
- Correct MIME types for `.js`, `.css`, `.json` files
- Service worker support (most hosts do by default)

## Project Structure

```
altercaps/
├── index.html           # Main HTML file
├── styles.css          # All styling
├── app.js              # Application logic
├── service-worker.js   # Offline caching
├── manifest.json       # PWA configuration
├── netlify.toml        # Netlify deployment config
├── package.json        # Project metadata
└── README.md          # This file
```

## How It Works

### Alternating Capitalization Algorithm

The app processes text character by character, skipping non-alphabetic characters:
- Input: `hello world`
- Output: `hElLo WoRlD`

Only letters are counted for alternation. Spaces, numbers, and punctuation are preserved as-is.

### Progressive Web App Features

**Service Worker** (`service-worker.js`):
- Caches assets on first visit
- Serves cached content when offline
- Updates cache in background

**Web App Manifest** (`manifest.json`):
- Enables "Add to Home Screen" on mobile
- Defines app appearance and behavior
- Supports maskable icons for adaptive displays

## Browser Support

- ✅ Chrome/Edge (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (iOS 11.3+)
- ✅ Works offline on all modern browsers

## iOS Installation

1. Open this app in Safari on your iPhone/iPad
2. Tap the Share button at the bottom
3. Scroll down and tap "Add to Home Screen"
4. Choose a name and tap "Add"
5. The app now appears as an icon on your home screen!

Once installed:
- It runs in full-screen mode (looks like a native app)
- Works offline
- Has its own app switcher window
- Can be updated by revisiting the web version

## Performance

- **Initial load**: < 50KB (uncompressed)
- **Cached load**: < 5KB (service worker)
- **Offline**: Instant (fully cached)

## Security

- Content Security Policy headers
- No external dependencies
- No tracking or analytics
- All processing happens client-side

## License

MIT License - feel free to use this as a template for your own PWAs!

## Contributing

Contributions welcome! Feel free to open issues or pull requests.

## Development

### Adding Features

1. Update the relevant file:
   - UI changes → `index.html`
   - Styling → `styles.css`
   - Logic → `app.js`
   - Caching → `service-worker.js`

2. Test locally with a service worker-aware server
3. Commit and push to trigger Netlify deploy

### Testing Service Workers

Service workers require HTTPS (or localhost). Test locally with:
```bash
npx http-server -p 8000 --cors
```

Then open DevTools → Application → Service Workers to debug.

## Resources

- [MDN: Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev: PWA Checklist](https://web.dev/pwa-checklist/)
- [Netlify Docs](https://docs.netlify.com/)
