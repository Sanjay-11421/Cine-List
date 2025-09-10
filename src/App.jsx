import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AddMovie from "./components/AddMovie";
import MyWatchlist from "./components/MyWatchlist";
import Completed from "./components/Completed";

function App() {
  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<AddMovie />} />
          <Route path="/watchlist" element={<MyWatchlist />} />
          <Route path="/completed" element={<Completed />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
