# 🚀 Quick Setup Guide

Get Club 26 Street website running in 3 minutes!

## 📋 Prerequisites

None! This is a static website that runs in any browser.

## ⚡ Super Quick Start

### For Non-Developers

1. **Download the files**
   - Download all files from this repository
   - Extract the ZIP file

2. **Open the website**
   - Find `index.html` file
   - Double-click to open in your browser
   - Done! ✅

### For Developers

```bash
# Clone the repository
git clone <repository-url>
cd Club26

# Option 1: Start development server
npm start

# Option 2: Use Python
python -m http.server 3000

# Option 3: Just open the file
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

## 📸 Adding Images

**Important:** The website needs images to look complete!

### Quick Method (5 minutes)

1. Go to [Unsplash](https://unsplash.com/)
2. Search for "nightclub" or "club interior"
3. Download FREE high-quality images
4. Rename and add to `assets/` folder:

```
assets/
├── hero-video.mp4      (or use an image as fallback)
├── about-main.jpg
├── event1.jpg
├── event2.jpg
├── event3.jpg
├── event4.jpg
├── gallery1.jpg
├── gallery2.jpg
├── gallery3.jpg
├── gallery4.jpg
├── gallery5.jpg
├── gallery6.jpg
└── favicon.png
```

### Using Placeholder Images (2 minutes)

For quick testing, add this CSS to `css/styles.css`:

```css
/* Temporary placeholder backgrounds */
.hero-background {
    background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
}

img {
    background: linear-gradient(45deg, #333, #555);
}
```

## 🎨 Customizing Content

### 1. Change Business Info

Edit `index.html` and search for:
- **Club Name** (search: "Club 26 Street")
- **Phone Number** (search: "+1 (555)")
- **Email** (search: "@club26st.com")
- **Address** (search: "26 Street Avenue")

### 2. Update Colors

Edit `css/styles.css`, find the `:root` section:

```css
:root {
    --primary-color: #d4af37;  /* Change to your color */
    --bg-dark: #0a0a0a;        /* Change background */
}
```

### 3. Add Your Events

In `index.html`, find the Events section (~line 200), copy this template:

```html
<article class="event-card" data-category="party">
    <div class="event-image">
        <img src="assets/your-event.jpg" alt="Event Name">
        <div class="event-date">
            <span class="date-day">25</span>
            <span class="date-month">JAN</span>
        </div>
    </div>
    <div class="event-content">
        <span class="event-category">Category</span>
        <h3 class="event-title">Your Event Name</h3>
        <div class="event-meta">
            <span><i class="far fa-clock"></i> 22:00 - 05:00</span>
            <span><i class="fas fa-ticket-alt"></i> $50</span>
        </div>
        <p class="event-description">Event description here.</p>
        <a href="#reservation" class="btn btn-outline btn-small">Reservar</a>
    </div>
</article>
```

## 🌐 Going Live (Deployment)

### Option 1: Netlify (Easiest - 2 minutes)

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free)
3. Drag and drop your `Club26` folder
4. Get your live URL instantly! 🎉

**Custom Domain:**
- Buy domain from Namecheap/GoDaddy
- In Netlify, go to Domain Settings
- Add your custom domain
- Done!

### Option 2: GitHub Pages (Free)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main

# Enable GitHub Pages in repo settings
# Your site: https://username.github.io/Club26
```

### Option 3: Traditional Hosting

Use FileZilla or similar FTP client:
1. Connect to your web host
2. Upload all files to `public_html` or `www` folder
3. Ensure `index.html` is in the root
4. Visit your domain!

## 🔗 Making Forms Work

By default, forms log to browser console (for testing).

### Connect to Email (3 minutes)

**Using Formspree (Free):**

1. Go to [formspree.io](https://formspree.io)
2. Sign up (free)
3. Create a form
4. Get your form endpoint
5. Update in `index.html`:

```html
<!-- Find the reservation form -->
<form id="reservationForm"
      action="https://formspree.io/f/YOUR_FORM_ID"
      method="POST">
```

**Using EmailJS (Alternative):**
- Sign up at [emailjs.com](https://www.emailjs.com/)
- Follow their integration guide
- Update `js/main.js` with EmailJS code

## 🗺️ Add Your Google Map

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your location
3. Click **Share** button
4. Select **Embed a map**
5. Copy the iframe code
6. Replace the iframe in `index.html` (line ~575)

## 📱 Test on Mobile

### Method 1: Browser DevTools
1. Press `F12` in Chrome
2. Click device icon (top-left)
3. Select iPhone or Android

### Method 2: Your Phone
1. Find your computer's IP address:
   ```bash
   # macOS/Linux
   ifconfig | grep inet

   # Windows
   ipconfig
   ```
2. Start dev server: `npm start`
3. On phone, visit: `http://YOUR_IP:3000`

## ✅ Pre-Launch Checklist

Before going live, verify:

- [ ] All images are added and loading
- [ ] Contact information is updated
- [ ] Social media links are correct
- [ ] Forms are connected to email
- [ ] Google Map shows correct location
- [ ] Tested on Chrome, Firefox, Safari
- [ ] Tested on mobile devices
- [ ] No console errors (press F12)
- [ ] Favicon is added
- [ ] Meta descriptions updated for SEO

## 🆘 Common Issues

### "Video not playing"
- Use an image as background instead
- Or convert video to MP4 (H.264 codec)
- Reduce video file size to under 5MB

### "Forms not submitting"
- Connect to Formspree or EmailJS (see above)
- Check browser console for errors

### "Slow loading"
- Compress all images at [TinyPNG](https://tinypng.com)
- Reduce video file size
- Use WebP image format

### "Menu not working on mobile"
- Clear browser cache
- Check JavaScript console for errors
- Try in incognito mode

## 💪 Next Steps

1. **SEO Optimization**
   - Add meta descriptions
   - Create sitemap.xml
   - Submit to Google Search Console

2. **Performance**
   - Compress all images
   - Enable CDN (if using Netlify/Vercel)
   - Add caching headers

3. **Features**
   - Add online payment for tickets
   - Integrate calendar for events
   - Add live chat support
   - Connect to social media APIs

## 📚 Learn More

- Full documentation: See `README.md`
- Image requirements: See `assets/ASSETS_NEEDED.md`
- Code structure: Check comments in files

---

**Need help?** Check browser console (F12) for error messages!

**Ready to launch?** Follow the deployment steps above! 🚀
