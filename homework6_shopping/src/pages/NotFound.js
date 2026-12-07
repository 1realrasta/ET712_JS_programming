
import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>

      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
        alt="Computer screen"
        className="page-image"
      />

      <p>
        Sorry! The page you are looking for
        does not exist. You may have followed
        an incorrect link or entered the wrong URL.
      </p>

      <h2>Did You Know?</h2>

      <p>
        The number 404 is an HTTP status code
        that tells your browser that the requested
        page could not be found on the server.
      </p>

      <Link to="/" className="shop-button">
        Return Home
      </Link>
    </div>
  );
}

export default NotFound;
