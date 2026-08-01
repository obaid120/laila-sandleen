import Image from "next/image";

export default function BookCard({ book }) {

  return (

    <div className="group rounded-xl p-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">

      <Image
        src={book.cover_image}
        width={250}
        height={350}
        alt={book.title}
        className="rounded-lg w-full h-[320px] object-cover"
      />

      <h3 className="font-serif mt-3">
        {book.title}
      </h3>

      <p className="text-gray-500">
        {book.author}
      </p>

      <div className="mt-2">

        ⭐⭐⭐⭐⭐ ({book.rating})

      </div>

      <p className="font-bold text-lg mt-2">
        ${book.price}
      </p>

    </div>

  );

}