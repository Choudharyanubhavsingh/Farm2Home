const ProductCard = ({ product }) => {
  if (!product) return null;

  // ✅ SAFE IMAGE HANDLING
  let imageSrc = "";

  if (product.image) {
    if (Array.isArray(product.image) && product.image.length > 0) {
      imageSrc = product.image[0];
    } else if (typeof product.image === "string") {
      imageSrc = product.image;
    }
  }

  return (
    <div className="product-card">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={product.name}
          className="product-image"
        />
      )}

      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>₹{product.offerPrice}</p>
    </div>
  );
};

export default ProductCard;
