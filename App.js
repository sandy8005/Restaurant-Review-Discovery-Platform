import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRouter from "./AppRouter";

function App() {
  return (
    <>
      <Navbar />
      
      <div style={{ paddingTop: "80px" }}>
        <AppRouter />
      </div>

      <Footer />
    </>
  );
}

export default App;
