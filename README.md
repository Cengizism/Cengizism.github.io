# Cengiz Ulusoy Portfolio

A minimal, sophisticated portfolio website built with React and Vite.

> "Simplicity is the ultimate sophistication" — Leonardo da Vinci

## Features

- 🎨 Clean, minimal design with subtle particle animation background
- 📱 Responsive card-based layout
- ⚡ Fast development with Vite
- 🧩 Modular component structure

## Project Structure

```
src/
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
└── components/
    ├── ParticleBackground.jsx   # Canvas particle animation
    ├── Card.jsx                 # Main card container
    ├── Header.jsx               # Profile photo, name, title
    ├── Navigation.jsx           # Section tabs
    ├── Footer.jsx               # Quote footer
    └── sections/
        ├── AboutSection.jsx     # About me content
        ├── SkillsSection.jsx    # Skills by category
        ├── WorkSection.jsx      # Work experience
        └── ContactSection.jsx   # Contact information
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

### Content
- Edit section components in `src/components/sections/` to update content
- Update profile image URL in `Header.jsx`
- Modify skills, work history, and contact info in their respective components

### Styling
- Colors use rgba values for consistent opacity-based hierarchy
- Background: `#fafafa`
- Text opacity ranges from 0.2 (subtle) to 0.85 (prominent)
- Borders and shadows are intentionally minimal

### Particle Background
- Adjust `particleCount` in `ParticleBackground.jsx` for density
- Modify velocity values for animation speed
- Change connection distance threshold for line density

## Using with Claude Code

This project is structured for easy collaboration with Claude Code:

```bash
# Start Claude Code in the project directory
claude

# Ask Claude to help with tasks like:
# - "Add a dark mode toggle"
# - "Create a projects section with images"
# - "Add page transitions between sections"
# - "Make the particle background respond to mouse"
```

## Tech Stack

- React 18
- Vite 5
- Vanilla CSS (inline styles for simplicity)

## License

MIT
