import { useEffect, useState } from "react";

export default function ProductSuggestions({ category }) {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/category/${category}?limit=3`)
      .then((res) => res.json())
      .then((data) => setSuggestions(data));
  }, [category]);

  return (
    <div className="product-section">
      <h2>Suggested Products</h2>
      <div className="product-grid">
        {suggestions.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.title} width={100} />
            <p>{p.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
