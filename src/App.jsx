import { Link, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Services from "./Components/Services";
import Detail from "./Components/Detail";



const App = () => {
  
  return (
    <>

      <nav className="navbar navbar-expand-lg bg-success">
        <div className="container">
          <div className="navbar-brand" href="#">
            Navbar
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto m-2 mb-lg-0">
              <li className="nav-item">
                <div className="nav-link active" aria-current="page" href="#">
                 <Link to="/">Home</Link>
                </div>
              </li>
              <li className="nav-item">
                <div className="nav-link" href="#">
                  <Link to="/about">About</Link>
                </div>
              </li>
              <li className="nav-item">
                <div className="nav-link" href="#">
                  <Link to="/contact">Contact</Link>
                </div>
              </li>
              <li className="nav-item">
                <div className="nav-link" href="#">
                  <Link to="/services">Services</Link>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
     <Routes>
      <Route path="/" element= {<Home />} />
      <Route path="/about" element= {<About />} />
      <Route path="/contact" element= {<Contact/>} />
      <Route path="/services" element= {<Services/>} />
      <Route path="/detail/:id" element= {<Detail/>} />
     </Routes>
      
    </>
  );
};

export default App;
