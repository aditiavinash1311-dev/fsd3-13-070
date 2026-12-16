import BookList from "./src/components/BookList.jsx";
import MyButton from "./components/MyButton.jsx";
import Productlist from "./components/Productlist.jsx"
function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-600 text-white text-center p-6 shadow-md">
        <h1 className="text-4xl font-bold">
          Welcome to My Book Store 📚
        </h1>
        <p className="mt-2 text-lg">
          Explore Your Favourite Books
        </p>
      </header>

      <BookList />

      <MyButton />

    </div>
  );
}

export default App;