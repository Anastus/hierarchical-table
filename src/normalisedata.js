export function addOriginalValue(rows) {
    return rows.map(row => {
      
      if (row.children && row.children.length > 0) {
        const childrenWithOriginal = row.children.map(child => ({
          ...child,
          originalValue: child.value,
          parentOriginalValue: row.value 
        }));
  
        const parentOriginalValue = childrenWithOriginal.reduce(
          (sum, c) => sum + c.originalValue,
          0
        );
  
        return {
          ...row,
          originalValue: parentOriginalValue,
          value: parentOriginalValue,
          children: childrenWithOriginal
        };
      }
  
      return {
        ...row,
        originalValue: row.value
      };
    });
  }