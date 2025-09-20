export default function ProductReviews({ productId }) {
  // Mock reviews
  const reviews = [
    { id: 1, text: "Great product!" },
    { id: 2, text: "Highly recommend." },
  ];

  return (
    <div className="product-section">
      <h2>Reviews</h2>
      {reviews.map((r) => (
        <p key={r.id}>{r.text}</p>
      ))}
    </div>
  );
}
