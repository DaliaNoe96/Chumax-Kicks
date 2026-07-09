function ProductBadge({ product }) {
  return (
    <div className="absolute left-4 top-4 flex flex-col gap-2">
      {product.isNew && (
        <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white">
          NUEVO
        </span>
      )}

      {product.discount > 0 && (
        <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
          -{product.discount}%
        </span>
      )}
    </div>
  );
}

export default ProductBadge;
