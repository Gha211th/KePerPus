// import package
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/FooterComponent";

//import pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LibraryPage from "./pages/LibraryPage";
import DetailPage from "./pages/DetailPage";
import BookMarkPage from "./pages/BookMarkPage";

//import component
import NavbarComponents from "./components/NavbarComponents";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-dominant">
        <NavbarComponents />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/bookdetail/:id" element={<DetailPage />} />
          <Route path="/bookmark" element={<BookMarkPage />} />
        </Routes>
        <div className="w-full mt-auto">
          <Footer />
        </div>
      </div>
    </Router>
  );
}
