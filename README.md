# Benedict Portfolio

A modern, responsive portfolio web application built with React, showcasing the skills, experience, and projects of Benedict Nsale. This project highlights expertise in cybersecurity, digital forensics, full-stack development, and technical consulting, with a focus on professional presentation and user experience.

## Features

- **Hero Section**: Dynamic typewriter effect introducing Benedict and his roles.
- **Dark/Light Theme**: Toggle between dark and light modes for optimal viewing.
- **Navigation**: Smooth scrolling and section highlighting for easy access.
- **Skills & Tools**: Visual representation of technical skills and tools, including proficiency levels and technology icons.
- **Experience & Education**: Detailed timeline of professional experience and academic achievements.
- **Achievements**: Showcase of awards, certifications, and recognitions.
- **Portfolio**: Filterable project gallery with descriptions, tags, and live links.
- **Testimonials**: Rotating client feedback for credibility.
- **Contact Form**: Secure, validated form for direct communication.
- **Back to Top**: Quick navigation for improved usability.

## Technologies Used

- **Frontend**: React, JavaScript, CSS
- **UI Frameworks**: Bootstrap, Bootstrap Icons, React Bootstrap
- **Icons**: FontAwesome, React Icons
- **State Management**: React Hooks (`useState`, `useEffect`, `useRef`)
- **Other**: Typewriter effect, smooth scrolling, responsive design

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm (comes with Node.js)

### Installation
1. Clone the repository:
	```powershell
	git clone <your-repo-url>
	cd portfolio
	```
2. Install dependencies:
	```powershell
	npm install
	```
3. Start the development server:
	```powershell
	npm start
	```
	or (if using Vite):
	```powershell
	npm run dev
	```
4. Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal) in your browser.

## Project Structure

```
portfolio/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── App.jsx
│   ├── index.js
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Experience.jsx
│   │   ├── Expertise.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   └── ...
├── package.json
└── README.md
```

## Customization
- Update content in `src/App.jsx` and component files to reflect your own experience, skills, and projects.
- Modify styles in `App.css` and `index.css` for branding and design preferences.
- Add or remove sections/components as needed.

## Deployment
You can deploy this app to platforms like Vercel, Netlify, or GitHub Pages. For production builds:
```powershell
npm run build
```
Follow your chosen platform's instructions for deployment.

## Security & Best Practices
- Follows secure coding standards for forms and data handling.
- Uses HTTPS and modern authentication techniques in referenced projects.
- Regularly update dependencies to address vulnerabilities:
  ```powershell
  npm audit
  npm audit fix
  ```

## License
This project is open source and available under the MIT License.

## Author
**Benedict Nsale**

- Cyber Security Engineer
- Digital Forensics Expert
- Full-Stack Developer
- Security Consultant
- Penetration Tester

For inquiries, use the contact form on the site or reach out via LinkedIn.
