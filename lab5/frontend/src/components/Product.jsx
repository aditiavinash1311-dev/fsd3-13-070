const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 p-4">

      {/* Product Image */}
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-48 object-contain rounded-lg"
      />

      {/* Product Details */}
      <div className="mt-4">
        <h2 className="text-xl font-bold text-gray-800">
          {title}
        </h2>

        <p className="text-lg font-semibold text-green-600 mt-2">
          ₹{price}
        </p>

        <p className="text-yellow-500 mt-2">
          ⭐ {rating} / 5
        </p>

        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>

    </div>
  );
};

export default Product;