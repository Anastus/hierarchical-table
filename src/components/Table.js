import TableRow from "./TableRow";

export default function Table({ rows, setRows }) {
    return (
        <table border="1" cellPadding="8">
            <thead>
                <tr>
                    <th>Label</th>
                    <th>Value</th>
                    <th>Input</th>
                    <th>Allocation %</th>
                    <th>Allocation Value</th>
                    <th>Variance %</th>
                </tr>
            </thead>

            <tbody>
                {rows.map(row => (
                    <TableRow
                        key={row.id}
                        row={row}
                        rows={rows}
                        setRows={setRows}
                        level={0}
                    />
                )
                )}
            </tbody>
        </table>
    );
}