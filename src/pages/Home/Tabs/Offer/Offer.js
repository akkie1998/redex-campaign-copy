import React, { useState } from "react";
import offer_pizza_img from "../../../../assest/images/offer_pizza_img.svg";
import {
  CancelBtn,
  SaveBtn,
  ValidTill,
  Description,
  DialogTitle,
  OfferWrapper,
  OfferBadge
} from "../Reward/styled";
const Offer = ({ comingScreenJSX }) => {
  const listItemData = [
    {
      ValidTill: "Valid till 11/16/22",
      heading: "Free Juice or Smoothie",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy ittouy eirmod tempor invidunt ut labore…",
      icon: offer_pizza_img,
    },
    {
      ValidTill: "Valid till 11/16/22",
      heading: "Free Juice or Smoothie",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy ittouy eirmod tempor invidunt ut labore…",
      icon: offer_pizza_img,
    },
    {
      ValidTill: "Valid till 11/16/22",
      heading: "Free Juice or Smoothie",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy ittouy eirmod tempor invidunt ut labore…",
      icon: offer_pizza_img,
    },
  ];
  return (
    <React.Fragment>
      <div className="container loyality-container h-100">
        {comingScreenJSX()}
        {/* <div className="loyality-container-height">
          {listItemData.length > 0 &&
            listItemData.map((itemData, i) => (
              <OfferWrapper key={i}>
                <img className="w-100" src={offer_pizza_img} />
                <ValidTill>{itemData.ValidTill}</ValidTill>
                <div className="d-flex">
                  <DialogTitle>{itemData.heading}</DialogTitle>
                  <OfferBadge>New</OfferBadge>

                </div>
                <Description>{itemData.description}</Description>
                <div className="d-flex mt-3 justify-content-end">
                  <CancelBtn>Read More</CancelBtn>
                  <SaveBtn>Redeem Now</SaveBtn>
                </div>
              </OfferWrapper>
            ))}
        </div> */}
      </div>
    </React.Fragment>
  );
};

export default Offer;
