import BookCard from "./bookCard";

export default function ProductGrid({ products }) {

  return (

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

      {products.map((book)=>(

        <BookCard
          key={book.id}
          book={book}
        />

      ))}

    </div>

  );

}