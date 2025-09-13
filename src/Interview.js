import React, { useEffect, useState } from "react";
import Card from "./Card";

const Interview = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setData(data));
      return()=>{
        setData("")
      }
  }, []);
  console.log(data);
  return (
    <>
      <div>Interview</div>
      <h4>{data.id}</h4>
      <div>
        {data.map((item) => (
          <div key={item.id}>
            <Card data={item} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Interview;
