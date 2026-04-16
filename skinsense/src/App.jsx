import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Suspense, lazy } from 'react';
import { useAuth } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import ChatbotWidget from './components/ChatbotWidget';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SkinAnalysis = lazy(() => import('./pages/SkinAnalysis'));
const CarePlan = lazy(() => import('./pages/CarePlan'));

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

// Page Loader
const PageLoader = () => (
  <div className="fixed inset-0 bg-bg-primary z-50 flex flex-col items-center justify-center">
    <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan animate-pulse">
      Skinwise
    </div>
    <div className="w-48 h-1 bg-glass mt-4 rounded overflow-hidden">
      <div className="h-full bg-gradient-to-r from-accent-pink to-accent-cyan w-1/2 animate-[pulse_1s_ease-in-out_infinite]"></div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative text-text-primary bg-bg-primary">
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Navigate to="/login" replace />} />
              <Route path="/analysis" element={
                <ProtectedRoute>
                  <SkinAnalysis />
                </ProtectedRoute>
              } />

              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/care-plan" element={
                <ProtectedRoute>
                  <CarePlan />
                </ProtectedRoute>
              } />
            </Routes>
          </Suspense>
        </main>

        <ChatbotWidget />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(13,13,26,0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'white',
            },
            success: {
              iconTheme: {
                primary: '#00d4ff',
                secondary: 'white',
              },
            },
            error: {
              iconTheme: {
                primary: '#ff6b9d',
                secondary: 'white',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
