import React, { useState, useRef } from "react";
import "./StartTab.scss";
import otp_verification from "../../assest/images/otp_verification.svg";
import card_icon from "../../assest/images/card_icon.svg";
import card_dot from "../../assest/images/card_dot.svg";
import { useHistory } from "react-router-dom";
import Headers from "../../components/layout/Header";
import axios from "axios";
import { makeStyles } from "@material-ui/core";
import { REACT_APP_API_URL } from "../../config";
import { ToastContainer, toast } from "react-toastify";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import CheckoutForm from "../CheckoutForm/CheckoutForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_6pRNASCoBOKtIshFeQd4XMUh");

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const StartTab = () => {
  const childRef = useRef();
  const classes = useStyles();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const history = useHistory();

  const error = (type) => {
    if (sumbitError) {
      if (type == "name" && !isDirty(name))
        return <div className="text-error">Name is required.</div>;
      if (type == "email" && !isDirty(email))
        return <div className="text-error">Email is required.</div>;
      if (type == "cardNumber" && !isDirty(cardNumber))
        return <div className="text-error">Card Number is required.</div>;
    }
  };

  function isDirty(value) {
    return value || value === 0 ? true : false;
  }

  const StartTab = () => {
    setLoading(true);
    childRef.current.getAlert();
  };

  const getCardData = (data) => {
    console.log("data----", data);
    addNewCard(data);
  };

  const addNewCard = async (card) => {
    submitErrorRequest(true);
    if (name && card) {
      let payload = {
        name: name,
        card: {
          type: card.type,
          card_number: card.card.last4,
          cvv: 998,
          expiry_month: card.card.exp_month,
          expiry_year: card.card.exp_year,
        },
      };
      axios
        .post(
          `${REACT_APP_API_URL}/api/v2/frontend/customer/tabs/create`,
          payload
        )
        .then((res) => {
          toast.success("User registered successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setStep(2);
          history.push("/tab-finish");
          setLoading(false);
        })
        .catch((err) => {
          console.log("err---", err);
          setLoading(false);
          toast.error("Something went wrong", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          console.log("catch errror-----------");
          // if (err.response.status === 401) {
          //   localStorage.clear();
          //   setTimeout(() => {
          //     history.push("/login");
          //   }, 200);
          // }
        });
    }
  };

  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ToastContainer />
      <Headers title={"Start a tab"} />
      <div id="banner">
        <div className="container">
          <div className="banner-container-login">
            <img src={otp_verification} alt="" />
          </div>
        </div>
      </div>

      <div id="middle" className="p-4">
        <div className="home-middle pt-4">
          <div className="container p-0">
            <>
              <div>
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                {error("name")}
              </div>
              {/* <div className="mt-3">
                <label>Email</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                {error("email")}
              </div> */}

              {step == 1 && (
                <div className="mt-3">
                  <label>Select your payment method for the tab</label>
                  <div className="card-container">
                    <div className="card-fnt">
                      <span className="pe-3">
                        <img src={card_icon} />
                      </span>
                      New credit/debit card
                    </div>
                    <div>
                      <span>
                        <img src={card_dot} />
                      </span>
                    </div>
                  </div>
                </div>
              )}
              {step == 2 && (
                <div className="mt-3">
                  <label>Pay with Credit / Debit Card</label>
                  <div className="p-font my-2">
                    <b>Card details</b>
                  </div>
                  <Elements stripe={stripePromise}>
                    <CheckoutForm ref={childRef} submit={getCardData} />
                  </Elements>
                  {error("cardNumber")}
                </div>
              )}
            </>
          </div>
        </div>
        <div>
          <p className="p-font text-center">
            This will appear on your statement as QRDER
          </p>
        </div>
      </div>

      <div className="home-btn-section signup-btn px-4">
        <a
          className="btn-red w-full"
          // onClick={() => (step == 1 ? setStep(2) : history.push("/tab-finish"))}
          onClick={() => (step == 1 ? setStep(2) : StartTab())}
        >
          {step == 1 ? "Add a new card" : "Start Tab"}
        </a>
      </div>
    </React.Fragment>
  );
};

export default StartTab;
