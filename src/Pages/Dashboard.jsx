import BookCard from "@/Components/BookCard/BookCard";
import Layout from "@/Layouts/Layout";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { allBooks } from "@/Redux/Slices/BooksSlice";
const Dashboard = () => {
  const dispatch = useDispatch();
  const books = useSelector((state) => state.books);
  useEffect(() => {
    const fetchBooks = async () => {
      await dispatch(allBooks());
    };
    fetchBooks();
  }, []);
  if (!books) return <h1>Loading...</h1>;
  console.log(books);
  return (
    <>
      <Layout>
        <div className="h-full flex flex-wrap gap-5 justify-center">
          {books.map((book) => {
            return <BookCard key={book._id} data={book} />;
          })}
        </div>
      </Layout>
    </>
  );
};
export default Dashboard;
