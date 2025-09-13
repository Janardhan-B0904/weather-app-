import React, { useState, useEffect } from 'react';
import { render } from 'react-dom';
import './Wissen.css';

const Wissen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authToken, setAuthToken] = useState(null);
  const [userList, setUserList] = useState([]);
  const [error, setError] = useState('');

  // Auto login on a valid session
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setAuthToken(storedToken);
      fetchUserList(storedToken);
    }
  }, []);

  // Auto logout after 5 mins of non-activity
  useEffect(() => {
    let logoutTimer;
    const resetTimer = () => {
      clearTimeout(logoutTimer);
      logoutTimer = setTimeout(() => {
        setAuthToken(null);
        localStorage.removeItem('authToken');
        setError('Session expired. Please log in again.');
      }, 5 * 60 * 1000); // 5 mins
    };

    const handleActivity = () => {
      resetTimer();
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('click', handleActivity);
    window.addEventListener('keypress', handleActivity);

    resetTimer(); // Initial reset

    return () => {
      clearTimeout(logoutTimer);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('keypress', handleActivity);
    };
  }, [authToken]);

  const handleLogin = async () => {
    try {
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('authToken', data.token);
        setAuthToken(data.token);
        setError('');
        fetchUserList(data.token);
      } else {
        setError('Invalid username/password');
      }
    } catch (error) {
      setError('An error occurred while logging in');
    }
  };

  const fetchUserList = async (token) => {
    try {
      const response = await fetch('https://reqres.in/api/unknown', {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUserList(data.data);
      } else {
        setError('Failed to fetch user list');
      }
    } catch (error) {
      setError('An error occurred while fetching user list');
    }
  };

  return (
    <div>
      {userList.length == 0 ? (
        <div style={{ height: '100vh', margin: '40px' }}>
          <img src=" https://doc-0o-20-docs.googleusercontent.com/docs/securesc/8fvajiqr9qvid1ju1sdqkrsc2mgoegcs/eqn55u13na4i0oapbvcisp99fdtu7o6m/1690448775000/12258978775788100312/04113961864899224680/1hvRAGrdq0SqFBZApx2--IcuDf-DOmOBH?e=view&ax=AGtFMPVLS0yI_PKTmaG98An2jY7iIRkDTMZOpqLAyOgFdLTdB0XgS1QIHi-9996A1xRWqp3kTqs4vDP6Hwpl_2v74dYAXNAcoRZWL6Qr8ptD-Q3mW5GyQgRWGmD2jECbVPlO7ScUs1v0V1heGesSTQFtax3T-hpdZOdvsRaJ3oMJlBGtyN_LmDEqB0g0WBTRsQmHCUxLCrIPzxymwky5Y4m_8mYkWtwdM_la1xwuE7Y43aQSxD3uH2-jWyJptl0_q9H8GmNZRLbs-GAJ0wyTOCw7kfuJPGdMVeV3d9DGds9UDg5unKlVdefcAwkHwyGv50vAy3Pse5d-6UDArh6K5rWpvrcZnEVa6ONh6xPlQnyy3F94hhrIcqog_jew2oQQRwnpcNvscQkUpfG_chq8mfjP4y_n1REUnEPZ1vhH_xJxOREM6wzlcvmJ3MdDO2EQfiX2B1sXGK_hTLjHyaj6w_G-bjBrBfzsrbO1-96UtMefZsPUuBstLWbo8mlFzI6nth5AfP04lHmN3cSJZcSSgd9vnp1ND2mtWG8OriJTffipXk9bnoCRPGaGza6YCX7nlO6D7p3dDnPuz24b2lZVHYIi1At-UekUaR529gRdoUtKyyVwOyhPLEXgbuOP1mz_BmdnH7ePKcxi1FsTVMymNZ_Q_IUBKXWj0gGi2rZqZHlVZHJKqxt_ns0l316i9hHSPLmJNKrh9XdQuPiZ1XDlMua-3weugoFi4moixOGcej3nwH5krhlqV2JCjaXQhI2GAA2ARnANo0iPYJeloh3sdspEzS_QxjJC3ZJSDvhwDGy-APSDHrwDodaDXbAOolUnvKUIC2YYITsuQkSIoDUas5n0NDyGSKam88ttOzeZpbU8p154Tke7_xEQR8bkxJrpnxs&uuid=f535922b-f712-4d82-9f90-bd13245d74a6&authuser=0&nonce=an42ghoqnavrc&user=04113961864899224680&hash=av302ak9b14n4c866m17j987ct61hc42" />
          <h5>Hello there,Sign in Continue</h5>
          <div>
            <div>
              <label>Email</label>
              <br />
              <input
                type="text"
                placeholder=""
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>
            <br />
            <div className="password">
              <input
                type="password"
                placeholder=""
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <img
                className="img"
                src="https://img.freepik.com/premium-vector/show-password-icon-eye-symbol-vector-vision-hide-from-watch-icon-secret-view-web-design-element_87543-11126.jpg"
                width="20px"
                height="10px"
              />
            </div>
            <div>
              <div className="checkbox">
                <input
                  type="checkbox"
                  placeholder="Password"
                  value={password}
                />

                <p>
                  By Creating or logging and account your are agreeing with our{' '}
                  <b>Terms & Conditions</b> and <b>Privacy Policys </b>
                </p>
              </div>
            </div>

            <div>
              <button onClick={handleLogin}>Next</button>
              {error && <div>{error}</div>}
            </div>
            <p className="p">Sign in With Company SSO</p>
          </div>
        </div>
      ) : (
        <div>
          <h2>User List</h2>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Year</th>
                <th>Color</th>
                <th>Pantone Value</th>
              </tr>
            </thead>
            <tbody>
              {userList.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.year}</td>
                  <td>{user.color}</td>
                  <td>{user.pantone_value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default Wissen;
