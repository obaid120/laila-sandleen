"use client";
import { Ephesis } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ephesis = Ephesis({
  subsets: ["latin"],
  weight: "400",
});

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden min-h-[70vh] md:min-h-screen">
      {/* Background image */}
      <Image
        src="/images/new-hero-banner.jpg"
        alt="Background"
        fill
        className="object-cover"
        priority
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content on top */}
      <motion.div
        initial={{
          opacity: 0,
          y: 60,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 sm:py-28 md:py-32">
        <h4 className={`${ephesis.className} text-2xl sm:text-3xl md:text-[3.25rem] text-[var(--text-color)] mb-2`}>Welcome to World of</h4>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold mb-4 text-[var(--text-color)]">LAILA SANDLEEN</h1>
        <p className="text-sm sm:text-base md:text-lg text-[var(--text-color)] mb-6 max-w-2xl">
          Stories for those who believe
          <br></br>
          reality has more than one door
        </p>
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Link
            href="/books"
            className="w-full sm:w-auto text-center px-6 py-3 bg-[#6b7b4c] text-white font-semibold rounded uppercase transition"
          >
            Read
          </Link>
          <Link
            href="/books"
            className="w-full sm:w-auto text-center px-6 py-3 bg-[var(--primary-button-color)] text-white font-semibold rounded uppercase transition"
          >
            Explore
          </Link>
          <Link
            href="/worlds"
            className="w-full sm:w-auto text-center px-6 py-3 bg-[#c8a087] text-white font-semibold uppercase rounded transition"
          >
            Books
          </Link>
        </div>
      </motion.div>
      <div className="mt-auto bg-[#FEF5E4] relative w-full flex flex-col md:flex-row items-center gap-4 p-4 md:p-6 border border-[var(--primary-button-color)]">

        <div className="flex items-center gap-3 flex-1">
          <div className="flex h-10 w-10 items-center justify-center ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7 text-[#c9b8ae]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div>
            <h3 className="font-serif text-base md:text-lg text-[#3b2f2a]">
              The Sandleen Letter
            </h3>
            <p className="text-xs text-[#5f514b]">
              Stories. Secrets. First access.
            </p>
          </div>
        </div>

        <form className="flex w-full md:w-auto gap-2 flex-col sm:flex-row items-center md:items-stretch">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-56 text-sm border border-[var(--primary-button-color)] px-3 py-2 outline-none rounded"
          />

          <button
            className="w-full sm:w-auto bg-[#e89a94] px-5 py-2 text-sm text-white font-semibold uppercase tracking-wide hover:bg-[#de8b84] rounded"
          >
            Join The Letter
          </button>
        </form>

      </div>
    </section>
    // <section >
    //   <div className="bg-[url('/images/new-hero-banner.jpg')] bg-cover mx-auto max-w-7xl">
    //     <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.

    //     </p>
    //   </div>
    // </section>
  );
}