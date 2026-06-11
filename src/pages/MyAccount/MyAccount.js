import React from "react";
import "./MyAccount.scss";
import { useHistory } from "react-router-dom";
import MenuIcon from "@material-ui/icons/Menu";
import profile_icon from "../../assest/images/profile_icon.svg";
import receipt_icon from "../../assest/images/receipt_icon.svg";
import Headers from "../../components/layout/Header";

const MyAccount = () => {
  const history = useHistory();

  return (
    <React.Fragment>
      <Headers title={"My Account"} />
      <div className="account-container container px-4">
        <div>
          <MenuIcon />
        </div>
        <div className="logo ps-4">My Account</div>
      </div>

      <div id="middle" className="my-account-container" >
        <div className="home-middle p-0 px-4">
          <div className="container">
            <div  className="my-5" onClick={() => history.push("/edit-account")}>
              <span className="pe-3" >
                <img src={profile_icon} />
              </span>
              <span className="heading-text pointer" >Edit account details</span>
            </div>
            <div onClick={() => history.push("/order-receipt")}>
              <span className="pe-3">
              <img src={receipt_icon} />
              </span>
              <span className="heading-text pointer">Your orders & receipts</span>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default MyAccount;
