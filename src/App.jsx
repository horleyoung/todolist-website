import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import Filter from "./components/Filters";
import Hint from "./components/Hint";
import { useState, useEffect, useRef } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";


function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });
  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  //local storage for theme changing
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  //persist todo to localstorage
  // Save whenever items changes (but not before load finishes)
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(items));
  }, [items]);

  function toggleTheme() {
    setIsDark((prev) => !prev);
  }

  //add Item
  function addItem(text, completed) {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed, //  start completed if user clicked the checkbox
      isEditing: false,
    };
    setItems((prevItems) => {
      return [...prevItems, newTodo];
    });
  }

  //editing todo item
  function toggleEdit(id) {
    setItems((prevItems) =>
      prevItems.map((item, index) =>
        item.id === id ? { ...item, isEditing: !item.isEditing } : item,
      ),
    );
  }

  //update todo item text
  function updateTodo(id, newText) {
    setItems((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText, isEditing: false } : todo,
      ),
    );
  }

  // delete todo item
  function deleteItem(id) {
    setItems((prevItems) => prevItems.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setItems((prevItems) => prevItems.filter((todo) => !todo.completed));
  }

  function toggleComplete(id) {
    setItems((prevItems) =>
      prevItems.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  const filteredItems = items.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = items.filter((todo) => !todo.completed).length;

  //drag code using dnd
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }, // prevents accidental drags
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 }, // nicer on mobile
    }),
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setItems((prev) => {
      const oldIndex = prev.findIndex((t) => t.id === active.id);
      const newIndex = prev.findIndex((t) => t.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return prev;

      return arrayMove(prev, oldIndex, newIndex);
    });
  }

  //handle drag for mobile
  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg transition-colors duration-500">
      <Header isDark={isDark} toggleTheme={toggleTheme} />

      <TodoInput onAdd={addItem} />

      <div className="max-w-lg mx-auto px-4 mt-4">
        {items.length > 0 && (
          <>
            {filteredItems.length > 0 ? (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filteredItems.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <ul className="rounded-t-lg overflow-hidden">
                    {filteredItems.map((todo) => (
                      <TodoItem
                        key={todo.id}
                        id={todo.id}
                        text={todo.text}
                        completed={todo.completed}
                        isEditing={todo.isEditing}
                        onDelete={() => deleteItem(todo.id)}
                        onToggle={() => toggleComplete(todo.id)}
                        onEdit={() => toggleEdit(todo.id)}
                        onUpdate={(newText) => updateTodo(todo.id, newText)}
                      />
                    ))}
                  </ul>
                </SortableContext>
              </DndContext>
            ) : (
              <div className="bg-white dark:bg-[#25273c] px-4 py-8 text-center text-gray-400 dark:text-gray-500 rounded-t-lg">
                {filter === "active" && "No active todos"}
                {filter === "completed" && "No completed todos"}
              </div>
            )}
          </>
        )}
        {items.length > 0 && (
          <Filter
            filter={filter}
            setFilter={setFilter}
            onClearCompleted={clearCompleted}
            itemsLeft={itemsLeft}
          />
        )}
      </div>
      {/* render list only when items exist */}
      {items.length > 0 && <Hint />}
    </div>
  );
}

export default App;
