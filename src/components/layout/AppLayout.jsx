import { useState } from "react"
import Sidebar from "../common/Sidebar/Sidebar"
import Header from "../common/Header/Header"
import MainLayout from "./MainLayout"

const AppLayout = () => {
    const [sidebarToggle, setSidebarToggle] = useState(true)
    return (
        <>
            <div className="flex h-screen overflow-hidden">
                <Sidebar sidebarToggle={sidebarToggle} />
                <div className="flex flex-col flex-1 min-w-0">
                    <Header sidebarToggle={sidebarToggle} setSidebarToggle={setSidebarToggle} />
                    {/* page content goes here */}
                    <MainLayout />
                </div>
            
            </div>
        </>
    )
}

export default AppLayout