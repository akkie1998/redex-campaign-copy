import React, { useState } from "react";
import OTPInput from "react-otp-input";
const VerificationSteps = ({ setStep, code, setCode }) => {
  // const [code, setCode] = useState("");
  const handleVerify = () => {
    if (code !== "") setStep(3);
  };
  return (
    <React.Fragment>
      <div className="d-grid">
        <h3 className="text-center verify-otp-txt">
          Verifying +1 888 888 8888
        </h3>
        <p>Enter the 4 digit number that was sent to you via SMS.</p>
        <div className="d-flex justify-content-center py-5">
          <OTPInput
            value={code}
            onChange={setCode}
            autoFocus
            OTPLength={4}
            isInputNum={true}
            shouldAutoFocus={true}
            // isInputSecure={true}
            disabled={false}
            inputStyle={{
              width: "67px",
              height: "67px",
              borderRadius: 8,
              border: "2px solid #ECF1F6",
              margin: "0 5px",
              fontSize: 22,
            }}
            focusStyle={{
              border: "2px solid #bfc2c5",
              outline: "none",
            }}
          />
        </div>
        <p className="pb-5" onClick={() => handleVerify()}>
          <a>Resend Code</a>
        </p>
      </div>
    </React.Fragment>
  );
};
export default VerificationSteps;
