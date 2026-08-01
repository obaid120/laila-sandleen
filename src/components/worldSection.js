"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import SectionDivider from "./sectionDivider";

const storyData = [
    {
        title: "The Evolution of Code",
        description: "Explore the ideas",
        imageUrl: "/images/hero-flowers.png",
        link: "/books/book1",
    },
    {
        title: "The Evolution of Code",
        description: "Explore the ideas",
        imageUrl: "/images/hero-flowers.png",
        link: "/books/book1",
    },
    {
        title: "The Evolution of Code",
        description: "Explore the ideas",
        imageUrl: "/images/hero-flowers.png",
        link: "/books/book1",
    },
    {
        title: "The Evolution of Code",
        description: "Explore the ideas",
        imageUrl: "/images/hero-flowers.png",
        link: "/books/book1",
    },
];

export default function WorldSection() {
    return (
        <section className="bg-[#F3EFE8] py-16">
            <div className="mx-auto max-w-7xl px-6 ">

                {/* Heading */}
                <h2 className=" text-center tracking-widest uppercase font-serif text-4xl font-bold text-[var(--text-color)]">
                    world of laila sandleen
                </h2>
                <SectionDivider />
                <p className="mb-20 tracking-widest text-center font-serif text-gray-600">
                    Different worlds. Different stories. One storyteller.
                </p>

                {/* Books Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 ">
                    {storyData.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                x: index % 2 === 0 ? -100 : 100,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.3,
                            }}
                            className="cursor-pointer group relative overflow-hidden rounded-xl
                            min-h-[400px]
                            shadow-md
                            transition-all duration-500 ease-out
                            hover:-translate-y-3 hover:shadow-2xl"
                        >
                            <Image
                                src={story.imageUrl}
                                alt="Background"
                                fill
                                className="object-cover "
                                priority
                            />

                            <div
                                className="relative z-10
                                flex flex-col items-center justify-center
                                p-6 text-center
                                translate-y-25
                                opacity-50
                                transition-all duration-500 ease-out
                                group-hover:translate-y-50
                                group-hover:opacity-100"
                            >
                                <h3 className="mb-2 text-center tracking-widest uppercase text-2xl font-semibold text-white">
                                    {story.title}
                                </h3>

                                <p className="mb-4 text-center tracking-wider text-white">
                                    {story.description}
                                </p>

                                <Link
                                    href={story.link}
                                    className="bg-[#e89a94] px-8 py-3 text-white font-semibold uppercase tracking-wide hover:bg-[#de8b84]"
                                >
                                    Read More
                                </Link>
                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}