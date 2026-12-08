import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Basketball from "./pages/Basketball";
import Tennis from "./pages/Tennis";
import Softball from "./pages/Softball";
import Racing from "./pages/Racing";
import Volleyball from "./pages/Volleyball";
import Fitness from "./pages/Fitness";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/basketball" element={<Basketball />} />
        <Route path="/tennis" element={<Tennis />} />
        <Route path="/softball" element={<Softball />} />
        <Route path="/racing" element={<Racing />} />
        <Route path="/volleyball" element={<Volleyball />} />
        <Route path="/fitness" element={<Fitness />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;