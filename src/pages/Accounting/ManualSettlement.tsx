import { useState } from 'react';
import { RiSearchLine } from 'react-icons/ri';
import { ActionButton, Table, Pagination } from '../../components';
import { GoPlus } from 'react-icons/go';
import { CiSaveUp1 } from 'react-icons/ci';

interface Settlement extends Record<string, unknown> {
    amount: number;
    user: string;
    authorizedBy: string;
    timestamp: string;
    status: 'Processing' | 'Successfull' | 'Failed';
}

const ManualSettlement = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 10;
    const [searchQuery, setSearchQuery] = useState('');

    const settlements: Settlement[] = [
        {
            amount: 3120000,
            user: 'Vicky stores',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Processing',
        },
        {
            amount: 3120000,
            user: 'His Grace ventures',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Successfull',
        },
        {
            amount: 3120000,
            user: 'TrustHim company',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Failed',
        },
        {
            amount: 3120000,
            user: 'Itohan stores',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Successfull',
        },
        {
            amount: 3120000,
            user: 'DavidCo enterprise',
            authorizedBy: 'AD 1290867',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Processing',
        },
        {
            amount: 3120000,
            user: 'Itohan ventures',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Successfull',
        },
        {
            amount: 3120000,
            user: 'TrustHim company',
            authorizedBy: 'AD 1234567',
            timestamp: '12/09/2025 10:08:47PM',
            status: 'Failed',
        },
    ];

    const tableColumns = [
        {
            key: 'amount',
            label: 'Amount',
            render: (item: Settlement) => {
                const formattedAmount = `₦${item.amount.toLocaleString('en-NG')}`;
                return <span className="text-[#1A1A1A]">{formattedAmount}</span>;
            },
        },
        {
            key: 'user',
            label: 'User',
        },
        {
            key: 'authorizedBy',
            label: 'Authorized by',
        },
        {
            key: 'timestamp',
            label: 'Timestamp',
        },
        {
            key: 'status',
            label: 'Status',
            render: (item: Settlement) => {
                let bgColor = '';
                let textColor = '';
                if (item.status === 'Successfull') {
                    bgColor = 'bg-[#D2F9E7]';
                    textColor = 'text-[#08745B]';
                } else if (item.status === 'Failed') {
                    bgColor = 'bg-[#FDE3E3]';
                    textColor = 'text-[#D23130]';
                } else {
                    bgColor = 'bg-[#E5F0F9]';
                    textColor = 'text-[#1F5B85]';
                }
                return (
                    <span className={`${bgColor} ${textColor} px-3 py-1 rounded-full text-xs font-semibold font-inter`}>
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
                    <h2 className="text-lg font-medium font-inter text-[#5D5D5D]">Manual Settlement</h2>
                    <ActionButton
                        buttonText="Export Report"
                        width="fit"
                        icon={<GoPlus size={18} color='white' strokeWidth={1} />}
                    />
                </div>
                <div className="bg-white rounded-xl border border-[#E7E7E7] shadow-[0px_10px_20px_0px_#98989833] p-5">
                    <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4 font-inter">Settlement History</h2>
                    <div className="mb-6">
                        <div className="flex items-center justify-between gap-4">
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
                            <ActionButton
                                buttonText="Export Report"
                                width="fit"
                                icon={<CiSaveUp1 size={18} color='white' strokeWidth={1} />}
                            />
                        </div>
                    </div>

                    <Table columns={tableColumns} data={settlements} />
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

export default ManualSettlement;

