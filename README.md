# File Management Dashboard

A modern, responsive file management dashboard built with React, TypeScript, and Supabase. This application allows users to browse, search, sort, and manage files with a clean and intuitive interface.

## Features

- **File Browsing**: View files in a paginated table with sorting capabilities
- **Search Functionality**: Quickly find files using the search feature
- **File Upload**: Upload new files through a user-friendly dialog
- **Responsive Design**: Works on desktop and mobile devices
- **State Persistence**: Remembers user preferences like search terms and sort order
- **Error Handling**: Built-in error boundary for graceful error handling

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Routing**: React Router
- **Icons**: Lucide React
- **Backend**: Supabase (PostgreSQL + Storage)

## Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Supabase account and project

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Environment Setup**
   - Create a `.env` file in the root directory
   - Add your Supabase credentials:
     ```
     VITE_SUPABASE_URL=your-supabase-url
     VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
     ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── lib/             # Utility functions and configurations
├── pages/           # Page components
│   ├── Dashboard.tsx  # Main dashboard page
│   └── DetailList.tsx # Detailed file list view
├── App.tsx          # Main application component
└── main.tsx         # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Environment Variables

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous/public key

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Acknowledgements

- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
