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
    <li className="flex items-center gap-4 border-b border-base-300 py-4">
      <img
        src={book.imageUrl}
        alt=""
        loading="lazy"
        className="h-24 w-16 shrink-0 rounded bg-base-300 object-cover"
      />
      <div className="min-w-0 flex-1">
        <Link
          to={`/book/${book._id}`}
          className="link-hover link inline-flex min-h-11 items-center text-lg font-bold text-primary"
        >
          {book.title}
        </Link>
        <p>{book.author?.name || "Unknown author"}</p>
        <p className="text-sm text-base-content/80">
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
    </li>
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
    <form onSubmit={handleSubmit} className="mt-6">
      <label htmlFor="new-shelf" className="mb-2 block font-semibold">
        New shelf
      </label>
      <div className="flex gap-2">
        <input
          id="new-shelf"
          className="input min-w-0 flex-1 border-secondary/70"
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
      <h1 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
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
        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:gap-12">
          <div className="shrink-0 lg:w-64">
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {shelves.map((shelf) => (
                <button
                  key={shelf._id}
                  type="button"
                  aria-pressed={shelf === active}
                  className={`btn lg:justify-between ${
                    shelf === active ? "btn-primary" : "btn-neutral"
                  }`}
                  onClick={() => setSelectedId(shelf._id)}
                >
                  {regexNormal(shelf.name)}
                  <span className="font-normal">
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
                {books.map((book) => (
                  <ShelfBook
                    key={`${active._id}-${book._id}`}
                    book={book}
                    shelfId={active._id}
                  />
                ))}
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
