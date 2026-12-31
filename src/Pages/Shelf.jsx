import { AnimatePresence, useReducedMotion } from "motion/react";
import * as Motion from "motion/react-m";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { LoadError, Loading, Message } from "@/Components/Status/Status";
import { regexNormal } from "@/Helpers/regexConvert";
import Layout from "@/Layouts/Layout";
import {
  createShelf,
  getAllShelves,
  removeBookFromShelf,
} from "@/Redux/Slices/ShelfSlice";

const ShelfBook = ({ book, shelfId }) => {
  const dispatch = useDispatch();
  const reduced = useReducedMotion();
  const [removing, setRemoving] = useState(false);

  const handleRemove = async () => {
    setRemoving(true);
    const result = await dispatch(
      removeBookFromShelf({ shelfId, bookId: book._id })
    );
    // On success the row disappears with the reloaded shelf.
    if (result.meta.requestStatus === "rejected") setRemoving(false);
  };

  return (
    <Motion.li
      exit={{ opacity: 0, x: reduced ? 0 : -24 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-base-300 py-5"
    >
      <img
        src={book.imageUrl}
        alt=""
        loading="lazy"
        className="h-28 w-19 shrink-0 bg-base-300 object-cover"
      />
      <div className="min-w-40 flex-1">
        <Link
          to={`/book/${book._id}`}
          className="inline-flex min-h-11 min-w-11 items-center font-serif text-xl leading-snug font-semibold underline-offset-4 hover:underline"
        >
          {book.title}
        </Link>
        <p>{book.author?.name || "Unknown author"}</p>
        <p className="text-sm text-base-content/75">
          {[
            book.rating && `★ ${book.rating}`,
            book.genres?.map((genre) => genre.name).join(", "),
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <button
        type="button"
        className="btn btn-outline btn-error"
        disabled={removing}
        onClick={handleRemove}
        aria-label={`Remove ${book.title}`}
      >
        Remove
      </button>
    </Motion.li>
  );
};

const NewShelfForm = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const result = await dispatch(createShelf({ name: name.trim() }));
    setSaving(false);
    if (result.meta.requestStatus === "fulfilled") setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <label htmlFor="new-shelf" className="mb-2 block font-semibold">
        New shelf
      </label>
      <div className="flex gap-2">
        <input
          id="new-shelf"
          className="input min-w-0 flex-1 border-secondary"
          value={name}
          disabled={saving}
          onChange={(event) => setName(event.target.value)}
        />
        <button
          type="submit"
          className="btn btn-outline btn-secondary"
          disabled={saving}
        >
          Add
        </button>
      </div>
    </form>
  );
};

const Shelf = () => {
  const dispatch = useDispatch();
  const { items: shelves, status, error } = useSelector((state) => state.shelf);
  const [selectedId, setSelectedId] = useState(null);
  const active =
    shelves.find((shelf) => shelf._id === selectedId) || shelves[0];
  const books = active?.books?.filter((book) => book?._id) || [];

  useEffect(() => {
    dispatch(getAllShelves());
  }, [dispatch]);

  return (
    <Layout>
      <h1 className="page-title">
        Your shelves
      </h1>
      {status === "loading" && <Loading label="Loading shelves" />}
      {status === "error" && (
        <LoadError
          what="your shelves"
          message={error}
          onRetry={() => dispatch(getAllShelves())}
        />
      )}
      {status === "ready" && (
        <div className="mt-10 grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-[6vw]">
          <div className="min-w-0">
            <div className="flex flex-col">
              {shelves.map((shelf) => (
                <button
                  key={shelf._id}
                  type="button"
                  aria-pressed={shelf === active}
                  className="shelf-tab"
                  onClick={() => setSelectedId(shelf._id)}
                >
                  {regexNormal(shelf.name)}
                  <span className="font-sans text-base font-normal">
                    {shelf.books?.length || 0}
                  </span>
                </button>
              ))}
            </div>
            <NewShelfForm />
          </div>
          <div className="min-w-0 flex-1">
            {books.length > 0 ? (
              <ul>
                <AnimatePresence initial={false} key={active._id}>
                  {books.map((book) => (
                    <ShelfBook
                      key={book._id}
                      book={book}
                      shelfId={active._id}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            ) : (
              <Message
                title={active ? "This shelf is empty" : "No shelves yet"}
                action={
                  <Link to="/dashboard" className="btn btn-primary">
                    Browse books
                  </Link>
                }
              >
                {active
                  ? "Open a book and add it to this shelf."
                  : "Create a shelf, then add books to it."}
              </Message>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Shelf;
