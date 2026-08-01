"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

export default function SandleenLetterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: apna newsletter API/service yahan connect karein (Mailchimp, ConvertKit, etc.)
    console.log("Submitted email:", email);
  };

  return (
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.3 }}
  className="relative w-full mb-10 min-h-[320px] md:min-h-[380px] overflow-hidden rounded-2xl border border-gray-200 bg-[#F3EFE8] shadow-transition hover:shadow transition-shadow duration-300"
>
          {/* Background Image */}
      <Image
        src="/images/laterSection-bg.jpg"
        alt="A Door Between Realities - A Short Story"
        fill
        priority
        className=""
      />

      {/* Overlay tint so text stays readable on top of the image */}
      {/* <div className="absolute inset-0 bg-[#F3EFE8]/60" /> */}

      {/* Content on top of the image */}
      <div className="relative z-10 flex items-center  min-h-[400px] px-6 md:px-12 py-10">
        <div className="max-w-xl text-center">
          <h2 className="text-2xl md:text-3xl font-serif tracking-wide text-[#7a4a4a] uppercase mb-4">
            Join The Sandleen Letter
          </h2>
          <p className="text-gray-700 mb-6">
            Get a free exclusive short story when you join the Sandleen
            Letter.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-md border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#c98a8a] text-gray-700"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-md bg-[#c98a8a] hover:bg-[#b57575] text-white font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              UNLOCK THE STORY
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}