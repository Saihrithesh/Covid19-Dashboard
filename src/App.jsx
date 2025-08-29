import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Error from "./components/ErrorPage/Error";
import StatePageC from "./components/StatePage/StatePageC";
import StatePageA from "./components/StatePage/StatePageA";
import StatePageR from "./components/StatePage/StatePageR";
import StatePageD from "./components/StatePage/StatePageD";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/About" element={<About></About>} />
          <Route path="/statePageC/:code" element={<StatePageC />} />
          <Route path="/statePageA/:code" element={<StatePageA />} />
          <Route path="/statePageR/:code" element={<StatePageR />} />
          <Route path="/statePageD/:code" element={<StatePageD />} />
          <Route path="*" element={<Error></Error>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
