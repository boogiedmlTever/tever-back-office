import { useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import { Sidebar, Topbar } from './index';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

const RootLayout = () => {
    return (
        <div className="w-full flex bg-[#F7F9FC] h-screen overflow-hidden">
            <ScrollToTop />
            <Sidebar />
            <main className="w-full h-full relative flex-1 ml-[260px] flex flex-col">
                <nav className="w-full bg-white pl-[260px] fixed top-0 left-0 z-30">
                    <Topbar />
                </nav>
                <section
                    id="scrollable-section"
                    className="grow overflow-scroll mt-[60px] p-8"
                >
                    <Outlet />
                </section>
            </main>
        </div>
    );
};

export default RootLayout; 