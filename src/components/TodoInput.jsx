import { useState } from "react";

function TodoInput(props) {
  const [inputText, setInputText] = useState("");

  function handleAdd(completedValue) {
    if (!inputText.trim()) return;
    // add item
    props.onAdd(inputText, completedValue);
    // clear input
    setInputText("");
  }

  return (
    <div className="max-w-lg mx-auto px-4 -mt-28">
      <div className="flex items-center gap-4 bg-white dark:bg-[#25273c] rounded-md px-4 py-3">
        {/* fake checkbox */}
        <button
          type="button"
          onClick={() => handleAdd(false)}
          className="w-5 h-5 rounded-full border border-gray-300 dark:border-gray-600 hover:border-blue-500"
          aria-label="Add todo"
        >
          <span className="block w-5 h-5 rounded-full bg-white dark:bg-[#25273c] border border-gray-300 dark:border-gray-600" />
        </button>

        {/* input */}
        <input
          type="text"
          value={inputText}
          placeholder="Create a new todo..."
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd(false);
          }}
          className="flex-1 bg-transparent outline-none border-y border-transparent focus-visible:border-blue-500 text-gray-700 dark:text-gray-200 placeholder-gray-400"
        />
      </div>
    </div>
  );
}

export default TodoInput;
