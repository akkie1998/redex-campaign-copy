import React, { useState } from 'react';
import { Layout, Menu, Drawer } from 'antd';
import {
    PlusSquareOutlined,
    EyeFilled,
    DownOutlined,
    UpOutlined
} from '@ant-design/icons';
import {
    Home2,
    Plugin2,
    Finansis2,
    Discount2,
    Analistic2,
    Customor2,
    Items2,
    Marketing2,
    Order2,
    Home,
    Plugin,
    Analistic,
    Finansis,
    Discount,
    Customor,
    Marketing,
    Order,
    Items,
    Store,
    Sele
} from "../CustomSVG/index"
import { useHistory } from 'react-router-dom';
const { Sider } = Layout;





const FbIcon = (props) => {
    return (
        <i class="fa fa-facebook mr-2" aria-hidden="true" style={props.style} />
    )
}
const WhatsappIcon = (props) => {
    return (
        <i class="fa fa-whatsapp" aria-hidden="true" style={props.style} />
    )
}
const SmsIcon = (props) => {
    return (
        <i class="far fa-comment-alt-dots " style={props.style}></i>
    )
}


const Siders = () => {
    const [collapsed, setCollapsed] = useState(true);
    const [subMenu, setSubMenu] = useState(false);
    const [activeMenu, setActiveMenu] = useState(0);
    const [menuObj, setMenuObj] = useState({});
    const [openAddDomain, setOpenAddDomain] = useState(false)
    const [changeBgColor, setChangeBgColor] = useState(false)
    const [hoverIcon, setHoverIcon] = useState('');
    const [openSubMenu, setOpenSubMenu] = useState(false);
    const [chieldMenu, setChieldmenu] = useState(false);
    const history = useHistory();

    const toggle = () => {
        setCollapsed(!collapsed);
        setChieldmenu(false);
        setOpenSubMenu(false);

    };


    return (
        <Sider
            className={`sidebar ${!collapsed ? 'sidebarcollapsed' : 'sidebarcollapsedoff'}`}
            collapsed={collapsed}
            onCollapse={toggle}>
            <div className={`${collapsed && 'main-menu-lists-min '} main-menu-lists ${subMenu && 'main-menu-submenu'}`}>

                <div className={`d-flex ${collapsed ? 'arrow-direction-left' : 'arrow-direction-right'}`}>
                    <div className='forward ' onClick={toggle}>
                        <div style={{ width: '50px' }}>
                        </div>

                    </div>
                    <div className='reverse' onClick={toggle}>
                    </div>
                </div>


                <div className='menu-list' style={{cursor:"pointer"}}>
                    <div className='d-flex' className={`${activeMenu == 1 && 'menu-item-active '} menu-item `} onClick={() => history.push('/dashboard')} >
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('dashboard')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Home /> : <Home2 color={hoverIcon === 'dashboard' ? '#b30000' : '#b0b0b0'} />}

                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Dashboard'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 2 && 'menu-item-active '} menu-item`} onClick={() =>  history.push('/order')}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('order')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Order /> : <Order2 color={hoverIcon === 'order' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Order'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 3 && subMenu && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(3) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('items')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Items /> : <Items2 color={hoverIcon === 'items' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile' style={{ marginLeft: "2%" }}>
                            {(!collapsed && !subMenu) && 'Items'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 4 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(4) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('customor')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Customor /> : <Customor2 color={hoverIcon === 'customor' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Customer'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 5 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(5) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('finansis')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Finansis /> : <Finansis2 color={hoverIcon === 'finansis' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile' >
                            {(!collapsed && !subMenu) && 'Finances'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(7) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('analistic')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Analistic /> : <Analistic2 color={hoverIcon === 'analistic' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Analytics'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(7) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('marketing')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Marketing /> : <Marketing2 color={hoverIcon === 'marketing' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Marketing'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(7) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('discount')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Discount /> : <Discount2 color={hoverIcon === 'discount' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Discount'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(true); setActiveMenu(7) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('plugin')} onMouseLeave={() => setHoverIcon('')}>
                            {(!collapsed && !subMenu) ? <Plugin /> : <Plugin2 color={hoverIcon === 'plugin' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                        <div className='menu-tile'>
                            {(!collapsed && !subMenu) && 'Plug-in'}
                        </div>
                    </div>
                    <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} >
                        <div className='menu-tile' style={{ color: "#cccccc" }}>
                            {(!collapsed && !subMenu) && '#Sale Channel'}
                        </div>
                        <div className='menu-icon' style={{ marginLeft: "30%", marginTop: "1%" }} onClick={() => {setOpenSubMenu(!openSubMenu);setChieldmenu(false)}}>
                            {(!collapsed && !subMenu) ? <PlusSquareOutlined /> : ''}
                        </div>
                    </div>
                    {
                        openSubMenu &&
                        <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} style={{marginTop:"-9px"}} onClick={() => { setSubMenu(true); setActiveMenu(7) }}>
                            <div className='menu-tile' style={{ marginLeft: "14%" }}>
                                {(!collapsed && !subMenu) && 'online Store'}
                            </div>
                            <div className='menu-icon' style={{ marginLeft: "23%", marginTop: "1%" }} s>
                                {(!collapsed && !subMenu) ? <EyeFilled /> : ''}
                            </div>
                        </div>
                    }
                    {
                        openSubMenu &&
                        <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} style={{marginTop:"-9px"}} >
                            <div className='menu-tile' style={{ marginLeft: "14%" }}>
                                {(!collapsed && !subMenu) && 'Themes'}
                            </div>
                            <div className='menu-icon' style={{ marginLeft: "36%", marginTop: "1%" }} onClick={()=>setChieldmenu(!chieldMenu)}>
                                {(!collapsed && !subMenu) ? chieldMenu ? <UpOutlined /> : <DownOutlined /> : ''}
                            </div>
                        </div>}
                    {
                        chieldMenu && (!collapsed && !subMenu) &&
                        <div className='d-flex' className={`${activeMenu == 7 && 'menu-item-active '} menu-item`} >
                            <div className='menu-tile' style={{ color: "#cccccc" }}>
                                <ul style={{ listStyle: "none", marginTop: '-15%' }}>
                                    <li>Blog Post</li>
                                    <li>pages</li>
                                    <li>navigation</li>
                                    <li>Preferences</li>
                                    <li>Settings</li>
                                </ul>
                            </div>
                        </div>
                    }


                    <div className='d-flex' className={`${activeMenu == 8 && 'menu-item-active '} menu-item`} onClick={() => { setSubMenu(false); setActiveMenu(8) }}>
                        <div className='menu-icon' onMouseEnter={() => setHoverIcon('store')} onMouseLeave={() => setHoverIcon('')} style={{ marginTop: "80px", marginLeft: "-5px" }}>
                            {(!collapsed && !subMenu) ? '' : <Store color={hoverIcon === 'store' ? '#b30000' : '#b0b0b0'} />}
                        </div>
                    </div>
                </div>


            </div>
        </Sider>
    )
}

export default Siders
