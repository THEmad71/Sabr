import { Menu, X, Heart, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { path: '/', label: 'হোম' },
    { path: '/about', label: 'পরিচিতি' },
    { path: '/donations', label: 'হিসাব' },
    { path: '/#events', label: 'কার্যক্রম' },
    { path: '/volunteer', label: 'স্বেচ্ছাসেবক' },
    { path: '/contact', label: 'যোগাযোগ' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg py-3' 
          : 'bg-white/95 backdrop-blur-sm border-b border-border py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className={`w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                scrolled ? 'w-10 h-10' : 'w-12 h-12'
              }`}>
                <span className="text-white text-xl font-bold">ص</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full animate-pulse" />
            </div>
            <div>
              <span className={`font-bold text-primary block transition-all ${
                scrolled ? 'text-xl' : 'text-2xl'
              }`}>
                Sabr
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                মানবতার সেবায়
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg transition-all duration-300 group ${
                  isActive(link.path)
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {isActive(link.path) && (
                  <span className="absolute inset-0 bg-primary/10 rounded-lg" />
                )}
                <span className="absolute inset-0 bg-primary/5 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button 
              variant="outline"
              className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all"
              asChild
            >
              <Link to="/volunteer">
                <Heart className="w-4 h-4 mr-2" />
                যুক্ত হোন
              </Link>
            </Button>
            <Button 
              className="bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary text-secondary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105"
              asChild
            >
              <Link to="/donate">
                দান করুন
                <ChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-primary/10 transition-colors relative group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'
                }`} 
              />
              <X 
                className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-0'
                }`} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-2 pb-4">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-primary text-white'
                    : 'bg-white hover:bg-primary/10 text-foreground hover:text-primary'
                } transform ${
                  isMenuOpen 
                    ? 'translate-x-0 opacity-100' 
                    : '-translate-x-4 opacity-0'
                }`}
                style={{ 
                  transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms' 
                }}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="flex flex-col gap-2 mt-2">
              <Button 
                variant="outline"
                className="w-full border-2 border-primary/20 hover:border-primary hover:bg-primary/5"
                asChild
              >
                <Link to="/volunteer" onClick={() => setIsMenuOpen(false)}>
                  <Heart className="w-4 h-4 mr-2" />
                  যুক্ত হোন
                </Link>
              </Button>
              <Button 
                className="w-full bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary text-secondary-foreground shadow-lg"
                asChild
              >
                <Link to="/donate" onClick={() => setIsMenuOpen(false)}>
                  দান করুন
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}