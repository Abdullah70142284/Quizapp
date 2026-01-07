import React from "react";
import { useLoginViewModel } from "../viewmodels/useLoginViewModel";

function LandingPage() {
  const {
    loginIdentifier,
    setLoginIdentifier,
    password,
    setPassword,
    handleLogin,
    navigate,
  } = useLoginViewModel();

  return (
    <div>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username or Email"
        value={loginIdentifier}
        onChange={(e) => setLoginIdentifier(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <hr />
      <button onClick={handleLogin}>Login</button>
      <br />
      <button onClick={() => navigate("/signup")}>Sign Up</button>
    </div>
  );
}

export default LandingPage;
