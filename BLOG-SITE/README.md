# BLOG-SITE - Personal Blog Application

A React-based personal blog built with component-driven architecture using props to pass data through the component tree.

## Project Structure

### Component Hierarchy
```
App
├── Header (receives: author props)
├── About (receives: author props)
└── ArticleList (receives: articles props)
    └── Article (receives: article props)
```

### Files

- **`src/blog.js`** - Data file containing author information and articles
- **`src/App.js`** - Root component that imports blog data and passes props to child components
- **`src/components/Header.jsx`** - Displays blog title and author header information
- **`src/components/About.jsx`** - Shows author biography and contact information
- **`src/components/ArticleList.jsx`** - Renders list of articles, maps to Article components
- **`src/components/Article.jsx`** - Individual article card component

## Running the Project

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm start
```
Opens at [http://localhost:3000](http://localhost:3000)

### Run Tests
```bash
npm test
```

## Key Features

- **Props-based Data Flow**: Author and article data passed from App to child components
- **Reusable Components**: Each component is independently designed and reusable
- **Responsive Design**: Mobile-friendly layout with CSS Grid
- **Test Coverage**: Jest tests verify component rendering and props passing

## How It Works

1. `Blog.js` exports author and articles data as constants
2. `App.js` imports this data and passes it as props to child components
3. Each component receives and displays the data it needs
4. Components are self-contained and testable

## Component Details

### Header
- **Props**: `author` object
- **Displays**: Author name, title, location

### About
- **Props**: `author` object
- **Displays**: Author biography, contact links

### ArticleList
- **Props**: `articles` array
- **Displays**: List of articles by mapping to Article components

### Article
- **Props**: `article` object (individual article)
- **Displays**: Article title, summary, topic, date

## Technologies Used

- React 19.2.5
- React Testing Library
- Jest
- CSS3

## Author

Created as part of React Components and Props learning lab.
