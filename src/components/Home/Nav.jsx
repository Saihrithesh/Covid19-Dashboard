import { Link } from "react-router-dom";
import "./Home.css";

function Nav() {
  return (
    <div>
      <nav className="nav fixed bg-gray-100 min-h-screen font-sans antialiased text-gray-800">
        <Link to="/" className="ml">
          <img
            className="nestednav"
            src="https://res.cloudinary.com/domserbi7/image/upload/v1755445663/COVID19INDIA_xaiqdc.png"
          />
        </Link>
        <div className="nestednav ">
          <Link to="/" className="nestednav">
            <p className="nestednav">Home</p>
          </Link>
          <Link to="/About" className="nestednav mr">
            <p className="nestednav">About</p>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Nav;
