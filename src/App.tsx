import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import EventsPage from './pages/EventsPage';
import DashboardPage from './pages/DashboardPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode, requireOfficer?: boolean }> = ({ 
  children, 
  requireOfficer = false 
}) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (requireOfficer && user?.role !== 'officer') {
    return <Navigate to="/" />;
  }
  
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute requireOfficer={true}>
                <DashboardPage />
              </ProtectedRoute>
            } 
          />
          <Route path="/about" element={
            <div className="min-h-screen bg-gray-50 py-16">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-6">About IEEE Student Branch</h1>
                  <div className="prose prose-lg text-gray-700">
                    <p>
                      The IEEE Student Branch is a dynamic community of technology enthusiasts, engineers, 
                      and innovators dedicated to advancing technology for humanity. We organize technical 
                      events, workshops, seminars, and competitions that foster learning and innovation.
                    </p>
                    <p>
                      Our mission is to provide students with opportunities to enhance their technical skills, 
                      network with industry professionals, and contribute to technological advancement through 
                      collaborative learning and research.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          } />
          <Route path="/contact" element={
            <div className="min-h-screen bg-gray-50 py-16">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
                  <div className="text-gray-700 space-y-4">
                    <p><strong>Email:</strong> ieee@university.edu</p>
                    <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                    <p><strong>Address:</strong> University Campus, Room 201</p>
                  </div>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;