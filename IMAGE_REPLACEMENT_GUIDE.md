# How to Replace Placeholder Images

## Current Status
The website is using placeholder images generated with SVG data URLs for development purposes. You need to replace these with your actual company images.

## Step 1: Prepare Your Images

Place your actual images in the `public/images/` folder with these exact names:

### Required Images:
- `logo.png` - Company logo (recommended: 200x60px, PNG format)
- `truck.jpg` - Hero background image of trucks/logistics (recommended: 1920x1080px)
- `team.jpg` - Team photo for About section (recommended: 500x300px)
- `fleet1.jpg` - Heavy duty truck image (recommended: 400x250px)
- `fleet2.jpg` - Medium freight vehicle (recommended: 400x250px)
- `fleet3.jpg` - Express delivery van (recommended: 400x250px)
- `client1.png` - Client logo 1 (recommended: 150x80px, PNG format)
- `client2.png` - Client logo 2 (recommended: 150x80px, PNG format)
- `client3.png` - Client logo 3 (recommended: 150x80px, PNG format)

## Step 2: Update Components

After adding your images, update these files to use actual image paths:

### 1. Update Navbar.js
Replace:
```javascript
import { placeholderImages } from './PlaceholderImages';
<img src={placeholderImages.logo} alt="ANG Logistics" className="logo" />
```
With:
```javascript
<img src="/images/logo.png" alt="ANG Logistics" className="logo" />
```

### 2. Update About.js
Replace:
```javascript
import { placeholderImages } from './PlaceholderImages';
<img src={placeholderImages.team} alt="Our Team" />
```
With:
```javascript
<img src="/images/team.jpg" alt="Our Team" />
```

### 3. Update Fleet.js
Replace the import and image paths:
```javascript
// Remove this import
import { placeholderImages } from './PlaceholderImages';

// Update the fleetItems array
const fleetItems = [
  {
    image: "/images/fleet1.jpg",
    title: "Heavy Duty Trucks",
    description: "..."
  },
  {
    image: "/images/fleet2.jpg",
    title: "Medium Freight Vehicles", 
    description: "..."
  },
  {
    image: "/images/fleet3.jpg",
    title: "Express Delivery Vans",
    description: "..."
  }
];
```

### 4. Update Clients.js
Replace the import and logo paths:
```javascript
// Remove this import
import { placeholderImages } from './PlaceholderImages';

// Update the clients array
const clients = [
  {
    name: "TechCorp Industries",
    logo: "/images/client1.png"
  },
  {
    name: "Global Manufacturing", 
    logo: "/images/client2.png"
  },
  {
    name: "Retail Solutions Inc",
    logo: "/images/client3.png"
  },
  // ... repeat pattern for other clients
];
```

### 5. Update App.css for Hero Background
In `src/App.css`, find the `.hero` class and update it:
```css
.hero {
  height: 100vh;
  background: linear-gradient(rgba(30, 64, 175, 0.8), rgba(30, 64, 175, 0.8)), url('/images/truck.jpg');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--white);
}
```

## Step 3: Remove Placeholder Files (Optional)

After updating all components, you can delete:
- `src/components/PlaceholderImages.js`
- `public/images/placeholder-info.txt`
- `public/images/logo-placeholder.html`

## Image Optimization Tips

1. **File Formats:**
   - Use PNG for logos and graphics with transparency
   - Use JPG for photographs and complex images
   - Consider WebP for better compression (modern browsers)

2. **File Sizes:**
   - Optimize images to reduce file sizes
   - Recommended max file size: 500KB per image
   - Use tools like TinyPNG or ImageOptim

3. **Responsive Images:**
   - Provide different sizes for different screen resolutions
   - Consider using `srcset` attribute for responsive images

4. **Alt Text:**
   - Update alt attributes to describe your actual images
   - Important for accessibility and SEO

## Testing

After replacing images:
1. Restart the development server: `npm start`
2. Check that all images load correctly
3. Test on different screen sizes
4. Verify images look good on mobile devices

## Need Help?

If you encounter issues:
1. Check browser console for error messages
2. Ensure image file names match exactly (case-sensitive)
3. Verify images are in the correct `public/images/` folder
4. Make sure image files are not corrupted
