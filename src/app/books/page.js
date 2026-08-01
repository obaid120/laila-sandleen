import BookShop from "./bookShop"; // apne actual path ke mutabiq adjust karein
import { getCategories, getShopProducts } from "../actions/getHomeProducts";

export default async function BooksPage() {
  const categories = await getCategories();

  // Pehla page (10 products, koi category filter nahi = "All") server par hi fetch kar lete hain
  const { products: initialProducts, hasMore: initialHasMore } = await getShopProducts({
    page: 1,
    limit: 10,
  });

  return (
    <BookShop
      categories={categories}
      initialProducts={initialProducts}
      initialHasMore={initialHasMore}
    />
  );
}