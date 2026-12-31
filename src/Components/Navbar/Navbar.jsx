import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { logout } from "@/Redux/Slices/AuthSlice";

import Logo from "./Logo";

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center rounded-field px-3 font-semibold hover:underline hover:decoration-2 hover:underline-offset-8 ${
    isActive ? "underline decoration-2 underline-offset-8" : ""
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
    <header className="bg-base-100">
      <div className="flex flex-wrap items-center gap-x-2 px-(--gutter) py-3">
        <Link
          to="/"
          className="mr-auto flex min-h-11 items-center gap-3 font-serif text-2xl font-bold tracking-tight"
        >
          <Logo className="h-9 w-auto flex-none" />
          Book Nest
        </Link>
        <nav aria-label="Main" className="-mx-3 flex flex-wrap items-center">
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
