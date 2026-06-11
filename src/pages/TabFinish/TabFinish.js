import React from "react";
import "./TabFinish.scss";
import login_logo from "../../assest/images/login_logo.svg";
import acccount_icon from "../../assest/images/acccount_icon.svg";
import rate_icon from "../../assest/images/rate_icon.svg";
import clawdaddy_qr from "../../assest/images/clawdaddy_qr.svg";
import { useHistory } from "react-router-dom";

import MenuIcon from "@material-ui/icons/Menu";

const TabFinish = () => {
  const history = useHistory();

  return (
    <React.Fragment>
      <header>
        <div className="container clawdaddy-header">
          <div className="logo text-center">My Account</div>
        </div>
      </header>
      <div id="banner">
        <div className="container">
          <div className="banner-container-login">
            <img src={clawdaddy_qr} alt="" />
          </div>
        </div>
      </div>

      <div id="middle">
        <div className="home-middle">
          <div className="container p-0">
            <h3 className="text-center">You’re all set!</h3>
            <p>
              You can now get people to scan this QR code to use your tab and
              set a limit in Manage my tab.
            </p>

            <div className="home-btn-section border-0 container">
              <div className="my-4">
                <div className="tab-container">
                  <div className="tab-font">
                    <span className="pe-4">
                      <img src={acccount_icon} />
                    </span>
                    Share your tab with friends
                  </div>
                </div>
                <div className="tab-container">
                  <div className="tab-font">
                    <span className="pe-4">
                      <img src={rate_icon} />
                    </span>
                    Rate your experience
                  </div>
                </div>
              </div>
              <p className="p-font">
                If you have any questions about your order, please reach out To
                the venue.
              </p>
              <div className="px-4">
                <a
                  className="btn-gray-border w-full"
                  onClick={() => history.push("/manage-tab")}
                >
                  Manage my tab
                </a>
                <a
                  className="btn-gray-border w-full"
                  onClick={() => history.push("/home")}
                >
                  Back Home
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default TabFinish;
