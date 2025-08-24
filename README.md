# ANG Logistics - Complete Responsive Website

A modern, responsive logistics company website built with React.js, featuring a professional design and comprehensive functionality.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations and hover effects
- **Component-Based Architecture**: Modular React components for easy maintenance
- **React Router**: Single-page application with client-side routing
- **Professional Color Scheme**: Blue, white, grey color palette with orange/yellow accents
- **Contact Form**: Functional contact form with validation
- **Mobile Navigation**: Responsive hamburger menu for mobile devices

## 🏗️ Project Structure

```
ang-logistics/
├── public/
│   ├── images/                 # Place your actual images here
│   │   ├── logo.png           # Company logo
│   │   ├── truck.jpg          # Hero background image
│   │   ├── team.jpg           # About section team photo
│   │   ├── fleet1.jpg         # Fleet vehicle images
│   │   ├── fleet2.jpg
│   │   ├── fleet3.jpg
│   │   ├── client1.png        # Client logos
│   │   ├── client2.png
│   │   └── client3.png
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation header
│   │   ├── Hero.js            # Hero/banner section
│   │   ├── About.js           # About us section
│   │   ├── Services.js        # Services section
│   │   ├── Fleet.js           # Fleet showcase
│   │   ├── Clients.js         # Clients & testimonials
│   │   ├── Careers.js         # Careers section
│   │   ├── Contact.js         # Contact form & info
│   │   ├── Footer.js          # Footer section
│   │   └── PlaceholderImages.js # Placeholder images for development
│   ├── App.js                 # Main app component
│   ├── App.css                # Global styles
│   └── index.js               # Entry point
└── package.json
```

## 🛠️ Installation & Setup

1. **Prerequisites**: Make sure you have Node.js installed on your system

2. **Install Dependencies**:
   ```bash
   cd ang-logistics
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm start
   ```
   The website will open at `http://localhost:3000`

## 🖼️ Adding Your Images

Replace the placeholder images in the `public/images/` folder with your actual company images:

1. **Logo**: Replace with `logo.png` (recommended size: 200x60px)
2. **Hero Background**: Add `truck.jpg` for hero background
3. **Team Photo**: Add `team.jpg` for the about section
4. **Fleet Images**: Add `fleet1.jpg`, `fleet2.jpg`, `fleet3.jpg`
5. **Client Logos**: Add `client1.png`, `client2.png`, `client3.png`

After adding images, update the components to use actual image paths instead of placeholder images.

## 🎨 Customization

### Colors
Update the CSS variables in `src/App.css`:
```css
:root {
  --primary-blue: #1e40af;
  --secondary-blue: #3b82f6;
  --accent-orange: #f59e0b;
  --accent-yellow: #fbbf24;
  /* Add your brand colors */
}
```

### Content
- **Company Information**: Update contact details in `Contact.js` and `Footer.js`
- **Services**: Modify service offerings in `Services.js`
- **About Content**: Update company story in `About.js`
- **Fleet Information**: Update vehicle details in `Fleet.js`

### Navigation
Add or remove navigation items in `Navbar.js` and update routing in `App.js`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🚀 Production Build

To create a production build:
```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## 📋 Sections Overview

1. **Navbar**: Fixed navigation with company logo and menu items
2. **Hero**: Eye-catching banner with call-to-action
3. **About**: Company mission, vision, and statistics
4. **Services**: Key service offerings with icons
5. **Fleet**: Vehicle showcase with hover effects
6. **Clients**: Client logos and testimonials
7. **Careers**: Job openings and company benefits
8. **Contact**: Contact form and company information
9. **Footer**: Quick links and social media

## 🔧 Technologies Used

- **React.js**: Frontend framework
- **React Router**: Client-side routing
- **React Icons**: Icon library
- **CSS3**: Styling with custom properties and grid/flexbox
- **HTML5**: Semantic markup

## 📞 Support

For questions or support, contact the development team or refer to the React documentation.

## 🏢 Company Information Template

Update the following information throughout the website:

- **Company Name**: ANG Logistics
- **Phone**: +1 (555) 123-4567
- **Email**: info@anglogistics.com
- **Address**: 123 Logistics Drive, Business District, City 12345
- **Social Media**: Update links in Footer.js

## 🎯 Next Steps

1. Replace placeholder images with actual company photos
2. Update company information and contact details
3. Customize colors to match brand guidelines
4. Add Google Maps integration to contact section
5. Implement form backend for contact submissions
6. Add analytics tracking
7. Optimize for SEO

---

**Built with ❤️ for ANG Logistics**

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
