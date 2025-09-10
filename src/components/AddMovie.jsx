import { motion } from "motion/react";
import NavBar from "./NavBar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const AddMovie = () => {
  const navigate = useNavigate();
  motion;

  let imdex;
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [movies, setMovies] = useState("");

  useEffect(() => {
    axios
      .get("https://cinelist-1.onrender.com/home")
      .then((data) => setMovies(data.data));
  }, []);

  if (movies) {
    movies.map((movie, index) => {
      imdex = index;
    });
  }

  function addMovie(e) {
    if (!title || !genre) return;
    e.preventDefault();
    navigate("/watchlist");
    axios.post("https://cinelist-1.onrender.com/addmovies", {
      moviename: title,
      genre: genre,
      watched: false,
      id: imdex + 1,
    });
  }
  return (
    <div>
      <NavBar />
      <motion.div
        initial={{ y: 25 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="flex justify-center items-center h-[90vh]"
      >
        <div className="md:w-1/2 lg:w-1/3 border-2  p-10 rounded-md shadow-md shadow-black">
          <form onSubmit={addMovie}>
            <h1 className="text-center text-4xl font-semibold tracking-wide ">
              Add Movie
            </h1>
            <div className="flex flex-col mt-8">
              <label className=" font-semibold tracking-wide text-2xl">
                Title
              </label>
              <input
                type="text"
                required
                onChange={(e) => setTitle(e.target.value)}
                className="border-2 rounded-md my-2 px-2 py-1 focus:bg-black/5 focus:outline-0 shadow-md shadow-black"
              />
            </div>
            <div className="flex flex-col">
              <label className=" font-semibold tracking-wide text-2xl">
                Genre
              </label>
              <input
                type="text"
                required
                onChange={(e) => setGenre(e.target.value)}
                className="border-2 rounded-md my-2 px-2 py-1 focus:bg-black/5 shadow-md shadow-black focus:outline-0"
              />
            </div>
            <div className="flex justify-center items-center">
              <button
                type="submit"
                className="border-2 font-medium px-3 py-1 mt-8 rounded-md cursor-pointer hover:bg-black hover:text-white transition duration-500 shadow-md hover:border-black shadow-black"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AddMovie;
