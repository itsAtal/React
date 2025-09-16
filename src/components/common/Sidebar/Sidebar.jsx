import { useState } from "react"
import Logo from "../../../images/logo/logo.svg";
import LogoIcon from "../../../images/logo/logo-icon.svg";
import './Sidebar.css'

export default function Sidebar({ page, sidebarToggle }) {
    const [selected, setSelected] = useState('');

    const handleClick = (item) => {
        setSelected(selected === item ? '' : item);
    };

    return (
        <aside className={`sidebar text-xs fixed left-0 top-0 z-9999 flex h-screen w-[290px] flex-col overflow-y-auto border-r border-gray-200 bg-white px-5 dark:border-gray-800 dark:bg-black lg:static lg:translate-x-0 ${sidebarToggle ? 'translate-x-0 lg:w-[90px]' : '-translate-x-full'
                }`}>
            {/* <!-- SIDEBAR HEADER --> */}
            <div
                className={`flex items-center gap-2 pt-8 sidebar-header pb-7 ${sidebarToggle ? 'justify-center' : 'justify-between'}`}>
                <a href="index.html">
                    <span className={`logo ${sidebarToggle ? 'hidden' : ''}`}>
                        <img className="dark:hidden" src={Logo} alt="Logo" />
                        <img
                            className="hidden dark:block"
                            src={Logo}
                            alt="Logo"
                        />
                    </span>

                    <img
                        className={`logo-icon ${sidebarToggle ? 'lg:block' : 'hidden'}`}
                        src={LogoIcon}
                        alt="Logo"
                    />
                </a>
            </div>
            {/* <!-- SIDEBAR HEADER --> */}

            <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
                {/* <!-- Sidebar Menu --> */}
                <nav x-data="{selected: $persist('Dashboard')}">
                    {/* <!-- Menu Group --> */}
                    <div>
                        <h3 className="mb-4 text-xs uppercase leading-[20px] text-gray-400">
                            <span
                                className={`menu-group-title ${sidebarToggle ? 'lg:hidden' : ''}`}
                            >
                                MENU
                            </span>

                            <svg
                                className={`mx-auto fill-current menu-group-icon ${sidebarToggle ? 'lg:block hidden' : 'hidden'}`}
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M5.99915 10.2451C6.96564 10.2451 7.74915 11.0286 7.74915 11.9951V12.0051C7.74915 12.9716 6.96564 13.7551 5.99915 13.7551C5.03265 13.7551 4.24915 12.9716 4.24915 12.0051V11.9951C4.24915 11.0286 5.03265 10.2451 5.99915 10.2451ZM17.9991 10.2451C18.9656 10.2451 19.7491 11.0286 19.7491 11.9951V12.0051C19.7491 12.9716 18.9656 13.7551 17.9991 13.7551C17.0326 13.7551 16.2491 12.9716 16.2491 12.0051V11.9951C16.2491 11.0286 17.0326 10.2451 17.9991 10.2451ZM13.7491 11.9951C13.7491 11.0286 12.9656 10.2451 11.9991 10.2451C11.0326 10.2451 10.2491 11.0286 10.2491 11.9951V12.0051C10.2491 12.9716 11.0326 13.7551 11.9991 13.7551C12.9656 13.7551 13.7491 12.9716 13.7491 12.0051V11.9951Z"
                                    fill=""
                                />
                            </svg>
                        </h3>

                        <ul className="flex flex-col gap-4 mb-6 text-[#374868]">
                            {/* <!-- Menu Item Dashboard --> */}
                            <li
                                onClick={() => handleClick('Dashboard')}
                                className={`menu-item gap-2 group ${selected === 'Dashboard' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleClick('Dashboard');
                                    }}
                                    className={`menu-item m-2 gap-2 flex group ${(selected === 'Dashboard') || (page === 'ecommerce' || page === 'analytics' || page === 'marketing' || page === 'crm' || page === 'stocks') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth='1' stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                        className={(selected === 'Dashboard') || (page === 'ecommerce' || page === 'analytics' || page === 'marketing' || page === 'crm' || page === 'stocks') ? 'menu-item-icon-active lucide lucide-layout-grid-icon lucide-layout-grid' : 'menu-item-icon-inactive lucide lucide-layout-grid-icon lucide-layout-grid'}
                                    >
                                        <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Dashboard
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current menu-item-arrow-active`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>

                                {/* <!-- Dropdown Menu Start --> */}
                                <div
                                    className={`overflow-hidden transform translate ${(selected === 'Dashboard') ? 'block' : 'hidden'}`}
                                >
                                    <ul
                                        className={`flex flex-col gap-1 mt-2 menu-dropdown pl-9 ${sidebarToggle ? 'lg:hidden' : 'flex'}`}
                                    >
                                        <li>
                                            <a
                                                href="/"
                                                className={`menu-dropdown-item group ${page === 'ecommerce' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                eCommerce
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                {/* <!-- Dropdown Menu End --> */}
                            </li>
                            {/* //   <!-- Menu Item Dashboard --> */}

                            {/* <!-- Menu Item Calendar --> */}
                            <li
                                onClick={() => handleClick('Products')}
                                className={`menu-item gap-2 group ${selected === 'Products' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="products"
                                    onClick={() => setSelected('Products')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Calendar') && (page === 'calendar') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart-icon lucide-shopping-cart"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Products
                                    </span>
                                </a>
                            </li>
                            {/* <!-- Menu Item Calendar --> */}

                            {/* <!-- Menu Item Add Product --> */}
                            <li onClick={() => handleClick('Add Product')}
                                className={`menu-item gap-2 group ${selected === 'Add Product' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="/add-product"
                                    onClick={() => setSelected('Add Product')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Add Product') && (page === 'Add Product') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                        className={`lucide lucide-circle-user-round-icon lucide-circle-user-round ${(selected === 'Add Product') && (page === 'Add Product') ? 'menu-item-icon-active' : 'menu-item-icon-inactive'}`}
                                    ><path d="M18 20a6 6 0 0 0-12 0" /><circle cx="12" cy="10" r="4" /><circle cx="12" cy="12" r="10" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Add Product
                                    </span>
                                </a>
                            </li>
                            {/* <!-- Menu Item Add Product --> */}

                            {/* <!-- Menu Item Billing --> */}
                            <li
                                onClick={() => handleClick('Billing')}
                                className={`menu-item gap-2 group ${selected === 'Billing' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="/billing"
                                    onClick={() => handleClick('Billing')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Billing') || (page === 'formElements' || page === 'formLayout' || page === 'proFormElements' || page === 'proFormLayout') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt-text-icon lucide-receipt-text"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M14 8H8" /><path d="M16 12H8" /><path d="M13 16H8" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Billing
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Billing') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            </li>
                            {/* <!-- Menu Item Billing --> */}

                            {/* <!-- Menu Item Billing --> */}
                            <li
                                onClick={() => handleClick('Invoice')}
                                className={`menu-item gap-2 group ${selected === 'Invoice' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="/invoice"
                                    onClick={() => handleClick('Invoice')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Invoice') || (page === 'formElements' || page === 'formLayout' || page === 'proFormElements' || page === 'proFormLayout') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt-text-icon lucide-receipt-text"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M14 8H8" /><path d="M16 12H8" /><path d="M13 16H8" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Invoices
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Invoice') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            </li>
                            {/* <!-- Menu Item Invoice --> */}

                            {/* <!-- Menu Item Single Invoice --> */}
                            <li
                                onClick={() => handleClick('Single Invoice')}
                                className={`menu-item gap-2 group ${selected === 'Single Invoice' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="/single-invoice"
                                    onClick={() => handleClick('Single Invoice')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Single Invoice') || (page === 'basicTables' || page === 'dataTables') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sheet-icon lucide-sheet"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="3" x2="21" y1="15" y2="15" /><line x1="9" x2="9" y1="9" y2="21" /><line x1="15" x2="15" y1="9" y2="21" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Single Invoice
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Single Invoice') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            </li>
                            {/* <!-- Menu Item Single Invoice --> */}

                            {/* <!-- Menu Item Create Invoice --> */}
                            <li
                                onClick={() => handleClick('Create Invoice')}
                                className={`menu-item gap-2 group ${selected === 'Create Invoice' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="/create-invoice"
                                    onClick={() => handleClick('Create Invoice')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Create Invoice') || (page === 'basicTables' || page === 'dataTables') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sheet-icon lucide-sheet"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="3" x2="21" y1="15" y2="15" /><line x1="9" x2="9" y1="9" y2="21" /><line x1="15" x2="15" y1="9" y2="21" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Create Invoice
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Create Invoice') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            </li>
                            {/* <!-- Menu Item Create Invoice --> */}

                            {/* <!-- Menu Item Pages --> */}
                            <li
                                onClick={() => handleClick('Pages')}
                                className={`menu-item gap-2 group ${selected === 'Pages' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="#"
                                    onClick={() => handleClick('Pages')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Pages') || (page === 'fileManager' || page === 'pricingTables' || page === 'blank' || page === 'page404' || page === 'page500' || page === 'page503' || page === 'success' || page === 'faq' || page === 'comingSoon' || page === 'maintenance') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-files-icon lucide-files ${(selected === 'Pages') || (page === 'fileManager' || page === 'pricingTables' || page === 'blank' || page === 'page404' || page === 'page500' || page === 'page503' || page === 'success' || page === 'faq' || page === 'comingSoon' || page === 'maintenance') ? 'menu-item-icon-active' : 'menu-item-icon-inactive'}`}><path d="M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /><path d="M15 2v4a2 2 0 0 0 2 2h4" /><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" /></svg>

                                    <span
                                        className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Pages
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Pages') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>

                                {/* <!-- Dropdown Menu Start --> */}
                                <div
                                    className={`overflow-hidden transform translate ${(selected === 'Pages') ? 'block' : 'hidden'}`}
                                >
                                    <ul
                                        className={`flex flex-col gap-1 mt-2 menu-dropdown pl-9 ${sidebarToggle ? 'lg:hidden' : 'flex'}`}
                                    >
                                        <li>
                                            <a
                                                href="blank.html"
                                                className={`menu-dropdown-item group font-medium text-sm ${page === 'blank' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Blank Page
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="404.html"
                                                className={`menu-dropdown-item group font-medium text-sm ${page === 'page404' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                404 Error
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                {/* <!-- Dropdown Menu End --> */}
                            </li>
                            {/* <!-- Menu Item Pages --> */}
                        </ul>
                    </div>

                    {/* <!-- Others Group --> */}
                    <div className="flex flex-col gap-4 mb-6 text-[#374868]">
                        <h3 className="mb-4 text-xs uppercase leading-[20px] text-gray-400">
                            <span
                                className={`menu-item-text font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                            >
                                others
                            </span>

                            <svg
                                className={`mx-auto fill-current menu-group-icon ${sidebarToggle ? 'lg:block hidden' : 'hidden'}`}
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M5.99915 10.2451C6.96564 10.2451 7.74915 11.0286 7.74915 11.9951V12.0051C7.74915 12.9716 6.96564 13.7551 5.99915 13.7551C5.03265 13.7551 4.24915 12.9716 4.24915 12.0051V11.9951C4.24915 11.0286 5.03265 10.2451 5.99915 10.2451ZM17.9991 10.2451C18.9656 10.2451 19.7491 11.0286 19.7491 11.9951V12.0051C19.7491 12.9716 18.9656 13.7551 17.9991 13.7551C17.0326 13.7551 16.2491 12.9716 16.2491 12.0051V11.9951C16.2491 11.0286 17.0326 10.2451 17.9991 10.2451ZM13.7491 11.9951C13.7491 11.0286 12.9656 10.2451 11.9991 10.2451C11.0326 10.2451 10.2491 11.0286 10.2491 11.9951V12.0051C10.2491 12.9716 11.0326 13.7551 11.9991 13.7551C12.9656 13.7551 13.7491 12.9716 13.7491 12.0051V11.9951Z"
                                    fill=""
                                />
                            </svg>
                        </h3>

                        <ul className="flex flex-col gap-4 mb-6">
                            {/* <!-- Menu Item Charts --> */}
                            <li
                                onClick={() => handleClick('Charts')}
                                className={`menu-item gap-2 group ${selected === 'Charts' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="#"
                                    onClick={() => handleClick('Charts')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Charts') || (page === 'lineChart' || page === 'barChart' || page === 'pieChart') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-chart-pie-icon lucide-chart-pie ${(selected === 'Charts') || (page === 'lineChart' || page === 'barChart' || page === 'pieChart') ? 'menu-item-icon-active' : 'menu-item-icon-inactive'}`}><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" /><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /></svg>

                                    <span
                                        className={`menu-dropdown-item group font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Charts
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Charts') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke="1"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>

                                {/* <!-- Dropdown Menu Start --> */}
                                <div
                                    className={`overflow-hidden transform translate ${(selected === 'Charts') ? 'block' : 'hidden'}`}
                                >
                                    <ul
                                        className={`flex flex-col gap-1 mt-2 menu-dropdown pl-9 ${sidebarToggle ? 'lg:hidden' : 'flex'}`}
                                    >
                                        <li>
                                            <a
                                                href="line-chart.html"
                                                className={`menu-item-text font-normal text-sm ${page === 'lineChart' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Line Chart
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="bar-chart.html"
                                                className={`menu-item-text font-normal text-sm ${page === 'barChart' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Bar Chart
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                {/* <!-- Dropdown Menu End --> */}
                            </li>
                            {/* <!-- Menu Item Charts --> */}

                            {/* <!-- Menu Item Ui Elements --> */}
                            <li
                                onClick={() => handleClick('UIElements')}
                                className={`menu-item gap-2 group ${selected === 'UIElements' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="#"
                                    onClick={() => handleClick('UIElements')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'UIElements') || (page === 'alerts' || page === 'avatars' || page === 'badge' || page === 'buttons' || page === 'buttonsGroup' || page === 'cards' || page === 'carousel' || page === 'dropdowns' || page === 'images' || page === 'list' || page === 'modals' || page === 'videos') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-box-icon lucide-box ${(selected === 'UIElements') || (page === 'alerts' || page === 'avatars' || page === 'badge' || page === 'breadcrumb' || page === 'buttons' || page === 'buttonsGroup' || page === 'cards' || page === 'carousel' || page === 'dropdowns' || page === 'images' || page === 'list' || page === 'modals' || page === 'notifications' || page === 'popovers' || page === 'progress' || page === 'spinners' || page === 'tooltips' || page === 'videos') ? 'menu-item-icon-active' : 'menu-item-icon-inactive'}`}><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>

                                    <span
                                        className={`menu-dropdown-item group font-medium text-sm  ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        UI Elements
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'UIElements') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>

                                {/* <!-- Dropdown Menu Start --> */}
                                <div
                                    className={`overflow-hidden transform translate ${(selected === 'UIElements') ? 'block' : 'hidden'}`}
                                >
                                    <ul
                                        className={`flex flex-col gap-1 mt-2 menu-dropdown pl-9 ${sidebarToggle ? 'lg:hidden' : 'flex'}`}
                                    >
                                        <li>
                                            <a
                                                href="alerts.html"
                                                className={`menu-dropdown-item group ${page === 'alerts' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Alerts
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="avatars.html"
                                                className={`menu-dropdown-item group ${page === 'avatars' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Avatars
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="badge.html"
                                                className={`menu-dropdown-item group ${page === 'badge' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Badges
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="buttons.html"
                                                className={`menu-dropdown-item group ${page === 'buttons' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Buttons
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="images.html"
                                                className={`menu-dropdown-item group ${page === 'images' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Images
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="videos.html"
                                                className={`menu-dropdown-item group ${page === 'videos' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Videos
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                {/* <!-- Dropdown Menu End --> */}
                            </li>
                            {/* <!-- Menu Item Ui Elements --> */}

                            {/* <!-- Menu Item Authentication --> */}
                            <li
                                onClick={() => handleClick('Authentication')}
                                className={`menu-item gap-2 group ${selected === 'Authentication' ? 'menu-item-active bg-[#ecf3fe] text-[#5179fa]' : 'menu-item-inactive hover:bg-[#ecf3fe]'}`}>
                                <a
                                    href="#"
                                    onClick={() => handleClick('Authentication')}
                                    className={`menu-item m-2 flex gap-2 ${(selected === 'Authentication') || (page === 'basicChart' || page === 'advancedChart') ? 'menu-item-active' : 'menu-item-inactive'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-plug-icon lucide-plug (selected === 'Authentication') || (page === 'basicChart' || page === 'advancedChart') ? 'menu-item-icon-active' : 'menu-item-icon-inactive'`}><path d="M12 22v-5" /><path d="M9 8V2" /><path d="M15 8V2" /><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" /></svg>

                                    <span
                                        className={`menu-dropdown-item group font-medium text-sm ${sidebarToggle ? 'lg:hidden' : ''}`}
                                    >
                                        Authentication
                                    </span>

                                    <svg
                                        className={`menu-item-arrow absolute right-2.5 top-1/2 -translate-y-1/2 stroke-current ${(selected === 'Authentication') ? 'menu-item-arrow-active' : 'menu-item-arrow-inactive', sidebarToggle ? 'lg:hidden' : ''}`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M4.79175 7.39584L10.0001 12.6042L15.2084 7.39585"
                                            stroke=""
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>

                                {/* <!-- Dropdown Menu Start --> */}
                                <div
                                    className={`overflow-hidden transform translate ${(selected === 'Authentication') ? 'block' : 'hidden'}`}
                                >
                                    <ul
                                        className={`flex flex-col gap-1 mt-2 menu-dropdown pl-9 ${sidebarToggle ? 'lg:hidden' : 'flex'}`}
                                    >
                                        <li>
                                            <a
                                                href="signin.html"
                                                className={`menu-dropdown-item group ${page === 'signin' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Sign In
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="signup.html"
                                                className={`menu-dropdown-item group ${page === 'signup' ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'}`}
                                            >
                                                Sign Up
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                {/* <!-- Dropdown Menu End --> */}
                            </li>
                            {/* <!-- Menu Item Authentication --> */}
                        </ul>
                    </div>
                </nav>
                {/* <!-- Sidebar Menu --> */}

                {/* <!-- Promo Box --> */}
                <div
                    className={`mx-auto mb-10 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03] ${sidebarToggle ? 'lg:hidden' : ''}`}
                >
                    <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                        #1 Tailwind CSS Dashboard
                    </h3>
                    <p className="mb-4 text-gray-500 text-theme-sm dark:text-gray-400">
                        Leading Tailwind CSS Admin Template with 400+ UI Component and Pages.
                    </p>
                    <a
                        href="https://tailadmin.com/pricing"
                        target="_blank"
                        rel="nofollow"
                        className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-[#5179fa] text-theme-sm hover:bg-[#5179fa]"
                    >
                        Purchase Plan
                    </a>
                </div>
                {/* <!-- Promo Box --> */}
            </div>
        </aside>

    )
}