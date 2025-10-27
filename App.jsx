import React from "react";
import "./App.css";

function App() {
  return (
    <><div className="container">
      {/* header division with links to home, about, and contact pages with search bar */}
      <div className="App">
        <header>
          <nav>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </nav>
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
            <button type="submit">Search</button>
          </div>
        </header>
      </div>
      {/* main content division with welcome message and description */}
      <div className="main-content">
        <h1>Welcome to Our Website</h1>
        <p>
          This is a sample React application demonstrating a simple layout
          with a header, main content area, and footer.
        </p>
      </div>  

      {/* footer division with copyright information and social media links */}
      <div className="footer">
        <p>&copy; 2023 Your Company. All rights reserved.</p>
        <div className="social-media">
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Facebook</a></li>
            
          </ul>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;
