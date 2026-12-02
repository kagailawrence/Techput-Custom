import { Category } from "@/types/category";
import categories from "@/data/categories.json";
import { normalizeCategoryImage } from "@/lib/media";

const data: Category[] = (categories as Category[]).map(normalizeCategoryImage);

export default data;
