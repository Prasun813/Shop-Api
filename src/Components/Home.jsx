import { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import './Home.css';
import { Link } from "react-router-dom";
import Atest from "./Atest";
import Ctest from "./Ctest";

const Home = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products`)
      .then((res) => res.json())
      .then((cat) => setData(cat));
  }, []);

  return (
    <>
    <Ctest />
    <Atest />
      <div className="container">
        <div className="row">
          {data.map((elem) => (
            <div className="col-12 col-sm-6 col-lg-3">
            <div className="innerApi">
              <Card style={{ width: "18rem" }} id="inner">
                <Card.Img variant="top" src={elem.image} id="image"/>
                <Card.Body>
                  <Card.Title>
                    <Link to={`/detail/${elem.id}`} className="text-decoration-none ">
                    {elem.title}
                     </Link>
                    </Card.Title>
                  <Card.Text>
                    <li className="list-group-item">${elem.price}</li>
                  </Card.Text>
                  <Button variant="primary">ADD To Cart</Button>
                </Card.Body>
              </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
