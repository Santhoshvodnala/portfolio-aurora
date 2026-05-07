# 🌟 Portfolio Aurora 🌟

[![GitHub stars](https://img.shields.io/github/stars/Santhoshvodnala/portfolio-aurora?style=social)](https://github.com/Santhoshvodnala/portfolio-aurora)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.2-38B2AC.svg)](https://tailwindcss.com/)

Welcome to **Portfolio Aurora** – a stunning, modern portfolio website built with React and Tailwind CSS. This project showcases my skills, experiences, projects, and more in an interactive and visually appealing way. Inspired by the aurora borealis, it's designed to dazzle and captivate visitors with smooth animations, responsive design, and a clean, professional layout.

![Portfolio Preview](https://via.placeholder.com/800x400?text=Portfolio+Aurora+Preview) <!-- Replace with actual screenshot -->

## ✨ Features

- **🌙 Dark/Light Mode Toggle**: Seamlessly switch between themes for a personalized experience.
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- **🚀 Smooth Animations**: Engaging transitions and effects powered by CSS and React.
- **📄 Multi-Page Layout**: Dedicated sections for Home, About, Skills, Experience, Projects, and Contact.
- **🎨 Custom Components**: Reusable components like Navbar, Footer, Loader, and more.
- **🔧 Interactive Elements**: Orbiting skills visualization, project showcases, and contact forms.
- **⚡ Fast Performance**: Built with Vite for quick builds and optimized bundles.
- **🎯 SEO Friendly**: Structured for better search engine visibility.

## 🛠️ Tech Stack

### Frontend
- **React** (v18.2.0) - A JavaScript library for building user interfaces.
- **React Router DOM** (v6.22.0) - Declarative routing for React.
- **Tailwind CSS** (v3.3.2) - A utility-first CSS framework for rapid UI development.
- **PostCSS** (v8.4.24) - A tool for transforming CSS with JavaScript.
- **Autoprefixer** (v10.4.14) - PostCSS plugin to parse CSS and add vendor prefixes.

### Build Tools
- **Create React App** - Build setup for React applications.
- **Vite** - Fast build tool and development server (implied in setup).

### Other
- **JavaScript (ES6+)** - Modern JavaScript features.
- **HTML5 & CSS3** - Semantic markup and styling.
- **Git** - Version control.

## 📁 Project Structure

```
portfolio-aurora/
├── public/
│   └── index.html          # Main HTML template
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Footer.jsx      # Footer component with links and info
│   │   ├── Loader.jsx      # Loading spinner for async operations
│   │   └── Navbar.jsx      # Navigation bar with menu items
│   ├── hooks/              # Custom React hooks
│   │   ├── index.js        # Hook exports
│   │   └── Theme.css       # Theme-related styles (dark/light mode)
│   ├── pages/              # Page components for routing
│   │   ├── About.jsx       # About me section
│   │   ├── Contact.jsx     # Contact form and details
│   │   ├── Experience.jsx  # Work experience timeline
│   │   ├── Focusarea.jsx   # Areas of focus/specialization
│   │   ├── Home.jsx        # Landing page with intro
│   │   ├── Projects.jsx    # Showcase of projects
│   │   ├── Skills.jsx      # Skills list and descriptions
│   │   └── Skillsorbit.jsx # Interactive orbiting skills visualization
│   ├── App.jsx             # Main app component with routing
│   ├── data.js             # Static data for portfolio content
│   ├── index.css           # Global styles and Tailwind imports
│   └── index.js            # App entry point
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # This file
```

### Key Files Explained

- **App.jsx**: The root component that sets up routing using React Router. It renders different pages based on the URL path.
- **data.js**: Contains all the static data for the portfolio, such as personal info, skills, projects, and experiences. This makes it easy to update content without touching components.
- **index.css**: Imports Tailwind CSS and defines any custom global styles.
- **components/**: Modular components for reusability. E.g., Navbar handles navigation, Footer provides site-wide links.
- **pages/**: Each page is a separate component, allowing for focused development and easy maintenance.
- **hooks/**: Custom hooks for shared logic, like theme management.

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- **Node.js** (v14 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **npm** or **yarn** - Package manager (comes with Node.js)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Santhoshvodnala/portfolio-aurora.git
   cd portfolio-aurora
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm start
   # or
   yarn start
   ```
   The app will run at [http://localhost:3000](http://localhost:3000).

4. **Build for production**:
   ```bash
   npm run build
   # or
   yarn build
   ```
   This creates an optimized build in the `build/` folder.

## 📖 Usage

- **Navigation**: Use the navbar to switch between sections.
- **Theme Toggle**: Click the theme button to switch between light and dark modes.
- **Responsive Design**: Resize your browser or view on mobile to see adaptive layouts.
- **Contact Form**: Fill out the form in the Contact page to send messages (integrate with a backend if needed).

### Customization

- **Update Data**: Edit `src/data.js` to change personal information, skills, projects, etc.
- **Styling**: Modify `tailwind.config.js` or add custom CSS in `src/index.css`.
- **Components**: Tweak components in `src/components/` for UI changes.
- **Pages**: Update page content in `src/pages/` for new sections.

## 🎨 Design Highlights

- **Color Scheme**: Aurora-inspired gradients (purples, blues, greens) with neutral backgrounds.
- **Typography**: Clean, modern fonts for readability.
- **Icons**: SVG icons for skills and social links.
- **Animations**: CSS transitions for hover effects and page loads.
- **Layout**: Flexbox and Grid for responsive, centered content.

## 📊 Outputs & Screenshots

### Home Page
A welcoming landing page with an introduction, call-to-action buttons, and animated elements.

### About Page
Personal story, background, and key highlights.

### Skills Page
List of technical skills with proficiency levels and an orbiting visualization for a fun, interactive display.

### Experience Page
Timeline of work history and achievements.

### Projects Page
Grid of project cards with descriptions, tech stacks, and links to live demos or GitHub repos.

### Contact Page
Form for inquiries, social media links, and contact details.

*Note: Add actual screenshots by replacing placeholder images in the README.*

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repo.
2. Create a feature branch: `git checkout -b feature/amazing-feature`.
3. Commit changes: `git commit -m 'Add amazing feature'`.
4. Push to the branch: `git push origin feature/amazing-feature`.
5. Open a Pull Request.

Please follow the existing code style and add tests if applicable.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Santhosh Vodnala**  
- **Email**: [your.email@example.com](mailto:your.email@example.com)  
- **LinkedIn**: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)  
- **GitHub**: [github.com/Santhoshvodnala](https://github.com/Santhoshvodnala)  
- **Portfolio**: [Live Site](https://yourportfolio.com)  

Feel free to reach out for collaborations, questions, or just to say hi! 🌈

---

*Made with ❤️ and a lot of ☕ by Santhosh Vodnala.*