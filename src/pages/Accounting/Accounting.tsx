import { useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { ActionButton, Card, DynamicSVGIcon, Table, Pagination } from '../../components';

interface Transaction extends Record<string, unknown> {
    transaction: string;
    transactionId: string;
    date: string;
    user: string;
    amount: number;
    status: 'Successfull' | 'Failed';
}

const Accounting = () => {
    const [selectedPeriod, setSelectedPeriod] = useState('Last 30 days');
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 5;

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
            transaction: 'Settlement',
            transactionId: 'TEVR10148',
            date: '12/09/2025',
            user: 'Justin Trudeau',
            amount: -3120000,
            status: 'Failed',
        },
        {
            transaction: 'Sales commission',
            transactionId: 'TEVR10150',
            date: '12/09/2025',
            user: 'Emmanuel Macron',
            amount: 3120000,
            status: 'Successfull',
        },
        {
            transaction: 'Subscription',
            transactionId: 'TEVR10151',
            date: '12/09/2025',
            user: 'Bola Tinubu',
            amount: 3120000,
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

    const chartOptions: ApexOptions = {
        chart: {
            type: 'line',
            height: 350,
            toolbar: {
                show: false,
            },
            zoom: {
                enabled: false,
            },
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            curve: 'smooth',
            width: 2,
        },
        xaxis: {
            categories: ['1st Oct', '5th Oct', '10th Oct', '15th Oct', '20th Oct', '25th Oct', '30th Oct'],
            labels: {
                style: {
                    colors: '#888888',
                    fontSize: '12px',
                    fontFamily: 'Inter, sans-serif',
                },
            },
        },
        yaxis: {
            min: 0,
            max: 3200000,
            tickAmount: 4,
            labels: {
                style: {
                    colors: '#888888',
                    fontSize: '12px',
                    fontFamily: 'Inter, sans-serif',
                },
                formatter: (value: number) => {
                    const val = Math.round(value);
                    if (val === 0) return '< ₦100,000';
                    if (val > 0 && val <= 800000) return '₦100,000';
                    if (val > 800000 && val <= 1600000) return '₦500,000';
                    if (val > 1600000 && val <= 2400000) return '₦1,000,000';
                    if (val > 2400000) return '> ₦2,000,000';
                    return '';
                },
            },
        },
        legend: {
            show: false,
        },
        colors: ['#08745B', '#2572A4', '#E1781F', '#B12524'],
        grid: {
            borderColor: '#EFEFEF',
            xaxis: {
                lines: {
                    show: false,
                },
            },
            yaxis: {
                lines: {
                    show: true,
                },
            },
        },
        tooltip: {
            theme: 'light',
            style: {
                fontSize: '12px',
                fontFamily: 'Inter, sans-serif',
            },
            y: {
                formatter: (value: number) => `₦${value.toLocaleString('en-NG')}`,
            },
        },
    };

    const chartSeries = [
        {
            name: 'Commission',
            data: [900000, 1200000, 1800000, 1300000, 2000000, 1900000, 2100000],
        },
        {
            name: 'Subscription',
            data: [200000, 300000, 900000, 600000, 1500000, 1800000, 2000000],
        },
        {
            name: 'Payments',
            data: [100000, 500000, 700000, 800000, 1100000, 1400000, 1600000],
        },
        {
            name: 'Settlements',
            data: [50000, 200000, 150000, 400000, 900000, 700000, 150000],
        },
    ];


    return (
        <div className="space-y-6">
            <h1 className="text-[28px] font-anybody font-semibold text-[#454545] mb-4">
                Accounting Module
            </h1>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium font-inter text-[#5D5D5D]">Overview</h2>
                    <div className="flex items-center gap-5">
                        <ActionButton
                            buttonText="View Transactions"
                            backgroundColor="#E5F0F9"
                            textColor="#1F5B85"
                            width="fit"
                            link="/accounting/transactions"
                        />
                        <ActionButton
                            buttonText="Initiate Manual Settlement"
                            backgroundColor="#F9E8CC"
                            textColor="#A53D18"
                            width="fit"
                            link="/accounting/manual-settlement"
                        />
                        <ActionButton
                            buttonText="Generate Report"
                            backgroundColor="#EFEFEF"
                            textColor="#525252"
                            width="fit"
                            icon={<DynamicSVGIcon iconPath="/icons/archive-book.svg" className="w-5 h-5 text-[#1A1A1A]" />}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 bg-white px-6 py-10 rounded-lg">
                    <Card
                        title="Subscriptions"
                        value="₦51,238,000"
                        change={10}
                    />
                    <Card
                        title="Deal Commission"
                        value="₦19,238,000"
                        change={5}
                    />
                    <Card
                        title="Payments"
                        value="₦7,238,000"
                        change={-15}
                    />
                    <Card
                        title="Settlements"
                        value="₦1,238,000"
                        change={15}
                    />
                </div>

                {/* Chart Section */}
                <div className="bg-white rounded-xl border border-[#E7E7E7] shadow-[0px_10px_20px_0px_#98989833] p-5">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-medium font-inter text-[#3D3D3D]">Transaction Trend</h3>
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-2">
                                <div className="w-[16px] h-[16px] rounded-full bg-[#08745B]"></div>
                                <span className="text-sm text-[#888888] font-medium font-inter">Commission</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-[16px] h-[16px] rounded-full bg-[#2572A4]"></div>
                                <span className="text-sm text-[#888888] font-medium font-inter">Subscription</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-[16px] h-[16px] rounded-full bg-[#E1781F]"></div>
                                <span className="text-sm text-[#888888] font-medium font-inter">Payments</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-[16px] h-[16px] rounded-full bg-[#B12524]"></div>
                                <span className="text-sm text-[#888888] font-medium font-inter">Settlements</span>
                            </div>
                        </div>
                        <select
                            value={selectedPeriod}
                            onChange={(e) => setSelectedPeriod(e.target.value)}
                            className="px-4 py-2 border border-[#E7E7E7] rounded-full text-xs text-[#888888] bg-white focus:outline-none"
                        >
                            <option>Last 30 days</option>
                            <option>Last 7 days</option>
                            <option>Last 90 days</option>
                        </select>
                    </div>
                    <Chart
                        options={chartOptions}
                        series={chartSeries}
                        type="line"
                        height={350}
                    />
                </div>

                {/* Recent Transactions Table */}
                <div className="bg-white rounded-xl border border-[#E7E7E7] shadow-[0px_10px_20px_0px_#98989833] p-5">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 font-inter">
                        Recent Transactions
                    </h3>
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

export default Accounting;
