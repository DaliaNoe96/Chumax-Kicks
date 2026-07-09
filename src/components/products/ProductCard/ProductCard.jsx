import Button from "../../ui/Button";
import ProductBadge from "../ProductBadge";
import ProductPrice from "../ProductPrice";
import ProductRating from "../ProductRating";

function ProductCard({ product }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <ProductBadge product={product} />

      <div className="mb-5 flex h-52 items-center justify-center rounded-xl bg-zinc-900 text-6xl transition duration-300 group-hover:scale-105">
        👟
      </div>

      <p className="text-sm text-(--color-muted)">{product.brand}</p>

      <h3 className="mt-1 text-lg font-bold">{product.name}</h3>

      <ProductRating rating={product.rating} reviews={product.reviews} />

      <ProductPrice price={product.price} oldPrice={product.oldPrice} />

      {product.freeShipping && (
        <p className="mt-4 text-sm font-medium text-green-500">
          🚚 Envío gratis
        </p>
      )}

      <div className="mt-6">
        <Button>Agregar al carrito</Button>
      </div>
    </div>
  );
}

export default ProductCard;
