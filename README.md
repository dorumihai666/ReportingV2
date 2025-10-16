# ReportingV2 - Modern Analytics Dashboard

A modern, responsive reporting application built with React, TypeScript, and Tailwind CSS. This application provides a comprehensive analytics dashboard for creating, managing, and viewing reports with a clean, intuitive interface.

## 🚀 Features

### 🎨 Modern UI/UX
- **Dark Sidebar Navigation** - Clean, high-contrast dark theme with smooth hover effects
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern Button Components** - Consistent, accessible button styling throughout the app
- **Collapsible Sidebar** - Space-efficient navigation that can be collapsed/expanded

### 📊 Report Management
- **Create Reports** - Build custom analytics reports with multiple chart types
- **View & Edit Reports** - Open, view, and edit existing reports with real-time updates
- **Save & Rename** - Save reports with custom titles and descriptions
- **Report Types** - Support for Time Series, Comparison, Breakdown, and Funnel reports

### 🎯 Dashboard Builder
- **Component Import** - Import components from saved reports to build custom dashboards
- **Drag & Drop Interface** - Intuitive dashboard building experience
- **Real-time Preview** - See changes as you build your dashboard

### 🔧 Advanced Features
- **Create Dropdown** - Quick access to create Reports, Dashboards, Sync, Signals, and Audiences
- **Recent Reports** - Quick access to recently viewed reports
- **Search Functionality** - Search across all reports and content
- **Keyboard Shortcuts** - Ctrl+S to save reports, efficient workflow
- **Auto-save** - Automatic saving of changes with unsaved changes detection

### 📈 Analytics & Visualization
- **Interactive Charts** - Powered by Recharts for beautiful, interactive data visualization
- **Multiple Chart Types** - Line charts, bar charts, pie charts, and more
- **Data Tables** - Sortable, filterable data tables for detailed analysis
- **Metric Cards** - Key performance indicators displayed in clean metric cards

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS for utility-first styling
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for seamless navigation
- **State Management**: Custom hooks for local state management
- **Storage**: Local Storage for data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/doru.mihai/ReportingV2.git
   cd ReportingV2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Modern button component
│   ├── Layout.tsx      # Main layout with sidebar and navigation
│   ├── MetricCard.tsx  # Metric display cards
│   ├── LineChart.tsx   # Chart components
│   └── ...
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── ReportCreation.tsx  # Report creation interface
│   ├── ReportViewer.tsx    # Report viewing and editing
│   ├── ContentManagement.tsx  # Reports list and management
│   └── ...
├── hooks/              # Custom React hooks
│   └── useReports.ts   # Report management logic
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── index.css          # Global styles and Tailwind imports
```

## 🎨 Design System

The application follows a modern design system with:

- **Color Palette**: Professional grays, blues, and accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Components**: Reusable, accessible components with consistent styling
- **Animations**: Smooth transitions and hover effects

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory for any environment-specific configurations:

```env
VITE_APP_TITLE=ReportingV2
VITE_API_URL=http://localhost:3001
```

### Tailwind Configuration
The project uses Tailwind CSS with custom configuration in `tailwind.config.js`. You can customize colors, fonts, and other design tokens here.

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full sidebar navigation with all features
- **Tablet**: Collapsible sidebar with touch-friendly interface
- **Mobile**: Mobile-optimized navigation and layouts

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist/` folder to Netlify
3. Configure redirects for client-side routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Recharts](https://recharts.org/) - Chart library
- [Lucide React](https://lucide.dev/) - Icon library
- [Vite](https://vitejs.dev/) - Build tool

---

Built with ❤️ using modern web technologies