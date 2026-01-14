import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signUp } from "@/Redux/Slices/AuthSlice";
const SignUp = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  useEffect(() => {
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, []);
  const [disableFlag, setDisableFlag] = useState(false);
  const dispatch = useDispatch();
  const [details, setDetails] = useState({
    username: "",
    password: "",
    email: "",
  });
  const handleValueChange = (e) => {
    const name = e.target.name;
    const val = e.target.value;
    setDetails((prev) => {
      return { ...prev, [name]: val };
    });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setDisableFlag(true);
    const res = await dispatch(signUp(details));
    if (res?.payload?.data?.success) {
      setDetails({
        username: "",
        password: "",
        email: "",
      });
      setDisableFlag(false);
      navigate("/signin");
    } else {
      setDisableFlag(false);
    }
  };

  return (
    <div className="h-[100vh] flex flex-col items-center justify-center gap-5">
      <div className="max-sm:text-center">
        <h1 className="text-white text-5xl ">Create A New Account</h1>
      </div>
      <div>
        <p>
          Already Have an Account ?{" "}
          <button
            className="ml-2 btn btn-success rounded-md text-xl text-center py-2 px-3"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </button>
        </p>
      </div>
      <div className="w-full">
        <form
          onSubmit={handleSignUp}
          className="flex flex-col justify-center items-center w-3/4 mx-auto"
          autoComplete="off"
        >
          {/* username */}
          <div className="my-3 w-full flex justify-center">
            <input
              disabled={disableFlag}
              name="username"
              value={details.username}
              onChange={handleValueChange}
              type="text"
              className="px-5 py-3 bg-white text-black rounded-sm w-full lg:w-[28%]"
              placeholder="username..."
            />{" "}
          </div>
          {/* email */}
          <div className="my-3 w-full flex justify-center">
            <input
              disabled={disableFlag}
              name="email"
              value={details.email}
              onChange={handleValueChange}
              type="email"
              className="px-5 py-3 bg-white text-black rounded-sm w-full lg:w-[28%]"
              placeholder="Email..."
            />
          </div>
          {/* password */}
          <div className="my-3 w-full flex justify-center">
            <input
              disabled={disableFlag}
              name="password"
              value={details.password}
              onChange={handleValueChange}
              type="password"
              className="px-5 py-3 bg-white text-black rounded-sm w-full lg:w-[28%]"
              placeholder="Password..."
            />
          </div>
          {/* submit */}
          <button
            disabled={disableFlag}
            className="btn btn-success py-5 px-5 mt-1 text-2xl"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};
export default SignUp;
