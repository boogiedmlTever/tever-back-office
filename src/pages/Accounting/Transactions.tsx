import { useState } from 'react';
import { RiSearchLine } from 'react-icons/ri';
import { ActionButton, Table, Pagination } from '../../components';
import { CiSaveUp1 } from 'react-icons/ci';

interface Transaction extends Record<string, unknown> {
    transaction: string;
    transactionId: string;
    date: string;
    user: string;
    amount: number;
    status: 'Successfull' | 'Failed';
}

const Transactions = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 10;
    const [searchQuery, setSearchQuery] = useState('');
    const [sortByTransaction, setSortByTransaction] = useState('');
    const [sortByStatus, setSortByStatus] = useState('');
    const [sortByDateRange, setSortByDateRange] = useState('');

    const transactions: Transaction[] = [
        {
            transaction: 'Subscription',
            transactionId: 'TEVR10145',
            date: '12/09/2025',
            user: 'Raymond Reddington',
            amount: 3120000,
            status: 'Successfull',
        },
        {
            transaction: 'Sales commission',
            transactionId: 'TEVR10146',
            date: '12/09/2025',
            user: 'Kemi Badenoch',
            amount: 3120000,
            status: 'Successfull',
        },
        {
            transaction: 'Payment',
            transactionId: 'TEVR10147',
            date: '12/09/2025',
            user: 'Donald Trump',
            amount: -3120000,
            status: 'Successfull',
        },
        {
            transaction: 'Sales commision',
            transactionId: 'TEVR10148',
            date: '12/09/2025',
            user: 'Justin Trudeau',
            amount: 3120000,
            status: 'Successfull',
        },
        {
            transaction: 'Settlement',
            transactionId: 'TEVR10150',
            date: '12/09/2025',
            user: 'Emmanuel Macron',
            amount: -3120000,
            status: 'Failed',
        },
        {
            transaction: 'Payment',
            transactionId: 'TEVR10150',
            date: '12/09/2025',
            user: 'Bola Tinubu',
            amount: -3120000,
            status: 'Successfull',
        },
    ];

    const tableColumns = [
        {
            key: 'transaction',
            label: 'Transaction',
        },
        {
            key: 'transactionId',
            label: 'Transaction ID',
        },
        {
            key: 'date',
            label: 'Date',
        },
        {
            key: 'user',
            label: 'User',
        },
        {
            key: 'amount',
            label: 'Amount',
            render: (item: Transaction) => {
                const isPositive = item.amount > 0;
                const color = isPositive ? 'text-[#08745B]' : 'text-[#D23130]';
                const formattedAmount = `₦${Math.abs(item.amount).toLocaleString('en-NG')}`;
                return (
                    <span className={color}>
                        {isPositive ? formattedAmount : `-${formattedAmount}`}
                    </span>
                );
            },
        },
        {
            key: 'status',
            label: 'Status',
            render: (item: Transaction) => {
                const isSuccess = item.status === 'Successfull';
                const bgColor = isSuccess ? 'bg-[#D2F9E7] text-[#08745B]' : 'bg-[#FDE3E3] text-[#D23130]';
                return (
                    <span className={`${bgColor} px-3 py-1 rounded-full text-xs font-semibold font-inter`}>
                        {item.status}
                    </span>
                );
            },
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-[28px] font-anybody font-semibold text-[#454545] mb-4">
                Accounting Module
            </h1>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium font-inter text-[#5D5D5D]">Transactions</h2>
                    <ActionButton
                        buttonText="Export Report"
                        width="fit"
                        icon={<CiSaveUp1 size={18} color='white' strokeWidth={1} />}
                    />
                </div>
                <div className="bg-white rounded-xl border border-[#E7E7E7] shadow-[0px_10px_20px_0px_#98989833] p-5">
                    <div className="flex items-center justify-between gap-4 mb-6 mt-2">
                        <div className="flex-1 relative max-w-[300px]">
                            <RiSearchLine className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#808080] text-lg" />
                            <input
                                type="text"
                                placeholder="Search transaction"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-2.5 border border-[#EFEFEF] rounded-full text-sm text-[#888888] focus:outline-none"
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <select
                                value={sortByTransaction}
                                onChange={(e) => setSortByTransaction(e.target.value)}
                                className="px-4 py-2.5 border border-[#EFEFEF] rounded-full text-sm text-[#888888] focus:outline-none"
                            >
                                <option value="">Sort by transaction</option>
                                <option value="subscription">Subscription</option>
                                <option value="payment">Payment</option>
                                <option value="settlement">Settlement</option>
                            </select>
                            <select
                                value={sortByStatus}
                                onChange={(e) => setSortByStatus(e.target.value)}
                                className="px-4 py-2.5 border border-[#EFEFEF] rounded-full text-sm text-[#888888] focus:outline-none"
                            >
                                <option value="">Sort by status</option>
                                <option value="successfull">Successfull</option>
                                <option value="failed">Failed</option>
                            </select>
                            <select
                                value={sortByDateRange}
                                onChange={(e) => setSortByDateRange(e.target.value)}
                                className="px-4 py-2.5 border border-[#EFEFEF] rounded-full text-sm text-[#888888] focus:outline-none"
                            >
                                <option value="">Sort by date range</option>
                                <option value="today">Today</option>
                                <option value="week">This Week</option>
                                <option value="month">This Month</option>
                            </select>
                        </div>
                    </div>

                    <Table columns={tableColumns} data={transactions} />
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </div>
    );
};

export default Transactions;

