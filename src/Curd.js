import React, { useState } from "react";

const Curd = () => {
  const [state, setState] = useState({
    moviename: "",
    directorname: "",
  });
  const [movie , setMovies] =useState([]);
  const { moviename, directorname } = state;

  const handlechange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
const Adddata =()=>{
    const clonedata =[...movie];
    clonedata.push(state);
    setMovies(clonedata);
}
const deleteitem=(idx)=>{
    const deleteitem =[...movie];
    deleteitem.splice(idx,1);
    setMovies(deleteitem);
}

  return (
    <div>
      Curd
      <table>
        <thead>
          <tr>
            <td>
              <input
                type="text"
                value={moviename}
                name="moviename"
                onChange={handlechange}
              />
            </td>
            <td>
              <input
                type="text"
                value={directorname}
                name="directorname"
                onChange={handlechange}
              />
            </td>
            <td>
              <button onClick={Adddata}>ADD</button>
            </td>
          </tr>
        </thead>
        <tbody>
          {
            movie.map((item,idx)=>(
                <tr>
                    <td>{item.moviename}</td>
                    <td>{item.directorname}</td>
                    <td onClick={()=>deleteitem(idx)}>Delete</td>
                </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
};

export default Curd;
