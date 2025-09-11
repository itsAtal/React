import { useState } from "react"
import Header from "../common/Header/Header"
import { Outlet } from 'react-router-dom';
import MainLayout from "./Dashboard"
import Sidebar from "../common/Sidebar/Sidebar";

const AppLayout = () => {
    const [sidebarToggle, setSidebarToggle] = useState(false)

    return (
        <>
            <div className="flex h-screen overflow-hidden">
                <Sidebar sidebarToggle={sidebarToggle} />
                <div className="relative flex flex-col flex-1 overflow-x-hidden overflow-y-auto">
                    <Header sidebarToggle={sidebarToggle} setSidebarToggle={setSidebarToggle} />
                    {/* page content goes here */}
                    <Outlet />
                </div>
            
            </div>
        </>
    )
}

export default AppLayout