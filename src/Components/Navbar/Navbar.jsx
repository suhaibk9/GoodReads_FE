import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "@/Redux/Slices/AuthSlice";
import { useSelector } from "react-redux";
const Navbar = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const userName = useSelector((state) => state.auth.userName);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="navbar bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 shadow-lg px-6 py-2">
      <div className="flex-1">
        <Link
          to="/"
          className="text-2xl font-bold text-amber-50 hover:text-white transition-colors duration-300 tracking-wide"
        >
          📚 Book Nest
        </Link>
      </div>
      {isLoggedIn && (
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            {!isHomePage && location.pathname !== "/dashboard" && (
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
            )}
            {location.pathname !== "/shelf" && (
              <li>
                <Link to="/shelf">Shelves</Link>
              </li>
            )}
            <li>
              <details>
                <summary>{userName}</summary>
                <ul className="dropdown-content menu p-2 bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 right-0 z-10">
                  <li>
                    <Link onClick={handleLogout} to="/">
                      LogOut
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
