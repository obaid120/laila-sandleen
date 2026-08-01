import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import Link from "next/link";
import { Ephesis } from "next/font/google";
const ephesis = Ephesis({
  subsets: ["latin"],
  weight: "400",
});


export default function Footer() {
    return (
        <footer className="bg-gray-100 relative w-full  overflow-hidden">
            <div className="relative w-full h-[320px] overflow-hidden">
                <Image
                    src="/images/footer-image.jpg"
                    alt="Footer"
                    fill
                    priority
                />

                {/* Footer Content */}
                <div className="relative z-10 px-8 py-10">
                    <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.5fr_0.4fr_0.4fr_0.4fr_1fr_0.0fr] gap-10">

                        {/* Column 1 */}
                        <div className="text-center px-2">
                            <h2 className="text-4xl  font-serif font-bold text-[var(--text-color)] leading-tight">
                                Laila <br /> Sandleen
                            </h2>

                            <p className="mt-5 text-gray-600 text-sm leading-7">
                                Stories that question the world and stay with you.
                                Welcome to the universe of <strong>Laila Sandleen</strong>.
                            </p>

                            <div className="flex items-center gap-4 mt-6">
                                <a href="#" className="hover:text-[var(--primary-button-color)] transition">
                                    <FaFacebookF  />
                                </a>

                                <a href="#" className="hover:text-[var(--primary-button-color)] transition">
                                    <FaInstagram size={22} />
                                </a>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="text-center">
                            <h3 className="text-lg font-semibold mb-5 text-[var(--text-color)]">
                                Explore
                            </h3>

                            <div className="flex flex-col gap-3 text-gray-600">
                                <Link href="/books">Books</Link>
                                <Link href="/worlds">Worlds</Link>
                                <Link href="/about">About</Link>
                                <Link href="/blogs">Blogs</Link>
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="text-center">
                            <h3 className="text-lg font-semibold mb-5 text-[var(--text-color)]">
                                Help
                            </h3>

                            <div className="flex flex-col gap-3 text-gray-600">
                                <Link href="/faqs">FAQs</Link>
                                <Link href="/shipment-delivery">Shipment & Delivery</Link>
                                <Link href="/returns">Returns</Link>
                                <Link href="/payment">Payment</Link>
                                <Link href="/contact">Contact</Link>
                            </div>
                        </div>

                        {/* Column 4 */}
                        <div className="text-center">
                            <h3 className="text-lg font-semibold mb-5 text-[var(--text-color)]">
                                Legal
                            </h3>

                            <div className="flex flex-col gap-3 text-gray-600">
                                <Link href="/terms">Terms & Conditions</Link>
                                <Link href="/privacy-policy">Privacy Policy</Link>
                                <Link href="/copyright">Copyright</Link>
                                <Link href="/refund-policy">Refund Policy</Link>
                            </div>
                        </div>

                        {/* Column 5 */}
                        <div className="flex items-center">
                            <h1 className={`text-4xl ${ephesis.className} font-bold text-[var(--text-color)] text-center`}>
                               " Every story is a door. <br /> Every reader is a key. "
                            </h1>
                        </div>

                        {/* Column 6 (Empty) */}
                        <div></div>

                    </div>
                </div>
            </div>


            <div className=" relative text-center text-gray-600">

                &copy; {new Date().getFullYear()} My Bookstore. All rights reserved.
            </div>


        </footer>
    );
}