import React from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import RoutesView from './routes.jsx';
import { FavoriteProvider } from './context/FavoriteContext.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-light dark:bg-dark text-dark dark:text-light">
      <FavoriteProvider>
        <Navbar />
        <main id="main-content" className="flex-1">
          <RoutesView />
        </main>
        <Footer />
      </FavoriteProvider>
    </div>
  );
}
