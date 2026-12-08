import { PRODUCTS } from "../../../components/catalog";
import ProductView from "../../../components/ProductView";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export default function ProductPage() {
  return <ProductView />;
}
