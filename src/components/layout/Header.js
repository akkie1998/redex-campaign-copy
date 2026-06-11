import React, { useState } from "react";
// import { Layout, Menu, Drawer } from "antd";
// const { Header } = Layout;
import KeyboardBackspaceIcon from "@material-ui/icons/KeyboardBackspace";
import { useHistory } from "react-router-dom";

const Headers = ({ title }) => {
  const history = useHistory();
  return (
    <header>
      <div className="container clawdaddy-header d-flex">
        <div className="logo pointer">
          <KeyboardBackspaceIcon onClick={history.goBack} />
        </div>
        <div className="logo right-30">{title}</div>
      </div>
    </header>
    // <Header className="layout-header card " style={{ padding: 0 }} theme="light">
    //     <div className='d-flex'>
    //         <div className='d-border profile-search h-50  position-relative d-flex ml-5 header-main'>
    //             <div className='search-bar'>
    //                 <div>
    //                     <div class="search">
    //                         <input type="text" class="searchTerm" placeholder="search....." />
    //                         <button type="submit" class="searchButton">
    //                             <i class="fa fa-search"></i>
    //                         </button>
    //                     </div>
    //                 </div>
    //             </div>

    //             <div className='notification'>
    //                 <i class="fa fa-bell" aria-hidden="true"></i>
    //                 <span className='user-name'>John Doe</span>
    //             </div>
    //         </div>
    //     </div>
    // </Header>
  );
};

export default Headers;
