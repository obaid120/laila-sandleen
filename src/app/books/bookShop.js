"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import SectionDivider from "../../components/sectionDivider";
import {
    LayoutGrid,
    BookOpen,
    BookMarked,
    Shirt,
    Watch,
    Image as ImageIcon,
    Package,
    Gift,
    Brain,
    Briefcase,
    Atom,
    Cross,
    Landmark,
    Feather,
    Sparkles,
    Gem,
    ChevronLeft,
    ChevronRight,
    Loader2,
} from "lucide-react";
import { getShopProducts } from "../actions/getHomeProducts";

// Static icon mapping — category ka "name" ya "slug" match karke icon show hoga.
// Agar koi naya category aaye jo yahan list nahi, LayoutGrid fallback use hoga.
const CATEGORY_ICONS = {
    all: LayoutGrid,
    books: BookOpen,
    fiction: Feather,
    "non-fiction": BookMarked,
    nonfiction: BookMarked,
    "self help": Brain,
    "self-help": Brain,
    "business & finance": Briefcase,
    "business and finance": Briefcase,
    business: Briefcase,
    finance: Briefcase,
    "science & technology": Atom,
    "science and technology": Atom,
    science: Atom,
    technology: Atom,
    "religion & spirituality": Cross,
    "religion and spirituality": Cross,
    religion: Cross,
    spirituality: Sparkles,
    history: Landmark,
    apparel: Shirt,
    accessories: Watch,
    "art prints": ImageIcon,
    "art-prints": ImageIcon,
    collectibles: Package,
    "mystery boxes": Gift,
    "mystery-boxes": Gift,
    gift: Gem,
};

function getCategoryIcon(nameOrSlug = "") {
    const key = nameOrSlug.toLowerCase().trim();
    return CATEGORY_ICONS[key] || LayoutGrid;
}

const PAGE_SIZE = 10;

/**
 * BookShop
 * Props:
 *  - categories: array from getCategories() -> [{ id, name, slug }, ...]
 *  - initialProducts: array from first getShopProducts() server call (max 10 items)
 *  - initialHasMore: boolean, batay ke aur products bache hain ya nahi
 *
 * NOTE: getShopProducts ka exact signature mujhe pata nahi (file share nahi hui),
 * isliye maine assume kiya: getShopProducts({ category, page, limit }) => { products, hasMore }
 * Agar aapka function alag shape return karta hai to sirf "fetchProducts" wala
 * hissa neeche adjust kar lena, baqi UI same rahega.
 */
export default function BookShop({ categories = [], initialProducts = [], initialHasMore = false }) {
    const [activeCategory, setActiveCategory] = useState("all");
    const [products, setProducts] = useState(initialProducts);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [isPending, startTransition] = useTransition();

    // "id" wahi hai jo aapki categories table se aata hai (DB primary key).
    // "All" ke liye sentinel id "all" use kiya hai jo backend ko categoryId=undefined bhejega.
    const allCategories = [{ id: "all", name: "All" }, ...categories];

    async function fetchProducts({ categoryId, nextPage, replace }) {
        const { products: list, hasMore: more } = await getShopProducts({
            categoryId: categoryId === "all" ? undefined : categoryId,
            page: nextPage,
            limit: PAGE_SIZE,
        });

        setProducts((prev) => (replace ? list : [...prev, ...list]));
        setHasMore(more);
    }

    function handleCategoryClick(id) {
        if (id === activeCategory) return;
        setActiveCategory(id);
        setPage(1);
        startTransition(() => {
            fetchProducts({ categoryId: id, nextPage: 1, replace: true });
        });
    }

    function handleShowMore() {
        const next = page + 1;
        setPage(next);
        startTransition(() => {
            fetchProducts({ categoryId: activeCategory, nextPage: next, replace: false });
        });
    }

    function scrollCategories(direction) {
        const el = document.getElementById("category-scroll");
        if (!el) return;
        el.scrollBy({ left: direction * 240, behavior: "smooth" });
    }

    return (
        <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center  py-4 mb-10">
                <h1 className="text-4xl  font-serif tracking-widest uppercase font-bold text-[var(--text-color)]">
                    The sandleen shop
                </h1>
                <SectionDivider />
                <p className="text-3xl mt-2  text-center font-serif text-gray-600">
                    Where the stories. Own a piece of the worlds.
                </p>
            </div>

            {/* Category pills */}
            <div className="relative mb-8 flex items-center gap-2">
                <button
                    onClick={() => scrollCategories(-1)}
                    className="hidden md:flex cursor-pointer h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-300  text-gray-700 hover:[var(--primary-button-color)] hover:text-[var(--primary-button-color)]"
                    aria-label="Scroll categories left"
                >
                    <ChevronLeft size={18} />
                </button>

                <div
                    id="category-scroll"
                    className="scrollbar-hide flex flex-1 gap-3 overflow-x-auto scroll-smooth px-1 py-1"
                >
                    {allCategories.map((cat) => {
                        const Icon = getCategoryIcon(cat.name);
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.id)}
                                className={`flex h-28 w-28 shrink-0 flex-col cursor-pointer items-center justify-center gap-2 rounded-2xl  px-3 text-center text-xs font-medium transition-all sm:h-32 sm:w-32 sm:text-sm
                                    ${isActive
                                        ? " text-[var(--primary-button-color)] "
                                        : "border-gray-300  text-gray-700 hover:border-[var(--primary-button-color)] hover:shadow-sm"
                                    }`}
                            >
                                <span className="flex h-8 w-8 items-center justify-center leading-none">
                                    <Icon size={34} className="shrink-0" />
                                </span>
                                <span className="flex h-10 max-w-full items-center justify-center whitespace-normal break-words leading-tight">
                                    {cat.name}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <button
                    onClick={() => scrollCategories(1)}
                    className="hidden md:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-300  text-gray-700 hover:border-[var(--primary-button-color)] hover:text-[var(--primary-button-color)] cursor-pointer"
                    aria-label="Scroll categories right"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 ">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        href={`/books/${product.id}`}
                        className="group rounded-xl p-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
                    >
                        <div className="w-full aspect-square bg-gray-100 rounded-md mb-3 overflow-hidden flex items-center justify-center">
                            {product.cover_image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={product.cover_image}
                                    alt={product.name || product.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-gray-300 text-xs">No image</span>
                            )}
                        </div>
                        <p className="text-sm font-medium line-clamp-2">
                            {product.name || product.title}
                        </p>
                        {product.price && (
                            <p className="text-sm text-gray-600 mt-1">${product.price}</p>
                        )}
                    </Link>
                ))}
            </div>

            {products.length === 0 && !isPending && (
                <p className="text-center text-gray-400 py-10">No products found.</p>
            )}

            {/* Show More */}
            {hasMore && (
                <div className="flex justify-center mt-8">
                    <button
                        onClick={handleShowMore}
                        disabled={isPending}
                        className="flex items-center gap-2 px-6 py-2 rounded-full border border-black font-medium hover:bg-black hover:text-white transition-colors disabled:opacity-50"
                    >
                        {isPending && <Loader2 size={16} className="animate-spin" />}
                        Show More
                    </button>
                </div>
            )}
        </section>
    );
}