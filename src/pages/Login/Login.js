import React from "react";
import "./Login.scss";
import login_logo from "../../assest/images/login_logo.svg";
import { useHistory } from "react-router-dom";
import MenuIcon from "@material-ui/icons/Menu";

const Login = () => {
  const history = useHistory();

  return (
    <React.Fragment>
      <header>
        <div className="container clawdaddy-header">
          <div className="logo text-center">My Account</div>
        </div>
      </header>
      <div className="account-container container">
        <div>
          <MenuIcon />
        </div>
        <div className="logo ps-4">My Account</div>
      </div>
      <div id="banner">
        <div className="container">
          <div className="banner-container-login">
            <img src={login_logo} alt="" />
          </div>
        </div>
      </div>

      <div id="middle">
        <div className="home-middle">
          <div className="container">
            <h3 className="text-center">Log in to view your past orders</h3>
            <p>
              View receipts and see your loyalty points when you login via SMS
            </p>
          </div>
        </div>
        <div className="home-btn-section px-4">
          <a
            className="btn-red w-full"
            onClick={() => history.push("/signin")}
          >
            Login
          </a>
          <a
            className="btn-gray-border w-full"
            onClick={() => history.push("/signup")}
          >
            Sign Up
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Login;
