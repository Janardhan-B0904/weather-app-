import React from "react";
import styled from "styled-components";
function WeatherDetails({ data }) {
  return (
    <>
      {Object.keys(data).length === 0 ? (
        <h2>Details not FOund</h2>
      ) : (
        <div>
          <Container>
            <div className="section">
              <Title>
                {data.name} , {data.syss}. Weather
                <P>As of {new Date().toLocaleTimeString()}</P>
              </Title>
              <h3
                style={{
                  margin: "auto",
                }}
              >
                {" "}
                {/* {Math.floor(data.main.temp - 273.15)} */}
                <sup>o</sup>
                <span>
                  <img
                    src="https://cdn2.iconfinder.com/data/icons/weather-flat-14/64/weather02-512.png"
                    alt="Weather"
                    style={{ width: "100px" }}
                  ></img>
                </span>
              </h3>
            </div>
          </Container>
          <WeatheeInfo>
            <div
              style={{
                justifySelf: "auto",
                fontSize: "x-large",
              }}
            >
              <table>
                <tbody>
                  <tr>
                    <td>
                      <h6>High/Low</h6>
                    </td>
                    <td>
                      <span>
                        {Math.floor(data.main.temp_max - 273.15)}/
                        {Math.floor(data.main.temp_min - 273.15)}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Humidity</h4>
                    </td>
                    <td>
                      <span>{data.main.humidity} %</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Pressure</h4>
                    </td>
                    <td>
                      <span>{data.main.pressure} hPa</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Visibility</h4>
                    </td>
                    <td>
                      <span>{data.visibility / 1000} Km</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              style={{
                justifySelf: "auto",
                fontSize: "x-large",
              }}
            >
              <table>
                <tbody>
                  <tr>
                    <td>
                      <h4>Wind</h4>
                    </td>
                    <td>
                      <span>
                        {Math.floor((data.wind.speed * 18) / 5)} km/hr
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Wind Direction</h4>
                    </td>
                    <td>
                      <span>
                        {data.wind.deg}
                        <sup>o</sup> deg
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Sunrise</h4>
                    </td>
                    <td>
                      <span>
                        {new Date(data.sys.sunrise * 1000).toLocaleTimeString()}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h4>Sunset</h4>
                    </td>
                    <td>
                      <span>
                        {new Date(data.sys.sunset * 1000).toLocaleTimeString()}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </WeatheeInfo>
        </div>
      )}
    </>
  );
}
const Container = styled.div`
  height: 150px;
  margin-top: 20px;
  align-self: center;
  padding: 50px;
  border-radius: 20px;
  position: relative;
  background: rgb(245, 242, 242);
  border: 1px solid black;
`;
const Weather = styled.div``;
const Title = styled.div`
  text-align: start;
  top: 10px;
  left: 0px;
  font-family: emoji;
  font-size: xx-large;
  position: absolute;
`;
const P = styled.p`
  margin-top: 0px;
  font-size: large;
`;
const WeatheeInfo = styled.div`
  width: 700px;
  margin-left: 50px;
  margin-right: 50px;

  display: grid;
  grid-template-columns: 50% 50%;
  grid-template-rows: auto;
  grid-gap: 20px;
`;

export default WeatherDetails;
