import Layout from "@/Layouts/Layout";
import {
  getAllShelves,
  removeBookFromShelf,
  createShelf,
} from "@/Redux/Slices/ShelfSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { regexNormal } from "@/Helpers/regexConvert";
const Shelf = () => {
  const dispatch = useDispatch();
  const [newShelf, setNewShelf] = useState("");
  const [activeBooks, setActiveBooks] = useState([]);
  const shelfData = useSelector((state) => state.shelf);
  const [activeShelf, setActiveShelf] = useState(null);
  useEffect(() => {
    const fetchShelf = async () => {
      const res = await dispatch(getAllShelves());
      if (res?.payload?.data?.data?.length > 0)
        setActiveShelf(res?.payload?.data?.data[0]._id);
    };
    fetchShelf();
  }, []);
  useEffect(() => {
    if (shelfData && activeShelf) {
      const shelf = shelfData.find((data) => data._id === activeShelf);
      setActiveBooks(shelf?.books || []);
    }
  }, [activeShelf, shelfData]);

  const handleRemove = async (bookId) => {
    await dispatch(removeBookFromShelf({ shelfId: activeShelf, bookId }));
    await dispatch(getAllShelves());
  };

  console.log("ID: " + activeShelf + " Books: " + activeBooks);
  return (
    <Layout>
      <div>
        <div className="flex flex-col lg:flex-row justify-start items-start gap-6 lg:gap-10">
          <div className="flex flex-row lg:flex-col flex-wrap gap-2 lg:gap-3 w-full lg:w-auto">
            {shelfData.length > 0 &&
              shelfData.map((shelf) => {
                return (
                  <div key={shelf._id}>
                    <button
                      className={`w-50 btn btn-${
                        activeShelf === shelf._id ? "primary" : "warning"
                      } px-2 py-2`}
                      onClick={() => setActiveShelf(shelf._id)}
                    >
                      {regexNormal(shelf.name)}
                    </button>
                  </div>
                );
              })}
            <div className="flex flex-col gap-2 mt-4 lg:mt-2">
              <input
                className="input input-bordered input-sm w-full max-w-xs"
                value={newShelf}
                onChange={(e) => setNewShelf(e.target.value)}
                placeholder="Create New Shelf"
              />
              <button
                className="btn btn-success btn-sm"
                onClick={async () => {
                  if (newShelf.trim().length > 0) {
                    await dispatch(createShelf({ name: newShelf.trim() }));
                    setNewShelf("");
                    dispatch(getAllShelves());
                  }
                }}
              >
                + Add New Shelf
              </button>
            </div>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>Cover</th>
                  <th>Title</th>
                  <th className="max-sm:hidden">Author</th>
                  <th className="max-md:hidden">Genre</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                {activeBooks.map((book) => {
                  return (
                    <tr>
                      {/* cover */}
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                              <img
                                src={book.imageUrl}
                                alt="Avatar Tailwind CSS Component"
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                      {/* title */}
                      <td className="max-sm:text-xs max-sm:max-w-20 max-sm:truncate">
                        {book.title}
                      </td>
                      {/* author */}
                      <td className="max-sm:hidden">{book.author.name}</td>
                      {/* genre */}
                      <td className="max-md:hidden">
                        <button className="btn btn-ghost btn-xs">
                          {book.genres.map((genre, idx) => (
                            <span key={genre._id}>
                              {genre.name}
                              {idx < book.genres.length - 1 ? "," : ""}
                            </span>
                          ))}
                        </button>
                      </td>
                      {/* rating */}
                      <td>{book.rating}</td>
                      {/* Delete Btn */}
                      <td>
                        <button
                          className="btn btn-error max-sm:btn-xs"
                          onClick={() => handleRemove(book._id)}
                        >
                          <span className="max-sm:hidden">Remove</span>
                          <span className="sm:hidden">🗑️</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              {/* foot */}
              {/* <tfoot>
              <tr>
                <th>Name</th>
                <th>Job</th>
                <th>Favorite Color</th>
                <th></th>
              </tr>
            </tfoot> */}
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};
export default Shelf;

//  <div>
//           <button className="w-50 btn btn-primary px-2 py-2">
//             Currently Reading
//           </button>
//         </div>
//         <div>
//           <button className="w-50 btn btn-warning px-2 py-2">
//             Want To Read
//           </button>
//         </div>
//         <div>
//           <button className="w-50 btn btn-warning px-2 py-2">
//             Already Read
//           </button>
//         </div>
