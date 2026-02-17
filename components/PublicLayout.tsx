import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { INSTITUTION_NAME } from '../constants';

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Courses', path: '/courses' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 z-50">
            <div className="w-10 h-10 bg-brand-900 flex items-center justify-center text-brand-gold font-serif font-bold text-xl">
              AH
            </div>
            <span className={`font-serif text-2xl font-semibold tracking-tight ${isScrolled || mobileMenuOpen ? 'text-brand-900' : 'text-brand-900 lg:text-brand-900'}`}>
              {INSTITUTION_NAME}
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-medium tracking-wide hover:text-brand-gold transition-colors ${location.pathname === link.path ? 'text-brand-gold' : 'text-brand-700'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/login">
              <Button size="sm" variant="primary">Portal Login</Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden z-50 text-brand-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 animate-fade-in lg:hidden">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path}
                className="font-serif text-3xl text-brand-900 hover:text-brand-gold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button size="md" variant="outline">Access Portal</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
               <div className="w-12 h-12 bg-white flex items-center justify-center text-brand-900 font-serif font-bold text-2xl mb-6">
                AH
              </div>
              <p className="text-slate-400 leading-relaxed text-sm">
                Dedicated to providing world-class Islamic education integrated with modern academic excellence. Cultivating leaders for tomorrow.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-lg text-brand-gold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Admissions', 'Academic Calendar', 'Faculty', 'Alumni', 'Careers'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg text-brand-gold mb-6">Programs</h4>
              <ul className="space-y-3">
                {['Hifz Program', 'Alim Course', 'Islamic Theology', 'Arabic Literature', 'Weekend School'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg text-brand-gold mb-6">Contact</h4>
              <address className="text-slate-400 text-sm not-italic space-y-3">
                <p>123 Knowledge Avenue,</p>
                <p>Academic District, 45000</p>
                <p className="pt-2">+1 (555) 123-4567</p>
                <p>admissions@alhikmah.edu</p>
              </address>
              <div className="mt-6 flex space-x-4">
                <Button variant="secondary" size="sm">Schedule Visit</Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} {INSTITUTION_NAME}. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Use</a>
              <a href="#" className="hover:text-slate-300">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};