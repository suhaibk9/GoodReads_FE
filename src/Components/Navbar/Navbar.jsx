import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "@/Redux/Slices/AuthSlice";
import { useSelector } from "react-redux";
const Navbar = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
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
            <li>
              <Link>Shelves</Link>
            </li>
            <li>
              <details>
                <summary>Options</summary>
                <ul className="p-2  bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900">
                  <li>
                    <Link onClick={handleLogout} to="/">
                      Sign Out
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
