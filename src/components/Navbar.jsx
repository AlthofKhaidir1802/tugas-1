// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { Sun, Moon } from "lucide-react";

// export default function Navbar() {
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "dark"
//   );

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   return (
//     <div className="navbar bg-base-300 shadow-md px-6 sticky top-0 z-50">
//       <div className="flex-1">
//         <Link
//           to="/"
//           className="text-xl font-bold text-primary hover:opacity-80 transition"
//         >
//           Portfolio
//         </Link>
//       </div>

//       <div className="flex items-center gap-4">
//         <ul className="menu menu-horizontal px-1 hidden sm:flex">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/todoapps">TodoApps</Link></li>
//           <li><Link to="/calculator">Calculator</Link></li>
//         </ul>

//         {/* Tombol Toggle Light/Dark */}
//         <label className="relative inline-flex items-center cursor-pointer">
//           <input
//             type="checkbox"
//             className="sr-only peer"
//             checked={theme === "dark"}
//             onChange={toggleTheme}
//           />
//           <div className="w-12 h-6 bg-base-100 border border-blue-500 rounded-full peer peer-checked:bg-blue-600 transition-all duration-300 flex items-center">
//             <div
//               className={`w-5 h-5 rounded-full bg-blue-500 transform transition-all duration-300 ml-[2px] flex items-center justify-center ${
//                 theme === "dark" ? "translate-x-6 bg-blue-400" : ""
//               }`}
//             >
//               {theme === "dark" ? (
//                 <Moon size={14} className="text-white" />
//               ) : (
//                 <Sun size={14} className="text-yellow-400" />
//               )}
//             </div>
//           </div>
//         </label>
//       </div>
//     </div>
//   );
// }
