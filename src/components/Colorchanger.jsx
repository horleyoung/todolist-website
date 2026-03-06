// import React, { useState, useEffect } from 'react';

// const DarkModeToggle = () => {
//   // Initialize state based on localStorage or default to light mode
//   const [isDarkMode, setIsDarkMode] = useState(
//     localStorage.getItem('theme') === 'dark'
//   );

//   useEffect(() => {
//     const root = document.documentElement; // Targets the <html> element
//     if (isDarkMode) {
//       root.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       root.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   }, [isDarkMode]); // Re-run effect whenever isDarkMode changes

//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode);
//   };
// };
