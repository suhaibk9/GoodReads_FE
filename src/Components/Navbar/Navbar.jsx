import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

import emblem from "@/Assets/booknest-emblem.webp";
import { logout } from "@/Redux/Slices/AuthSlice";

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center rounded-field px-3 font-semibold hover:bg-base-300 ${
    isActive ? "text-primary" : ""
  }`;

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn, userName } = useSelector((state) => state.auth);

  const handleLogout = () => {
    navigate("/");
    dispatch(logout());
  };

  return (
    <header className="border-b border-base-300 bg-base-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 px-4 py-2 sm:px-6">
        <Link
          to="/"
          className="mr-auto flex min-h-11 items-center gap-3 text-xl font-bold text-primary"
        >
          <img src={emblem} alt="" className="size-9" />
          Book Nest
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center">
          {isLoggedIn ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Books
              </NavLink>
              <NavLink to="/shelf" className={linkClass}>
                Shelves
              </NavLink>
              <button
                type="button"
                className={`${linkClass({})} cursor-pointer`}
                onClick={handleLogout}
                title={userName ? `Signed in as ${userName}` : undefined}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/signin" className={linkClass}>
                Sign in
              </NavLink>
              <NavLink to="/signup" className={linkClass}>
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
