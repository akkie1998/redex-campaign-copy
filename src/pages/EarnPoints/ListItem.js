import React, { useState } from "react";
import CallMadeIcon from "@material-ui/icons/CallMade";
import Purchase from "./Modal/Purchase";

const ListItem = ({ itemData }) => {
  const [openPopup, setOpenPopup] = useState(false);

  const closeHandler = () => {
    setOpenPopup(false);
  };
  return (
    <React.Fragment>
      <div className="earn-point-list-item">
        <div className="d-flex">
          <div>
            <img src={itemData.icon} />
          </div>
          <div className="ps-4">
            <div className="heading">{itemData.heading}</div>
            <div className="value">{itemData.subHeading}</div>
          </div>
        </div>
        <CallMadeIcon onClick = {()=> setOpenPopup(true)} />
      </div>
      <Purchase open={openPopup} handleClose={closeHandler} />
    </React.Fragment>
  );
};

export default ListItem;
