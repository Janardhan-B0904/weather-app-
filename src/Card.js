import React from "react";

const Card = ({ data }) => {
  return (
    <div >
      <h3>{data.title}</h3>
      <h4>{data.body}</h4>
    </div>
  );
};

export default Card;
