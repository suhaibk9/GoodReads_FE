import Home from "Pages/Home";
import { Route,Routes } from "react-router-dom";

import RequireAuth from "@/Components/Auth/RequireAuth";
import BookDescription from "@/Components/BookDescription/BookDescription";
import Layout from "@/Layouts/Layout";
import SignIn from "@/Pages/Auth/SignIn";
import SignUp from "@/Pages/Auth/SignUp";
import Dashboard from "@/Pages/Dashboard";
import NotFound from "@/Pages/NotFound";
import Shelf from "@/Pages/Shelf";

const MainRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout bleed>
            <Home />
          </Layout>
        }
      />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route
        path="book/:bookId"
        element={
          <RequireAuth>
            <BookDescription />
          </RequireAuth>
        }
      />
      <Route
        path="/shelf"
        element={
          <RequireAuth>
            <Shelf />
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRoutes;
