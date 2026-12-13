import React from "react";
import Layout from "./layout/Layout";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Collection from "./pages/collection/Collection";
import Contact from "./pages/contact/Contact";
import Signin from "./pages/signin/Signin";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<Signin />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
