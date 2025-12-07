const navItems = [
  { name: "Services", path: "/services" },
  { name: "Coverage", path: "/coverage" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

import { Circle, LogOut, User } from "lucide-react";
import { Link, NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogout = () => {
    logOut();
  };
  return (
    <div className="w-full border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 navbar-start">
          <Circle className="text-purple-500 w-6 h-6" fill="#8b5cf6" />
          <span className="text-xl font-semibold text-black">StyleDecor</span>
        </Link>
        {/* Navigation Menu */}
        <ul className="hidden md:flex items-center gap-12 navbar-center">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-[17px] font-medium ${
                    isActive ? "text-purple-600" : "text-gray-800"
                  } hover:text-purple-500 transition`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
        {/* CTA Button */}
        {!user ? (
          <div className="navbar-end gap-5">
            <Link to="/login" className="btn btn-primary btn-sm px-5">
              Login
            </Link>
          </div>
        ) : (
          <div className="navbar-end gap-5">
            <Link to={"/dashboard"} className="btn cursor-pointer btn-primary">
              Dashboard
            </Link>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                className="flex items-center gap-3 cursor-pointer"
              >
                <img
                  src={user?.photoURL || "https://i.ibb.co/Y0F0FYP/default.jpg"}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-primary"
                />
              </div>

              <ul
                tabIndex={0}
                className="menu dropdown-content mt-4 p-4 shadow bg-base-100 rounded-box w-56"
              >
                <li className="mb-1 text-sm text-center font-semibold">
                  {/* {user?.displayName || "user"} */}
                </li>

                <li>
                  <Link to="/dashboard/profile">
                    <User size={18} /> Profile
                  </Link>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    className="text-error flex items-center gap-2"
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

// <div className="navbar-end gap-3">
//   {user && (
//     <Link to="/dashboard" className="btn btn-outline btn-primary btn-sm">
//       <LayoutDashboard size={18} />
//       Dashboard
//     </Link>
//   )}

//   {!user ? (
//     <Link to="/login" className="btn btn-primary btn-sm px-5">
//       Login
//     </Link>
//   ) : (
//     <div className="dropdown dropdown-end">
//       <div tabIndex={0} className="flex items-center gap-3 cursor-pointer">
//         <img
//           src={user?.photoURL || "https://i.ibb.co/Y0F0FYP/default.jpg"}
//           alt="User"
//           className="w-10 h-10 rounded-full border-2 border-primary"
//         />
//       </div>

// <ul
//   tabIndex={0}
//   className="menu dropdown-content mt-4 p-4 shadow bg-base-100 rounded-box w-56"
// >
//   <li className="mb-1 text-sm text-center font-semibold">
//     {user?.displayName}
//   </li>

//   <li>
//     <Link to="/dashboard/profile">
//       <User size={18} /> Profile
//     </Link>
//   </li>

//   <li>
//     <button
//       onClick={handleLogout}
//       className="text-error flex items-center gap-2"
//     >
//       <LogOut size={18} /> Logout
//     </button>
//   </li>
// </ul>
//     </div>
//   )}
// </div>;
