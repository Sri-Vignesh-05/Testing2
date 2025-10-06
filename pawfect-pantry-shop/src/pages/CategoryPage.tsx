import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Quote from '@/components/Quote';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory } from '@/data/products';

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const products = category ? getProductsByCategory(category) : [];

  const categoryTitles: Record<string, string> = {
    dogs: 'Dog Food',
    cats: 'Cat Food',
    birds: 'Bird Food',
    fish: 'Fish Food',
  };

  const categoryTitle = category ? categoryTitles[category] : 'Products';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Quote category={category} />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">{categoryTitle}</h1>
            <p className="text-muted-foreground">
              Browse our selection of premium {categoryTitle.toLowerCase()}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
              />
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
