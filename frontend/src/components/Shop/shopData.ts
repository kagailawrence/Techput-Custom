import { Product } from "@/types/product";
import products from "@/data/products.json";
import { normalizeProductImages } from "@/lib/media";

const shopData: Product[] = (products as Product[]).map(normalizeProductImages);

export default shopData;
