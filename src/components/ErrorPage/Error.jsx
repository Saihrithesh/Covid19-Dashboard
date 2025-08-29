import "./error.css";
import { useNavigate } from "react-router-dom";

function Error() {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/");
  }

  return (
    <div className="error">
      <div>
        <img
          className="image"
          src="https://res.cloudinary.com/domserbi7/image/upload/v1754311612/Group_7484_u3pivh.png"
        />
      </div>
      <div>
        <h1 className="errorh">PAGE NOT FOUND</h1>
      </div>
      <div>
        <p className="errorp">
          we're sorry, the page you requested could not be found.
          <br />
          Please go back to the homepage
        </p>
      </div>
      <div>
        <button onClick={handleClick}>Home</button>
      </div>
    </div>
  );
}

export default Error;
