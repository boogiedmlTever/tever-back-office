import { useState } from 'react';
import { RxCaretDown } from 'react-icons/rx';

const NigeriaFlag = () => {
  return (
    <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200 flex">
      <div className="w-1/3 bg-[#008751]"></div>
      <div className="w-1/3 bg-white"></div>
      <div className="w-1/3 bg-[#008751]"></div>
    </div>
  );
};

const Topbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full flex items-center justify-end bg-white px-8 py-4 border-b border-[#E7E7E7] h-[60px]">
      <div className="flex items-center gap-2 px-6 border-r border-[#DCDCDC]">
       <img src="/icons/profile.svg" alt="avatar" />
        <span className="text-[#5D5D5D] text-sm font-inter">Admin</span>
      </div>
      <div className="flex items-center gap-3 cursor-pointer px-6" onClick={toggleDropdown}>
        <NigeriaFlag />
        <RxCaretDown size={18} className={`transition-transform duration-300 text-[#808080] ${isOpen ? 'rotate-180' : ''}`} />
      </div>
    </div>
  );
};

export default Topbar;