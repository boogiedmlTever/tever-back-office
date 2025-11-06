import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= 5) {
            if (currentPage <= 2) {
                pages.push(1);
                pages.push(2);
                if (totalPages > 2) {
                    pages.push('...');
                    pages.push(totalPages);
                }
            } else if (currentPage >= totalPages - 1) {
                pages.push(1);
                pages.push('...');
                pages.push(totalPages - 1);
                pages.push(totalPages);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= Math.min(4, totalPages); i++) {
                    pages.push(i);
                }
                if (totalPages > 4) {
                    pages.push('...');
                    pages.push(totalPages);
                }
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="flex items-center justify-start gap-3 pt-8 pb-5">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${currentPage === 1
                    ? 'border-[#B0B0B0] text-[#B0B0B0] cursor-not-allowed'
                    : 'border-[#E1781F] text-[#E1781F] cursor-pointer'
                    }`}
                aria-label="Previous page"
            >
                <PiCaretLeftBold className="text-lg" />
            </button>

            {pageNumbers.map((page, index) => {
                if (page === '...') {
                    return (
                        <span key={`ellipsis-${index}`} className="text-[#242424] text-sm px-2">
                            ...
                        </span>
                    );
                }

                const pageNum = page as number;
                const isActive = pageNum === currentPage;

                return (
                    <button
                        key={pageNum}
                        onClick={() => onPageChange(pageNum)}
                        className={`w-[32px] h-[32px] rounded-md flex items-center justify-center text-sm font-inter transition-colors ${isActive
                            ? 'bg-[#F9E8CC] text-[#E1781F] border border-[#E1781F] font-semibold'
                            : 'bg-white text-[#242424] font-normal'
                            }`}
                    >
                        {pageNum}
                    </button>
                );
            })}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${currentPage === totalPages
                    ? 'border-[#B0B0B0] text-[#B0B0B0] cursor-not-allowed'
                    : 'border-[#E1781F] text-[#E1781F] cursor-pointer'
                    }`}
                aria-label="Next page"
            >
                <PiCaretRightBold className="text-lg" />
            </button>
        </div>
    );
};

export default Pagination;

