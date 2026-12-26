import { useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";

import AuthForm from "@/Components/AuthForm/AuthForm";
import { signUp } from "@/Redux/Slices/AuthSlice";

const FIELDS = ["username", "email", "password"];

const SignUp = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const navigate = useNavigate();

  if (isLoggedIn) return <Navigate to="/dashboard" replace />;

  return (
    <AuthForm
      title="Create an account"
      fields={FIELDS}
      passwordAutoComplete="new-password"
      submitLabel="Sign up"
      action={signUp}
      onSuccess={() => navigate("/signin")}
    >
      Already have an account?{" "}
      <Link to="/signin" className="link text-primary">
        Sign in
      </Link>
    </AuthForm>
  );
};

export default SignUp;
