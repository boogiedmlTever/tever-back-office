import { useState, useEffect } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { sidebarMenuItems } from './data';
import { DynamicSVGIcon } from '../components';

const Sidebar = () => {
    const location = useLocation();
    const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
    const navigate = useNavigate();

    const handleToggle = (label: string) => {
        setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    useEffect(() => {
        const newOpenMenus: { [key: string]: boolean } = {};
        sidebarMenuItems.forEach((item) => {
            if (item.children) {
                const hasActiveChild = item.children.some(child => location.pathname === child.path);
                if (hasActiveChild) {
                    newOpenMenus[item.label] = true;
                }
            }
        });
        if (Object.keys(newOpenMenus).length > 0) {
            setOpenMenus((prev) => ({ ...prev, ...newOpenMenus }));
        }
    }, [location.pathname]);

    return (
        <div className="w-[260px] h-full bg-[#F7F9FC] border-r border-[#E7E7E7] fixed left-0 top-0 bottom-0 flex flex-col z-40">
            <div onClick={() => navigate('/')} className='p-5 bg-white cursor-pointer flex items-center gap-2 justify-center border-b border-[#E7E7E7] h-[60px]'>
                <img src="/images/logo.svg" alt="logo" className='w-[88px]' />
            </div>

            <nav className="flex-1 px-3 overflow-y-scroll hide-scrollbar pt-8 pb-5">
                <ul className="flex flex-col gap-2">
                    {sidebarMenuItems.map((item) => {
                        const hasChildren = !!item.children;
                        const isOpen = openMenus[item.label];
                        const isChildActive = hasChildren && item.children!.some(child => location.pathname === child.path);
                        const isActive = item.path && location.pathname === item.path;
                        const activeColor = isOpen || isChildActive || isActive ? 'text-[#E1781F]' : 'text-[#888888]';

                        return (
                            <li key={item.label}>
                                {hasChildren ? (
                                    <>
                                        <button
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm font-inter transition-colors group ${isOpen || isChildActive ? activeColor : 'text-[#888888]'}`}
                                            onClick={() => handleToggle(item.label)}
                                        >
                                            <DynamicSVGIcon iconPath={item.iconPath} className={`w-5 h-5 ${activeColor}`} />
                                            <span className="flex-1 text-left">{item.label}</span>
                                            <IoIosArrowDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${isOpen || isChildActive ? 'text-[#E1781F]' : 'text-[#888888]'}`} />
                                        </button>
                                        <div className={`relative overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                                            <div className={`absolute left-[27px] top-0 bottom-0 w-px ${isOpen || isChildActive ? 'bg-[#F3D094]' : 'bg-transparent'}`} />
                                            <ul className="flex flex-col gap-1 ml-4 pl-6">
                                                {item.children!.map((child) => {
                                                    const isChildActive = location.pathname === child.path;
                                                    return (
                                                        <li key={child.label}>
                                                            <Link
                                                                to={child.path}
                                                                className={`flex items-center px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isChildActive
                                                                    ? 'bg-[#E1781F] text-white'
                                                                    : 'text-[#888888]'
                                                                    }`}
                                                            >
                                                                <span className='text-sm truncate'>
                                                                    {child.label}
                                                                </span>
                                                            </Link>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        to={item.path!}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-full transition-colors duration-300 group ${isActive ? 'bg-[#E1781F] text-white' : 'text-[#888888]'}`}
                                    >
                                        <DynamicSVGIcon iconPath={item.iconPath} className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#888888]'}`} />
                                        <span className='text-sm font-medium font-inter'>{item.label}</span>
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="mt-auto py-4 bg-white border-t border-[#E7E7E7] px-5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-[#E1781F] overflow-hidden shrink-0">
                        <img
                            src="https://randomuser.me/api/portraits/men/76.jpg"
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-[#525252] font-semibold text-xs truncate mb-0.5">Victoria Ifeonye</p>
                        <p className="text-[#BDBDBD] text-xs truncate">Victoria@tever.io</p>
                    </div>
                    <button
                        onClick={() => { console.log('logout') }}
                        className="p-2"
                    >
                        <img src="/icons/logout.svg" alt="logout" className="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;