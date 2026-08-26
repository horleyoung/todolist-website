# Frontend Mentor - Todo App Solution

This is my solution to the [Todo App challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/todo-app-Su1_KokOW). Frontend Mentor challenges help developers improve their coding skills by building realistic projects.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
- [Author](#author)

## Overview

### The Challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Add new todos to the list
- Mark todos as complete
- Delete todos from the list
- Filter by all/active/complete todos
- Clear all completed todos
- Toggle light and dark mode
- **Bonus:** Drag and drop to reorder items on the list

### Screenshot

<img width="950" height="448" alt="todo screenshot" src="https://github.com/user-attachments/assets/39825f25-788a-4097-8ee7-71627eab5084" />


### Links

- Solution URL: https://github.com/horleyoung/todolist-website.git
- Live Site URL: https://todolist-website-one.vercel.app/

## My Process

### Built With

- React (Vite)
- Tailwind CSS
- [@dnd-kit](https://dndkit.com/) - drag and drop reordering
- [Lucide React](https://lucide.dev/) - icons
- LocalStorage API - persisting todos and theme across sessions
- Mobile-first responsive workflow

### What I Learned

**Conditional rendering with empty states**
Initially my todo list showed an empty `<li>` even with zero todos, because I was calling `.map()` on an empty array while still rendering wrapper markup unconditionally. I learned to gate rendering with `items.length > 0` checks, and later extended this to show a friendly "No active/completed todos" message when a filter has no matches, instead of leaving blank space:

```jsx
{filteredItems.length > 0 ? (
  <ul>{/* render todos */}</ul>
) : (
  <div>No completed todos</div>
)}
```

**Touch sensor and pointer issues**
Touch drag-and-drop needed its own affordance My first pass at touch dragging didn't work at all on a real phone (it worked in a mobile simulator extension but not in DevTools' device toolbar or, more importantly, on my actual device). The fix was twofold: using PointerSensor alone instead of combining it with TouchSensor (they were conflicting over the same events), and adding a visible grip-dot drag handle that only renders on touch devices — since tapping anywhere on a row isn't a discoverable way to start a drag the way hover-and-grab is on desktop.

**Event propagation with nested clickable elements**
When I added click-to-edit on a todo item, clicking the checkbox or delete button inside the same `<li>` was also triggering edit mode because of event bubbling. Adding `e.stopPropagation()` inside those inner button handlers fixed it:

```jsx
onClick={(e) => {
  e.stopPropagation();
  props.onToggle();
}}
```

**Inline SVGs vs `<img>` for hover styling**
I learned the hard way that Tailwind classes like `hover:text-red-500` don't work on icons loaded via `<img src="icon.svg" />`, because the browser treats it as an opaque external image. Switching to `lucide-react`, which renders real inline `<svg>` elements using `currentColor`, made Tailwind's color utilities work correctly on hover.

**`useMemo` only runs once on mount**
useMemo only runs once on mount I initially used useMemo with an empty dependency array to detect touch devices for drag-and-drop, not realizing this only calculates the value once when the component first mounts. This caused inconsistent behavior when testing with Chrome DevTools' device toolbar (which toggles emulation on an already-loaded page) versus a dedicated mobile simulator (which loads the page fresh in touch mode) — the grip handle for mobile dragging wouldn't show/hide until a full page refresh. I fixed it by switching to useState + a matchMedia change listener in useEffect, so touch detection updates live instead of only on mount:

```jsx
const [isTouchDevice, setIsTouchDevice] = useState(() =>
  window.matchMedia("(pointer: coarse)").matches
);

useEffect(() => {
  const mql = window.matchMedia("(pointer: coarse)");
  const handleChange = (e) => setIsTouchDevice(e.matches);
  mql.addEventListener("change", handleChange);
  return () => mql.removeEventListener("change", handleChange);
}, []);
```

**Persisting state safely to localStorage**
Loading todos and theme preference from `localStorage` on mount, and saving on every change via `useEffect`, so the app remembers state across refreshes without needing a backend.

### Continued Development

- Add automated tests for core logic (add/edit/delete/toggle todo)
- Explore adding optional due dates/reminders as a separate v2 without disrupting the original design's minimalism
- Improve accessibility further (full keyboard navigation, more thorough `aria-label` coverage)
- Revisit touch-device detection to be reactive rather than mount-only, for more robust cross-device behavior

## Author

- Frontend Mentor - https://www.frontendmentor.io/profile/horleyoung
- GitHub - https://github.com/horleyoung
- x handle - https://x.com/Horley_blaq
