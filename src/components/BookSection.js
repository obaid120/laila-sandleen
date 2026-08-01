import { getCategories, getProducts } from "../app/actions/getHomeProducts";
import CategoryTabs from "./CategoryTabs";
import SectionDivider from "../components/sectionDivider";

export default async function BookSection() {

  const categories = await getCategories();
  const products = await getProducts();

  return (
    <section className="max-w-7xl mx-auto py-16">

      <h2 className="text-center tracking-widest uppercase text-4xl font-bold mb-8 font-serif text-[var(--text-color)]">
        Top Books in Worldwide
      </h2>
      <SectionDivider />

      <CategoryTabs
        categories={categories}
        products={products}
      />

    </section>
  );
}