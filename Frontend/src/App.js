// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './style.css';

import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import HistoryView from './components/HistoryView';
import LoginView from './components/LoginView';
import QuestionMapView from './components/QuestionMapView';
import CategoryList from './components/CategoryList';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            {/* Login route (not protected) */}
            <Route path="/login" element={<LoginView />} />

            {/* All other routes are protected */}
            <Route path="/*" element={
              <ProtectedRoute>
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomeView />} />
                  <Route path="/history" element={<HistoryView />} />
                  <Route path="/ask-more" element={<QuestionMapView key={window.location.search} />} />
                  <Route path="/categories" element={<CategoryList />} />
                  <Route
                    path="/question-map"
                    element={<QuestionMapView key={window.location.search} />}
                  />

                </Routes>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
