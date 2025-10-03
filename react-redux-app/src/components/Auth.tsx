import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { login, logout } from "../store/actions/authActions";
import styles from "./Auth.module.css";

const Auth = () => {
  const { isAuthenticated, username } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [inputUsername, setInputUsername] = useState("");

  if (isAuthenticated) {
    return (
      <div className={styles.authContainer}>
        <p>Welcome, {username}!</p>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>
    );
  }

  return (
    <div className={styles.authContainer}>
      <input
        type="text"
        value={inputUsername}
        onChange={(e) => setInputUsername(e.target.value)}
        placeholder="Enter username"
      />
      <button onClick={() => dispatch(login(inputUsername))}>Login</button>
    </div>
  );
};

export default Auth;