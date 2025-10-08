import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./components/Home";
import TodoApps from "./components/TodoApps";
import Calculator from "./components/Calculator";

function App() {
const [theme, setTheme] = useState("dark");

useEffect(() => {
document.querySelector("html").setAttribute("data-theme", theme);
}, [theme]);

const toggleTheme = () => {
setTheme(theme === "light" ? "dark" : "light");
};

return ( <Router> <div className="min-h-screen bg-base-200 transition-all duration-300">
{/* Navbar Responsif + Toggle Tema */} <div className="navbar bg-base-300 shadow-md px-6 sticky top-0 z-50">
{/* Kiri - Logo & Dropdown Mobile */} <div className="flex-1"> <Link
           to="/"
           className="btn btn-ghost normal-case text-xl text-primary"
         >
MyApp </Link>

        {/* Menu (Mobile) */}
        <div className="dropdown sm:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-40"
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/todo">Todo</Link></li>
            <li><Link to="/calculator">Calculator</Link></li>
          </ul>
        </div>
      </div>

      {/* Kanan - Menu Desktop + Tombol Tema */}
      <div className="flex items-center gap-4">
        <ul className="menu menu-horizontal px-1 hidden sm:flex">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/todo">Todo</Link></li>
          <li><Link to="/calculator">Calculator</Link></li>
        </ul>

        {/* Tombol Toggle Tema */}
        <label className="swap swap-rotate">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={toggleTheme}
          />
          {/* Icon Light */}
          <svg
            className="swap-off fill-current w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M5.64 17.657L4.22 19.071l1.415 1.415 1.414-1.414-1.414-1.415zM12 18a6 6 0 100-12 6 6 0 000 12zm0-14a1 1 0 010-2v2zm0 16a1 1 0 010 2v-2zm8-8a1 1 0 012 0h-2zm-16 0a1 1 0 01-2 0h2zm13.364-5.657l1.414-1.415 1.415 1.415-1.415 1.414-1.414-1.414z" />
          </svg>
          {/* Icon Dark */}
          <svg
            className="swap-on fill-current w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M21.64 13.64a9 9 0 11-9-9c0 .35.03.69.08 1.03A7.003 7.003 0 0020 14a7.003 7.003 0 001.64-.36z" />
          </svg>
        </label>
      </div>
    </div>

    {/* Routes */}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo" element={<TodoApps />} />
      <Route path="/calculator" element={<Calculator />} />
    </Routes>
  </div>
</Router>

);
}

export default App;
