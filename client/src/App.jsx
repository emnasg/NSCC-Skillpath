import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { QueryProvider } from './components/providers/QueryProvider.jsx';
import { ThemeProvider } from './components/providers/ThemeProvider.jsx';
import { AuthProvider } from './auth/AuthProvider.jsx';
import { AppRoutes } from './routes/AppRoutes.jsx';
import './styles/globals.css';

function App() {
  return (
    <BrowserRouter>
      <QueryProvider>
        <ThemeProvider>
          <AuthProvider>
            <AppRoutes />
            <Toaster position="bottom-right" richColors />
          </AuthProvider>
        </ThemeProvider>
      </QueryProvider>
    </BrowserRouter>
  );
}

export default App;

