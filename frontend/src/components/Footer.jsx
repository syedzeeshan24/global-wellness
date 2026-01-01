import React from "react";

const Footer = () => {
  return (
    <footer style={{ padding:"2rem", textAlign:"center", background:"#2193b0", color:"#fff" }}>
      &copy; {new Date().getFullYear()} Global Wellness. All rights reserved.
    </footer>
  );
};

export default Footer;
