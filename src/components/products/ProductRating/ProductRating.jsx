function ProductRating({ rating, reviews }) {
  return (
    <div className="mt-2 text-sm text-(--color-muted)">
      ⭐ {rating} ({reviews} opiniones)
    </div>
  );
}

export default ProductRating;
