import Container from "../../ui/Container";
import SectionTitle from "../../ui/SectionTitle";
import { brands } from "../../../data/brands";
function BrandSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle subtitle="NUESTRAS MARCAS" title="Marcas Destacadas" />

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div className="space-y-2">
              <p className="font-semibold">{brand.name}</p>

              <p className="text-sm text-(--color-muted)">{brand.slug}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BrandSection;
