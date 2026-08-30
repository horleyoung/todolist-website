import crossIcon from "../assets/images/icon-cross.svg";
import checkIcon from "../assets/images/icon-check.svg";
import { Pencil, X, GripVertical } from "lucide-react";
import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function TodoItem(props) {
  const [editText, setEditText] = useState(props.text);
  function handleUpdate() {
    if (!editText.trim()) {
      setEditText(props.text); // reset input back to original text
      props.onEdit(); 
      return;
    }
    props.onUpdate(editText);
  }
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: props.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={[
        "group flex items-center gap-3 bg-white dark:bg-[#25273c] px-4 py-4 border-b border-gray-200 dark:border-gray-700  ",
        isDragging ? "opacity-60" : "",
      ].join(" ")}
    >
      {/* drag handle - always rendered now, not just touch */}
      <button
        type="button"
        aria-label={`Drag to reorder "${props.text}"`}
        className="shrink-0 text-gray-300 dark:text-gray-600 cursor-grab active:cursor-grabbing touch-none md:opacity-40 md:group-hover:opacity-100 transition-opacity"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-4 h-4" />
      </button>

      {/* checkbox */}
      <button
        type="button"
        aria-label={
          props.completed
            ? `Mark "${props.text}" as not complete`
            : `Mark "${props.text}" as complete`
        }
        onClick={(e) => {
          e.stopPropagation();
          props.onToggle();
        }}
        className={[
          "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
          props.completed
            ? "bg-gradient-to-br from-[hsl(192,100%,67%)] to-[hsl(280,87%,65%)]"
            : "border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors",
        ].join(" ")}
      >
        {props.completed && (
          <img src={checkIcon} alt="checked" className="w-3 h-3" />
        )}
      </button>

      {/* TEXT OR INPUT — unchanged */}
      {props.isEditing ? (
        <input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleUpdate();
          }}
          className="flex-1 bg-transparent outline-none border-y border-transparent focus-visible:border-blue-500 rounded text-gray-700 dark:text-gray-200"
          autoFocus
        />
      ) : (
        <p
          onClick={(e) => {
            e.stopPropagation();
            props.onEdit();
          }}
          className={[
            "flex-1 cursor-pointer",
            props.completed
              ? "line-through text-gray-400"
              : "text-gray-700 dark:text-gray-200",
          ].join(" ")}
        >
          {props.text}
        </p>
      )}

      {/* edit pencil icon — unchanged */}
      {!props.isEditing && (
        <button
          type="button"
          aria-label={`Edit "${props.text}"`}
          onClick={(e) => {
            e.stopPropagation();
            props.onEdit();
          }}
        >
          <Pencil className="w-4 h-4 text-gray-400 md:hidden group-hover:block group-focus-within:block group-hover:md:block hover:text-blue-500" />
        </button>
      )}

      {/* delete — unchanged */}
      <button
        type="button"
        aria-label={`Delete "${props.text}"`}
        onClick={(e) => {
          e.stopPropagation();
          props.onDelete();
        }}
      >
        <X className="w-4 h-4 text-gray-400 md:hidden group-hover:block group-focus-within:block group-hover:md:block hover:text-red-500 transition-colors" />
      </button>
    </li>
  );
}

export default TodoItem;
