import React, { useState } from "react";
import "../Signup/Signup.scss";
import otp_verification from "../../assest/images/otp_verification.svg";
import { useHistory } from "react-router-dom";

import VerificationSteps from "../Signup/VerificationSteps";
import OTPVerificationStep from "../Signup/OTPVerificationStep";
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

const Signin = () => {
  const classes = useStyles();
  const [step, setStep] = useState(1);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const history = useHistory();

  const register = async () => {
    // submitErrorRequest(true);
    setLoading(true);
    if (phone) {
      let payload = {
        // phone: phone,
        phone: phone,
      };
      axios
        .post(`${REACT_APP_API_URL}/api/v1/frontend/customer/login`, payload)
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

  const verifyCode = () => {
    setLoading(true);
    console.log("verifyCode---", code);
    if (code) {
      let payload = {
        verification_method: "phone",
        phone: phone,
        code: code,
      };
      axios
        .post(
          `${REACT_APP_API_URL}/api/v1/frontend/customer/verifylogin`,
          payload
        )
        .then((res) => {
          console.log("res---->>>>>", res);
          toast.success("Code verified successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          // setStep(2);
          localStorage.setItem("access_token", res.data.access_token);
          history.push("/landing-page");
          setLoading(false);
        })
        .catch((err) => {
          console.log("err---", err);
          setLoading(false);
          console.log("catch errror-----------");
          toast.error(err.response.data["error"], {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          // if (err.response.status === 401) {
          //   localStorage.clear();
          //   setTimeout(() => {
          //     history.push("/login");
          //   }, 200);
          // }
        });
    }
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

  const getSMSCode = (code) => {
    console.log("code-----", code);
    setCode(code);
  };

  const createAccount = () => {
    // setStep(2);
    // console.log("phone----->>>>", phone);
    // console.log("name----->>>>", name);
    // console.log("email----->>>>", email);
    // history.push("/my-account")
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
              <VerificationSteps
                code={code}
                setCode={getSMSCode}
                setStep={setStep}
              />
            )}
          </div>
        </div>
        <div className="home-btn-section px-4">
          <a
            className="btn-red w-full"
            onClick={() => (step === 1 ? register() : verifyCode())}
          >
            {"Continue"}
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Signin;
