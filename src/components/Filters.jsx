function Filter({ filter, setFilter, onClearCompleted, itemsLeft }) {
  return (
    <>
      <div className="px-4 py-4 flex items-center justify-between hover:cursor-pointer bg-white dark:bg-[#25273c] border-b border-gray-200 dark:border-gray-700 rounded-b-lg text-[hsl(236,9%,61%)] overflow-hidden">
        <div className="flex items-center">
          <p className="text-sm">
            {itemsLeft} item{itemsLeft !== 1 ? "s" : ""}  left
          </p>
        </div>
        {/* Filter buttons - visible on desktop */}
        <div className="hidden md:flex gap-3 text-sm">
          <button
            onClick={() => setFilter("all")}
            className={filter === "all" ? "text-blue-500 font-bold" : "font-bold"}>All</button>
          <button
            onClick={() => setFilter("active")}
            className={filter === "active" ? "text-blue-500 font-bold" : "font-bold hover:text-gray-700 dark:hover:text-gray-200"}>
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={filter === "completed" ? "text-blue-500 font-bold" : "font-bold hover:text-gray-700 dark:hover:text-gray-200"}
          >
            Completed
          </button>
        </div>
        <button
          type="button"
          onClick={onClearCompleted}
          className="text-sm hover:text-gray-700 hover:cursor-pointer dark:hover:text-gray-200">
          Clear Completed
        </button>
      </div>

      {/* small screens */}
      <div className="max-w-lg mt-6 mx-auto">
        <div className="flex md:hidden justify-center gap-6 bg-white dark:bg-[#25273c] py-4 rounded-md text-sm font-bold text-gray-500 dark:text-gray-400">
          <button onClick={() => setFilter("all")}
            className={filter === "all" ? "text-blue-500 font-bold" : "font-bold"}>
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={filter === "active" ? "text-blue-500 font-bold" : "font-bold hover:text-gray-700 dark:hover:text-gray-200"}>
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={filter === "completed" ? "text-blue-500 font-bold" : "font-bold hover:text-gray-700 dark:hover:text-gray-200"}>
            Completed
          </button>
        </div>
      </div>
    </>
  );
}

export default Filter;
