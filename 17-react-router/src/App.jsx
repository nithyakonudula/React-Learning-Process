import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Product from "./pages/Product";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Women from "./pages/Women";
import Error from "./pages/Error";
import CourseDetails from "./pages/CourseDetails";
import Buttons from "./components/Buttons";


const App = () => {
  return (
    <div className="bg-black h-screen w-full text-white">
      <Navbar />
      <Buttons />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />}/>
          <Route path="/product" element={<Product />}>
              <Route path="men" element={<Men />} />
              <Route path="women" element={<Women />} />
              <Route path="kids" element={<Kids />} />
          </Route>
          {/* <Route path="/product/men" element={<Men />} />
          <Route path="/product/women" element={<Women />} />
          <Route path="/product/kids" element={<Kids />} /> */}
          <Route path="*" element={<Error />} />

        </Routes>

      <Footer />
    </div>
  );
};

export default App;
