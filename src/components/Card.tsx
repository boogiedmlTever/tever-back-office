interface CardProps {
    title: string;
    value: string;
    change: number;
    changeLabel?: string;
}

const Card = ({ title, value, change, changeLabel = "since last month" }: CardProps) => {
    const isPositive = change > 0;
    const changeColor = isPositive ? "text-[#08745B]" : "text-[#B12524]";
    const arrowIcon = isPositive ? "↑" : "↓";

    return (
        <div className="bg-white border border-[#E7E7E7] rounded-xl px-5 py-4 flex flex-col justify-between min-h-[160px] shadow-[0px_10px_20px_0px_#98989833]">
            <h3 className="text-[#888888] text-sm font-medium mb-2">{title}</h3>
            <div>
                <p className="text-[#3D3D3D] text-[32px] font-semibold font-anybody mb-2">{value}</p>
                <div className={`text-sm font-inter ${changeColor}`}>
                    <span>{arrowIcon} {Math.abs(change)}%</span>
                    <span className=""> {changeLabel}</span>
                </div>
            </div>
        </div>
    );
};

export default Card;

