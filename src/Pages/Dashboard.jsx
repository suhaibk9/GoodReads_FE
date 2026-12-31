import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import BookCard from "@/Components/BookCard/BookCard";
import { LoadError, Loading, Message } from "@/Components/Status/Status";
import { closeKeyboardOnEnter } from "@/Helpers/closeKeyboard";
import Layout from "@/Layouts/Layout";
import { allBooks } from "@/Redux/Slices/BooksSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: books, status, error } = useSelector((state) => state.books);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");

  useEffect(() => {
    dispatch(allBooks());
  }, [dispatch]);

  const genres = useMemo(
    () =>
      [
        ...new Set(
          books.flatMap((book) => book.genres?.map(({ name }) => name) || [])
        ),
      ].sort(),
    [books]
  );

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    return books.filter(
      (book) =>
        (!genre || book.genres?.some(({ name }) => name === genre)) &&
        [book.title, book.author?.name].some((value) =>
          value?.toLowerCase().includes(text)
        )
    );
  }, [books, query, genre]);

  return (
    <Layout>
      <h1 className="page-title">
        Books
      </h1>
      {status === "loading" && <Loading label="Loading books" />}
      {status === "error" && (
        <LoadError
          what="books"
          message={error}
          onRetry={() => dispatch(allBooks())}
        />
      )}
      {status === "ready" && books.length === 0 && (
        <Message title="No books yet">
          Books will appear here once they are added.
        </Message>
      )}
      {status === "ready" && books.length > 0 && (
        <>
          <div className="mt-8 mb-14 flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              aria-label="Search by title or author"
              placeholder="Search by title or author"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={closeKeyboardOnEnter}
              enterKeyHint="search"
              className="input input-lg w-full border-secondary text-base placeholder:text-base-content/75 sm:max-w-md"
            />
            <select
              aria-label="Genre"
              value={genre}
              onChange={(event) => setGenre(event.target.value)}
              className="select select-lg w-full border-secondary text-base sm:w-56"
            >
              <option value="">All genres</option>
              {genres.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          {visible.length > 0 ? (
            <ul className="book-grid">
              {visible.map((book) => (
                <li key={book._id}>
                  <BookCard data={book} />
                </li>
              ))}
            </ul>
          ) : (
            <Message
              title="No matching books"
              action={
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setQuery("");
                    setGenre("");
                  }}
                >
                  Show all books
                </button>
              }
            />
          )}
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
