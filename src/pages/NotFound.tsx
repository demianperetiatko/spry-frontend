import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = (): JSX.Element => {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for could not be found.</p>
      <Link to="/">Go to Home</Link>
    </>
  );
};

export default NotFound;
