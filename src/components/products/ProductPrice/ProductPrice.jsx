function ProductPrice({ price, oldPrice }) {
  return (
    <div className="mt-4 flex items-center gap-3">
      <span className="text-2xl font-black">S/ {price}</span>

      <span className="text-(--color-muted) line-through">S/ {oldPrice}</span>
    </div>
  );
}

export default ProductPrice;
