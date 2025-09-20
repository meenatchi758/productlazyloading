import dynamic from "next/dynamic";

// Lazy load components
const ProductDetails = dynamic(() => import("../../components/ProductDetails"));
const ProductReviews = dynamic(() => import("../../components/ProductReviews"));
const ProductSuggestions = dynamic(() => import("../../components/ProductSuggestions"));

export default function ProductPage({ product }) {
  return (
    <div className="container">
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width={300} />

      <ProductDetails description={product.description} />
      <ProductReviews productId={product.id} />
      <ProductSuggestions category={product.category} />
    </div>
  );
}

// SSG dynamic paths
export async function getStaticPaths() {
  const res = await fetch("https://fakestoreapi.com/products?_limit=6");
  const products = await res.json();
  const paths = products.map((p) => ({ params: { id: p.id.toString() } }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
  const product = await res.json();

  return { props: { product } };
}
