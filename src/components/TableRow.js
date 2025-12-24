import { useState } from "react";

function variance(current, original) {
  if (original === 0) return "0.00";
  return (((current - original) / original) * 100).toFixed(2);
}

export default function TableRow({ row, rows, setRows, level }) {
  const [input, setInput] = useState("");


  function handlePercent() {
    const percent = Number(input);
    if (isNaN(percent)) return;

    setRows(prev =>
      prev.map(parent => {
        if (!parent.children) return parent;

        let changed = false;
        const children = parent.children.map(child => {
          if (child.id === row.id) {
            changed = true;
            return {
              ...child,
              value: child.value * (1 + percent / 100)
            };
          }
          return child;
        });

        if (!changed) return parent;

        return {
          ...parent,
          value: children.reduce((s, c) => s + c.value, 0),
          children
        };
      })
    );
  }


  function handleValue() {
    const newValue = Number(input);
    if (isNaN(newValue)) return;

    setRows(prev =>
      prev.map(parent => {

        if (parent.id === row.id && parent.children?.length) {
          const totalOriginal = parent.children.reduce(
            (s, c) => s + c.originalValue,
            0
          );

          const children = parent.children.map(child => {
            const ratio = child.originalValue / totalOriginal;
            return {
              ...child,
              value: +(ratio * newValue).toFixed(4)
            };
          });

          return {
            ...parent,
            value: newValue,
            children
          };
        }

       
        if (parent.children) {
          let changed = false;
          const children = parent.children.map(child => {
            if (child.id === row.id) {
              changed = true;
              return { ...child, value: newValue };
            }
            return child;
          });

          if (!changed) return parent;

          return {
            ...parent,
            value: children.reduce((s, c) => s + c.value, 0),
            children
          };
        }

        return parent;
      })
    );
  }

  return (
    <>
      <tr>
        <td style={{ paddingLeft: level * 20 }}>
          {level > 0 && "-- "} {row.label}
        </td>

        <td>{row.value.toFixed(2)}</td>

        <td>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            type="number"
          />
        </td>

        <td>
          <button onClick={handlePercent}>Allocation %</button>
        </td>

        <td>
          <button onClick={handleValue}>Allocation Value</button>
        </td>

        <td>{variance(row.value, row.originalValue)}%</td>
      </tr>

      {row.children?.map(child => (
        <TableRow
          key={child.id}
          row={child}
          rows={rows}
          setRows={setRows}
          level={level + 1}
        />
      ))}
    </>
  );
}