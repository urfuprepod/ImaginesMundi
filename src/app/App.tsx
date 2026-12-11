import { Footer, Header, useAuthStore } from "@shared";
import { Outlet } from "react-router-dom";
import 'react-tippy/dist/tippy.css'
import type { RouterConfig } from "@features";

const App = ({ routeConfig }: { routeConfig: RouterConfig }) => {
    const isAdmin = useAuthStore(state => state.isAdmin);
    const navigationItems = isAdmin ? routeConfig : routeConfig.filter(route => route.type !== "Admin");

    return (
        <div className="flex flex-col gap-12 justify-between">
            <Header navigationItems={navigationItems} />
            <div className="flex-1 w-full max-w-[1700px] mx-auto px-12">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default App;
