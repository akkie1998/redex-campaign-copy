import React, { useState } from "react";
import ReactPhoneInput from "react-phone-input-2";
const OTPVerificationStep = ({ code ,setCode  }) => {
  return (
    <React.Fragment>
      <div className="d-grid">
        <h3 className="text-center verify-otp-txt">Verify your number</h3>
        <p>
          To verify, we’ll send you a 4 digit number via SMS. You’ll only have
          to do this once
        </p>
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
        <p className="pb-5">
          By continuing, you agree with our <u>Terms & Conditions</u> and{" "}
          <u>Privacy Policy</u>.
        </p>
      </div>
    </React.Fragment>
  );
};
export default OTPVerificationStep;
