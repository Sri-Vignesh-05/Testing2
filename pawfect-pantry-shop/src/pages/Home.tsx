import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Quote from '@/components/Quote';
import heroImage from '@/assets/hero-image.jpg';
import dogFood from '@/assets/dog-food.jpg';
import catFood from '@/assets/cat-food.jpg';
import birdFood from '@/assets/bird-food.jpg';
import fishFood from '@/assets/fish-food.jpg';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  const categories = [
    {
      name: 'Dog Food',
      image: dogFood,
      path: '/category/dogs',
      description: 'Premium nutrition for your loyal companion',
    },
    {
      name: 'Cat Food',
      image: catFood,
      path: '/category/cats',
      description: 'Delicious meals for your feline friend',
    },
    {
      name: 'Bird Food',
      image: birdFood,
      path: '/category/birds',
      description: 'Nutritious seeds and pellets for birds',
    },
    {
      name: 'Fish Food',
      image: fishFood,
      path: '/category/fish',
      description: 'Quality food for healthy aquatic life',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Quote />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[500px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="PawsomePet - Your trusted pet food store"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
          </div>
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl animate-slide-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
                Welcome to <span className="text-primary">PawsomePet</span>
              </h1>
              <p className="text-xl mb-8 text-muted-foreground">
                Premium pet food for your beloved companions. Quality nutrition that pets love and owners trust.
              </p>
              <Button size="lg" className="text-lg" asChild>
                <a href="#categories">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">About PawsomePet</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At PawsomePet, we understand that your pets are family. That's why we're dedicated to providing 
                only the highest quality pet food products from trusted brands around the world.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With years of experience in pet nutrition, we carefully select every product to ensure your pets 
                get the best nutrition for a happy, healthy life. From premium dog and cat food to specialized 
                nutrition for birds and fish, we've got everything your pets need.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Shop by Category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Card
                  key={category.path}
                  className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {category.description}
                      </p>
                      <Button asChild className="w-full">
                        <Link to={category.path}>
                          View Products <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
