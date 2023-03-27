import axios from "axios";
import React, { useState } from "react";
import styled from "styled-components";
import WeatherDetails from "./WeatherDetails";

const Weather = () => {
  const [search, setSearch] = useState({
    city: "",
    country: "",
  });
  const [weather, setWeather] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearch({ ...search, [name]: value });
  };
  const { city, country } = search;

  const APIKEY = "d64a001442b00d13200715ed7459ddb0";

  const FetchWeather = async (e) => {
    e.preventDefault();
    if (city && country) {
      const Response = await axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${APIKEY}`
        )
        .catch((err) => {
          console.log(err);
        });
      setWeather(Response.data);
    }
    
  };
  console.log(search);
  console.log(weather);
  return (
    <Container>
      <form onSubmit={FetchWeather}>
        <input
          type="text"
          placeholder="city"
          name="city"
          value={city}
          onChange={handleChange}
        />
        &nbsp; &nbsp; &nbsp;&nbsp;
        <input
          type="text"
          placeholder="Country"
          name="country"
          value={country}
          onChange={handleChange}
        />
        <Button type="submit" value="submit">
          Submit
        </Button>
      </form>
      {weather !== undefined ? (
        <div>
          <WeatherDetails data={weather} />
          weatherdetails
        </div>
      ) : (
        <h2>Weather Details Not found</h2>
      )}
    </Container>
  );
};
const Container = styled.div`
  border: 3px dashed grey;
  border-radius: 20px;
  padding-bottom: 30px;
  width: max-content;
  padding: 0px 20px 20px 20px;
  font-size: 4rem;
  margin: auto;
  input {
    padding: 20px;
    border: none;
    border-bottom: 2px dashed black;
  }
`;
const Button = styled.button`
  width: 100px;
  height: 40px;
  color: white;
  background: #608787;
  border-radius: 50px;
`;

export default Weather;
