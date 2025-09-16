# Project Context

## Overview
This is a rapid prototyping web application built with Adobe Spectrum Web Components. It's designed for quick UI/UX experimentation and demonstration purposes without any backend dependencies.

## Technology Stack
- **UI Framework**: Adobe Spectrum Web Components (v0.48.0)
- **Development Server**: web-dev-server
- **Data**: Mock/static data only
- **Build Tools**: None (using native ES modules)

## Project Intent
This application serves as a lightweight prototyping environment for:
1. Testing Spectrum component interactions and layouts
2. Creating UI mockups and demonstrations
3. Experimenting with design patterns using Adobe's design system
4. Building quick proof-of-concepts without backend complexity

## Key Features
- Dashboard-style layout with navigation components
- Project management interface with cards and status tracking
- Modal dialogs for data entry
- Responsive grid layouts
- Theme-aware components following Spectrum design guidelines

## Development Commands
- `npm start` Start the development server with hot reload
- The app runs on http://localhost:8080
- Do not try to start the app with `npm run start` - I'm  starting it externally.


## Architecture Decisions
- **No Build Step**: Using native ES modules for simplicity
- **Component-First**: All UI built with Spectrum Web Components
- **Mock Data**: All data is hardcoded in `app.js` for easy modification
- **Single Page**: Everything runs from `index.html` without routing

## File Structure
```
/
├── index.html              # Main HTML file with layout structure
├── app.js                  # Application logic and mock data
├── package.json            # Dependencies and scripts
├── web-dev-server.config.mjs # Dev server configuration
└── CLAUDE.md              # This file - project context
```

## Mock Data Structure
The app uses mock project data with the following schema:
- Projects with status, progress, team members, and priority
- Statistics for dashboard metrics
- Simulated user interactions without persistence

## Future Considerations
This is intentionally kept simple for prototyping. If extending:
- Keep using mock data for portability
- Add more Spectrum components as needed
- Maintain the no-build, no-backend philosophy
- Use localStorage if persistence is needed for demos

## Notes for AI Assistants
- This is a prototype/demo application - prioritize speed and simplicity
- Always use Spectrum Web Components for UI elements
- Mock data should be realistic but doesn't need backend integration
- Focus on visual demonstration over production-ready code
- The application should remain self-contained and work offline