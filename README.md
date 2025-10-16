# Reporting App

A modern reporting application built with React, TypeScript, and Tailwind CSS, designed to create and manage reports with a beautiful, intuitive interface.

## Features

### Report Creation Interface
- **Customizable Metrics**: Add and remove activity and engagement metrics
- **Interactive Charts**: Line charts with multiple data series and country comparisons
- **Data Tables**: Comprehensive tables showing audience engagement metrics
- **Real-time Customization**: Live preview of changes as you modify report settings
- **Engagement Criteria**: Configure when companies are considered "engaged"

### Content Management Interface
- **Content Listing**: View all reports, dashboards, and charts in one place
- **Advanced Filtering**: Filter by editors, space, type, project, and modification date
- **Sorting Options**: Sort content by relevance, date, views, etc.
- **Editor Management**: See who has access to each piece of content
- **Type-based Organization**: Different icons and categorization for different content types

### Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean Interface**: Inspired by modern analytics platforms like Dreamdata
- **Intuitive Navigation**: Easy switching between report creation and content management
- **Professional Styling**: Consistent design system with Tailwind CSS

## Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Beautiful, composable charts for React
- **Lucide React** - Beautiful & consistent icon toolkit
- **React Router** - Client-side routing

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout with navigation
│   ├── MetricCard.tsx  # Individual metric display cards
│   ├── LineChart.tsx   # Line chart component
│   ├── DataTable.tsx   # Data table component
│   └── ContentItem.tsx # Content list item component
├── pages/              # Main page components
│   ├── ReportCreation.tsx    # Report creation interface
│   └── ContentManagement.tsx # Content management interface
├── App.tsx             # Main app component with routing
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## Key Components

### Report Creation
- **Customization Panel**: Left sidebar for configuring metrics and filters
- **Data Visualization**: Right panel showing charts and tables
- **Metric Cards**: Summary statistics at the top
- **Interactive Charts**: Multi-series line charts with country data
- **Data Tables**: Detailed engagement metrics by country

### Content Management
- **Content List**: Main area showing all content items
- **Filter Sidebar**: Right panel with filtering options
- **Type Icons**: Visual indicators for different content types
- **Editor Avatars**: Color-coded avatars showing content editors

## Customization

The app is built with modularity in mind. You can easily:

- Add new metric types in the report creation interface
- Extend the filtering options in content management
- Customize the color scheme by modifying Tailwind config
- Add new chart types using Recharts
- Integrate with real data sources

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
