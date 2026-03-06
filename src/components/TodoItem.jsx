import crossIcon from "../assets/images/icon-cross.svg";
import checkIcon from "../assets/images/icon-check.svg";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";

function TodoItem(props) {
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

  // ✅ true on real touch devices (most phones/tablets)
  const isTouchDevice = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
  }, []);

  // If touch: listeners go to handle only
  const liDragProps = isTouchDevice ? {} : { ...attributes, ...listeners };
  const handleDragProps = isTouchDevice ? { ...attributes, ...listeners } : {};

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={[
        "group flex items-center gap-4 bg-white dark:bg-[#25273c] px-4 py-4 border-b border-gray-200 dark:border-gray-700",
        !isTouchDevice ? "cursor-grab active:cursor-grabbing" : "",
        isDragging ? "opacity-60" : "",
      ].join(" ")}
      {...(!isTouchDevice ? { ...attributes, ...listeners } : {})}
    >
      {/* Drag handle (only draggable on touch) */}
      {isTouchDevice && (
        <button
          type="button"
          className="select-none cursor-grab active:cursor-grabbing  "
          aria-label="Drag todo"
          {...attributes}
          {...listeners}
        >
          ⋮⋮
        </button>
      )}

      {/* checkbox */}
      <button
        type="button"
        onClick={props.onToggle}
        className={[
          "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
          props.completed
            ? "bg-gradient-to-br from-[hsl(192,100%,67%)] to-[hsl(280,87%,65%)]"
            : "border border-gray-300 dark:border-gray-600 hover:border-blue-500",
        ].join(" ")}
      >
        {props.completed && (
          <img src={checkIcon} alt="checked" className="w-3 h-3" />
        )}
      </button>

      {/* text */}
      <p
        className={[
          "flex-1",
          props.completed
            ? "line-through text-gray-400 dark:text-gray-500"
            : "text-gray-700 dark:text-gray-200",
        ].join(" ")}
      >
        {props.text}
      </p>

      {/* delete */}
      <button type="button" onClick={props.onDelete}>
        <img
          src={crossIcon}
          alt="Delete todo"
          className="w-4 h-4 md:hidden group-hover:block group-hover:md:block hover:brightness-75"
        />
      </button>
    </li>
  );
}

export default TodoItem;
