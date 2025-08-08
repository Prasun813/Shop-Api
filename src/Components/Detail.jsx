import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Detail.css";

const Detail = () => {
  let { id } = useParams();

  const [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((cat) => setData(cat));
  }, []);
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="innerDetail">
              <img src={data.image} alt="" />
             <div className="innerDiv">
              <h2>{data.category}</h2>
               <h3>{data.title}</h3>
              <h4>${data.price}</h4>
              <p>{data.description}</p>
             </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Detail;
