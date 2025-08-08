import React, { useReducer } from "react";

const countReducer = (state, action) => {
  switch (action.type) {
    case "inc":
      return { count: state.count + 1 };
    case "dec":
      return { count: state.count - 1 };
  }
};

const Ctest = () => {
  let [state, dispatch] = useReducer(countReducer, { count: 1 });
  return (
    <>
      <h2>use reducer</h2>
      {state.count}
      <button onClick={()=> dispatch({type: "inc"})}>Add</button>
      <button onClick={()=> dispatch({type: "dec"})}>substract</button>
    </>
  );
};

export default Ctest;
