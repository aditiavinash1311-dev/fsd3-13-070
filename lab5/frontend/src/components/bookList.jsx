import { book } from "../data.js";
import Book from "./book.jsx";

const BookList = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Our Book Collection
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">

        {book.map((item) => (
          <li key={item.id} className="list-none">
            <Book {...item} />
          </li>
        ))}

      </ul>

    </div>
  );
};

export default BookList;