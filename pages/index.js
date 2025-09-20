import Link from "next/link";

export default function Home({ products }) {
  return (
    <div className="container">
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="product-card">
              <img src={product.image} alt={product.title} />
              <h2>{product.title}</h2>
              <p>$ {product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch("https://fakestoreapi.com/products?_limit=6");
  const products = await res.json();

  return { props: { products } };
}
