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
            <div
              key={brand.id}
              className="rounded-xl border border-(--color-border) bg-(--color-surface) p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-(--color-primary)"
            >
              <div className="space-y-2">
                <p className="font-semibold">{brand.name}</p>
                <p className="text-sm text-(--color-muted)">{brand.slug}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BrandSection;
