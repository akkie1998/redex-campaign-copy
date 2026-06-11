import React, { useState } from "react";
import loyality_img from "../../../../assest/images/loyality_img.svg";
import royality_offer_img from "../../../../assest/images/royality_offer_img.svg";
import { useHistory } from "react-router-dom";

const Loyality = ({ comingScreenJSX }) => {
  const history = useHistory();
  const listItemData = [
    {
      heading: "Royality Offers",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: royality_offer_img,
    },
    {
      heading: "Grow Faster",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: royality_offer_img,
    },
    {
      heading: "Better off on Items",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: royality_offer_img,
    },
  ];
  return (
    <React.Fragment>
      <div className="container loyality-container h-100">
        {comingScreenJSX()}
        {/* <div className="loyality-container-height">
          <div className="loyality-member-container">
            <div className="text-center">
              <img src={loyality_img} />
              <div className="non-loyality-member pt-5">Non-Loyalty Member</div>
              <div className="description py-3">
                You are not a loyalty member yet. Loyalty membership is one time
                process having their many more benefits.
              </div>
              <div className="product-detail-bottom border-0 my-4">
                <button
                  className="addcart w-100"
                  data-bs-toggle="modal"
                  data-bs-target="#offerModal"
                >
                  Join Loyalty Program
                </button>
              </div>
              <div className="edit-profile">How It Works?</div>
            </div>
          </div>
          <div className="loyality-benifits-container mt-4">
            <div className="profile-name ps-3">Loyalty Benefits</div>
            {listItemData.length > 0 &&
              listItemData.map((itemData, i) => (
                <div className="loyality-list-item" key={i}>
                  <div className="d-flex">
                    <div>
                      <img src={itemData.icon} />
                    </div>
                    <div className="ps-4">
                      <div className="heading">{itemData.heading}</div>
                      <div className="value">{itemData.subHeading}</div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div> */}
      </div>
    </React.Fragment>
  );
};

export default Loyality;
