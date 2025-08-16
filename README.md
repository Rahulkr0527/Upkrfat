# UPKRAFT Dashboard

A modern, responsive React dashboard for the UPKRAFT tutoring platform. This application provides a comprehensive interface for piano tutors to manage their students, courses, and performance metrics.

## Features

### 🎹 Tutor Dashboard
- **Profile Management**: Professional tutor profile with stats (students, courses, rewards)
- **Student Overview**: Total active students with CSAT scores
- **Course Performance**: Visual performance metrics with circular progress charts
- **Assignment Tracking**: Assignment completion rates monitoring

### 📊 Analytics & Metrics
- **Performance Charts**: Overall course and student performance visualization
- **Feedback System**: Pending feedback tracking with actionable buttons
- **Statistics Cards**: Key metrics display with purple-themed numbers

### 📅 Schedule Management
- **Upcoming Lessons**: Comprehensive lessons table with date, time, course, and student details
- **Calendar Integration**: Easy-to-read lesson scheduling

### 💰 Referral Program
- **Refer & Earn**: Dedicated referral section with rewards information
- **Visual Elements**: Engaging graphics and call-to-action buttons

### 🎨 Design Features
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with gradient backgrounds
- **Purple Theme**: Consistent purple (#6B3CE0) color scheme for numbers and metrics
- **Component-Based Architecture**: Modular React components for maintainability

## Tech Stack

- **Frontend**: React 19.1.1
- **Styling**: CSS3 with Flexbox and Grid
- **Icons**: Emoji-based icons for better compatibility
- **Build Tool**: Create React App
- **Testing**: React Testing Library

## Components Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard container
│   ├── Sidebar.js           # Navigation sidebar
│   ├── Header.js            # Top header with search and user info
│   ├── MainContent.js       # Main content area
│   ├── ProfileCard.js       # Tutor profile card
│   ├── StatsCards.js        # Statistics display cards
│   ├── UpcomingLessons.js   # Lessons table
│   ├── PerformanceCharts.js # Performance visualization
│   ├── ReferEarn.js         # Referral program section
│   └── FeedbackComponent.js # Feedback pending section
└── App.js                   # Main application component
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rahulkr0527/Upkrfat.git
   cd Upkrfat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Responsive Design

The dashboard is fully responsive with breakpoints:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px  
- **Mobile**: Below 768px

## Customization

### Colors
The main purple theme color can be changed by updating the CSS custom property:
```css
:root {
  --primary-purple: #6B3CE0;
}
```

### Images
Replace emoji placeholders with actual images by:
1. Adding image files to the `public` folder
2. Updating component image sources
3. Maintaining the existing CSS styling

---

## Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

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
