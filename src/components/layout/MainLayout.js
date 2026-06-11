import React, { useEffect, useState } from 'react';
import { Layout, Menu, Drawer } from 'antd';
import { Link, useHistory } from 'react-router-dom';
import { MainWrapper } from './style';
import Headers from "./Header";
import Siders from "./Siders";
import "./index.scss";
const { Content } = Layout;

const MainLayout = ({ children }) => {
    const [subMenu, setSubMenu] = useState(false);
    const [activeMenu, setActiveMenu] = useState(0);
    const [menuObj, setMenuObj] = useState({});
    const [openAddDomain, setOpenAddDomain] = useState(false)
    const history = useHistory();

    return (
        <Layout>
            <Headers />
            <Layout className="site-layout">
                <Siders />
                <Content className="site-layout-background h-100" >
                    {/* <MainWrapper> */}
                    <div className='scrollbar' style={{ width: "100%", height: "100vh", overflow: "scroll" }}>{children}</div>
                    {/* </MainWrapper> */}
                </Content>
            </Layout>
        </Layout >
    )
}


export default MainLayout