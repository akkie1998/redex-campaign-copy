import React, { useState, useRef, useEffect } from "react";
import "./EditAccountDetails.scss";
import dummy_profile_pic from "../../assest/images/dummy_profile_pic.svg";
import { useHistory } from "react-router-dom";
import MenuIcon from "@material-ui/icons/Menu";
import ReactPhoneInput from "react-phone-input-2";

import Headers from "../../components/layout/Header";
import { REACT_APP_API_URL } from "../../config";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import S3FileUpload from "react-s3";
import { Buffer } from "buffer";

window.Buffer = window.Buffer || Buffer;
// const config = {
//   bucketName: "reddex-assets",
//   dirName: "uploads" /* optional */,
//   region: "us-east-2",
//   accessKeyId: "AKIAQFJQBDV3S4TESL5I",
//   secretAccessKey: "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",
// };

const EditAccountDetails = () => {
  const fileInput = useRef(null);
  const history = useHistory();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [address, setAddress] = useState("");
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    getAccountDetails();
  }, []);

  const getAccountDetails = async () => {
    setLoading(true);
    axios
      .get(`${REACT_APP_API_URL}/api/v1/frontend/customer/profile`)
      .then((res) => {
        console.log("--resposne-------", res);
        setLoading(false);
        setName(res.data.first_name)
        setEmail(res.data.email)
        setCode(res.data.phone)
      })
      .catch((err) => {
        console.log("err---", err);
        setLoading(false);
        // console.log("catch errror-----------");
        // if (err.response.status === 401 || err.response.status === 500) {
        //   localStorage.clear();
        // }
      });
  };

  const error = (type) => {
    if (sumbitError) {
      if (type == "name" && !isDirty(name))
        return <div className="text-error">Name is required.</div>;
      if (type == "email" && !isDirty(email))
        return <div className="text-error">Email is required.</div>;
      if (type == "phone" && !isDirty(phone))
        return <div className="text-error">Phone is required.</div>;
      if (type == "age" && !isDirty(age))
        return <div className="text-error">Age is required.</div>;
      if (type == "gender" && !isDirty(gender))
        return <div className="text-error">Gender is required.</div>;
      if (type == "country" && !isDirty(country))
        return <div className="text-error">Country is required.</div>;
      if (type == "state" && !isDirty(state))
        return <div className="text-error">State is required.</div>;
      if (type == "address" && !isDirty(address))
        return <div className="text-error">Address is required.</div>;
    }
  };

  function isDirty(value) {
    return value || value === 0 ? true : false;
  }

  const handleClick = () => {
    fileInput.current.click();
  };

  const upload = (e) => {
    console.log("e--", e);
    setLoading(true);
    e.persist();
    S3FileUpload.uploadFile(e.target.files[0], config)
      .then((dt) => {
        console.log("dt----", dt);
        // setItemImage(dt.location);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        alert("There is some error, please try again later", err);
      });
  };

  const editAccountDetails = async () => {
    submitErrorRequest(true);
    console.log("editAccountDetails-----------");
    if (name && email && code && state && address) {
      let payload = {
        phone: code,
        first_name: name,
        last_name: "user",
        email: email,
        city: "testing",
        state: state,
        zip: 123,
        photo_path: "https://photo_url.com",
        address: address,
      };
      axios
        .post(`${REACT_APP_API_URL}/api/v1/frontend/customer/profile`, payload)
        .then((res) => {
          toast.success("Account detail updated successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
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

  return (
    <React.Fragment>
      <Headers title={"Edit account details"} />
      <div className="account-container container">
        <div>
          <MenuIcon />
        </div>
        <div className="logo ps-4">Edit account details</div>
      </div>

      <div id="middle" className="h-100">
        <div className="home-middle pt-3 h-100 px-4">
          <div className="container account-container-height">
            <>
              <div>
                <label>Personal Details:</label>
              </div>

              <div>
                <label
                  className="custom-file-upload"
                  id="fileUpload"
                  style={{ display: "none" }}
                >
                  <input type="file" ref={fileInput} onChange={upload} />
                </label>

                <div className="d-flex align-items-center justify-content-center pointer">
                  <span onClick={() => handleClick()}>
                    <img src={dummy_profile_pic} />
                  </span>
                </div>
              </div>

              <div>
                <label>Full Name</label>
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

              <div className="mt-3">
                <ReactPhoneInput
                  inputExtraProps={{
                    name: "",
                    required: true,
                    autoFocus: true,
                  }}
                  defaultCountry={"sg"}
                  value={code}
                  onChange={setCode}
                />
              </div>

              <div className="mt-4">
                <label>Age</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Age"
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                />
                {error("age")}
              </div>

              <div className="mt-4">
                <label>Gender</label>
                <select
                  className="form-select"
                  value={gender}
                  onChange={(event) => setGender(event.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                {error("gender")}
              </div>

              <div className="my-4">
                <label>Location</label>
              </div>

              <div className="mt-4">
                <label>Country</label>
                <select
                  className="form-select"
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                >
                  <option value="usa">USA</option>
                  <option value="india">India</option>
                </select>
                {error("country")}
              </div>

              <div className="mt-4">
                <label>State</label>
                <select
                  className="form-select"
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                >
                  <option value="sydeny">sydeny</option>
                  <option value="brisbane">brisbane</option>
                </select>
                {error("state")}
              </div>

              <div className="mt-4">
                <label>Address</label>
                <select
                  className="form-select"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                >
                  <option value="address">
                    Akshya Nagar 1st Block 1st Cross, Rammurthy nagar,
                    Bangalore-560016
                  </option>
                  <option value="address">
                    Akshya Nagar 1st Block 1st Cross, Rammurthy nagar,
                    Bangalore-560016
                  </option>
                </select>
                {error("address")}
              </div>
            </>
          </div>
        </div>
        <div className=" view-cart-wrapper-home container">
          <div className="btn-row btn-wrap  container">
            <div className="btn-row">
              <button
                className="btn-red w-full"
                onClick={() => editAccountDetails()}
              >
                {"Save Profile"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default EditAccountDetails;
