import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import ClipLoader from 'react-spinners/ClipLoader';
import { toast } from 'react-toastify';
import {
  fetchCreateUser,
  fetchUsers,
  selectAll,
  selectUsers,
  selectCurrentUser,
  setLoginUser,
} from '../../Redux/UserReducer';
import './user.css';

const User = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const userSelector = useSelector(selectAll);
  const currentUser = useSelector(selectCurrentUser);
  const loading = userSelector.pending;

  const [username, setUsername] = useState('');

  // Notifications helper
  const notify = (message) => toast(message);

  // Fetch all users once when component mounts
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Log in the user
  const loginUser = (name) => {
    const foundUser = users.find((user) => user.name === name);
    if (foundUser) {
      dispatch(setLoginUser(foundUser));
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
    } else {
      notify('Username does not exist');
      setUsername('');
    }
  };

  // Sign up a new user
  const signUp = (name) => {
    if (name.length < 3) {
      notify('Username must be longer than 3 characters.');
      return;
    }
    if (users.find((user) => user.name === name)) {
      notify('Username already exists');
      return;
    }
    dispatch(fetchCreateUser({ name }));
    setUsername('');
  };

  return (
    <section className="login-section">
      {loading && <ClipLoader size={150} />}

      {!currentUser.id && userSelector.fulfilled && (
        <>
          <h1>Docs Appointments</h1>
          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <h4>
              Welcome.
              <br />
              Log in or sign up
            </h4>
            <input
              id="username-input"
              type="text"
              maxLength={15}
              minLength={3}
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <br />
            <div className="login-form-buttons">
              <button type="button" onClick={() => loginUser(username)}>
                Log in
              </button>
              <button type="button" onClick={() => signUp(username)}>
                Sign up
              </button>
            </div>
          </form>
        </>
      )}

      {userSelector.rejected && (
        <div className="alert alert-danger">{userSelector.error}</div>
      )}

      {currentUser.id && <Navigate to="/" />}
    </section>
  );
};

export default User;
