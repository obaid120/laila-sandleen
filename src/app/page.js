import Image from "next/image";
import Link from "next/link";
import HeroSection from "../components/heroSection";
import WorldSection from "../components/worldSection";
import BookSection from "../components/BookSection";
import SandleenLetterSection from "../components/SandleenLatterSection";






export default function Home() {
  return (
    <main>
      
      <HeroSection />
      <WorldSection />
      <BookSection />
            <SandleenLetterSection />

      <section className="bg-[var(--background)] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-serif font-bold mb-8 text-[var(--text-color)]">Latest Blog Posts</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Blog Post 1 */}
            <div className="bg-white p-6 shadow-md rounded-lg">
              <Image
                src="/blog1.jpg"
                alt="Blog Post 1"
                width={300}
                height={200}
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-color)]">Blog Post Title 1</h3>
              <p className="text-gray-600 mb-4">A brief description of Blog Post 1.</p>
              <Link href="/blog/post1" className="text-[#6b7b4c] font-semibold hover:underline">
                Read More
              </Link>
            </div>

            {/* Blog Post 2 */}
            <div className="bg-white p-6 shadow-md rounded-lg">
              <Image
                src="/blog2.jpg"
                alt="Blog Post 2"
                width={300}
                height={200}
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-color)] ">Blog Post Title 2</h3>
              <p className="text-gray-600 mb-4">A brief description of Blog Post 2.</p>
              <Link href="/blog/post2" className="text-[#6b7b4c] font-semibold hover:underline">
                Read More
              </Link>
            </div>

            {/* Blog Post 3 */}
            <div className="bg-white p-6 shadow-md rounded-lg">
              <Image
                src="/blog3.jpg"
                alt="Blog Post 3"
                width={300}
                height={200}
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-color)]">Blog Post Title 3</h3>
              <p className="text-gray-600 mb-4">A brief description of Blog Post 3.</p>
              <Link href="/blog/post3" className="text-[#6b7b4c] font-semibold hover:underline">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}



