import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    console.log("Count:", count + 1);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">

      <h2 className="text-2xl font-bold text-gray-800">
        Button Clicked {count} times
      </h2>

      <button
        onClick={handleClick}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-6 py-3 font-medium text-white shadow-md transition hover:bg-blue-600 active:bg-blue-700"
      >
        Click Me
      </button>

    </div>
  );
};

export default MyButton;