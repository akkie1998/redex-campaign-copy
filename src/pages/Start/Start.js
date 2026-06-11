import React from "react";
import "./Start.scss";
import login_logo from "../../assest/images/login_logo.svg";
import { useHistory } from "react-router-dom";
import Headers from "../../components/layout/Header";

const Start = () => {
  const history = useHistory();

  return (
    <React.Fragment>
      <Headers title={"Start a tab"} />
      <div id="banner">
        <div className="container">
          <div className="banner-container-login">
            <img src={login_logo} alt="" />
          </div>
        </div>
      </div>

      <div id="middle home-container">
        <div className="home-middle">
          <div className="container p-0">
            <h3 className="text-center fnt-24">
              Starting a tab is easy. You can set a limit or invite friends to
              join. When your tab is closed, we’ll send you a combined receipt
              for all orders.
            </h3>
            <p>
              You’ll be charged for each order as you go. When you start a tab
              we will pre-authorize a $1.00 charge which will be refunded when
              your tab is closed. Depending on your bank it can take 3-5
              business days to appear in your account.
            </p>
          
          </div>
        </div>
        <div className="home-btn-section mt-5 px-4">
              <a
                className="btn-red w-full m-0"
                onClick={() => history.push("/start-tab")}
              >
                Start a tab
              </a>
            </div>
      </div>
    </React.Fragment>
  );
};

export default Start;
