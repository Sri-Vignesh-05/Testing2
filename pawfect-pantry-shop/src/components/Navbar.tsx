import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, ShoppingCart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Pet Street, Mumbai, India 400001</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@pawsomepet.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <Link to="/" className="text-2xl font-bold text-primary hover:scale-105 transition-transform">
              🐾 PawsomePet
            </Link>

            {/* Category Links */}
            <div className="hidden lg:flex items-center gap-1">
              <Link to="/category/dogs">
                <Button variant="ghost" className="hover:bg-primary/10">
                  Dogs
                </Button>
              </Link>
              <Link to="/category/cats">
                <Button variant="ghost" className="hover:bg-primary/10">
                  Cats
                </Button>
              </Link>
              <Link to="/category/birds">
                <Button variant="ghost" className="hover:bg-primary/10">
                  Birds
                </Button>
              </Link>
              <Link to="/category/fish">
                <Button variant="ghost" className="hover:bg-primary/10">
                  Fish
                </Button>
              </Link>
            </div>

            <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:flex">
              <div className="relative w-full">
                <Input
                  type="search"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Button
                  type="submit"
                  size="icon"
                  variant="ghost"
                  className="absolute right-0 top-0"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>

            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative">
                <Button variant="outline" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mt-4 md:hidden">
            <div className="relative w-full">
              <Input
                type="search"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
              <Button
                type="submit"
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
