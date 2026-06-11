import React, { useState, useRef, useEffect } from "react";
import "./Checkout.scss";
import card_icon from "../../assest/images/card_icon.svg";
import card_dot from "../../assest/images/card_dot.svg";
import { useHistory } from "react-router-dom";
import OrderReceived from "./Modal/OrderReceived";
import Headers from "../../components/layout/Header";
import { ToastContainer, toast } from "react-toastify";
import { REACT_APP_API_URL } from "../../config";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import { makeStyles } from "@material-ui/core";
import axios from "axios";
import CheckoutForm from "../CheckoutForm/CheckoutForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useSelector } from "react-redux";
import ReactPhoneInput from "react-phone-input-2";

const stripePromise = loadStripe("pk_test_6pRNASCoBOKtIshFeQd4XMUh");
const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));
const Checkout = () => {
  const classes = useStyles();
  const childRef = useRef();
  const cartItems = useSelector((state) => state.cart.items);
  const tax = useSelector((state) => state.cart.tax);
  const tip = useSelector((state) => state.cart.tip);
  const [step, setStep] = useState(1);
  const [totalPrice, setTotalPrice] = React.useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [phone, setPhone] = useState("");
  const [openOrderReceivedModal, closeOrderReceivedPopup] =
    React.useState(false);
  const history = useHistory();

  const getData = () => {
    closeOrderReceivedPopup(false);
  };

  useEffect(() => {
    const totalPrice = cartItems.reduce(function (result, item) {
      return result + parseFloat(item.sub_total);
    }, 0);

    console.log("total----", totalPrice);
    setTotalPrice(totalPrice);
    console.log("cartItems-----", cartItems);
  }, [cartItems]);

  const addNewCard = () => {
    submitErrorRequest(true);
    if (name && email) {
      setStep(2);
    }
  };

  const getCardData = (data) => {
    console.log("data----", data);
    console.log("name----", name);
    console.log("email----", email);
    placeOrder(data);
  };

  const placeOrder = async (card) => {
    setLoading(true);
    submitErrorRequest(true);
    if (card) {
      let payload = {
        items: cartItems,
        tax: tax,
        tip: tip,
        total: totalPrice,
        discount_code: "",
        table_no: 11,
        customer: {
          id: false,
          register: true,
          notes: "Add extra Sauces",
          same_as_billing: true,
          billing: {
            first_name: name,
            // last_name: "Local 3",
            email: email,
            phone: 2144459190,
            // phone: phone,
            // address: "Address",
            // city: "Los Angeles",
            // state: "CA",
            // zip: 98893,
            // country: "US",
          },
          shipping: {},
        },
        payment: {
          type: "Vcard",
          card_number: "5555555555554444",
          cvv: "998",
          expiry_month: 12,
          expiry_year: 25,
          save_card: false,
          // type: card.type,
          // card_number: card.card.last4,
          // cvv: 998,
          // expiry_month: card.card.exp_month,
          // expiry_year: card.card.exp_year,
          // save_card: true,
        },
      };

      axios
        .post(`${REACT_APP_API_URL}/api/v1/frontend/order/create`, payload)
        .then((res) => {
          toast.success("Order Created successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          closeOrderReceivedPopup(true);
          setLoading(false);
        })
        .catch((err) => {
          console.log("err---", err);
          setLoading(false);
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
  function isDirty(value) {
    return value || value === 0 ? true : false;
  }

  const error = (type) => {
    if (sumbitError) {
      if (type == "name" && !isDirty(name))
        return <div className="text-error">Name is required.</div>;
      if (type == "email" && !isDirty(email))
        return <div className="text-error">Email is required.</div>;
      if (type == "cardNumber" && !isDirty(cardNumber))
        return <div className="text-error">Card Number is required.</div>;
      if (type == "phone" && !isDirty(phone))
        return <div className="text-error">Phone is required.</div>;
    }
  };

  return (
    <React.Fragment>
      <Headers title={"Checkout"} />
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ToastContainer />
      <div id="middle">
        <div className="home-middle pt-3 px-4">
          <div className="container">
            <>
              {step == 1 && (
                <>
                  <div>
                    <label>Your details</label>
                  </div>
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
                  <div className="mt-4">
                    <label>Please enter your email address</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                    {error("email")}
                  </div>

                  <div className="mt-4">
                    <ReactPhoneInput
                      inputExtraProps={{
                        name: "",
                        required: true,
                        autoFocus: true,
                      }}
                      defaultCountry={"sg"}
                      value={phone}
                      onChange={setPhone}
                    />
                    {error("phone")}
                  </div>

                  <div className="my-5 d-flex align-items-center">
                    <input type="checkbox" />
                    <div className="ps-3 fnt-16">
                      Sign up to receive updates from the venue
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="mb-3">Select your payment method</label>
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
                    <div className="card-container my-5">
                      <div className="card-fnt">
                        <span className="pe-3">
                          <img src={card_icon} />
                        </span>
                        Start a new tab
                      </div>
                      <div>
                        <span>
                          <img src={card_dot} />
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {step == 2 && (
                <>
                  <div className="mt-3">
                    <label>Pay with Credit / Debit Card</label>
                    <div className="p-font my-2">Card details</div>
                    <Elements stripe={stripePromise}>
                      <CheckoutForm ref={childRef} submit={getCardData} />
                    </Elements>
                    {/* {error("cardNumber")} */}
                  </div>
                  <div className="my-5 d-flex align-items-center">
                    <input type="checkbox" />
                    <div className="ps-3 fnt-16">
                      Securely store my card details for my future purchases
                    </div>
                  </div>
                </>
              )}
            </>
          </div>
        </div>
        <div className="view-cart-wrapper-home container">
          <div className="btn-row btn-wrap  container">
            <div className="text-center mb-3">
              This will appear on your statement as QRDER
            </div>
            <div className="payment-container py-4">
              <div className="total d-flex justify-content-between">
                <span>Subtotal </span>${totalPrice}
              </div>
              <div className="total d-flex justify-content-between">
                <strong>Tip </strong>$2.63
              </div>
              <div className="total d-flex justify-content-between">
                <span>Venue Service Fee </span>${tax}
              </div>
              <div className="total d-flex justify-content-between">
                <strong>Total </strong>${totalPrice}
              </div>
            </div>
            <div className="btn-row">
              <button
                className="btn-red w-full"
                data-bs-toggle="offcanvas"
                data-bs-target="#selectMenu"
                aria-controls="offcanvasBottom"
                onClick={() =>
                  step == 1 ? addNewCard() : childRef?.current?.getAlert()
                }
              >
                {step == 1 ? "Add a new card" : "Pay now"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <OrderReceived open={openOrderReceivedModal} sendData={getData} />
    </React.Fragment>
  );
};

export default Checkout;
