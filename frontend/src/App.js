import React from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Artworks from './pages/Artworks';
import Collections from './pages/Collections';
import Events from './pages/Events';
import About from './pages/About';

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminArtworks from './pages/admin/AdminArtworks';
import AdminArtists from './pages/admin/AdminArtists';
import AdminCollections from './pages/admin/AdminCollections';
import AdminEvents from './pages/admin/AdminEvents';
import AdminContent from './pages/admin/AdminContent';
import AdminNewsletter from './pages/admin/AdminNewsletter';

function App() {
  return (
    <div className="App bg-black min-h-screen">
      <BrowserRouter>
        <Routes>
          {/* Admin routes without header/footer */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/artworks" element={<AdminArtworks />} />
          <Route path="/admin/artists" element={<AdminArtists />} />
          <Route path="/admin/collections" element={<AdminCollections />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/newsletter" element={<AdminNewsletter />} />
          
          {/* Public routes with header/footer */}
          <Route path="/*" element={
            <>
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/artworks" element={<Artworks />} />
                  <Route path="/collections" element={<Collections />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/about" element={<About />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;