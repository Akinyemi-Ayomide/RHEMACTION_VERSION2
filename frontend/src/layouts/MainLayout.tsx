import { Outlet, Link } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <hr />
      {/* This is where child routes will render */}
      <Outlet />
    </div>
  );
};

export default MainLayout;
