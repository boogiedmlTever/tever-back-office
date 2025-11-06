import type { ReactNode } from 'react';

interface TableColumn<T> {
    key: string;
    label: string;
    render?: (item: T) => ReactNode;
}

interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
}

const Table = <T extends Record<string, unknown>>({ columns, data }: TableProps<T>) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="bg-[#EFEFEF]">
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className="px-4 py-4 text-left text-sm text-[#4F4F4F] font-normal font-inter first:rounded-l-lg last:rounded-r-lg"
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr
                            key={index}
                            className="bg-white border-b border-[#EFEFEF]"
                        >
                            {columns.map((column) => (
                                <td
                                    key={column.key}
                                    className="px-4 py-8 text-sm text-[#4F4F4F] font-normal font-inter"
                                >
                                    {column.render ? column.render(item) : (item[column.key] as ReactNode)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;

