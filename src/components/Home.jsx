import { MoveRight, CirclePlus } from "lucide-react";
import NavBar from "./NavBar";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  motion;
  const handleNavigation = () => {
    navigate("/create");
  };
  return (
    <div>
      <NavBar />
      <motion.div
        initial={{ y: 25 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="flex flex-col justify-center items-center h-[50vh]"
      >
        <h1 className="text-center font-bold tracking-wider text-3xl md:text-4xl">
          Welcome to the Ultimate Movie list maker
        </h1>
        <p className=" text-sm md:text-lg text-center font-light mt-3 md:mt-5 tracking-wide">
          Make a list for your watchlist of movies here without any flaws
        </p>

        <button
          onClick={handleNavigation}
          className="bg-white text-center font-bold text-black border-2 px-3 py-1 text-sm md:text-md rounded-lg mt-4 flex items-center hover:bg-black hover:text-white hover:border  cursor-pointer transition duration-800"
        >
          Add Movie
          <CirclePlus className="h-4 w-4 ml-2" />
        </button>
      </motion.div>
    </div>
  );
};

export default Home;
