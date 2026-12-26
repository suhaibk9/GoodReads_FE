import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { LoadError, Loading } from "@/Components/Status/Status";
import axiosInstance from "@/configs/axiosInstance";
import { getErrorMessage } from "@/Helpers/getErrorMessage";
import { regexNormal } from "@/Helpers/regexConvert";
import Layout from "@/Layouts/Layout";
import { addBookToShelf, getAllShelves } from "@/Redux/Slices/ShelfSlice";

const formatDate = (value) => {
  // Older books only have a year.
  if (/^\d{4}$/.test(value)) return value;
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString("en-GB", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;
};

const ShelfPicker = ({ bookId }) => {
  const dispatch = useDispatch();
  const { items: shelves, status } = useSelector((state) => state.shelf);
  const [saving, setSaving] = useState(false);
  const isOn = (shelf) =>
    shelf.books?.some((book) => (book?._id || book) === bookId);
  const current = shelves.filter(isOn);

  const handleChange = async (event) => {
    setSaving(true);
    await dispatch(addBookToShelf({ bookId, shelfName: event.target.value }));
    setSaving(false);
  };

  if (status === "error") {
    return (
      <p className="text-error">
        Your shelves could not be loaded.{" "}
        <button
          type="button"
          className="link"
          onClick={() => dispatch(getAllShelves())}
        >
          Try again
        </button>
      </p>
    );
  }

  return (
    <div>
      <label htmlFor="shelf" className="mb-2 block font-semibold">
        Add to a shelf
      </label>
      <select
        id="shelf"
        className="select select-lg w-full max-w-xs border-secondary"
        value=""
        disabled={saving || status === "loading"}
        onChange={handleChange}
      >
        <option disabled value="">
          {status === "loading" ? "Loading shelves…" : "Choose a shelf"}
        </option>
        {shelves.map((shelf) => (
          <option key={shelf._id} value={shelf.name} disabled={isOn(shelf)}>
            {regexNormal(shelf.name)}
            {isOn(shelf) ? " (added)" : ""}
          </option>
        ))}
      </select>
      {current.length > 0 && (
        <p className="mt-2 text-sm">
          On your shelf:{" "}
          {current.map((shelf) => regexNormal(shelf.name)).join(", ")}
        </p>
      )}
    </div>
  );
};

const BookDescription = () => {
  const dispatch = useDispatch();
  const { bookId } = useParams();
  const [result, setResult] = useState({});
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => {
    setResult({});
    setAttempt((count) => count + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    axiosInstance
      .get(`/books/${bookId}`, { signal: controller.signal })
      .then((res) => {
        if (!res.data?.data) throw { response: { status: 404 } };
        setResult({ bookId, book: res.data.data });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setResult({
          bookId,
          error: getErrorMessage(error, "This book could not be found."),
        });
      });
    return () => controller.abort();
  }, [bookId, attempt]);

  useEffect(() => {
    dispatch(getAllShelves());
  }, [dispatch]);

  if (result.bookId !== bookId) {
    return (
      <Layout>
        <Loading label="Loading book" />
      </Layout>
    );
  }

  if (result.error) {
    return (
      <Layout>
        <LoadError what="this book" message={result.error} onRetry={retry} />
      </Layout>
    );
  }

  const { book } = result;
  const facts = [
    ["Rating", book.rating && `${book.rating} out of 5`],
    ["Pages", book.pages],
    ["Published", formatDate(book.publishDate)],
    ["Genres", book.genres?.map((genre) => genre.name).join(", ")],
  ].filter(([, value]) => value);

  return (
    <Layout>
      <Link
        to="/dashboard"
        className="link-hover link inline-flex min-h-11 items-center text-primary"
      >
        ← All books
      </Link>
      <article className="mt-3 flex flex-col gap-8 md:flex-row md:gap-12">
        <img
          src={book.imageUrl}
          alt={`Cover of ${book.title}`}
          className="w-56 shrink-0 self-start rounded-box bg-base-300 lg:w-72"
        />
        <div className="min-w-0">
          <h1 className="font-serif text-3xl font-bold text-primary sm:text-5xl">
            {book.title}
          </h1>
          <p className="mt-2 text-xl">
            by {book.author?.name || "Unknown author"}
          </p>
          <p className="mt-6 max-w-prose text-lg leading-relaxed">
            {book.description}
          </p>
          <dl className="my-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-base-300 py-5">
            {facts.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="font-semibold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ShelfPicker bookId={bookId} />
        </div>
      </article>
    </Layout>
  );
};

export default BookDescription;
