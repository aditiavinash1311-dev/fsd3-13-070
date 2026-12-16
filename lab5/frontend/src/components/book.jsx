function Book(props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition duration-300">

      <img
        src={props.image}
        alt={props.name}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />

      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {props.name}
      </h2>

      <p className="text-lg font-semibold text-green-600 mb-2">
        Price: ₹{props.price}
      </p>

      <p className="text-yellow-500 font-medium">
        ⭐ {props.rating}/5
      </p>

    </div>
  );
}

export default Book;