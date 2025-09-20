export default function ProductDetails({ description }) {
  return (
    <div className="product-section">
      <h2>Product Details</h2>
      <p>{description}</p>
    </div>
  );
}
