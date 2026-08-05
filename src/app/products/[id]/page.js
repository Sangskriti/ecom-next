import { products } from "@/data/products";
import Footer from "@/components/Footer";
import ProductView from "@/components/ProductView";

export default async function ProductDetailsPage({ params }) {
  const { id } = await params;

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
      </div>
    );
  }

  
  const relatedProducts = products.filter((item) => item.id !== product.id);

  return (
    <>
      <ProductView product={product} relatedProducts={relatedProducts} />
      <Footer />
    </>
  );
}