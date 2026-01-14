import Layout from "@/Layouts/Layout";
import SignIn from "@/Pages/Auth/SignIn";
import SingIn from "@/Pages/Auth/SignIn";
import SignUp from "@/Pages/Auth/SignUp";
import Dashboard from "@/Pages/Dashboard";
import NotFound from "@/Pages/NotFound";
import Home from "Pages/Home";
import { Routes, Route } from "react-router-dom";

const MainRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRoutes;
