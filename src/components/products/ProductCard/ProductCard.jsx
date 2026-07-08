import Button from "../../ui/Button";
import ProductPrice from "../ProductPrice";
import ProductRating from "../ProductRating";

function ProductCard({ product }) {
  return (
    <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex h-52 items-center justify-center rounded-xl bg-zinc-900 text-6xl">
        👟
      </div>

      <p className="text-sm text-(--color-muted)">{product.brand}</p>

      <h3 className="mt-1 text-lg font-bold">{product.name}</h3>

      <ProductPrice price={product.price} oldPrice={product.oldPrice} />

      <ProductRating rating={product.rating} reviews={product.reviews} />

      <div className="mt-6">
        <Button>Agregar al carrito</Button>
      </div>
    </div>
  );
}

export default ProductCard;
