import Header from "../common/Header/Header"
import Sidebar from "../common/Sidebar/Sidebar"

const AppLayout = () => {
    return (
        <>
            <div className="flex h-screen overflow-hidden">
                <Sidebar />
                <Header />
            
            </div>
        </>
    )
}

export default AppLayout