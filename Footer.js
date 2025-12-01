import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Restaurant Review App</p>
      <p>Made with  using React & Node.js</p>
    </footer>
  );
}

export default Footer;
