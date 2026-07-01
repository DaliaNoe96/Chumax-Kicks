import Container from "../../ui/Container";
import SectionTitle from "../../ui/SectionTitle";
import ProductCard from "../ProductCard";
import { products } from "../../../data/products";

function FeaturedProducts() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle subtitle="LO MÁS VENDIDO" title="Productos Destacados" />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;
