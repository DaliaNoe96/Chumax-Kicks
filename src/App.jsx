import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import BrandSection from "./components/brands/BrandSection";
import FeaturedProducts from "./components/products/FeaturedProducts";

function App() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <Navbar />
      <Hero />
      // <BrandSection />
      <FeaturedProducts />
    </div>
  );
}
export default App;
