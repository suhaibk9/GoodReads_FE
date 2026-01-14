import Booknest_logo from "@/Assets/Booknest_logo.png";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
const Home = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="h-80 w-80 ">
        <img
          className="w-full h-full rounded-4xl cursor-pointer"
          src={Booknest_logo}
          alt="logo"
          onClick={() => navigate("/")}
        />
      </div>
      {/* Description */}
      <div className="flex justify-center items-center">
        <div className="text-center">
          {/* <div className="text-3xl"> Book Nest </div> */}
          <div className="text-[50px] tracking-wider text-amber-200">
            Track, rate, and discover books you’ll love
          </div>
        </div>
      </div>
      {/* Register */}
      {!isLoggedIn && (
        <div className="mt-3">
          <button
            className="btn btn-primary rounded-md text-2xl text-center py-5 px-5"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>

          <button
            className="ml-2 btn btn-warning rounded-md text-2xl text-center py-5 px-5"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </button>
        </div>
      )}
      {/* Dashboard Btn */}
      {isLoggedIn && (
        <div className="mt-3">
          <button
            className="btn btn-success text-2xl text-center py-5 px-5"
            onClick={() => navigate("/dashboard")}
          >
            Go To Dashboard
          </button>
        </div>
      )}
    </div>
  );
};
export default Home;
