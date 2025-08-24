import React, { Component } from 'react';
import './Signup.css';

export default class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
    };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const { email, password } = this.state;
    console.log(email, password);
    fetch("http://localhost:5000/login-user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "userRegister");
        if (data.status === "ok") {
          alert("Login successful");
          window.localStorage.setItem("token", data.data);
          window.location.href = "./Home";
        } else {
          alert("Incorrect password! Please try again");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Failed to login. Please try again later.");
      });
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <section className='main-section'>
          <h1 className='text-gray'>Sign In</h1>

          <div className="mb-3">
            <label className='details'>Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              onChange={e => this.setState({ email: e.target.value })}
              required
            />
          </div>
          <br />
          <div className="mb-3">
            <label className='details'>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              onChange={e => this.setState({ password: e.target.value })}
              required
            />
          </div>
          <br />
          <div className="mb-3">
            <div className="custom-control custom-checkbox">
              <input
                type="checkbox"
                className="custom-control-input"
                id="customCheck1"
              />
              <label className="custom-control-label" htmlFor="customCheck1">
                Remember me
              </label>
            </div>
          </div>

          <div className="d-grid">
            <button type="submit" style={{
              color: '#fff',
              backgroundColor: '#4a90e2',
              border: 'none',
              padding: '0.5rem 0.75rem',
              outline: 'none',
              cursor: 'pointer',
              borderRadius: '0.375rem',
              fontSize: '1rem',
              transition: 'background-color 0.3s ease',
              marginTop: '20px',
            }} className="btn btn-primary">
              Submit
            </button>
          </div>
          <p className="forgot-password text-right">
            <a href="#">Forgot password?</a>
          </p>
        </section>
      </form>
    );
  }
}