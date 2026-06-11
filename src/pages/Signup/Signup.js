import React, { useState } from "react";
import "./Signup.scss";
import otp_verification from "../../assest/images/otp_verification.svg";
import { useHistory } from "react-router-dom";

import VerificationSteps from "./VerificationSteps";
import OTPVerificationStep from "./OTPVerificationStep";
import { ToastContainer, toast } from "react-toastify";
import { REACT_APP_API_URL } from "../../config";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import { makeStyles } from "@material-ui/core";
import axios from "axios";
import Headers from "../../components/layout/Header";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const Signup = () => {
  const classes = useStyles();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const history = useHistory();

  const register = async () => {
    setStep(2);
  };

  const error = (type) => {
    if (sumbitError) {
      if (type == "name" && !isDirty(name))
        return <div className="text-error">Name is required.</div>;
      if (type == "email" && !isDirty(email))
        return <div className="text-error">Email is required.</div>;
    }
  };

  function isDirty(value) {
    return value || value === 0 ? true : false;
  }

  const getCode = (phone) => {
    console.log("phone-----", phone);
    setPhone(phone);
  };

  const createAccount = () => {
    submitErrorRequest(true);
    if (name && email) {
      setLoading(true);
      let payload = {
        first_name: name,
        email: email,
        phone: phone,
      };
      axios
        .post(`${REACT_APP_API_URL}/api/v1/frontend/customer/register`, payload)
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
          history.push("/my-account");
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

  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ToastContainer />
      <Headers title={"Sign Up"} />
      {/* <header>
        <div className="container clawdaddy-header">
          <div className="logo text-center">Sign Up</div>
        </div>
      </header> */}

      <div id="banner">
        <div className="container">
          <div className="banner-container-login">
            <img src={otp_verification} alt="" />
          </div>
        </div>
      </div>

      <div id="middle">
        <div className="home-middle">
          <div className="container p-4">
            {step === 1 && (
              <OTPVerificationStep code={phone} setCode={getCode} />
            )}
            {step === 2 && (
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
                <div className="mt-3">
                  <label>Email</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                  {error("email")}
                </div>
              </>
            )}

            {/* {step === 2 && <VerificationSteps setStep={setStep} />} */}
          </div>
        </div>
        <div className="home-btn-section px-4">
          <a
            className="btn-red w-full"
            // onClick={() => (step === 1 ? setStep(2) : createAccount())}
            onClick={() => (step === 1 ? register() : createAccount())}
          >
            {/* <a className="btn-red w-full" onClick={() => setStep(2)}> */}
            {step === 2 ? "Create Account" : "Continue"}
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Signup;
