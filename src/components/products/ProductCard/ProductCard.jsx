import Button from "../../ui/Button";

function ProductCard({ product }) {
  return (
    <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex h-52 items-center justify-center rounded-xl bg-zinc-900 text-6xl">
        👟
      </div>

      <p className="text-sm text-(--color-muted)">{product.brand}</p>

      <h3 className="mt-1 text-lg font-bold">{product.name}</h3>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-2xl font-black">S/ {product.price}</span>

        <span className="text-(--color-muted) line-through">
          S/ {product.oldPrice}
        </span>
      </div>

      <div className="mt-2">⭐ {product.rating}</div>

      <div className="mt-6">
        <Button>Agregar al carrito</Button>
      </div>
    </div>
  );
}

export default ProductCard;
