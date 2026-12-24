(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/constructCell.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructCell",
    ()=>constructCell
]);
// src/core/cells/constructCell.ts
/**
* Creates or retrieves the cell prototype for a table.
* The prototype is cached on the table and shared by all cell instances.
*/ function getCellPrototype(table) {
    if (!table._cellPrototype) {
        table._cellPrototype = {
            table
        };
        const features = Object.values(table._features);
        for(let i = 0; i < features.length; i++)features[i].assignCellPrototype?.(table._cellPrototype, table);
    }
    return table._cellPrototype;
}
/**
* Constructs a cell instance from normalized table internals.
*
* This wires core properties, feature prototype APIs, and instance data used by table rendering and row-model operations.
*/ function constructCell(column, row, table) {
    const cellPrototype = getCellPrototype(table);
    const cell = Object.create(cellPrototype);
    cell.column = column;
    cell.id = `${row.id}_${column.id}`;
    cell.row = row;
    const initFns = table._cellInstanceInitFns;
    for(let i = 0; i < initFns.length; i++)initFns[i](cell);
    return cell;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreCellsFeature",
    ()=>coreCellsFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.utils.js [app-client] (ecmascript)");
;
;
// src/core/cells/coreCellsFeature.ts
/**
* Core feature that adds cell value, render, and context APIs.
*/ const coreCellsFeature = {
    assignCellPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("coreCellsFeature", prototype, table, {
            cell_getValue: {
                fn: (cell)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cell_getValue"])(cell)
            },
            cell_renderValue: {
                fn: (cell)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cell_renderValue"])(cell)
            },
            cell_getContext: {
                fn: (cell)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cell_getContext"])(cell),
                memoDeps: (cell)=>[
                        cell
                    ]
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cell_getContext",
    ()=>cell_getContext,
    "cell_getValue",
    ()=>cell_getValue,
    "cell_renderValue",
    ()=>cell_renderValue
]);
// src/core/cells/coreCellsFeature.utils.ts
/**
* Reads this cell's accessor value from its owning row and column.
*
* This is the standalone implementation behind `cell.getValue()`, useful when
* importing static APIs instead of calling methods from the cell prototype.
*
* @example
* ```ts
* const value = cell_getValue(cell)
* ```
*/ function cell_getValue(cell) {
    return cell.row.getValue(cell.column.id);
}
/**
* Reads the value that should be rendered for this cell.
*
* Nullish accessor values are replaced with `table.options.renderFallbackValue`,
* matching the behavior of `cell.renderValue()`.
*
* @example
* ```ts
* const rendered = cell_renderValue(cell)
* ```
*/ function cell_renderValue(cell) {
    return cell.getValue() ?? cell.table.options.renderFallbackValue;
}
/**
* Builds the render context passed to a column's `cell` template.
*
* The returned object includes stable references to the table, row, column, and
* cell, plus bound `getValue` and `renderValue` helpers for render functions.
*
* @example
* ```ts
* const context = cell_getContext(cell)
* ```
*/ function cell_getContext(cell) {
    return {
        table: cell.table,
        column: cell.column,
        row: cell.row,
        cell,
        getValue: ()=>cell.getValue(),
        renderValue: ()=>cell.renderValue()
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/constructColumn.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructColumn",
    ()=>constructColumn
]);
// src/core/columns/constructColumn.ts
/**
* Creates or retrieves the column prototype for a table.
* The prototype is cached on the table and shared by all column instances.
*/ function getColumnPrototype(table) {
    if (!table._columnPrototype) {
        table._columnPrototype = {
            table
        };
        const features = Object.values(table._features);
        for(let i = 0; i < features.length; i++)features[i].assignColumnPrototype?.(table._columnPrototype, table);
    }
    return table._columnPrototype;
}
/**
* Constructs a column instance from normalized table internals.
*
* This wires core properties, feature prototype APIs, and instance data used by table rendering and row-model operations.
*/ function constructColumn(table, columnDef, depth, parent) {
    const resolvedColumnDef = {
        ...table.getDefaultColumnDef(),
        ...columnDef
    };
    const accessorKey = resolvedColumnDef.accessorKey;
    const accessorKeyString = accessorKey === void 0 ? void 0 : String(accessorKey);
    const id = resolvedColumnDef.id ?? accessorKeyString?.replaceAll(".", "_") ?? (typeof resolvedColumnDef.header === "string" ? resolvedColumnDef.header : void 0);
    let accessorFn;
    if (resolvedColumnDef.accessorFn) accessorFn = resolvedColumnDef.accessorFn;
    else if (accessorKey !== void 0) {
        if (typeof accessorKey === "string" && accessorKey.includes(".")) {
            const keys = accessorKey.split(".");
            accessorFn = (originalRow)=>{
                let result = originalRow;
                for(let i = 0; i < keys.length; i++){
                    const key = keys[i];
                    result = result?.[key];
                    if (("TURBOPACK compile-time value", "development") === "development" && result === void 0) console.warn(`"${key}" in deeply nested key "${accessorKey}" returned undefined.`);
                }
                return result;
            };
        } else accessorFn = (originalRow)=>originalRow[resolvedColumnDef.accessorKey];
    }
    if (!id) {
        if ("TURBOPACK compile-time truthy", 1) throw new Error(resolvedColumnDef.accessorFn ? `coreColumnsFeature require an id when using an accessorFn` : `coreColumnsFeature require an id when using a non-string header`);
        throw new Error();
    }
    const columnPrototype = getColumnPrototype(table);
    const column = Object.create(columnPrototype);
    column.accessorFn = accessorFn;
    column.columnDef = resolvedColumnDef;
    column.columns = [];
    column.depth = depth;
    column.id = `${String(id)}`;
    column.parent = parent;
    const initFns = table._columnInstanceInitFns;
    for(let i = 0; i < initFns.length; i++)initFns[i](column);
    return column;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreColumnsFeature",
    ()=>coreColumnsFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.utils.js [app-client] (ecmascript)");
;
;
// src/core/columns/coreColumnsFeature.ts
/**
* Core feature that builds the column tree and exposes table/column APIs.
*/ const coreColumnsFeature = {
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("coreColumnsFeature", prototype, table, {
            column_getFlatColumns: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFlatColumns"])(column),
                memoDeps: (column)=>[
                        column.table.options.columns
                    ]
            },
            column_getLeafColumns: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getLeafColumns"])(column),
                memoDeps: (column)=>[
                        column.table.atoms.columnOrder?.get(),
                        column.table.atoms.grouping?.get(),
                        column.table.options.columns,
                        column.table.options.groupedColumnMode
                    ]
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("coreColumnsFeature", table, {
            table_getDefaultColumnDef: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getDefaultColumnDef"])(table),
                memoDeps: ()=>[
                        table.options.defaultColumn
                    ]
            },
            table_getAllColumns: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getAllColumns"])(table),
                memoDeps: ()=>[
                        table.options.columns
                    ]
            },
            table_getAllFlatColumns: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getAllFlatColumns"])(table),
                memoDeps: ()=>[
                        table.options.columns
                    ]
            },
            table_getAllFlatColumnsById: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getAllFlatColumnsById"])(table),
                memoDeps: ()=>[
                        table.options.columns
                    ]
            },
            table_getAllLeafColumns: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getAllLeafColumns"])(table),
                memoDeps: ()=>[
                        table.atoms.columnOrder?.get(),
                        table.atoms.grouping?.get(),
                        table.options.columns,
                        table.options.groupedColumnMode
                    ]
            },
            table_getAllLeafColumnsById: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getAllLeafColumnsById"])(table),
                memoDeps: ()=>[
                        table.getAllLeafColumns()
                    ]
            },
            table_getColumn: {
                fn: (columnId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getColumn"])(table, columnId)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getFlatColumns",
    ()=>column_getFlatColumns,
    "column_getLeafColumns",
    ()=>column_getLeafColumns,
    "table_getAllColumns",
    ()=>table_getAllColumns,
    "table_getAllFlatColumns",
    ()=>table_getAllFlatColumns,
    "table_getAllFlatColumnsById",
    ()=>table_getAllFlatColumnsById,
    "table_getAllLeafColumns",
    ()=>table_getAllLeafColumns,
    "table_getAllLeafColumnsById",
    ()=>table_getAllLeafColumnsById,
    "table_getColumn",
    ()=>table_getColumn,
    "table_getDefaultColumnDef",
    ()=>table_getDefaultColumnDef
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$constructColumn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/constructColumn.js [app-client] (ecmascript)");
;
;
;
// src/core/columns/coreColumnsFeature.utils.ts
/**
* Flattens this column and every descendant column into a single array.
*
* Group columns appear before their child columns, which matches the normalized
* column hierarchy produced during table construction.
*
* @example
* ```ts
* const flatColumns = column_getFlatColumns(column)
* ```
*/ function column_getFlatColumns(column) {
    return [
        column,
        ...column.columns.flatMap((col)=>col.getFlatColumns())
    ];
}
/**
* Collects the terminal leaf columns below this column.
*
* Group columns return their ordered descendants. Non-group columns return an
* array containing only the column itself.
*
* @example
* ```ts
* const leafColumns = column_getLeafColumns(column)
* ```
*/ function column_getLeafColumns(column) {
    if (column.columns.length) {
        const leafColumns = column.columns.flatMap((col)=>col.getLeafColumns());
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderLeafColumns"])(column.table, leafColumns);
    }
    return [
        column
    ];
}
/**
* Merges built-in, feature, and user default column definitions.
*
* Built-in defaults provide a header and fallback cell renderer, feature
* defaults can add feature-specific column options, and
* `options.defaultColumn` wins last.
*
* @example
* ```ts
* const defaultColumn = table_getDefaultColumnDef(table)
* ```
*/ function table_getDefaultColumnDef(table) {
    return {
        header: (props)=>{
            const resolvedColumnDef = props.header.column.columnDef;
            if (resolvedColumnDef.accessorKey) return resolvedColumnDef.accessorKey;
            if (resolvedColumnDef.accessorFn) return resolvedColumnDef.id;
            return null;
        },
        cell: (props)=>props.renderValue()?.toString?.() ?? null,
        ...Object.values(table._features).reduce((obj, feature)=>{
            return Object.assign(obj, feature.getDefaultColumnDef?.());
        }, {}),
        ...table.options.defaultColumn
    };
}
function constructColumns(table, columnDefs, parent, depth = 0) {
    const columns = new Array(columnDefs.length);
    for(let i = 0; i < columnDefs.length; i++){
        if (!(i in columnDefs)) continue;
        const columnDef = columnDefs[i];
        const column = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$constructColumn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructColumn"])(table, columnDef, depth, parent);
        const groupingColumnDef = columnDef;
        column.columns = groupingColumnDef.columns ? constructColumns(table, groupingColumnDef.columns, column, depth + 1) : [];
        columns[i] = column;
    }
    return columns;
}
/**
* Normalizes `options.columns` into the table's nested column tree.
*
* Each column definition is constructed with its parent and depth, and group
* column children are recursively constructed.
*
* @example
* ```ts
* const columns = table_getAllColumns(table)
* ```
*/ function table_getAllColumns(table) {
    return constructColumns(table, table.options.columns);
}
/**
* Flattens every table column, including group columns and leaf columns.
*
* Use this when parent/group columns must be included in addition to data leaf
* columns.
*
* @example
* ```ts
* const flatColumns = table_getAllFlatColumns(table)
* ```
*/ function table_getAllFlatColumns(table) {
    return table.getAllColumns().flatMap((column)=>column.getFlatColumns());
}
/**
* Builds an id lookup for every flat column in the table.
*
* Group columns and leaf columns are included. Later columns with the same id
* replace earlier entries.
*
* @example
* ```ts
* const columnsById = table_getAllFlatColumnsById(table)
* ```
*/ function table_getAllFlatColumnsById(table) {
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const flatColumns = table.getAllFlatColumns();
    for(let i = 0; i < flatColumns.length; i++){
        const column = flatColumns[i];
        result[column.id] = column;
    }
    return result;
}
/**
* Collects all terminal leaf columns in their current table order.
*
* Column ordering features can reorder the collected leaves before the result
* is returned.
*
* @example
* ```ts
* const leafColumns = table_getAllLeafColumns(table)
* ```
*/ function table_getAllLeafColumns(table) {
    const leafColumns = table.getAllColumns().flatMap((c)=>c.getLeafColumns());
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderLeafColumns"])(table, leafColumns);
}
/**
* Builds an id lookup for terminal leaf columns only.
*
* Parent/group columns are excluded, making this lookup appropriate for row
* cells and feature state keyed by data columns.
*
* @example
* ```ts
* const leavesById = table_getAllLeafColumnsById(table)
* ```
*/ function table_getAllLeafColumnsById(table) {
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const leafColumns = table.getAllLeafColumns();
    for(let i = 0; i < leafColumns.length; i++){
        const column = leafColumns[i];
        result[column.id] = column;
    }
    return result;
}
/**
* Looks up a column by id from the flat column map.
*
* The lookup can return group columns or leaf columns. In development, a
* missing id logs a warning to help catch stale column references.
*
* @example
* ```ts
* const column = table_getColumn(table, 'firstName')
* ```
*/ function table_getColumn(table, columnId) {
    const column = table.getAllFlatColumnsById()[columnId];
    if (("TURBOPACK compile-time value", "development") === "development" && !column) console.warn(`[Table] Column with id '${columnId}' does not exist.`);
    return column;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/coreFeatures.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreFeatures",
    ()=>coreFeatures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.js [app-client] (ecmascript)");
;
;
;
;
;
;
// src/core/coreFeatures.ts
/**
* The built-in core feature set required by every table.
*
* These features provide table, column, row, header, cell, and core row-model behavior before optional feature plugins are added.
*/ const coreFeatures = {
    coreCellsFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$coreCellsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreCellsFeature"],
    coreColumnsFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreColumnsFeature"],
    coreHeadersFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreHeadersFeature"],
    coreRowModelsFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreRowModelsFeature"],
    coreRowsFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreRowsFeature"],
    coreTablesFeature: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreTablesFeature"]
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "autoResetCellSelection",
    ()=>autoResetCellSelection,
    "autoResetExpanded",
    ()=>autoResetExpanded,
    "autoResetPageIndex",
    ()=>autoResetPageIndex,
    "autoResetSorting",
    ()=>autoResetSorting,
    "expandRowModel",
    ()=>expandRowModel,
    "getAggregateColumnValue",
    ()=>getAggregateColumnValue,
    "getCanGlobalFilter",
    ()=>getCanGlobalFilter,
    "getGlobalFilterFn",
    ()=>getGlobalFilterFn,
    "getIsAllParentsExpanded",
    ()=>getIsAllParentsExpanded,
    "getIsColumnVisible",
    ()=>getIsColumnVisible,
    "getPinnedVisibleLeafColumns",
    ()=>getPinnedVisibleLeafColumns,
    "getVisibleCells",
    ()=>getVisibleCells,
    "getVisibleCellsByColumnId",
    ()=>getVisibleCellsByColumnId,
    "getVisibleLeafColumns",
    ()=>getVisibleLeafColumns,
    "orderByColumnPinning",
    ()=>orderByColumnPinning,
    "orderLeafColumns",
    ()=>orderLeafColumns
]);
// src/core/featureStubs.ts
/**
* Stubs for optional features, used by the core and by any feature or row
* model that reads another feature.
*
* Importing a feature's code from shared code would bundle that feature into
* every table that uses the shared code, registered or not. A stub instead
* calls a member the feature declares on its table, column, or row type and
* assigns when it is registered, and otherwise behaves as if the feature were
* absent. Members that only other features use are `_`-prefixed and marked
* `@internal`, such as `table._expandRows`.
*
* How code in this package reaches other code:
*
* - Its own feature: call the static function, or `callMemoOrStaticFn` to use
*   the feature's memoized API.
* - The core: import it. Every table bundles the core.
* - Another feature's state: read `table.atoms.<slice>?.get()`.
* - Another feature's APIs: call a stub from this file, adding one if needed.
* - A feature it requires, such as column resizing requiring column sizing:
*   import it.
*
* Features assign functions, internal ones included, with `assignTableAPIs` or
* `assignPrototypeAPIs`, and keep the `init*InstanceData` hooks for mutable
* per-instance state. The `import/no-restricted-paths` lint rule rejects value
* imports between feature folders outside an explicit list.
*
* Internal: not exported from any package entry point.
*/ /** Whether a column is visible; every column is without the feature. */ function getIsColumnVisible(column) {
    return column.getIsVisible?.() ?? true;
}
/** Visible leaf columns; all leaf columns without the feature. */ function getVisibleLeafColumns(table) {
    return table.getVisibleLeafColumns?.() ?? table.getAllLeafColumns();
}
/**
* A row's visible cells; all cells, in leaf column order, without the
* feature.
*/ function getVisibleCells(row) {
    return row.getVisibleCells?.() ?? row.getAllCells();
}
/** A row's visible cells by column id; all cells without the feature. */ function getVisibleCellsByColumnId(row) {
    return row.getVisibleCellsByColumnId?.() ?? row.getAllCellsByColumnId();
}
/**
* Orders leaf columns for display. The column ordering feature applies
* `columnOrder` and moves grouped columns. Without it, the grouping feature
* still moves grouped columns, and without either the order is unchanged.
*/ function orderLeafColumns(table, columns) {
    const orderedTable = table;
    const leafColumns = columns;
    return orderedTable.getOrderColumnsFn?.()(leafColumns) ?? orderedTable._orderGroupedColumns?.(leafColumns) ?? columns;
}
/**
* Orders items that each belong to a leaf column, such as visible leaf columns
* or a row's visible cells, with start-pinned items first and end-pinned items
* last. Without the feature, nothing is pinned and the order is unchanged.
*/ function orderByColumnPinning(table, items, getColumnId, getItemsByColumnId) {
    return table._orderByColumnPinning?.(items, getColumnId, getItemsByColumnId) ?? items;
}
/**
* Visible leaf columns in a pinning region. Without the feature, nothing is
* pinned: the start and end regions are empty, and the center region and the
* full list (`position` omitted) hold every visible leaf column.
*/ function getPinnedVisibleLeafColumns(table, position) {
    return table.getPinnedVisibleLeafColumns?.(position) ?? (position && position !== "center" ? [] : getVisibleLeafColumns(table));
}
/** The resolved global filter function, if the feature is registered. */ function getGlobalFilterFn(table) {
    return table.getGlobalFilterFn?.();
}
/** Whether a column takes part in global filtering; none do without the feature. */ function getCanGlobalFilter(column) {
    return column.getCanGlobalFilter?.() ?? false;
}
/**
* Lists expanded sub-rows inline below their parents. Without the feature no
* row is expanded, so the row model is returned as is.
*/ function expandRowModel(table, rowModel) {
    return table._expandRows?.(rowModel) ?? rowModel;
}
/**
* Whether every parent of a row is expanded. Without the feature no row is
* expanded, so only a top-level row qualifies.
*/ function getIsAllParentsExpanded(row) {
    return row.getIsAllParentsExpanded?.() ?? !row.parentId;
}
/** Resets expanded state if row expanding is registered. */ function autoResetExpanded(table) {
    table.autoResetExpanded?.();
}
/** Resets the page index if row pagination is registered. */ function autoResetPageIndex(table) {
    table.autoResetPageIndex?.();
}
/** Resets sorting if row sorting is registered. */ function autoResetSorting(table) {
    table.autoResetSorting?.();
}
/** Resets cell selection if cell selection is registered. */ function autoResetCellSelection(table) {
    table.autoResetCellSelection?.();
}
/**
* The aggregation executor `rowAggregationFeature` assigns to the table, or
* `undefined` when the feature is not registered.
*/ function getAggregateColumnValue(table) {
    return table._aggregateColumnValue;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/buildHeaderGroups.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildHeaderGroups",
    ()=>buildHeaderGroups
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$constructHeader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/constructHeader.js [app-client] (ecmascript)");
;
;
// src/core/headers/buildHeaderGroups.ts
function getMaxHeaderDepth(columns, depth = 1) {
    let maxDepth = depth;
    for(let i = 0; i < columns.length; i++){
        const column = columns[i];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getIsColumnVisible"])(column) && column.columns.length) maxDepth = Math.max(maxDepth, getMaxHeaderDepth(column.columns, depth + 1));
    }
    return maxDepth;
}
function formatHeaderGroupId(headerFamily, depth) {
    return headerFamily ? `${headerFamily}_${depth}` : String(depth);
}
function formatHeaderId(headerFamily, depth, columnId, childHeaderId) {
    let id = headerFamily ?? "";
    if (depth) id = id ? `${id}_${depth}` : String(depth);
    if (columnId) id = id ? `${id}_${columnId}` : columnId;
    if (childHeaderId) id = id ? `${id}_${childHeaderId}` : childHeaderId;
    return id;
}
function countPendingHeadersForColumn(headers, column) {
    let count = 0;
    for(let i = 0; i < headers.length; i++)if (headers[i].column === column) count++;
    return count;
}
function constructHeaderGroup(headersToGroup, depth, table, headerFamily, headerGroups, headerGroupInitFns) {
    const headerGroup = {
        depth,
        id: formatHeaderGroupId(headerFamily, depth),
        headers: []
    };
    const pendingParentHeaders = [];
    for(let i = 0; i < headersToGroup.length; i++){
        if (!(i in headersToGroup)) continue;
        const headerToGroup = headersToGroup[i];
        const latestPendingParentHeader = pendingParentHeaders[pendingParentHeaders.length - 1];
        const isLeafHeader = headerToGroup.column.depth === headerGroup.depth;
        let column;
        let isPlaceholder = false;
        if (isLeafHeader && headerToGroup.column.parent) column = headerToGroup.column.parent;
        else {
            column = headerToGroup.column;
            isPlaceholder = true;
        }
        if (latestPendingParentHeader && latestPendingParentHeader.column === column) latestPendingParentHeader.subHeaders.push(headerToGroup);
        else {
            const header = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$constructHeader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructHeader"])(table, column, {
                id: formatHeaderId(headerFamily, depth, column.id, headerToGroup.id),
                isPlaceholder,
                placeholderId: isPlaceholder ? String(countPendingHeadersForColumn(pendingParentHeaders, column)) : void 0,
                depth,
                index: pendingParentHeaders.length
            });
            header.subHeaders.push(headerToGroup);
            pendingParentHeaders.push(header);
        }
        headerGroup.headers.push(headerToGroup);
        headerToGroup.headerGroup = headerGroup;
    }
    for(let i = 0; i < headerGroupInitFns.length; i++)headerGroupInitFns[i](headerGroup);
    headerGroups.push(headerGroup);
    if (depth > 0) constructHeaderGroup(pendingParentHeaders, depth - 1, table, headerFamily, headerGroups, headerGroupInitFns);
}
function updateHeaderSpans(headers) {
    for(let i = 0; i < headers.length; i++){
        const header = headers[i];
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getIsColumnVisible"])(header.column)) continue;
        let colSpan = 0;
        if (header.subHeaders.length) {
            updateHeaderSpans(header.subHeaders);
            for(let j = 0; j < header.subHeaders.length; j++){
                const child = header.subHeaders[j];
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getIsColumnVisible"])(child.column)) continue;
                colSpan += child.colSpan;
            }
        } else colSpan = 1;
        header.colSpan = colSpan;
        if (header.isPlaceholder && header.subHeaders.length === 1 && header.subHeaders[0].column === header.column) {
            let rowSpan = 1;
            let chainChild = header.subHeaders[0];
            while(chainChild){
                chainChild.rowSpan = 0;
                rowSpan++;
                chainChild = chainChild.subHeaders.length === 1 && chainChild.subHeaders[0].column === header.column ? chainChild.subHeaders[0] : void 0;
            }
            header.rowSpan = rowSpan;
        } else header.rowSpan = 1;
    }
}
/**
* Builds the nested header group structure for a table.
*
* The result accounts for visible leaf columns, pinned column groups, and placeholder headers needed to render multi-level headers.
*/ function buildHeaderGroups(allColumns, columnsToGroup, table, headerFamily) {
    const maxDepth = getMaxHeaderDepth(allColumns);
    const headerGroups = [];
    const headerGroupInitFns = table._headerGroupInstanceInitFns;
    const bottomHeaders = new Array(columnsToGroup.length);
    for(let i = 0; i < columnsToGroup.length; i++){
        if (!(i in columnsToGroup)) continue;
        bottomHeaders[i] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$constructHeader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructHeader"])(table, columnsToGroup[i], {
            depth: maxDepth,
            index: i
        });
    }
    constructHeaderGroup(bottomHeaders, maxDepth - 1, table, headerFamily, headerGroups, headerGroupInitFns);
    headerGroups.reverse();
    updateHeaderSpans(headerGroups[0]?.headers ?? []);
    return headerGroups;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/constructHeader.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructHeader",
    ()=>constructHeader
]);
// src/core/headers/constructHeader.ts
/**
* Creates or retrieves the header prototype for a table.
* The prototype is cached on the table and shared by all header instances.
*/ function getHeaderPrototype(table) {
    if (!table._headerPrototype) {
        table._headerPrototype = {
            table
        };
        const features = Object.values(table._features);
        for(let i = 0; i < features.length; i++)features[i].assignHeaderPrototype?.(table._headerPrototype, table);
    }
    return table._headerPrototype;
}
/**
* Constructs a header instance from normalized table internals.
*
* This wires core properties, feature prototype APIs, and instance data used by table rendering and row-model operations.
*/ function constructHeader(table, column, options) {
    const headerPrototype = getHeaderPrototype(table);
    const header = Object.create(headerPrototype);
    header.colSpan = 0;
    header.column = column;
    header.depth = options.depth;
    header.headerGroup = null;
    header.id = options.id ?? column.id;
    header.index = options.index;
    header.isPlaceholder = !!options.isPlaceholder;
    header.placeholderId = options.placeholderId;
    header.rowSpan = 0;
    header.subHeaders = [];
    const initFns = table._headerInstanceInitFns;
    for(let i = 0; i < initFns.length; i++)initFns[i](header);
    return header;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreHeadersFeature",
    ()=>coreHeadersFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.utils.js [app-client] (ecmascript)");
;
;
// src/core/headers/coreHeadersFeature.ts
/**
* Core feature that builds header groups and exposes header context APIs.
*/ const coreHeadersFeature = {
    assignHeaderPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("coreHeadersFeature", prototype, table, {
            header_getLeafHeaders: {
                fn: (header)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["header_getLeafHeaders"])(header),
                memoDeps: (header)=>[
                        header.column.table.options.columns
                    ]
            },
            header_getContext: {
                fn: (header)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["header_getContext"])(header),
                memoDeps: (header)=>[
                        header.column.table.options.columns
                    ]
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("coreHeadersFeature", table, {
            table_getHeaderGroups: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getHeaderGroups"])(table),
                memoDeps: ()=>[
                        table.options.columns,
                        table.atoms.columnOrder?.get(),
                        table.atoms.grouping?.get(),
                        table.atoms.columnPinning?.get(),
                        table.atoms.columnVisibility?.get(),
                        table.options.groupedColumnMode
                    ]
            },
            table_getFooterGroups: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getFooterGroups"])(table),
                memoDeps: ()=>[
                        table.getHeaderGroups()
                    ]
            },
            table_getFlatHeaders: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getFlatHeaders"])(table),
                memoDeps: ()=>[
                        table.getHeaderGroups()
                    ]
            },
            table_getLeafHeaders: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$coreHeadersFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getLeafHeaders"])(table),
                memoDeps: ()=>[
                        table.getHeaderGroups()
                    ]
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "header_getContext",
    ()=>header_getContext,
    "header_getLeafHeaders",
    ()=>header_getLeafHeaders,
    "table_getFlatHeaders",
    ()=>table_getFlatHeaders,
    "table_getFooterGroups",
    ()=>table_getFooterGroups,
    "table_getHeaderGroups",
    ()=>table_getHeaderGroups,
    "table_getLeafHeaders",
    ()=>table_getLeafHeaders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$buildHeaderGroups$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/headers/buildHeaderGroups.js [app-client] (ecmascript)");
;
;
// src/core/headers/coreHeadersFeature.utils.ts
function collectLeafHeaders(header, leafHeaders) {
    for(let i = 0; i < header.subHeaders.length; i++)collectLeafHeaders(header.subHeaders[i], leafHeaders);
    leafHeaders.push(header);
}
/**
* Walks a header tree and collects all descendant leaf headers.
*
* The header itself is included after its descendants, matching the recursive
* shape used by nested header groups.
*
* @example
* ```ts
* const leafHeaders = header_getLeafHeaders(header)
* ```
*/ function header_getLeafHeaders(header) {
    const leafHeaders = [];
    collectLeafHeaders(header, leafHeaders);
    return leafHeaders;
}
/**
* Builds the render context passed to a column's `header` or `footer` template.
*
* The context contains the header, its column, and the owning table instance.
*
* @example
* ```ts
* const context = header_getContext(header)
* ```
*/ function header_getContext(header) {
    return {
        column: header.column,
        header,
        table: header.column.table
    };
}
/**
* Builds visible header groups for the current column tree.
*
* Column visibility and pinning are applied before groups are built. When no
* columns are pinned, the fast path skips pin partitioning.
*
* @example
* ```ts
* const headerGroups = table_getHeaderGroups(table)
* ```
*/ function table_getHeaderGroups(table) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$headers$2f$buildHeaderGroups$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHeaderGroups"])(table.getAllColumns(), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderByColumnPinning"])(table, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVisibleLeafColumns"])(table), (column)=>column.id), table);
}
/**
* Builds footer groups by reversing the current header groups.
*
* Footer rendering uses the same header objects and grouping structure, but
* renders them from leaf level back toward the root.
*
* @example
* ```ts
* const footerGroups = table_getFooterGroups(table)
* ```
*/ function table_getFooterGroups(table) {
    return [
        ...table.getHeaderGroups()
    ].reverse();
}
/**
* Flattens every header from every header group into one array.
*
* The result includes parent headers and placeholder headers, in header-group
* order from top to bottom.
*
* @example
* ```ts
* const flatHeaders = table_getFlatHeaders(table)
* ```
*/ function table_getFlatHeaders(table) {
    const headerGroups = table.getHeaderGroups();
    const result = [];
    for(let i = 0; i < headerGroups.length; i++){
        const headers = headerGroups[i].headers;
        for(let j = 0; j < headers.length; j++)result.push(headers[j]);
    }
    return result;
}
/**
* Collects only the leaf headers from the current header tree.
*
* Parent/group headers are skipped, making the result suitable for rendering
* one header per visible leaf column.
*
* @example
* ```ts
* const leafHeaders = table_getLeafHeaders(table)
* ```
*/ function table_getLeafHeaders(table) {
    const topHeaders = table.getHeaderGroups()[0]?.headers ?? [];
    const result = [];
    for(let i = 0; i < topHeaders.length; i++){
        const leafHeaders = topHeaders[i].getLeafHeaders();
        for(let j = 0; j < leafHeaders.length; j++)result.push(leafHeaders[j]);
    }
    return result;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/reactivity/coreReactivityFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "atomToStore",
    ()=>atomToStore
]);
// src/core/reactivity/coreReactivityFeature.utils.ts
/**
* Bridges atom instances to the `Store`/`ReadonlyStore` API by exposing
* a `state` getter backed by `atom.get()`, and wiring `setState` for
* writable atoms.
*
* @example
* ```ts
* const store = atomToStore(atom)
* ```
*/ function atomToStore(atom) {
    const store = atom;
    Object.defineProperty(atom, "state", {
        get () {
            return atom.get();
        }
    });
    if ("set" in atom) store.setState = atom.set.bind(atom);
    return store;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/reactivity/renderPhaseReactivity.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createRenderPhaseSource",
    ()=>createRenderPhaseSource,
    "renderPhaseReactivity",
    ()=>renderPhaseReactivity
]);
// src/core/reactivity/renderPhaseReactivity.ts
/**
* Creates reactivity bindings for render-phase adapters (React, Preact, Lit):
* frameworks with plain, non-reactive options that are re-synchronized during
* component render, where store notifications must not fire until the host
* commits.
*
* Readonly atoms are exposed as live facades. `get()` re-evaluates the
* resolver against the options of the render in progress — a normal computed
* cannot know that plain `options.state` changed — and caches the result
* through the configured comparator so external-store consumers (e.g. React's
* `useSyncExternalStore`) see referentially stable snapshots. `subscribe()`
* goes through a hidden computed that tracks the resolver's real atom
* dependencies plus a commit version, so subscribers are invalidated by
* actual reactive writes and by the adapter's post-commit publication.
*
* @example
* ```ts
* import { batch, createAtom } from '@tanstack/react-store'
*
* export const reactReactivity = () =>
*   renderPhaseReactivity({ createAtom, batch })
* ```
*/ function renderPhaseReactivity(primitives) {
    const { createAtom, batch } = primitives;
    const commitAtom = createAtom(0);
    return {
        createOptionsStore: false,
        wrapExternalAtoms: false,
        addSubscription: ()=>{
            throw new Error("Feature not supported in current reactivity implementation");
        },
        unmount: ()=>{
            throw new Error("Feature not supported in current reactivity implementation");
        },
        schedule: primitives.schedule ?? ((fn)=>queueMicrotask(fn)),
        batch,
        untrack: (fn)=>fn(),
        createReadonlyAtom: (fn, atomOptions)=>{
            const compare = atomOptions?.compare ?? Object.is;
            let hasSnapshot = false;
            let snapshot;
            const getSnapshot = ()=>{
                const nextSnapshot = fn();
                if (!hasSnapshot || !compare(snapshot, nextSnapshot)) {
                    snapshot = nextSnapshot;
                    hasSnapshot = true;
                }
                return snapshot;
            };
            const reactiveAtom = createAtom(()=>{
                commitAtom.get();
                return getSnapshot();
            }, {
                compare
            });
            return {
                get: getSnapshot,
                subscribe: reactiveAtom.subscribe.bind(reactiveAtom)
            };
        },
        createWritableAtom: (value, atomOptions)=>{
            return createAtom(value, {
                compare: atomOptions?.compare
            });
        },
        commit: ()=>{
            commitAtom.set((version)=>version + 1);
        }
    };
}
/**
* Creates a render-phase source with an explicit commit baseline.
*
* Render-phase adapters publish controlled state after the host framework
* commits so isolated subscribers update, but the component that owns the
* table already rendered that exact snapshot — forwarding the notification to
* its root subscription would produce a redundant render. Unlike a last-read
* filter, speculative reads do not change notification behavior: only
* `markCommitted()` advances the baseline.
*/ function createRenderPhaseSource(source, compare = Object.is) {
    let hasCommittedSnapshot = false;
    let committedSnapshot;
    return {
        get: source.get,
        markCommitted: (snapshot)=>{
            committedSnapshot = snapshot;
            hasCommittedSnapshot = true;
        },
        subscribe: (listener)=>source.subscribe((value)=>{
                if (!hasCommittedSnapshot || !compare(committedSnapshot, value)) listener(value);
            })
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreRowModelsFeature",
    ()=>coreRowModelsFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.utils.js [app-client] (ecmascript)");
;
;
// src/core/row-models/coreRowModelsFeature.ts
/**
* Core feature that wires table row-model accessors and row-model caches.
*/ const coreRowModelsFeature = {
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("coreRowModelsFeature", table, {
            table_getCoreRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getCoreRowModel"])(table)
            },
            table_getPreFilteredRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPreFilteredRowModel"])(table)
            },
            table_getFilteredRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getFilteredRowModel"])(table)
            },
            table_getPreGroupedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPreGroupedRowModel"])(table)
            },
            table_getGroupedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGroupedRowModel"])(table)
            },
            table_getPreSortedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPreSortedRowModel"])(table)
            },
            table_getSortedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getSortedRowModel"])(table)
            },
            table_getPreExpandedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPreExpandedRowModel"])(table)
            },
            table_getExpandedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getExpandedRowModel"])(table)
            },
            table_getPrePaginatedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPrePaginatedRowModel"])(table)
            },
            table_getPaginatedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPaginatedRowModel"])(table)
            },
            table_getRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$coreRowModelsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getRowModel"])(table)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "table_getCoreRowModel",
    ()=>table_getCoreRowModel,
    "table_getExpandedRowModel",
    ()=>table_getExpandedRowModel,
    "table_getFilteredRowModel",
    ()=>table_getFilteredRowModel,
    "table_getGroupedRowModel",
    ()=>table_getGroupedRowModel,
    "table_getPaginatedRowModel",
    ()=>table_getPaginatedRowModel,
    "table_getPreExpandedRowModel",
    ()=>table_getPreExpandedRowModel,
    "table_getPreFilteredRowModel",
    ()=>table_getPreFilteredRowModel,
    "table_getPreGroupedRowModel",
    ()=>table_getPreGroupedRowModel,
    "table_getPrePaginatedRowModel",
    ()=>table_getPrePaginatedRowModel,
    "table_getPreSortedRowModel",
    ()=>table_getPreSortedRowModel,
    "table_getRowModel",
    ()=>table_getRowModel,
    "table_getSortedRowModel",
    ()=>table_getSortedRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$createCoreRowModel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/createCoreRowModel.js [app-client] (ecmascript)");
;
// src/core/row-models/coreRowModelsFeature.utils.ts
/**
* Resolves one stage of the row model pipeline, or the stage before it when
* the stage is manual or has no registered factory.
*/ function getStageRowModel(table, key, manualKey, previousKey) {
    const { _rowModels } = table;
    _rowModels[key] ??= table.options.features[key]?.(table);
    return table.options[manualKey] || !_rowModels[key] ? table[previousKey]() : _rowModels[key]();
}
/**
* Resolves the table's unmodified core row model.
*
* The factory is created once per table, either from the `coreRowModel` slot on the `features` option
* or the built-in `createCoreRowModel()`, then reused for later calls.
*
* @example
* ```ts
* const coreRows = table_getCoreRowModel(table)
* ```
*/ function table_getCoreRowModel(table) {
    if (!table._rowModels.coreRowModel) table._rowModels.coreRowModel = table.options.features.coreRowModel?.(table) ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$row$2d$models$2f$createCoreRowModel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCoreRowModel"])()(table);
    return table._rowModels.coreRowModel();
}
/**
* Reads the row model immediately before column/global filtering.
*
* Filtering is the first derived row-model stage, so this currently aliases
* `table.getCoreRowModel()`.
*
* @example
* ```ts
* const rowsBeforeFiltering = table_getPreFilteredRowModel(table)
* ```
*/ function table_getPreFilteredRowModel(table) {
    return table.getCoreRowModel();
}
/**
* Resolves the row model after column and global filtering.
*
* When `manualFiltering` is enabled, or no filtered row-model factory was
* registered, this returns the pre-filtered row model because filtering is
* expected to happen outside the table.
*
* @example
* ```ts
* const filteredRows = table_getFilteredRowModel(table)
* ```
*/ function table_getFilteredRowModel(table) {
    return getStageRowModel(table, "filteredRowModel", "manualFiltering", "getPreFilteredRowModel");
}
/**
* Reads the row model immediately before grouping.
*
* Grouping runs after filtering, so this aliases `table.getFilteredRowModel()`.
*
* @example
* ```ts
* const rowsBeforeGrouping = table_getPreGroupedRowModel(table)
* ```
*/ function table_getPreGroupedRowModel(table) {
    return table.getFilteredRowModel();
}
/**
* Resolves the row model after grouping has produced grouped rows.
*
* When `manualGrouping` is enabled, or no grouped row-model factory was
* registered, this returns the pre-grouped row model unchanged.
*
* @example
* ```ts
* const groupedRows = table_getGroupedRowModel(table)
* ```
*/ function table_getGroupedRowModel(table) {
    return getStageRowModel(table, "groupedRowModel", "manualGrouping", "getPreGroupedRowModel");
}
/**
* Reads the row model immediately before sorting.
*
* Sorting runs after grouping, so this aliases `table.getGroupedRowModel()`.
*
* @example
* ```ts
* const rowsBeforeSorting = table_getPreSortedRowModel(table)
* ```
*/ function table_getPreSortedRowModel(table) {
    return table.getGroupedRowModel();
}
/**
* Resolves the row model after sorting has been applied.
*
* When `manualSorting` is enabled, or no sorted row-model factory was
* registered, this returns the pre-sorted row model because sorted data is
* expected to be supplied by the caller.
*
* @example
* ```ts
* const sortedRows = table_getSortedRowModel(table)
* ```
*/ function table_getSortedRowModel(table) {
    return getStageRowModel(table, "sortedRowModel", "manualSorting", "getPreSortedRowModel");
}
/**
* Reads the row model immediately before row expansion.
*
* Expansion runs after sorting, so this aliases `table.getSortedRowModel()`.
*
* @example
* ```ts
* const rowsBeforeExpansion = table_getPreExpandedRowModel(table)
* ```
*/ function table_getPreExpandedRowModel(table) {
    return table.getSortedRowModel();
}
/**
* Resolves the row model after expanded rows have been flattened into view.
*
* When `manualExpanding` is enabled, or no expanded row-model factory was
* registered, this returns the pre-expanded row model unchanged.
*
* @example
* ```ts
* const expandedRows = table_getExpandedRowModel(table)
* ```
*/ function table_getExpandedRowModel(table) {
    return getStageRowModel(table, "expandedRowModel", "manualExpanding", "getPreExpandedRowModel");
}
/**
* Reads the row model immediately before pagination.
*
* Pagination is the final built-in row-model stage, so this aliases
* `table.getExpandedRowModel()`.
*
* @example
* ```ts
* const rowsBeforePagination = table_getPrePaginatedRowModel(table)
* ```
*/ function table_getPrePaginatedRowModel(table) {
    return table.getExpandedRowModel();
}
/**
* Resolves the row model after pagination has sliced rows for the current page.
*
* When `manualPagination` is enabled, or no paginated row-model factory was
* registered, this returns the pre-paginated row model because pagination is
* expected to happen before data reaches the table.
*
* @example
* ```ts
* const pageRows = table_getPaginatedRowModel(table)
* ```
*/ function table_getPaginatedRowModel(table) {
    return getStageRowModel(table, "paginatedRowModel", "manualPagination", "getPrePaginatedRowModel");
}
/**
* Resolves the final row model consumed by renderers.
*
* This is the end of the built-in row-model pipeline: core -> filtering ->
* grouping -> sorting -> expanding -> pagination.
*
* @example
* ```ts
* const visibleRows = table_getRowModel(table)
* ```
*/ function table_getRowModel(table) {
    return table.getPaginatedRowModel();
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/row-models/createCoreRowModel.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createCoreRowModel",
    ()=>createCoreRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$constructRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/constructRow.js [app-client] (ecmascript)");
;
;
;
// src/core/row-models/createCoreRowModel.ts
/**
* Creates a memoized core row model factory.
*
* The factory reads the relevant table state atoms and options, then returns a row model function used by the table row-model pipeline.
*/ function createCoreRowModel() {
    return (table)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "coreRowModelsFeature",
            table,
            fnName: "table.getCoreRowModel",
            memoDeps: ()=>[
                    table.options.data
                ],
            fn: ()=>_createCoreRowModel(table, table.options.data),
            onAfterUpdate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skipFirstRun"])(()=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetExpanded"])(table);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetPageIndex"])(table);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetSorting"])(table);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetCellSelection"])(table);
            })
        });
    };
}
function accessRows(table, rowModel, originalRows, depth = 0, parentRow) {
    const rows = [];
    const { options } = table;
    for(let i = 0; i < originalRows.length; i++){
        const originalRow = originalRows[i];
        const row = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$constructRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructRow"])(table, table.getRowId(originalRow, i, parentRow), originalRow, i, depth, void 0, parentRow?.id);
        rowModel.rowsById[row.id] = row;
        rows.push(row);
        if (options.getSubRows) {
            rowModel.flatRows.push(row);
            row.originalSubRows = options.getSubRows(originalRow, i);
            if (row.originalSubRows?.length) row.subRows = accessRows(table, rowModel, row.originalSubRows, depth + 1, row);
        }
    }
    return rows;
}
function _createCoreRowModel(table, data) {
    const rowModel = {
        rows: [],
        flatRows: [],
        rowsById: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])()
    };
    rowModel.rows = accessRows(table, rowModel, data);
    if (!rowModel.flatRows.length) rowModel.flatRows = rowModel.rows.slice();
    return rowModel;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/cloneRow.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cloneRowWithSubRows",
    ()=>cloneRowWithSubRows
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/core/rows/cloneRow.ts
/**
* Copies a row with everything set on it, except for its memoized results, and
* gives the copy its own `subRows`.
*/ function cloneRowWithSubRows(row, subRows) {
    const clone = Object.create(Object.getPrototypeOf(row));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["copyInstancePropertiesWithoutMemos"])(clone, row);
    clone.subRows = subRows;
    return clone;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/constructRow.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructRow",
    ()=>constructRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/rowValue.js [app-client] (ecmascript)");
;
// src/core/rows/constructRow.ts
/**
* Caches one constructor per table so that all its rows share a prototype.
*/ function getRowConstructor(table) {
    if (!table._rowPrototype) {
        table._rowPrototype = {
            table
        };
        const features = Object.values(table._features);
        for(let i = 0; i < features.length; i++)features[i].assignRowPrototype?.(table._rowPrototype, table);
    }
    if (table._rowConstructor?.prototype !== table._rowPrototype) {
        const RowConstructor = function(id, original, index, depth, subRows, parentId) {
            this._displayIndexCache = -1;
            this._valuesCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRowValueCache"])();
            this.depth = depth;
            this.id = id;
            this.index = index;
            this.original = original;
            this.parentId = parentId;
            this.subRows = subRows;
        };
        RowConstructor.prototype = table._rowPrototype;
        table._rowConstructor = RowConstructor;
    }
    return table._rowConstructor;
}
/**
* Constructs a row instance from normalized table internals.
*
* This wires core properties, feature prototype APIs, and instance data used by table rendering and row-model operations.
*/ const constructRow = (table, id, original, rowIndex, depth, subRows, parentId)=>{
    const row = new (getRowConstructor(table))(id, original, rowIndex, depth, subRows ?? [], parentId);
    const initFns = table._rowInstanceInitFns;
    for(let i = 0; i < initFns.length; i++)initFns[i](row);
    return row;
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreRowsFeature",
    ()=>coreRowsFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/rowValue.js [app-client] (ecmascript)");
;
;
;
// src/core/rows/coreRowsFeature.ts
/**
* Core feature that creates row APIs for values, cells, and tree traversal.
*/ const coreRowsFeature = {
    assignRowPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignLazyRowValueCache"])(prototype, "_uniqueValuesCache", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uniqueValuesKey"]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("coreRowsFeature", prototype, table, {
            row_getDisplayIndex: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getDisplayIndex"])(row)
            },
            row_getAllCellsByColumnId: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getAllCellsByColumnId"])(row),
                memoDeps: (row)=>[
                        row.getAllCells()
                    ]
            },
            row_getAllCells: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getAllCells"])(row),
                memoDeps: (row)=>[
                        row.table.getAllLeafColumns()
                    ]
            },
            row_getLeafRows: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getLeafRows"])(row),
                memoDeps: (row)=>[
                        row.subRows
                    ]
            },
            row_getParentRow: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getParentRow"])(row)
            },
            row_getParentRows: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getParentRows"])(row)
            },
            row_getUniqueValues: {
                fn: (row, columnId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getUniqueValues"])(row, columnId)
            },
            row_getValue: {
                fn: (row, columnId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getValue"])(row, columnId)
            },
            row_renderValue: {
                fn: (row, columnId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_renderValue"])(row, columnId)
            }
        });
        table._coreGetValue = prototype.getValue;
        table._coreGetUniqueValues = prototype.getUniqueValues;
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("coreRowsFeature", table, {
            table_getRowsInDisplayOrder: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getRowsInDisplayOrder"])(table),
                memoDeps: ()=>[
                        table.getPrePaginatedRowModel().rows,
                        table.options.paginateExpandedRows,
                        table.options.paginateExpandedRows === false ? table.atoms.expanded?.get() : void 0
                    ]
            },
            table_getRowId: {
                fn: (originalRow, index, parent)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getRowId"])(originalRow, table, index, parent)
            },
            table_getRow: {
                fn: (id, searchAll)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getRow"])(table, id, searchAll)
            },
            table_getMaxSubRowDepth: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$coreRowsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getMaxSubRowDepth"])(table),
                memoDeps: ()=>[
                        table.getCoreRowModel()
                    ]
            }
        });
        table._coreGetRow = table.getRow;
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "row_getAllCells",
    ()=>row_getAllCells,
    "row_getAllCellsByColumnId",
    ()=>row_getAllCellsByColumnId,
    "row_getDisplayIndex",
    ()=>row_getDisplayIndex,
    "row_getLeafRows",
    ()=>row_getLeafRows,
    "row_getParentRow",
    ()=>row_getParentRow,
    "row_getParentRows",
    ()=>row_getParentRows,
    "row_getUniqueValues",
    ()=>row_getUniqueValues,
    "row_getValue",
    ()=>row_getValue,
    "row_renderValue",
    ()=>row_renderValue,
    "table_getMaxSubRowDepth",
    ()=>table_getMaxSubRowDepth,
    "table_getRow",
    ()=>table_getRow,
    "table_getRowId",
    ()=>table_getRowId,
    "table_getRowsInDisplayOrder",
    ()=>table_getRowsInDisplayOrder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$constructCell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/cells/constructCell.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
;
;
;
// src/core/rows/coreRowsFeature.utils.ts
/**
* Returns this row's zero-based position in the current pre-pagination row
* model. Rows outside that model return `-1`.
*/ function row_getDisplayIndex(row) {
    const rows = row.table.getRowsInDisplayOrder();
    const displayIndex = row._displayIndexCache;
    return rows[displayIndex] === row ? displayIndex : -1;
}
/**
* Returns the rows in the current display order after assigning their
* zero-based display indexes.
*
* When expanded rows bypass pagination, expanded descendants are inserted into
* the returned order even though they are absent from the pre-pagination row
* model.
*/ function table_getRowsInDisplayOrder(table) {
    const rowModel = table.getPrePaginatedRowModel();
    const rows = table.options.paginateExpandedRows === false ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expandRowModel"])(table, rowModel).rows : rowModel.rows;
    for(let i = 0; i < rows.length; i++)rows[i]._displayIndexCache = i;
    return rows;
}
/**
* Reads and caches this row's value for a column.
*
* The value is produced by the column accessor. Missing columns or display
* columns without an accessor return `undefined`.
*
* @example
* ```ts
* const firstName = row_getValue(row, 'firstName')
* ```
*/ function row_getValue(row, columnId) {
    const cache = row._valuesCache;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(cache, columnId)) return cache[columnId];
    const column = row.table.getColumn(columnId);
    if (!column?.accessorFn) return;
    cache[columnId] = column.accessorFn(row.original, row.index);
    return cache[columnId];
}
/**
* Reads and caches the values used by faceting/grouping for a column.
*
* If the column defines `getUniqueValues`, that result is used. Otherwise the
* row's accessor value is wrapped in a single-item array.
*
* @example
* ```ts
* const values = row_getUniqueValues(row, 'tags')
* ```
*/ function row_getUniqueValues(row, columnId) {
    const cache = row._uniqueValuesCache;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(cache, columnId)) return cache[columnId];
    const column = row.table.getColumn(columnId);
    if (!column?.accessorFn) return;
    cache[columnId] = column.columnDef.getUniqueValues ? column.columnDef.getUniqueValues(row.original, row.index) : [
        row.getValue(columnId)
    ];
    return cache[columnId];
}
/**
* Returns a renderable row value for a column.
*
* If the accessor value is nullish, the table's `renderFallbackValue` is used
* instead.
*
* @example
* ```ts
* const value = row_renderValue(row, 'firstName')
* ```
*/ function row_renderValue(row, columnId) {
    return row.getValue(columnId) ?? row.table.options.renderFallbackValue;
}
/**
* Flattens this row's descendant tree into leaf rows.
*
* The row itself is not included; only nested `subRows` are walked.
*
* @example
* ```ts
* const descendants = row_getLeafRows(row)
* ```
*/ function row_getLeafRows(row) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["flattenBy"])(row.subRows, (d)=>d.subRows);
}
/**
* Returns the deepest structural row depth in the core row model.
* Root rows are depth `0`, their direct sub-rows are depth `1`, and so on.
*/ function table_getMaxSubRowDepth(table) {
    const rows = table.getCoreRowModel().flatRows;
    let maxDepth = 0;
    for(let i = 0; i < rows.length; i++)maxDepth = Math.max(maxDepth, rows[i].depth);
    return maxDepth;
}
/**
* Looks up this row's direct parent, if it has one.
*
* Parent lookup prefers the core row model for structural parents, then falls
* back to the pre-pagination row model for generated parent rows.
*
* @example
* ```ts
* const parent = row_getParentRow(row)
* ```
*/ function row_getParentRow(row) {
    if (!row.parentId) return;
    return row.table.getCoreRowModel().rowsById[row.parentId] ?? row.table.getRow(row.parentId, true);
}
/**
* Collects this row's ancestor chain from root to direct parent.
*
* The current row is not included. Rows without a parent return an empty array.
*
* @example
* ```ts
* const ancestors = row_getParentRows(row)
* ```
*/ function row_getParentRows(row) {
    const parentRows = [];
    let currentRow = row;
    while(true){
        const parentRow = currentRow.getParentRow();
        if (!parentRow) break;
        parentRows.push(parentRow);
        currentRow = parentRow;
    }
    return parentRows.reverse();
}
/**
* Constructs one cell for each leaf column in this row.
*
* The result follows `table.getAllLeafColumns()` order and includes hidden
* columns; visibility-specific APIs filter this list later.
*
* @example
* ```ts
* const cells = row_getAllCells(row)
* ```
*/ function row_getAllCells(row) {
    const columns = row.table.getAllLeafColumns();
    let cache = row._cellsCache;
    if (!cache) cache = row._cellsCache = /* @__PURE__ */ new WeakMap();
    const cells = new Array(columns.length);
    for(let i = 0; i < columns.length; i++){
        const column = columns[i];
        let cell = cache.get(column);
        if (!cell) {
            cell = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$cells$2f$constructCell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructCell"])(column, row, row.table);
            cache.set(column, cell);
        }
        cells[i] = cell;
    }
    return cells;
}
/**
* Builds a lookup map of this row's cells keyed by column id.
*
* This is the static implementation behind `row.getAllCellsByColumnId()`.
*
* @example
* ```ts
* const cellsById = row_getAllCellsByColumnId(row)
* ```
*/ function row_getAllCellsByColumnId(row) {
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const cells = row.getAllCells();
    for(let i = 0; i < cells.length; i++){
        const cell = cells[i];
        result[cell.column.id] = cell;
    }
    return result;
}
/**
* Resolves the stable id for a row.
*
* `options.getRowId` wins when provided. Otherwise root rows use their index
* and child rows append their index to the parent id, such as `0.2`.
*
* @example
* ```ts
* const id = table_getRowId(originalRow, table, index, parentRow)
* ```
*/ function table_getRowId(originalRow, table, index, parent) {
    return table.options.getRowId?.(originalRow, index, parent) ?? (parent ? `${parent.id}.${index}` : String(index));
}
/**
* Looks up a row by id from the current or full row model.
*
* By default this searches `table.getRowModel()`. Passing `searchAll` searches
* the pre-pagination model first, then falls back to the core model.
*
* @example
* ```ts
* const row = table_getRow(table, rowId, true)
* ```
*/ function table_getRow(table, rowId, searchAll) {
    let row = (searchAll ? table.getPrePaginatedRowModel() : table.getRowModel()).rowsById[rowId];
    if (!row) {
        row = table.getCoreRowModel().rowsById[rowId];
        if (!row) {
            if ("TURBOPACK compile-time truthy", 1) throw new Error(`getRow could not find row with ID: ${rowId}`);
            throw new Error();
        }
    }
    return row;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/rowValue.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assignLazyRowValueCache",
    ()=>assignLazyRowValueCache,
    "createRowValueCache",
    ()=>createRowValueCache,
    "createValueReader",
    ()=>createValueReader,
    "uniqueValuesKey",
    ()=>uniqueValuesKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/core/rows/rowValue.ts
const emptyPrototype = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.create(null));
function createRowValueCache() {
    return Object.create(emptyPrototype);
}
/** Where a row's unique values are kept, see `assignLazyRowValueCache`. */ const uniqueValuesKey = /* @__PURE__ */ Symbol();
/**
* Gives rows a second value cache that is only created when it is first read,
* because most tables never use it.
*
* It lives inside `row._valuesCache`, under a symbol so that no column id can
* collide with it. Copies of a row share that object, so they share this cache
* too, no matter which of them reads it first.
*/ function assignLazyRowValueCache(prototype, name, key) {
    Object.defineProperty(prototype, name, {
        configurable: true,
        get () {
            const caches = this._valuesCache;
            if (caches) caches[key] ??= createRowValueCache();
            return caches?.[key];
        },
        set (cache) {
            this._valuesCache[key] = cache;
        }
    });
}
/** Reuse one accessor for the entire aggregation without bypassing row overrides. */ function createValueReader(column) {
    const { id, table } = column;
    const method = table._coreGetValue;
    return (row)=>{
        const { getValue } = row;
        if (getValue !== method) return getValue.call(row, id);
        const cache = row._valuesCache;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(cache, id)) return cache[id];
        if (!column.accessorFn) return void 0;
        cache[id] = column.accessorFn(row.original, row.index);
        return cache[id];
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/constructTable.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructTable",
    ()=>constructTable,
    "getInitialTableState",
    ()=>getInitialTableState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$store$40$0$2e$11$2e$3$2f$node_modules$2f40$tanstack$2f$store$2f$dist$2f$shallow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+store@0.11.3/node_modules/@tanstack/store/dist/shallow.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$coreFeatures$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/coreFeatures.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$reactivity$2f$coreReactivityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/reactivity/coreReactivityFeature.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.utils.js [app-client] (ecmascript)");
;
;
;
;
;
// src/core/table/constructTable.ts
/**
* Builds the initial table state from registered features and user initial state.
*
* Each feature contributes its default state before user-provided `initialState` values are merged in.
*/ function getInitialTableState(features, initialState = {}) {
    Object.values(features).forEach((feature)=>{
        initialState = feature.getInitialState?.(initialState) ?? initialState;
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(initialState);
}
/**
* Constructs a table instance from normalized table internals.
*
* This wires core properties, feature prototype APIs, and instance data used by table rendering and row-model operations.
*/ function constructTable(tableOptions) {
    const _reactivity = tableOptions.features.coreReactivityFeature;
    const { aggregationFns, columnMeta: _columnMeta, coreRowModel, expandedRowModel, facetedMinMaxValues, facetedRowModel, facetedUniqueValues, filterFns, filterMeta: _filterMeta, filteredRowModel, groupedRowModel, paginatedRowModel, sortFns, sortedRowModel, tableMeta: _tableMeta, ...features } = tableOptions.features;
    const table = {
        _cellInstanceInitFns: [],
        _columnInstanceInitFns: [],
        _features: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$coreFeatures$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coreFeatures"],
            ...features
        },
        _headerGroupInstanceInitFns: [],
        _headerInstanceInitFns: [],
        _reactivity,
        _rowInstanceInitFns: [],
        _rowModelFns: {
            aggregationFns,
            filterFns,
            sortFns
        },
        _rowModels: {},
        atoms: {},
        baseAtoms: {}
    };
    const featuresList = Object.values(table._features);
    const mergedOptions = {
        ...featuresList.reduce((obj, feature)=>{
            return Object.assign(obj, feature.getDefaultTableOptions?.(table));
        }, {}),
        ...tableOptions
    };
    if (_reactivity.wrapExternalAtoms && mergedOptions.atoms) for (const [atomKey, _atom] of Object.entries(mergedOptions.atoms)){
        const atom = _atom;
        const wrappedAtom = _reactivity.createWritableAtom(atom.get(), {
            debugName: `externalAtom/${atomKey}`
        });
        mergedOptions.atoms[atomKey] = wrappedAtom;
        let syncExternal = false;
        const syncAtomToWrappedSub = atom.subscribe((value)=>{
            if (syncExternal) return;
            wrappedAtom.set(value);
        });
        const syncWrappedToAtomSub = wrappedAtom.subscribe((value)=>{
            syncExternal = true;
            atom.set(value);
            syncExternal = false;
        });
        _reactivity.addSubscription(syncAtomToWrappedSub);
        _reactivity.addSubscription(syncWrappedToAtomSub);
    }
    if (_reactivity.createOptionsStore) {
        table.optionsStore = _reactivity.createWritableAtom(mergedOptions, {
            debugName: "table/optionsStore"
        });
        Object.defineProperty(table, "options", {
            configurable: true,
            enumerable: true,
            get () {
                return table.optionsStore.get();
            },
            set (value) {
                table.optionsStore.set(()=>value);
            }
        });
    } else table.options = mergedOptions;
    table.initialState = getInitialTableState(table._features, table.options.initialState);
    const stateKeys = Object.keys(table.initialState);
    for(let i = 0; i < stateKeys.length; i++){
        const key = stateKeys[i];
        table.baseAtoms[key] = _reactivity.createWritableAtom(table.initialState[key], {
            debugName: `table/baseAtoms/${key}`
        });
        table.atoms[key] = _reactivity.createReadonlyAtom(()=>{
            const options = table.options;
            const externalAtom = options.atoms?.[key];
            const reactiveState = externalAtom ? externalAtom.get() : table.baseAtoms[key].get();
            if (externalAtom) return reactiveState;
            const controlledState = options.state;
            if (controlledState && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(controlledState, key)) {
                const controlledValue = controlledState[key];
                return controlledValue === void 0 ? table.initialState[key] : controlledValue;
            }
            return reactiveState;
        }, {
            debugName: `table/atoms/${key}`
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_syncExternalStateToBaseAtoms"])(table);
    table.store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$reactivity$2f$coreReactivityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["atomToStore"])(_reactivity.createReadonlyAtom(()=>{
        const snapshot = {};
        for(let i = 0; i < stateKeys.length; i++){
            const key = stateKeys[i];
            snapshot[key] = table.atoms[key].get();
        }
        return snapshot;
    }, {
        compare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$store$40$0$2e$11$2e$3$2f$node_modules$2f40$tanstack$2f$store$2f$dist$2f$shallow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallow"],
        debugName: "table/store"
    }));
    for(let i = 0; i < featuresList.length; i++){
        const feature = featuresList[i];
        feature.initTableInstanceData?.(table);
        if (feature.initCellInstanceData) table._cellInstanceInitFns.push(feature.initCellInstanceData.bind(feature));
        if (feature.initColumnInstanceData) table._columnInstanceInitFns.push(feature.initColumnInstanceData.bind(feature));
        if (feature.initHeaderGroupInstanceData) table._headerGroupInstanceInitFns.push(feature.initHeaderGroupInstanceData.bind(feature));
        if (feature.initHeaderInstanceData) table._headerInstanceInitFns.push(feature.initHeaderInstanceData.bind(feature));
        if (feature.initRowInstanceData) table._rowInstanceInitFns.push(feature.initRowInstanceData.bind(feature));
        feature.constructTableAPIs?.(table);
    }
    if (("TURBOPACK compile-time value", "development") === "development" && (tableOptions.debugAll || tableOptions.debugTable)) {
        const features = Object.keys(table._features);
        const rowModels = Object.entries({
            coreRowModel,
            filteredRowModel,
            groupedRowModel,
            sortedRowModel,
            expandedRowModel,
            paginatedRowModel,
            facetedRowModel,
            facetedMinMaxValues,
            facetedUniqueValues
        }).filter(([, factory])=>factory).map(([key])=>key);
        const states = Object.keys(table.initialState);
        console.log(`Constructing Table Instance

  Features:   ${features.join("\n              ")}

  Row Models: ${rowModels.length ? rowModels.join("\n              ") : "(none)"}

  States:     ${states.join("\n              ")}\n`, {
            table
        });
    }
    return table;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreTablesFeature",
    ()=>coreTablesFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.utils.js [app-client] (ecmascript)");
;
;
// src/core/table/coreTablesFeature.ts
/**
* Core feature that adds base table instance APIs such as reset and setOptions.
*/ const coreTablesFeature = {
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("coreTablesFeature", table, {
            table_reset: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_reset"])(table)
            },
            table_setOptions: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$table$2f$coreTablesFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setOptions"])(table, updater)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "table_mergeOptions",
    ()=>table_mergeOptions,
    "table_publishExternalState",
    ()=>table_publishExternalState,
    "table_reset",
    ()=>table_reset,
    "table_setOptions",
    ()=>table_setOptions,
    "table_syncExternalStateToBaseAtoms",
    ()=>table_syncExternalStateToBaseAtoms
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/core/table/coreTablesFeature.utils.ts
/**
* Synchronizes externally controlled state slices into the table's base atoms.
*
* This keeps `options.state` values mirrored in the atom graph so derived
* atoms, stores, and table APIs read a consistent snapshot.
*
* Adapters that update options during their host's render phase pass the
* state snapshot captured by the committed render as `capturedState` — the
* shared options object may already hold values from a newer render that
* never commits. Pass `null` to publish nothing (a captured "no controlled
* state"); omitting the argument reads the current `table.options.state`
* instead. An optional `compare` suppresses semantically unchanged slice
* writes; the default remains reference equality.
*
* @example
* ```ts
* table_syncExternalStateToBaseAtoms(table)
* table_syncExternalStateToBaseAtoms(table, capturedState ?? null, shallow)
* ```
*/ function table_syncExternalStateToBaseAtoms(table, capturedState, compare = (currentState, externalState)=>currentState === externalState) {
    const state = capturedState === void 0 ? table.options.state : capturedState;
    table._reactivity.batch(()=>{
        if (state) for(const key in state){
            const baseAtom = table.baseAtoms[key];
            if (!baseAtom) continue;
            const rawExternalState = state[key];
            const externalState = rawExternalState === void 0 ? table.initialState[key] : rawExternalState;
            if (!compare(table._reactivity.untrack(()=>baseAtom.get()), externalState)) baseAtom.set(()=>externalState);
        }
    });
}
/**
* Publishes captured controlled state after a host framework commits.
*
* Render-phase adapters stage options without synchronizing base atoms, then
* pass the state captured by the committed render here. The commit signal also
* invalidates ownership changes when no base atom was written.
*/ function table_publishExternalState(table, state, compare = (currentState, externalState)=>currentState === externalState) {
    table._reactivity.batch(()=>{
        table_syncExternalStateToBaseAtoms(table, state, compare);
        table._reactivity.commit?.();
    });
}
/**
* Resets all internal table base atoms to `table.initialState`, then clears
* transient instance data through registered feature reset hooks.
*
* This resets internally owned state slices in a single reactivity batch. Use
* feature-specific reset APIs when a slice may be externally owned.
*
* @example
* ```ts
* table_reset(table)
* ```
*/ function table_reset(table) {
    const snap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState);
    table._reactivity.batch(()=>{
        const keys = Object.keys(snap);
        for(let i = 0; i < keys.length; i++){
            const key = keys[i];
            table.baseAtoms[key].set(snap[key]);
        }
    });
    const features = Object.values(table._features);
    for(let i = 0; i < features.length; i++)features[i].resetTableInstanceData?.(table);
}
/**
* Merges new table options with the current resolved options.
*
* If `options.mergeOptions` is provided, it owns the merge behavior; otherwise
* options are shallow-merged. Static options that should never change after
* initialization are restored on a fresh object so framework merge helpers may
* return readonly getter/proxy objects.
*
* @example
* ```ts
* const options = table_mergeOptions(table, nextOptions)
* ```
*/ function table_mergeOptions(table, newOptions) {
    const { features, atoms, initialState } = table.options;
    if (!table.options.mergeOptions) return {
        ...table.options,
        ...newOptions,
        features,
        atoms,
        initialState
    };
    const mergedOptions = table.options.mergeOptions(table.options, newOptions);
    const descriptors = {
        ...Object.getOwnPropertyDescriptors(mergedOptions)
    };
    return Object.defineProperties(Object.create(Object.getPrototypeOf(mergedOptions)), {
        ...descriptors,
        features: {
            value: features,
            enumerable: true,
            configurable: true,
            writable: true
        },
        atoms: {
            value: atoms,
            enumerable: true,
            configurable: true,
            writable: true
        },
        initialState: {
            value: initialState,
            enumerable: true,
            configurable: true,
            writable: true
        }
    });
}
/**
* Updates the table options object.
*
* The updater receives the current resolved options and the merged result is
* immediately assigned to the table instance.
*
* @example
* ```ts
* table_setOptions(table, (old) => old)
* table_setOptions(table, (old) => old, { syncExternalState: false })
* ```
*/ function table_setOptions(table, updater, options) {
    const mergedOptions = table_mergeOptions(table, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(updater, table.options));
    if (table.optionsStore) table.optionsStore.set(()=>mergedOptions);
    else table.options = mergedOptions;
    if (options?.syncExternalState !== false) table_publishExternalState(table, mergedOptions.state ?? null);
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/columnFacetingFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "columnFacetingFeature",
    ()=>columnFacetingFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/columnFacetingFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/column-faceting/columnFacetingFeature.ts
/**
* Feature that derives faceted row models, unique values, and min/max values for filters.
*
* These APIs are deliberately not memoized at this layer: the stock
* `createFaceted*` factories memoize internally (like every other stock row
* model), and an extra memo layer here would freeze custom factories whose
* data changes independently of the faceted row model. Custom factories own
* their memoization.
*/ const columnFacetingFeature = {
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnFacetingFeature", prototype, table, {
            column_getFacetedRowModel: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFacetedRowModel"])(column, column.table)
            },
            column_getFacetedMinMaxValues: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFacetedMinMaxValues"])(column, column.table)
            },
            column_getFacetedUniqueValues: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFacetedUniqueValues"])(column, column.table)
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("columnFacetingFeature", table, {
            table_getGlobalFacetedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalFacetedRowModel"])(table)
            },
            table_getGlobalFacetedMinMaxValues: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalFacetedMinMaxValues"])(table)
            },
            table_getGlobalFacetedUniqueValues: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalFacetedUniqueValues"])(table)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/columnFacetingFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getFacetedMinMaxValues",
    ()=>column_getFacetedMinMaxValues,
    "column_getFacetedRowModel",
    ()=>column_getFacetedRowModel,
    "column_getFacetedUniqueValues",
    ()=>column_getFacetedUniqueValues,
    "table_getGlobalFacetedMinMaxValues",
    ()=>table_getGlobalFacetedMinMaxValues,
    "table_getGlobalFacetedRowModel",
    ()=>table_getGlobalFacetedRowModel,
    "table_getGlobalFacetedUniqueValues",
    ()=>table_getGlobalFacetedUniqueValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/features/column-faceting/columnFacetingFeature.utils.ts
/**
* Computes min and max numeric facet values for one column.
*
* The configured `facetedMinMaxValues` row-model factory owns the calculation.
* If no factory is registered, the result is `undefined`.
*
* @example
* ```ts
* const range = column_getFacetedMinMaxValues(column, table)
* ```
*/ function column_getFacetedMinMaxValues(column, table) {
    const models = table._rowModels.facetedMinMaxValues ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    return (models[column.id] ??= table.options.features.facetedMinMaxValues?.(table, column.id) ?? (()=>void 0))();
}
/**
* Computes the row model used to derive one column's facet values.
*
* The faceted row model normally applies every other active filter while
* excluding this column's own filter. If no factory is registered, the
* pre-filtered row model is returned.
*
* @example
* ```ts
* const rows = column_getFacetedRowModel(column, table)
* ```
*/ function column_getFacetedRowModel(column, table) {
    const columnId = column?.id ?? "";
    const models = table._rowModels.facetedRowModels ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    return (models[columnId] ??= table.options.features.facetedRowModel?.(table, columnId) ?? (()=>table.getPreFilteredRowModel()))();
}
/**
* Computes unique facet values and their occurrence counts for one column.
*
* The configured `facetedUniqueValues` row-model factory owns the calculation.
* If no factory is registered, an empty `Map` is returned.
*
* @example
* ```ts
* const values = column_getFacetedUniqueValues(column, table)
* ```
*/ function column_getFacetedUniqueValues(column, table) {
    const models = table._rowModels.facetedUniqueValues ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    return (models[column.id] ??= table.options.features.facetedUniqueValues?.(table, column.id) ?? createStableEmptyMapFn())();
}
function createStableEmptyMapFn() {
    const emptyMap = /* @__PURE__ */ new Map();
    return ()=>emptyMap;
}
/**
* Computes min and max numeric facet values for the global filter context.
*
* The global context is requested with the internal `__global__` column id. If
* no factory is registered, the result is `undefined`.
*
* @example
* ```ts
* const range = table_getGlobalFacetedMinMaxValues(table)
* ```
*/ function table_getGlobalFacetedMinMaxValues(table) {
    return (table._rowModels.globalFacetedMinMaxValues ??= table.options.features.facetedMinMaxValues?.(table, "__global__") ?? (()=>void 0))();
}
/**
* Computes the row model used to derive global facet values.
*
* The global context is requested with the internal `__global__` column id. If
* no faceted row-model factory is registered, the pre-filtered row model is
* returned.
*
* @example
* ```ts
* const rows = table_getGlobalFacetedRowModel(table)
* ```
*/ function table_getGlobalFacetedRowModel(table) {
    return (table._rowModels.globalFacetedRowModel ??= table.options.features.facetedRowModel?.(table, "__global__") ?? (()=>table.getPreFilteredRowModel()))();
}
/**
* Computes unique values and occurrence counts for the global filter context.
*
* The global context is requested with the internal `__global__` column id. If
* no factory is registered, an empty `Map` is returned.
*
* @example
* ```ts
* const values = table_getGlobalFacetedUniqueValues(table)
* ```
*/ function table_getGlobalFacetedUniqueValues(table) {
    return (table._rowModels.globalFacetedUniqueValues ??= table.options.features.facetedUniqueValues?.(table, "__global__") ?? createStableEmptyMapFn())();
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/createFacetedRowModel.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createFacetedRowModel",
    ()=>createFacetedRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterRowsUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/filterRowsUtils.js [app-client] (ecmascript)");
;
;
// src/features/column-faceting/createFacetedRowModel.ts
/**
* Creates a memoized faceted row model factory.
*
* The factory reads the relevant table state atoms and options, then returns a row model function used by the table row-model pipeline.
*/ function createFacetedRowModel() {
    return (_table, columnId)=>{
        const table = _table;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "columnFacetingFeature",
            table,
            fnName: "createFacetedRowModel",
            memoDeps: ()=>[
                    table.getPreFilteredRowModel(),
                    table.atoms.columnFilters?.get(),
                    table.atoms.globalFilter?.get(),
                    table.getFilteredRowModel()
                ],
            fn: (preRowModel, columnFilters, globalFilter, filteredRowModel)=>_createFacetedRowModel(table, columnId, preRowModel, filteredRowModel, columnFilters, globalFilter)
        });
    };
}
function _createFacetedRowModel(table, columnId, preRowModel, filteredRowModel, columnFilters, globalFilter) {
    const hasGlobalFilter = globalFilter !== void 0 && globalFilter !== null && globalFilter !== "";
    if (!preRowModel.rows.length || !columnFilters?.length && !hasGlobalFilter) return preRowModel;
    const filterableIds = [];
    if (columnFilters) for(let i = 0; i < columnFilters.length; i++){
        const id = columnFilters[i].id;
        if (id !== columnId) filterableIds.push(id);
    }
    if (hasGlobalFilter && columnId !== "__global__") filterableIds.push("__global__");
    if (!filterableIds.length) return preRowModel;
    const allFilters = filterableIds.length === (columnFilters?.length ?? 0) + Number(hasGlobalFilter);
    const clean = table._filteredClean;
    if (allFilters && clean && !clean[0].dirty && clean[1] === filteredRowModel) return filteredRowModel;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterRowsUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["filterRowsByFlags"])(preRowModel.rows, filterableIds, table);
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/createFacetedUniqueValues.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createFacetedUniqueValues",
    ()=>createFacetedUniqueValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/rowValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$facetedValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/facetedValues.js [app-client] (ecmascript)");
;
;
;
// src/features/column-faceting/createFacetedUniqueValues.ts
/**
* Creates a memoized faceted unique values helper for faceted filtering.
*
* The returned function derives facet data from the table row model and relevant filter state so filter UIs can display available values.
*/ function createFacetedUniqueValues() {
    return (_table, columnId)=>{
        const table = _table;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "columnFacetingFeature",
            table,
            fnName: "table.getFacetedUniqueValues",
            memoDeps: ()=>[
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$facetedValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFacetedFlatRows"])(table, columnId)
                ],
            fn: (flatRows)=>_createFacetedUniqueValues(table, columnId, flatRows)
        });
    };
}
function _createFacetedUniqueValues(table, columnId, flatRows) {
    const columnIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$facetedValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFacetedColumnIds"])(table, columnId);
    const facetedUniqueValues = /* @__PURE__ */ new Map();
    const countValue = (value)=>{
        facetedUniqueValues.set(value, (facetedUniqueValues.get(value) ?? 0) + 1);
    };
    const singleValueReaders = columnIds.map((id)=>{
        const column = table.getColumn(id);
        return column?.accessorFn && !column.columnDef.getUniqueValues && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createValueReader"])(column);
    });
    for(let i = 0; i < flatRows.length; i++){
        const row = flatRows[i];
        const isCoreRow = row.getUniqueValues === table._coreGetUniqueValues && row.getValue === table._coreGetValue;
        for(let c = 0; c < columnIds.length; c++){
            const id = columnIds[c];
            const readValue = isCoreRow && singleValueReaders[c];
            if (readValue && !row._valuesCache[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uniqueValuesKey"]]?.[id]) {
                countValue(readValue(row));
                continue;
            }
            const values = row.getUniqueValues(id);
            if (!values) continue;
            for(let j = 0; j < values.length; j++)countValue(values[j]);
        }
    }
    return facetedUniqueValues;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/facetedValues.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getFacetedColumnIds",
    ()=>getFacetedColumnIds,
    "getFacetedFlatRows",
    ()=>getFacetedFlatRows
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-faceting/columnFacetingFeature.utils.js [app-client] (ecmascript)");
;
;
;
// src/features/column-faceting/facetedValues.ts
/**
* The rows whose values a column's (or the global) facets are built from.
*
* This is a memo dependency, so it must return the row model's own array.
*/ function getFacetedFlatRows(table, columnId) {
    if (columnId === "__global__") return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(table, "getGlobalFacetedRowModel", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalFacetedRowModel"]).flatRows;
    const column = table.getColumn(columnId);
    if (!column) return table.getPreFilteredRowModel().flatRows;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getFacetedRowModel", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$faceting$2f$columnFacetingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFacetedRowModel"], table).flatRows;
}
/**
* The columns that facet values are read from. The global context aggregates
* values across every column that participates in global filtering.
*/ function getFacetedColumnIds(table, columnId) {
    return columnId === "__global__" ? table.getAllLeafColumns().filter(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCanGlobalFilter"]).map((column)=>column.id) : [
        columnId
    ];
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/builtInFilterFns.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createdFilterFns",
    ()=>createdFilterFns
]);
// src/features/column-filtering/builtInFilterFns.ts
const createdFilterFns = /* @__PURE__ */ new WeakMap();
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "columnFilteringFeature",
    ()=>columnFilteringFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js [app-client] (ecmascript)");
;
;
;
// src/features/column-filtering/columnFilteringFeature.ts
/**
* Feature that adds per-column filtering state, options, and column/table filter APIs.
*/ const columnFilteringFeature = {
    getInitialState: (initialState)=>{
        return {
            columnFilters: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultColumnFiltersState"])(),
            ...initialState
        };
    },
    getDefaultColumnDef: ()=>{
        return {
            filterFn: "auto"
        };
    },
    getDefaultTableOptions: (table)=>{
        return {
            onColumnFiltersChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("columnFilters", table),
            filterFromLeafRows: false,
            maxLeafRowFilterDepth: 100
        };
    },
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnFilteringFeature", prototype, table, {
            column_getAutoFilterFn: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getAutoFilterFn"])(column)
            },
            column_getFilterFn: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFilterFn"])(column)
            },
            column_getCanFilter: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanFilter"])(column)
            },
            column_getIsFiltered: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getIsFiltered"])(column)
            },
            column_getFilterValue: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFilterValue"])(column)
            },
            column_getFilterIndex: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFilterIndex"])(column)
            },
            column_setFilterValue: {
                fn: (column, value)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_setFilterValue"])(column, value)
            }
        });
    },
    assignRowPrototype: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignRowFilterResults"],
    initRowInstanceData: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initRowFilterResults"],
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("columnFilteringFeature", table, {
            table_setColumnFilters: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setColumnFilters"])(table, updater)
            },
            table_resetColumnFilters: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetColumnFilters"])(table, defaultState)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getAutoFilterFn",
    ()=>column_getAutoFilterFn,
    "column_getCanFilter",
    ()=>column_getCanFilter,
    "column_getFilterFn",
    ()=>column_getFilterFn,
    "column_getFilterIndex",
    ()=>column_getFilterIndex,
    "column_getFilterValue",
    ()=>column_getFilterValue,
    "column_getIsFiltered",
    ()=>column_getIsFiltered,
    "column_setFilterValue",
    ()=>column_setFilterValue,
    "getDefaultColumnFiltersState",
    ()=>getDefaultColumnFiltersState,
    "shouldAutoRemoveFilter",
    ()=>shouldAutoRemoveFilter,
    "table_resetColumnFilters",
    ()=>table_resetColumnFilters,
    "table_setColumnFilters",
    ()=>table_setColumnFilters
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/features/column-filtering/columnFilteringFeature.utils.ts
/**
* Creates the default column filter state.
*
* The feature default is an empty array, meaning no column filters are active.
* Reset APIs use this value when `defaultState` is `true`.
*
* @example
* ```ts
* const filters = getDefaultColumnFiltersState()
* ```
*/ function getDefaultColumnFiltersState() {
    return [];
}
/**
* Chooses a built-in filter function from the column's first core row value.
*
* Strings use `includesString`, numbers use `inNumberRange`, booleans and
* objects use `equals`, dates use `inDateRange`, arrays use `arrIncludes`,
* and unknown values fall back to `weakEquals`.
*
* The chosen filter function is looked up in the table's `filterFns`
* registry. When it is not registered there, this returns `undefined` and
* warns in development instead of substituting a different filter function.
*
* @example
* ```ts
* const filterFn = column_getAutoFilterFn(column)
* ```
*/ function column_getAutoFilterFn(column) {
    const filterFns = column.table._rowModelFns.filterFns;
    const rows = column.table.getCoreRowModel().flatRows;
    let value;
    for(let i = 0; i < rows.length; i++){
        const rowValue = rows[i].getValue(column.id);
        if (rowValue !== null && rowValue !== void 0) {
            value = rowValue;
            break;
        }
    }
    let filterFnName;
    if (typeof value === "string") filterFnName = "includesString";
    else if (typeof value === "number") filterFnName = "inNumberRange";
    else if (typeof value === "boolean") filterFnName = "equals";
    else if (Array.isArray(value)) filterFnName = "arrIncludes";
    else if (Object.prototype.toString.call(value) === "[object Date]") filterFnName = "inDateRange";
    else if (value !== null && typeof value === "object") filterFnName = "equals";
    else filterFnName = "weakEquals";
    const filterFn = filterFns?.[filterFnName];
    if (("TURBOPACK compile-time value", "development") === "development" && !filterFn) console.warn(`filterFn '${filterFnName}' (auto) for column '${column.id}' is not registered`);
    return filterFn;
}
/**
* Resolves the filter function configured for a column.
*
* Function-valued `columnDef.filterFn` is returned directly, `'auto'` delegates
* to `column_getAutoFilterFn`, and string values are looked up in the table's
* filter function registry.
*
* @example
* ```ts
* const filterFn = column_getFilterFn(column)
* ```
*/ function column_getFilterFn(column) {
    let filterFn = null;
    const filterFns = column.table._rowModelFns.filterFns;
    filterFn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFunction"])(column.columnDef.filterFn) ? column.columnDef.filterFn : column.columnDef.filterFn === "auto" ? column_getAutoFilterFn(column) : filterFns?.[column.columnDef.filterFn];
    if (("TURBOPACK compile-time value", "development") === "development" && !filterFn && column.columnDef.filterFn !== "auto") console.warn(`filterFn '${String(column.columnDef.filterFn)}' for column '${column.id}' is not registered`);
    return filterFn ?? void 0;
}
/**
* Checks whether column filtering is enabled for this accessor column.
*
* The column must have an accessor and filtering must be enabled by the column
* definition, `enableColumnFilters`, and the table-wide `enableFilters` option.
*
* @example
* ```ts
* const canFilter = column_getCanFilter(column)
* ```
*/ function column_getCanFilter(column) {
    return (column.columnDef.enableColumnFilter ?? true) && (column.table.options.enableColumnFilters ?? true) && (column.table.options.enableFilters ?? true) && !!column.accessorFn;
}
/**
* Checks whether this column currently has an entry in `state.columnFilters`.
*
* This only reflects filter state presence; it does not indicate whether the
* filter removes any rows.
*
* @example
* ```ts
* const isFiltered = column_getIsFiltered(column)
* ```
*/ function column_getIsFiltered(column) {
    return column_getFilterIndex(column) > -1;
}
/**
* Reads this column's current filter value from `state.columnFilters`.
*
* Missing filter entries return `undefined`.
*
* @example
* ```ts
* const value = column_getFilterValue(column)
* ```
*/ function column_getFilterValue(column) {
    return column.table.atoms.columnFilters?.get()?.find((d)=>d.id === column.id)?.value;
}
/**
* Finds this column's position in the ordered `state.columnFilters` array.
*
* The result is `-1` when the column has no active filter.
*
* @example
* ```ts
* const index = column_getFilterIndex(column)
* ```
*/ function column_getFilterIndex(column) {
    return column.table.atoms.columnFilters?.get()?.findIndex((d)=>d.id === column.id) ?? -1;
}
/**
* Adds, updates, or removes this column's filter value.
*
* The incoming value may be an updater. After resolution, `autoRemove` rules
* decide whether the filter should be removed instead of stored.
*
* @example
* ```ts
* column_setFilterValue(column, (old) => String(old ?? '').trim())
* ```
*/ function column_setFilterValue(column, value) {
    table_setColumnFilters(column.table, (old)=>{
        const filterFn = column_getFilterFn(column);
        const previousFilter = old.find((d)=>d.id === column.id);
        const newFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(value, previousFilter ? previousFilter.value : void 0);
        if (shouldAutoRemoveFilter(filterFn, newFilter, column)) return old.filter((d)=>d.id !== column.id);
        const newFilterObj = {
            id: column.id,
            value: newFilter
        };
        if (previousFilter) return old.map((d)=>{
            if (d.id === column.id) return newFilterObj;
            return d;
        });
        if (old.length) return [
            ...old,
            newFilterObj
        ];
        return [
            newFilterObj
        ];
    });
}
/**
* Routes a column filter updater through the table's filter change handler.
*
* The resolved filters are cleaned before they are emitted: filters for known
* columns are removed when their filter function says the value should be
* auto-removed.
*
* @example
* ```ts
* table_setColumnFilters(table, (old) => old.filter((filter) => filter.id !== 'age'))
* ```
*/ function table_setColumnFilters(table, updater) {
    const leafColumnsById = table.getAllLeafColumnsById();
    const updateFn = (old)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(updater, old).filter((filter)=>{
            const column = leafColumnsById[filter.id];
            if (column) {
                if (shouldAutoRemoveFilter(column_getFilterFn(column), filter.value, column)) return false;
            }
            return true;
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStateSlice"])(table, "columnFilters", updateFn);
}
/**
* Resets `columnFilters` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.columnFilters` when it
* exists. Passing `true` ignores initial state and resets to `[]`.
*
* @example
* ```ts
* table_resetColumnFilters(table)
* table_resetColumnFilters(table, true)
* ```
*/ function table_resetColumnFilters(table, defaultState) {
    table_setColumnFilters(table, defaultState ? [] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.columnFilters ?? []));
}
/**
* Returns whether a filter value should be removed from filter state.
*
* `undefined` always removes: it is the universal "clear this filter"
* sentinel used by `setFilterValue(undefined)` and functional updaters. For
* any other value, a filter function's `autoRemove` hook is authoritative
* when provided, so custom filter functions can keep values (such as empty
* strings) that the default heuristic would drop. Without an `autoRemove`
* hook, empty strings are removed.
*
* @example
* ```ts
* const removeFilter = shouldAutoRemoveFilter(filterFn, value, column)
* ```
*/ function shouldAutoRemoveFilter(filterFn, value, column) {
    if (typeof value === "undefined") return true;
    if (filterFn?.autoRemove) return !!filterFn.autoRemove(value, column);
    return typeof value === "string" && !value;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/createFilteredRowModel.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createFilteredRowModel",
    ()=>createFilteredRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/rowValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$builtInFilterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/builtInFilterFns.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterRowsUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/filterRowsUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
// src/features/column-filtering/createFilteredRowModel.ts
/**
* Creates a memoized filtered row model factory.
*
* The factory reads the relevant table state atoms and options, then returns a row model function used by the table row-model pipeline.
*
* Register the filter functions you use with the `filterFns` slot on the
* `features` option:
* `tableFeatures({ columnFilteringFeature, filteredRowModel: createFilteredRowModel(), filterFns: { includesString: filterFn_includesString } })`.
* Importing individual `filterFn_*` functions keeps unused built-ins out of
* your bundle; filter functions passed directly to the `filterFn` column
* option need no registration at all.
*/ function createFilteredRowModel() {
    return (_table)=>{
        const table = _table;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "columnFilteringFeature",
            table,
            fnName: "table.getFilteredRowModel",
            memoDeps: ()=>[
                    table.getPreFilteredRowModel(),
                    table.atoms.columnFilters?.get(),
                    table.atoms.globalFilter?.get()
                ],
            fn: ()=>_createFilteredRowModel(table),
            onAfterUpdate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skipFirstRun"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetPageIndex"])(table))
        });
    };
}
function partsIntact(fn, def) {
    return fn.filter === def.filter && fn.resolveDataValue === def.resolveDataValue;
}
function isBuiltInMeta(fn, meta) {
    return meta !== void 0 && meta[0] !== 0 && partsIntact(fn, meta[1]);
}
function prepareRun(fn, rawVal) {
    return {
        fn,
        matcher: null,
        meta: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$builtInFilterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createdFilterFns"].get(fn),
        val: fn.resolveFilterValue?.(rawVal) ?? rawVal
    };
}
function _createFilteredRowModel(table) {
    const rowModel = table.getPreFilteredRowModel();
    const columnFilters = table.atoms.columnFilters?.get();
    const globalFilter = table.atoms.globalFilter?.get();
    const hasGlobalFilter = globalFilter !== void 0 && globalFilter !== null && globalFilter !== "";
    const t = table;
    t._filteredClean = void 0;
    const flatRows = rowModel.flatRows;
    const rowProto = table._rowPrototype;
    if (rowProto && !rowProto._hasFilterAccessors) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignRowFilterResults"])(rowProto);
    if (!rowModel.rows.length || !columnFilters?.length && !hasGlobalFilter) {
        for(let i = 0; i < flatRows.length; i++){
            const row = flatRows[i];
            if (row._hasFilterAccessors) {
                if (row._filterResults !== void 0) row._filterResults = void 0;
            } else {
                row.columnFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
                row.columnFiltersMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
            }
        }
        return rowModel;
    }
    const columnRuns = [];
    const passIds = [];
    const filterableIds = columnFilters?.map((d)=>d.id) ?? [];
    let allBuiltIn = true;
    let hasGlobalColId = false;
    if (columnFilters) for(let i = 0; i < columnFilters.length; i++){
        const cf = columnFilters[i];
        const col = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$columns$2f$coreColumnsFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getColumn"])(table, cf.id);
        const fn = col && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$columnFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFilterFn"])(col);
        if (!fn) continue;
        if (cf.id === "__global__") hasGlobalColId = true;
        const run = prepareRun(fn, cf.value);
        run.col = col;
        if (!isBuiltInMeta(fn, run.meta)) allBuiltIn = false;
        columnRuns.push(run);
        passIds.push(cf.id);
    }
    let globalRun;
    let globalColumns = [];
    if (hasGlobalFilter) {
        const fn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGlobalFilterFn"])(table);
        if (fn) {
            globalColumns = table.getAllLeafColumns().filter(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCanGlobalFilter"]);
            if (globalColumns.length) {
                globalRun = prepareRun(fn, globalFilter);
                if (!isBuiltInMeta(fn, globalRun.meta)) allBuiltIn = false;
                filterableIds.push("__global__");
                passIds.push("__global__");
            }
        }
    }
    for(let i = 0; i < columnRuns.length; i++)columnRuns[i].matcher = compileRunMatcher(columnRuns[i], allBuiltIn);
    if (globalRun) globalRun.matcher = compileRunMatcher(globalRun, allBuiltIn);
    const lazyFlags = passIds.length <= 29 && (!globalRun || !hasGlobalColId);
    const token = {
        dirty: !lazyFlags
    };
    const pass = {
        bits: 1,
        ids: passIds,
        parent: void 0,
        row: void 0,
        rowMaps: void 0,
        replaced: void 0,
        states: [],
        token
    };
    const isFlat = lazyFlags && !table.options.filterFromLeafRows && rowModel.rows.length === flatRows.length;
    const directResult = runPass(pass, flatRows, rowModel.rows, columnRuns, globalColumns, globalRun, lazyFlags, isFlat, filterableIds);
    const result = directResult && !token.dirty ? directResult : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterRowsUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["filterRowsByFlags"])(rowModel.rows, filterableIds, table);
    if (!token.dirty) t._filteredClean = [
        token,
        result
    ];
    return result;
}
function createAddMeta(row, id) {
    return (filterMeta)=>{
        const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findLivePass"])(row);
        if (active && !active.rowMaps) {
            active.rowMaps = row._filterResults = {
                flags: 0,
                meta: 0,
                state: active,
                mId: id,
                mVal: filterMeta
            };
            return;
        }
        const cur = row.columnFiltersMeta ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
        cur[id] = filterMeta;
    };
}
function evalRun(run, col, row, readValue) {
    const { fn, matcher, meta, val } = run;
    const id = col.id;
    if (!meta) return fn(row, id, val, createAddMeta(row, id));
    const raw = readValue(row);
    if (matcher) {
        if (partsIntact(fn, meta[1])) return matcher(raw);
        run.matcher = null;
    }
    const data = fn.resolveDataValue ? fn.resolveDataValue(raw) : raw;
    return fn.filter(data, val, row, id, createAddMeta(row, id));
}
function commitRowResults(pass, row) {
    const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPassResults"])(pass, pass.bits);
    if (pass.rowMaps) pass.rowMaps.state = state;
    else row._filterResults = state;
}
function runPass(pass, flatRows, rootRows, columnRuns, globalColumns, globalRun, lazyFlags, isFlat, filterableIds) {
    const { token } = pass;
    const len = flatRows.length;
    const colLen = columnRuns.length;
    const gLen = globalRun ? globalColumns.length : 0;
    const mask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFilterFlagsMask"])(pass.ids, filterableIds);
    const rows = [];
    const rowsById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const columnReaders = columnRuns.map((run)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createValueReader"])(run.col));
    const globalReaders = globalColumns.map(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$rowValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createValueReader"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setFilterPass"])(pass);
    try {
        for(let i = 0; i < len; i++){
            const row = flatRows[i];
            if (isFlat && rootRows[i] !== row) token.dirty = true;
            const isNative = Boolean(row._hasFilterAccessors);
            if (!isNative) {
                pass.row = void 0;
                token.dirty = true;
                row.columnFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
                row.columnFiltersMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
            } else {
                pass.row = row;
                pass.bits = 1;
                pass.rowMaps = void 0;
                if (!lazyFlags) pass.rowMaps = row._filterResults = {
                    flags: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])(),
                    meta: 0,
                    state: pass
                };
            }
            for(let j = 0; j < colLen; j++){
                const run = columnRuns[j];
                const plainFlags = isNative ? void 0 : row.columnFilters;
                const res = evalRun(run, run.col, row, columnReaders[j]);
                const flags = plainFlags ?? pass.replaced ?? (pass.rowMaps ? pass.rowMaps.flags : 0);
                if (flags !== 0) {
                    flags[run.col.id] = res;
                    pass.replaced = void 0;
                } else if (res !== true && res !== false) row.columnFilters[run.col.id] = res;
                else pass.bits += res ? 2 << j : 1 << j;
            }
            if (gLen) {
                let matched = false;
                for(let c = 0; c < gLen; c++)if (evalRun(globalRun, globalColumns[c], row, globalReaders[c])) {
                    matched = true;
                    break;
                }
                const flags = isNative ? pass.rowMaps ? pass.rowMaps.flags : 0 : row.columnFilters;
                if (flags !== 0) {
                    if (matched || flags.__global__ !== true) flags.__global__ = matched;
                } else pass.bits += matched ? 2 << colLen : 1 << colLen;
            }
            if (isNative) {
                pass.replaced = void 0;
                commitRowResults(pass, row);
                if (isFlat && (pass.bits & mask) === mask) {
                    rows.push(row);
                    rowsById[row.id] = row;
                }
            }
        }
        pass.row = void 0;
    } finally{
        if (pass.row) {
            pass.row.columnFilters;
            commitRowResults(pass, pass.row);
        }
        pass.row = pass.rowMaps = void 0;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setFilterPass"])(void 0);
    }
    return isFlat && !token.dirty ? {
        rows,
        flatRows: rows.slice(),
        rowsById
    } : null;
}
const RE_LOWER_ASCII = /^[\x00-\x40\x5b-\x7f]{1,256}$/;
const RE_FINITE_NUM = /^[0-9.+\-e]*$/;
function compileRunMatcher(run, allowSet) {
    const { fn, meta, val } = run;
    if (!isBuiltInMeta(fn, meta)) return null;
    const [tag, { filter, resolveDataValue }] = meta;
    const fnFilter = filter;
    const fallback = resolveDataValue ? (v)=>fnFilter(resolveDataValue(v), val) : (v)=>fnFilter(v, val);
    if (tag === void 0) return fallback;
    if (tag >= 4) {
        if (typeof val !== "string" || !RE_LOWER_ASCII.test(val)) return fallback;
        const finiteCanMatch = RE_FINITE_NUM.test(val);
        let p = val.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/k/g, "[k\\u212a]");
        if (!(tag & 2)) p = p.replace(/i$/, "[i\\u0130]");
        if (tag & 1) p = `^${p}`;
        if (tag & 2) p = `${p}$`;
        const re = new RegExp(p, "i");
        return (v)=>typeof v === "string" ? re.test(v) : v != null && (finiteCanMatch || !Number.isFinite(v)) && re.test(String(v));
    }
    if (tag === 1) {
        const numF = Number(val);
        let strF;
        return (v)=>{
            if (numF === numF) {
                const n = v == null ? 0 : Number(v);
                if (n === n) return n > numF;
            }
            return String(v ?? "").toLowerCase().trim() > (strF ??= String(val).toLowerCase().trim());
        };
    }
    if (tag === 2 && allowSet && Array.isArray(val) && val.length >= 4) {
        const set = /* @__PURE__ */ new Set();
        for(let i = 0; i < val.length; i++){
            const item = val[i];
            if (item === item) set.add(item);
        }
        return (v)=>set.has(v);
    }
    return fallback;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/filterFns.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructFilterFn",
    ()=>constructFilterFn,
    "filterFn_arrHas",
    ()=>filterFn_arrHas,
    "filterFn_arrIncludes",
    ()=>filterFn_arrIncludes,
    "filterFn_arrIncludesAll",
    ()=>filterFn_arrIncludesAll,
    "filterFn_arrIncludesSome",
    ()=>filterFn_arrIncludesSome,
    "filterFn_between",
    ()=>filterFn_between,
    "filterFn_betweenInclusive",
    ()=>filterFn_betweenInclusive,
    "filterFn_empty",
    ()=>filterFn_empty,
    "filterFn_endsWith",
    ()=>filterFn_endsWith,
    "filterFn_equals",
    ()=>filterFn_equals,
    "filterFn_equalsString",
    ()=>filterFn_equalsString,
    "filterFn_equalsStringSensitive",
    ()=>filterFn_equalsStringSensitive,
    "filterFn_greaterThan",
    ()=>filterFn_greaterThan,
    "filterFn_greaterThanOrEqualTo",
    ()=>filterFn_greaterThanOrEqualTo,
    "filterFn_inDateRange",
    ()=>filterFn_inDateRange,
    "filterFn_inNumberRange",
    ()=>filterFn_inNumberRange,
    "filterFn_includesString",
    ()=>filterFn_includesString,
    "filterFn_includesStringSensitive",
    ()=>filterFn_includesStringSensitive,
    "filterFn_lessThan",
    ()=>filterFn_lessThan,
    "filterFn_lessThanOrEqualTo",
    ()=>filterFn_lessThanOrEqualTo,
    "filterFn_notEmpty",
    ()=>filterFn_notEmpty,
    "filterFn_startsWith",
    ()=>filterFn_startsWith,
    "filterFn_weakEquals",
    ()=>filterFn_weakEquals,
    "filterFns",
    ()=>filterFns
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$builtInFilterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/builtInFilterFns.js [app-client] (ecmascript)");
;
// src/features/column-filtering/filterFns.ts
/* @__NO_SIDE_EFFECTS__ */ function buildFilterFn(def, tag) {
    const filterFn = Object.assign((row, columnId, filterValue, addMeta)=>{
        const rawValue = row.getValue(columnId);
        const dataValue = filterFn.resolveDataValue ? filterFn.resolveDataValue(rawValue) : rawValue;
        return filterFn.filter(dataValue, filterValue, row, columnId, addMeta);
    }, def);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$builtInFilterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createdFilterFns"].set(filterFn, [
        tag,
        def
    ]);
    return filterFn;
}
/**
* Builds a `FilterFn` from a value-level comparator plus optional resolvers.
*
* The `filter` comparator receives the row's data value (already passed
* through `resolveDataValue` when one is defined) and the filter value
* (already passed through `resolveFilterValue` by the table). Keeping
* normalization in the resolvers means a variant of an existing filter
* function only has to swap the resolvers, not re-implement the comparison.
*
* The definition is attached to the returned function, so a variant can be
* created by spreading a built-in filter function and overriding what differs:
*
* ```ts
* const normalize = (value: unknown) =>
*   String(value ?? '')
*     .toLowerCase()
*     .normalize('NFD')
*     .replace(/\p{Diacritic}/gu, '')
*
* const includesStringIgnoreDiacritics = constructFilterFn({
*   ...filterFn_includesString,
*   resolveFilterValue: normalize,
*   resolveDataValue: normalize,
* })
* ```
*
* Note: the table applies `resolveFilterValue` once per filter before any rows
* are tested. When calling a filter function directly (outside of a table),
* apply it yourself: `fn(row, columnId, fn.resolveFilterValue?.(value) ?? value)`.
*/ /* @__NO_SIDE_EFFECTS__ */ function constructFilterFn(def) {
    return /* @__PURE__ */ buildFilterFn(def, 0);
}
const testFalsy = (val)=>val === void 0 || val === null || val === "";
const autoRemoveBlankFlag = (val)=>testFalsy(val) || val === false;
const autoRemoveRange = (val)=>testFalsy(val) || Array.isArray(val) && testFalsy(val[0]) && testFalsy(val[1]);
const autoRemoveArray = (val)=>testFalsy(val) || !val?.length;
const resolveString = (val)=>String(val);
const resolveDataString = (val)=>val == null ? void 0 : String(val);
const resolveLowerString = (val)=>String(val).toLowerCase();
const resolveDataLowerString = (val)=>val == null ? void 0 : String(val).toLowerCase();
/**
* Keeps rows whose column value is strictly equal to the filter value.
*
* Uses JavaScript `===` comparison and auto-removes empty filter values.
*/ const filterFn_equals = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>dataValue === filterValue,
    autoRemove: testFalsy
});
/**
* Keeps rows whose column value is loosely equal to the filter value.
*
* Uses JavaScript `==` comparison and auto-removes empty filter values. This is
* useful for matching string input against numeric row values.
*/ const filterFn_weakEquals = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>dataValue == filterValue,
    autoRemove: testFalsy
});
/**
* Keeps rows whose stringified column value includes the filter text.
*
* Matching is case-sensitive and empty filter values are auto-removed.
*/ const filterFn_includesStringSensitive = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>Boolean(dataValue?.includes(filterValue)),
    autoRemove: testFalsy,
    resolveFilterValue: resolveString,
    resolveDataValue: resolveDataString
});
/**
* Keeps rows whose stringified column value includes the filter text.
*
* Both values are lowercased before comparison, and empty filter values are
* auto-removed.
*/ const filterFn_includesString = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>Boolean(dataValue?.includes(filterValue)),
    autoRemove: testFalsy,
    resolveFilterValue: resolveLowerString,
    resolveDataValue: resolveDataLowerString
}, 4);
/**
* Keeps rows whose stringified column value equals the filter text.
*
* Both values are lowercased before comparison, and empty filter values are
* auto-removed.
*/ const filterFn_equalsString = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>dataValue === filterValue,
    autoRemove: testFalsy,
    resolveFilterValue: resolveLowerString,
    resolveDataValue: resolveDataLowerString
}, 7);
/**
* Keeps rows whose stringified column value exactly equals the filter text.
*
* Matching is case-sensitive and empty filter values are auto-removed.
*/ const filterFn_equalsStringSensitive = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>dataValue === filterValue,
    autoRemove: testFalsy,
    resolveFilterValue: resolveString,
    resolveDataValue: resolveDataString
});
/**
* Keeps rows whose stringified column value starts with the filter text.
*
* Both values are lowercased before comparison, and empty filter values are
* auto-removed.
*/ const filterFn_startsWith = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>Boolean(dataValue?.startsWith(filterValue)),
    autoRemove: testFalsy,
    resolveFilterValue: resolveLowerString,
    resolveDataValue: resolveDataLowerString
}, 5);
/**
* Keeps rows whose stringified column value ends with the filter text.
*
* Both values are lowercased before comparison, and empty filter values are
* auto-removed.
*/ const filterFn_endsWith = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>Boolean(dataValue?.endsWith(filterValue)),
    autoRemove: testFalsy,
    resolveFilterValue: resolveLowerString,
    resolveDataValue: resolveDataLowerString
}, 6);
/**
* Keeps rows whose column value is empty.
*
* A value is empty when it is nullish or stringifies to whitespace only. The
* filter value acts as an on/off flag: `false` and blank values are
* auto-removed.
*/ const filterFn_empty = /* @__PURE__ */ buildFilterFn({
    filter: testValueEmpty,
    autoRemove: autoRemoveBlankFlag
});
/**
* Keeps rows whose column value is not empty.
*
* A value is empty when it is nullish or stringifies to whitespace only. The
* filter value acts as an on/off flag: `false` and blank values are
* auto-removed.
*/ const filterFn_notEmpty = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue)=>!testValueEmpty(dataValue),
    autoRemove: autoRemoveBlankFlag
});
/**
* Keeps rows whose value is greater than the filter value.
*
* Numeric values are compared numerically when both sides can be coerced to
* numbers; otherwise normalized strings are compared.
*/ const filterFn_greaterThan = /* @__PURE__ */ buildFilterFn({
    filter: compareGreaterThan,
    autoRemove: testFalsy
}, 1);
/**
* Keeps rows whose value is greater than or equal to the filter value.
*
* Equality uses the same normalization as greater-than, so `30` equals `'30'`
* and two `Date`s with the same time are equal. A blank row value is not
* equal to `0`.
*/ const filterFn_greaterThanOrEqualTo = /* @__PURE__ */ buildFilterFn({
    filter: compareGreaterThanOrEqualTo,
    autoRemove: testFalsy
});
/**
* Keeps rows whose value is less than the filter value.
*
* This is implemented as the inverse of greater-than-or-equal comparison.
*/ const filterFn_lessThan = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>!compareGreaterThanOrEqualTo(dataValue, filterValue),
    autoRemove: testFalsy
});
/**
* Keeps rows whose value is less than or equal to the filter value.
*
* This is implemented as the inverse of greater-than comparison.
*/ const filterFn_lessThanOrEqualTo = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>!compareGreaterThan(dataValue, filterValue),
    autoRemove: testFalsy
});
/**
* Keeps rows whose value falls between an exclusive min/max pair.
*
* Blank range endpoints are treated as open-ended.
*/ const filterFn_between = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValues)=>compareBetween(dataValue, filterValues, false),
    resolveFilterValue: (val)=>toRange(val, "between"),
    autoRemove: autoRemoveRange
});
/**
* Keeps rows whose value falls between an inclusive min/max pair.
*
* Blank range endpoints are treated as open-ended.
*/ const filterFn_betweenInclusive = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValues)=>compareBetween(dataValue, filterValues, true),
    resolveFilterValue: (val)=>toRange(val, "betweenInclusive"),
    autoRemove: autoRemoveRange
});
/**
* Keeps rows whose numeric value is inside an inclusive `[min, max]` range.
*
* Filter values are normalized so blank endpoints become open-ended and
* reversed endpoints are swapped. Only real numbers can fall inside the
* range: non-numeric row values (`null`, `undefined`, strings, booleans)
* never match. A filter value that is not an array leaves the range fully
* open and warns in development, instead of being split per character or
* throwing.
*/ const filterFn_inNumberRange = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>typeof dataValue === "number" && testInRange(dataValue, filterValue),
    resolveFilterValue: (val)=>{
        const [min, max] = toRange(val, "inNumberRange");
        return normalizeRange(parseRangeNumber(min), parseRangeNumber(max));
    },
    autoRemove: autoRemoveRange
});
/**
* Keeps rows whose date value is inside an inclusive `[min, max]` date range.
*
* Row values and range endpoints may be `Date` objects, timestamps, or
* parseable date strings. Blank or invalid endpoints become open-ended and
* reversed endpoints are swapped. Rows without a valid date never match. A
* filter value that is not an array leaves the range fully open and warns in
* development, instead of being split per character or throwing.
*/ const filterFn_inDateRange = /* @__PURE__ */ buildFilterFn({
    filter: testInRange,
    resolveFilterValue: (val)=>{
        const [min, max] = toRange(val, "inDateRange");
        return normalizeRange(toDateTimestamp(min), toDateTimestamp(max));
    },
    resolveDataValue: toDateTimestamp,
    autoRemove: autoRemoveRange
});
/**
* Keeps rows whose scalar column value equals at least one filter value.
*/ const filterFn_arrHas = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>{
        for(let i = 0; i < filterValue.length; i++)if (dataValue === filterValue[i]) return true;
        return false;
    },
    autoRemove: autoRemoveArray
}, 2);
/**
* Keeps rows whose array or string column value includes at least one filter value.
*/ const filterFn_arrIncludes = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>{
        if (typeof dataValue !== "string" && !Array.isArray(dataValue)) return false;
        for(let i = 0; i < filterValue.length; i++)if (dataValue.includes(filterValue[i])) return true;
        return false;
    },
    autoRemove: autoRemoveArray
});
/**
* Keeps rows whose array column value includes every filter value.
*/ const filterFn_arrIncludesAll = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>{
        if (!Array.isArray(dataValue)) return false;
        for(let i = 0; i < filterValue.length; i++)if (!dataValue.includes(filterValue[i])) return false;
        return true;
    },
    autoRemove: autoRemoveArray
});
/**
* Keeps rows whose array column value includes at least one filter value.
*/ const filterFn_arrIncludesSome = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue)=>{
        if (!Array.isArray(dataValue)) return false;
        for(let i = 0; i < filterValue.length; i++)if (dataValue.includes(filterValue[i])) return true;
        return false;
    },
    autoRemove: autoRemoveArray
});
/**
* The built-in filter function registry.
*
* Registering this full object opts out of tree-shaking: every built-in
* filter function ends up in your bundle. Prefer importing the `filterFn_*`
* functions you actually use and registering just those in the `filterFns`
* slot, or passing them directly to the `filterFn` column option.
*
* @deprecated Import individual `filterFn_*` functions instead for a smaller
* bundle. This export still works and is not going away in v9, but built-in
* name resolution (including `filterFn: 'auto'`) only finds functions you
* register yourself.
*/ const filterFns = {
    arrIncludes: filterFn_arrIncludes,
    arrIncludesAll: filterFn_arrIncludesAll,
    arrHas: filterFn_arrHas,
    arrIncludesSome: filterFn_arrIncludesSome,
    between: filterFn_between,
    betweenInclusive: filterFn_betweenInclusive,
    empty: filterFn_empty,
    endsWith: filterFn_endsWith,
    equals: filterFn_equals,
    equalsString: filterFn_equalsString,
    equalsStringSensitive: filterFn_equalsStringSensitive,
    inDateRange: filterFn_inDateRange,
    inNumberRange: filterFn_inNumberRange,
    includesString: filterFn_includesString,
    includesStringSensitive: filterFn_includesStringSensitive,
    notEmpty: filterFn_notEmpty,
    startsWith: filterFn_startsWith,
    weakEquals: filterFn_weakEquals
};
function parseRangeNumber(val) {
    return typeof val !== "number" ? parseFloat(val) : val;
}
/**
* Reads a `[min, max]` filter value. `setFilterValue()` accepts anything at
* runtime, and destructuring a string would split it per character (`'30'`
* becomes `'3'` and `'0'`), while a number, boolean or `Date` would throw. A
* value that is not an array becomes an open range instead.
*/ function toRange(val, filterFnName) {
    if (Array.isArray(val)) return val;
    if ("TURBOPACK compile-time truthy", 1) console.warn(`filterFn '${filterFnName}' expects a [min, max] tuple, received:`, val);
    return [
        void 0,
        void 0
    ];
}
function normalizeRange(parsedMin, parsedMax) {
    const min = Number.isNaN(parsedMin) ? -1e400 : parsedMin;
    const max = Number.isNaN(parsedMax) ? 1e400 : parsedMax;
    return min > max ? [
        max,
        min
    ] : [
        min,
        max
    ];
}
function testValueEmpty(v) {
    return v == null || typeof v !== "number" && String(v).trim() === "";
}
function testInRange(dataValue, filterValue) {
    return dataValue >= filterValue[0] && dataValue <= filterValue[1];
}
function toDateTimestamp(value) {
    if (value instanceof Date) return value.getTime();
    if (typeof value === "number") return value;
    if (value == null || value === "") return NaN;
    return typeof value === "string" ? Date.parse(value) : new Date(value).getTime();
}
function compareValues(dataValue, filterValue, orEqual) {
    const numericDataValue = dataValue == null ? 0 : Number(dataValue);
    const numericFilterValue = Number(filterValue);
    if (!Number.isNaN(numericFilterValue) && !Number.isNaN(numericDataValue)) return numericDataValue > numericFilterValue || orEqual && numericDataValue === numericFilterValue && !testValueEmpty(dataValue);
    const stringDataValue = String(dataValue ?? "").toLowerCase().trim();
    const stringFilterValue = String(filterValue).toLowerCase().trim();
    return orEqual ? stringDataValue >= stringFilterValue : stringDataValue > stringFilterValue;
}
function compareGreaterThan(dataValue, filterValue) {
    return compareValues(dataValue, filterValue, false);
}
function compareGreaterThanOrEqualTo(dataValue, filterValue) {
    return dataValue === filterValue || compareValues(dataValue, filterValue, true);
}
function compareBetween(dataValue, filterValues, inclusive) {
    const min = filterValues[0];
    const hasMin = min !== "" && min !== void 0;
    if (hasMin) {
        if (!(inclusive ? compareGreaterThanOrEqualTo(dataValue, min) : compareGreaterThan(dataValue, min))) return false;
    }
    const max = filterValues[1];
    if (max === "" || max === void 0) return true;
    if (hasMin) {
        const numericMin = Number(min);
        const numericMax = Number(max);
        if (!Number.isNaN(numericMin) && !Number.isNaN(numericMax) && numericMin > numericMax) return true;
    }
    return inclusive ? !compareGreaterThan(dataValue, max) : !compareGreaterThanOrEqualTo(dataValue, max);
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/filterRowsUtils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "filterRows",
    ()=>filterRows,
    "filterRowsByFlags",
    ()=>filterRowsByFlags
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$constructRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/constructRow.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js [app-client] (ecmascript)");
;
;
;
// src/features/column-filtering/filterRowsUtils.ts
/**
* Filters a row model with the supplied row predicate.
*
* The helper supports both filtering from leaf rows upward and filtering parents before descendants, depending on table options.
* Skips cloning dropped rows when filtering from leaf rows.
*/ function filterRows(rows, filterRowImpl, table) {
    const flatRows = [];
    const rowsById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const maxDepth = table.options.maxLeafRowFilterDepth ?? 100;
    const fromLeafs = table.options.filterFromLeafRows;
    const indexSubtree = (subRows)=>{
        for(let i = 0; i < subRows.length; i++){
            const subRow = subRows[i];
            flatRows.push(subRow);
            rowsById[subRow.id] = subRow;
            if (subRow.subRows.length) indexSubtree(subRow.subRows);
        }
    };
    const visit = (list, depth = 0)=>{
        const kept = [];
        for(let i = 0; i < list.length; i++){
            const row = list[i];
            const descend = row.subRows.length > 0 && depth < maxDepth;
            if (!fromLeafs && !filterRowImpl(row)) continue;
            let children;
            if (fromLeafs) {
                if (descend) children = visit(row.subRows, depth + 1);
                if (!children?.length && !filterRowImpl(row)) continue;
            }
            let result = row;
            if (fromLeafs || descend) {
                result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$constructRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructRow"])(table, row.id, row.original, row.index, row.depth, void 0, row.parentId);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shareRowFilterResults"])(result, row);
            }
            if (fromLeafs) result.subRows = children ?? row.subRows;
            else {
                flatRows.push(result);
                rowsById[result.id] = result;
                if (descend) result.subRows = visit(row.subRows, depth + 1);
                else if (row.subRows.length) indexSubtree(row.subRows);
            }
            kept.push(result);
        }
        return kept;
    };
    const filtered = visit(rows);
    if (fromLeafs) indexSubtree(filtered);
    return {
        rows: filtered,
        flatRows,
        rowsById
    };
}
/**
* Filters a row model down to the rows that none of the given filters flagged
* `false`.
*/ function filterRowsByFlags(rows, filterIds, table) {
    return filterRows(rows, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$rowFilterResults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFilterFlagsPredicate"])(filterIds), table);
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assignRowFilterResults",
    ()=>assignRowFilterResults,
    "createFilterFlagsPredicate",
    ()=>createFilterFlagsPredicate,
    "findLivePass",
    ()=>findLivePass,
    "getFilterFlagsMask",
    ()=>getFilterFlagsMask,
    "getPassResults",
    ()=>getPassResults,
    "initRowFilterResults",
    ()=>initRowFilterResults,
    "setFilterPass",
    ()=>setFilterPass,
    "shareRowFilterResults",
    ()=>shareRowFilterResults
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/features/column-filtering/rowFilterResults.ts
const UNSET = 0;
let livePass;
function setFilterPass(pass) {
    if (pass) {
        pass.parent = livePass;
        livePass = pass;
    } else if (livePass) {
        const prev = livePass.parent;
        livePass.parent = void 0;
        livePass = prev;
    }
}
function findLivePass(row) {
    for(let p = livePass; p; p = p.parent)if (p.row === row) return p;
}
function markDirty(token) {
    if (token) token.dirty = true;
    for(let p = livePass; p; p = p.parent)p.token.dirty = true;
}
function getPassResults(pass, bits) {
    return pass.states[bits] ??= {
        bits,
        ids: pass.ids,
        token: pass.token
    };
}
function setMaps(row, flags, meta, state) {
    const maps = {
        flags,
        meta,
        state
    };
    const active = findLivePass(row);
    if (active) active.rowMaps = maps;
    return row._filterResults = maps;
}
function getMaps(row) {
    const active = findLivePass(row);
    const state = active ? active.rowMaps ?? active : row._filterResults;
    return state && state.bits === void 0 ? state : setMaps(row, 0, 0, state);
}
function readFlags(maps) {
    const flags = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const { state } = maps;
    if (state) {
        const { bits, ids } = state;
        for(let i = 0; bits >> i > 1; i++)flags[ids[i]] = (bits >> i & 1) === 1;
    }
    markDirty(state?.token);
    return flags;
}
function readMeta(maps) {
    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    if (maps.mId !== void 0) {
        m[maps.mId] = maps.mVal;
        maps.mId = maps.mVal = void 0;
    }
    return m;
}
function assignRowFilterResults(prototype) {
    Object.defineProperties(prototype, {
        _hasFilterAccessors: {
            value: true
        },
        columnFilters: {
            configurable: true,
            enumerable: true,
            get () {
                const maps = getMaps(this);
                return maps.flags === 0 ? maps.flags = readFlags(maps) : maps.flags;
            },
            set (flags) {
                const active = findLivePass(this);
                if (active) active.replaced ??= this.columnFilters;
                const maps = getMaps(this);
                markDirty(maps.state?.token);
                setMaps(this, flags, this.columnFiltersMeta, maps.state);
            }
        },
        columnFiltersMeta: {
            configurable: true,
            enumerable: true,
            get () {
                const maps = getMaps(this);
                return maps.meta === 0 ? maps.meta = readMeta(maps) : maps.meta;
            },
            set (meta) {
                setMaps(this, this.columnFilters, meta, getMaps(this).state);
            }
        }
    });
}
function initRowFilterResults(row) {
    row._filterResults = void 0;
}
function shareRowFilterResults(clone, source) {
    if (source._hasFilterAccessors) clone._filterResults = getMaps(source);
    else {
        clone.columnFilters = source.columnFilters;
        clone.columnFiltersMeta = source.columnFiltersMeta;
    }
}
function getFilterFlagsMask(ids, filterIds) {
    let mask = 0;
    for(let i = 0; i < filterIds.length; i++){
        const bit = ids.lastIndexOf(filterIds[i]);
        if (bit >= 0) mask |= 1 << bit;
    }
    return mask;
}
function checkFlagsMap(flags, filterIds) {
    if (!flags) return true;
    for(let i = 0; i < filterIds.length; i++)if (flags[filterIds[i]] === false) return false;
    return true;
}
function createFilterFlagsPredicate(filterIds) {
    let maskIds;
    let mask = 0;
    return (row)=>{
        let state = row._filterResults;
        if (state && state.bits === void 0) {
            if (state.flags !== 0) return checkFlagsMap(state.flags, filterIds);
            state = state.state;
        }
        if (!state) return checkFlagsMap(row.columnFilters, filterIds);
        if (state.ids !== maskIds) mask = getFilterFlagsMask(maskIds = state.ids, filterIds);
        return (state.bits & mask) === mask;
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-sizing/columnSizingFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "columnSizingFeature",
    ()=>columnSizingFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-sizing/columnSizingFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/column-sizing/columnSizingFeature.ts
/**
* Feature that adds column sizing state, defaults, and size measurement APIs.
*/ const columnSizingFeature = {
    getInitialState: (initialState)=>{
        return {
            columnSizing: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultColumnSizingState"])(),
            ...initialState
        };
    },
    getDefaultColumnDef: ()=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultColumnSizingColumnDef"])();
    },
    getDefaultTableOptions: (table)=>{
        return {
            onColumnSizingChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("columnSizing", table)
        };
    },
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnSizingFeature", prototype, table, {
            column_getSize: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getSize"])(column),
                memoDeps: (column)=>[
                        table.options.columns,
                        table.atoms.columnSizing?.get()?.[column.id]
                    ]
            },
            column_getStart: {
                fn: (column, position)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getStart"])(column, position)
            },
            column_getAfter: {
                fn: (column, position)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getAfter"])(column, position)
            },
            column_resetSize: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_resetSize"])(column)
            }
        });
    },
    assignHeaderPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnSizingFeature", prototype, table, {
            header_getSize: {
                fn: (header)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["header_getSize"])(header),
                memoDeps: (header)=>[
                        table.options.columns,
                        header.column.columns.length > 0 ? table.atoms.columnSizing?.get() : table.atoms.columnSizing?.get()?.[header.column.id]
                    ]
            },
            header_getStart: {
                fn: (header)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["header_getStart"])(header),
                memoDeps: ()=>[
                        table.options.columns,
                        table.atoms.columnSizing?.get(),
                        table.atoms.columnOrder?.get(),
                        table.atoms.columnPinning?.get(),
                        table.atoms.columnVisibility?.get(),
                        table.atoms.grouping?.get(),
                        table.options.groupedColumnMode
                    ]
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("columnSizingFeature", table, {
            table_getColumnOffsets: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getColumnOffsets"])(table),
                memoDeps: ()=>[
                        table.options.columns,
                        table.atoms.columnSizing?.get(),
                        table.atoms.columnOrder?.get(),
                        table.atoms.columnPinning?.get(),
                        table.atoms.columnVisibility?.get(),
                        table.atoms.grouping?.get(),
                        table.options.groupedColumnMode
                    ]
            },
            table_setColumnSizing: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setColumnSizing"])(table, updater)
            },
            table_resetColumnSizing: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetColumnSizing"])(table, defaultState)
            },
            table_getTotalSize: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getTotalSize"])(table),
                memoDeps: ()=>[
                        table.atoms.columnSizing?.get(),
                        table.getHeaderGroups()
                    ]
            },
            table_getStartTotalSize: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getStartTotalSize"])(table),
                memoDeps: ()=>[
                        table.atoms.columnSizing?.get(),
                        table.getHeaderGroups()
                    ]
            },
            table_getCenterTotalSize: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getCenterTotalSize"])(table),
                memoDeps: ()=>[
                        table.atoms.columnSizing?.get(),
                        table.getHeaderGroups()
                    ]
            },
            table_getEndTotalSize: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$sizing$2f$columnSizingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getEndTotalSize"])(table),
                memoDeps: ()=>[
                        table.atoms.columnSizing?.get(),
                        table.getHeaderGroups()
                    ]
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-sizing/columnSizingFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getAfter",
    ()=>column_getAfter,
    "column_getSize",
    ()=>column_getSize,
    "column_getStart",
    ()=>column_getStart,
    "column_resetSize",
    ()=>column_resetSize,
    "getDefaultColumnSizingColumnDef",
    ()=>getDefaultColumnSizingColumnDef,
    "getDefaultColumnSizingState",
    ()=>getDefaultColumnSizingState,
    "header_getSize",
    ()=>header_getSize,
    "header_getStart",
    ()=>header_getStart,
    "table_getCenterTotalSize",
    ()=>table_getCenterTotalSize,
    "table_getColumnOffsets",
    ()=>table_getColumnOffsets,
    "table_getEndTotalSize",
    ()=>table_getEndTotalSize,
    "table_getStartTotalSize",
    ()=>table_getStartTotalSize,
    "table_getTotalSize",
    ()=>table_getTotalSize,
    "table_resetColumnSizing",
    ()=>table_resetColumnSizing,
    "table_setColumnSizing",
    ()=>table_setColumnSizing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
;
// src/features/column-sizing/columnSizingFeature.utils.ts
/**
* Creates the default committed column sizing state.
*
* The feature default is an empty map, so columns fall back to their column def
* size or the built-in sizing defaults.
*
* @example
* ```ts
* const sizing = getDefaultColumnSizingState()
* ```
*/ function getDefaultColumnSizingState() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
}
/**
* Creates the built-in sizing defaults for column definitions.
*
* Columns default to `size: 150`, `minSize: 20`, and
* `maxSize: Number.MAX_SAFE_INTEGER` unless overridden by column definitions or
* table defaults.
*
* @example
* ```ts
* const defaults = getDefaultColumnSizingColumnDef()
* ```
*/ function getDefaultColumnSizingColumnDef() {
    return {
        size: 150,
        minSize: 20,
        maxSize: Number.MAX_SAFE_INTEGER
    };
}
/**
* Resolves a column's current pixel size.
*
* Committed `state.columnSizing[column.id]` wins over `columnDef.size`, then the
* built-in default size. The result is clamped between min and max size.
*
* @example
* ```ts
* const width = column_getSize(column)
* ```
*/ function column_getSize(column) {
    const defaultSizes = getDefaultColumnSizingColumnDef();
    const columnSizing = column.table.atoms.columnSizing?.get();
    const columnSize = columnSizing && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(columnSizing, column.id) ? columnSizing[column.id] : void 0;
    return Math.min(Math.max(column.columnDef.minSize ?? defaultSizes.minSize, columnSize ?? column.columnDef.size ?? defaultSizes.size), column.columnDef.maxSize ?? defaultSizes.maxSize);
}
function buildColumnOffsets(columns) {
    const starts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const afters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const sizes = new Array(columns.length);
    let start = 0;
    for(let i = 0; i < columns.length; i++){
        const column = columns[i];
        const size = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getSize", column_getSize);
        sizes[i] = size;
        starts[column.id] = start;
        start += size;
    }
    let after = 0;
    for(let i = columns.length - 1; i >= 0; i--){
        afters[columns[i].id] = after;
        after += sizes[i];
    }
    return {
        starts,
        afters
    };
}
/**
* Builds start and after offset maps for every visible leaf column, computed
* once per pinning region plus the full visible list.
*
* A single table-level memo of this result backs all `column.getStart()` and
* `column.getAfter()` calls with O(1) lookups.
*
* @example
* ```ts
* const offsets = table_getColumnOffsets(table)
* const startOffset = offsets.start.starts[column.id]
* ```
*/ function table_getColumnOffsets(table) {
    return {
        all: buildColumnOffsets((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table)),
        center: buildColumnOffsets((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "center")),
        start: buildColumnOffsets((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "start")),
        end: buildColumnOffsets((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "end"))
    };
}
function toOffsetsKey(position) {
    return position === "start" ? "start" : position === "end" ? "end" : position === "center" ? "center" : "all";
}
/**
* Computes the offset from the start edge of a pinning region to this column.
*
* The value is the sum of all previous visible leaf column sizes in the
* requested `'start'`, `'center'`, or `'end'` region.
*
* `start` and `end` are logical positions. In LTR languages/layouts, `start`
* usually corresponds to left and `end` to right. In RTL languages/layouts,
* `start` usually corresponds to right and `end` to left.
*
* @example
* ```ts
* const startOffset = column_getStart(column, 'start')
* ```
*/ function column_getStart(column, position) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column.table, "getColumnOffsets", table_getColumnOffsets)[toOffsetsKey(position)].starts[column.id] ?? 0;
}
/**
* Computes the offset from the end edge of a pinning region after this column.
*
* The value is the sum of all following visible leaf column sizes in the
* requested region.
*
* @example
* ```ts
* const endOffset = column_getAfter(column, 'end')
* ```
*/ function column_getAfter(column, position) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column.table, "getColumnOffsets", table_getColumnOffsets)[toOffsetsKey(position)].afters[column.id] ?? 0;
}
/**
* Removes this column's committed size override.
*
* After reset, the column resolves size from `columnDef.size` or built-in
* defaults again.
*
* @example
* ```ts
* column_resetSize(column)
* ```
*/ function column_resetSize(column) {
    table_setColumnSizing(column.table, (old)=>{
        const rest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
        const columnIds = Object.keys(old);
        for(let i = 0; i < columnIds.length; i++){
            const columnId = columnIds[i];
            if (columnId !== column.id) rest[columnId] = old[columnId];
        }
        return rest;
    });
}
function sumHeaderSize(header) {
    if (!header.subHeaders.length) return column_getSize(header.column);
    let sum = 0;
    for(let i = 0; i < header.subHeaders.length; i++)sum += sumHeaderSize(header.subHeaders[i]);
    return sum;
}
/**
* Computes a header's rendered size from its leaf headers.
*
* Group headers sum the sizes of all descendant leaf columns. Leaf headers use
* their column's current size.
*
* @example
* ```ts
* const width = header_getSize(header)
* ```
*/ function header_getSize(header) {
    return sumHeaderSize(header);
}
/**
* Computes a header's offset from the start of its header group.
*
* The offset is the previous sibling header's start plus size, or `0` for the
* first header in the group.
*
* @example
* ```ts
* const offset = header_getStart(header)
* ```
*/ function header_getStart(header) {
    if (header.index > 0) {
        const prevSiblingHeader = header.headerGroup?.headers[header.index - 1];
        if (prevSiblingHeader) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(prevSiblingHeader, "getStart", header_getStart) + (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(prevSiblingHeader, "getSize", header_getSize);
    }
    return 0;
}
/**
* Routes a committed column sizing updater through the table's sizing handler.
*
* The updater may be a next size map or a function of the previous map,
* matching the instance `table.setColumnSizing` behavior.
*
* @example
* ```ts
* table_setColumnSizing(table, (old) => ({ ...old, age: 96 }))
* ```
*/ function table_setColumnSizing(table, updater) {
    table.options.onColumnSizingChange?.(updater);
}
/**
* Resets `columnSizing` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.columnSizing` when it
* exists. Passing `true` ignores initial state and resets to `{}`.
*
* @example
* ```ts
* table_resetColumnSizing(table)
* table_resetColumnSizing(table, true)
* ```
*/ function table_resetColumnSizing(table, defaultState) {
    table_setColumnSizing(table, defaultState ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])() : Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])(), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.columnSizing ?? {})));
}
function sumColumnSizes(columns) {
    let sum = 0;
    for(let i = 0; i < columns.length; i++)sum += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(columns[i], "getSize", column_getSize);
    return sum;
}
/**
* Sums the rendered size of the full table header row.
*
* This includes start, center, and end columns in the main header group.
*
* @example
* ```ts
* const width = table_getTotalSize(table)
* ```
*/ function table_getTotalSize(table) {
    return table.getHeaderGroups()[0]?.headers.reduce((sum, header)=>{
        return sum + header_getSize(header);
    }, 0) ?? 0;
}
/**
* Sums the sizes of the visible leaf columns pinned to the logical start
* region.
*
* An empty start pinning region returns `0`.
*
* @example
* ```ts
* const width = table_getStartTotalSize(table)
* ```
*/ function table_getStartTotalSize(table) {
    return sumColumnSizes((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "start"));
}
/**
* Sums the sizes of the visible leaf columns that are not pinned.
*
* An empty center region returns `0`.
*
* @example
* ```ts
* const width = table_getCenterTotalSize(table)
* ```
*/ function table_getCenterTotalSize(table) {
    return sumColumnSizes((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "center"));
}
/**
* Sums the sizes of the visible leaf columns pinned to the logical end region.
*
* An empty end pinning region returns `0`.
*
* @example
* ```ts
* const width = table_getEndTotalSize(table)
* ```
*/ function table_getEndTotalSize(table) {
    return sumColumnSizes((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPinnedVisibleLeafColumns"])(table, "end"));
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-visibility/columnVisibilityFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "columnVisibilityFeature",
    ()=>columnVisibilityFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-visibility/columnVisibilityFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/column-visibility/columnVisibilityFeature.ts
/**
* Feature that adds column visibility state and APIs for hiding and showing columns.
*/ const columnVisibilityFeature = {
    getInitialState: (initialState)=>{
        return {
            columnVisibility: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultColumnVisibilityState"])(),
            ...initialState
        };
    },
    getDefaultTableOptions: (table)=>{
        return {
            onColumnVisibilityChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("columnVisibility", table)
        };
    },
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnVisibilityFeature", prototype, table, {
            column_getIsVisible: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getIsVisible"])(column),
                memoDeps: (column)=>[
                        table.options.columns,
                        table.atoms.columnVisibility?.get(),
                        column.columns
                    ]
            },
            column_getCanHide: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanHide"])(column)
            },
            column_getToggleVisibilityHandler: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getToggleVisibilityHandler"])(column)
            },
            column_toggleVisibility: {
                fn: (column, visible)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_toggleVisibility"])(column, visible)
            }
        });
    },
    assignRowPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("columnVisibilityFeature", prototype, table, {
            row_getVisibleCells: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getVisibleCells"])(row),
                memoDeps: (row)=>[
                        row.getAllCells(),
                        table.atoms.columnPinning?.get(),
                        table.atoms.columnVisibility?.get()
                    ]
            },
            row_getVisibleCellsByColumnId: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getVisibleCellsByColumnId"])(row),
                memoDeps: (row)=>[
                        row.getAllCells(),
                        table.atoms.columnVisibility?.get()
                    ]
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("columnVisibilityFeature", table, {
            table_getVisibleFlatColumns: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getVisibleFlatColumns"])(table),
                memoDeps: ()=>[
                        table.atoms.columnVisibility?.get(),
                        table.atoms.columnOrder?.get(),
                        table.atoms.grouping?.get(),
                        table.options.columns,
                        table.options.groupedColumnMode
                    ]
            },
            table_getVisibleLeafColumns: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getVisibleLeafColumns"])(table),
                memoDeps: ()=>[
                        table.atoms.columnVisibility?.get(),
                        table.atoms.columnOrder?.get(),
                        table.atoms.grouping?.get(),
                        table.options.columns,
                        table.options.groupedColumnMode
                    ]
            },
            table_setColumnVisibility: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setColumnVisibility"])(table, updater)
            },
            table_resetColumnVisibility: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetColumnVisibility"])(table, defaultState)
            },
            table_toggleAllColumnsVisible: {
                fn: (value)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_toggleAllColumnsVisible"])(table, value)
            },
            table_getIsAllColumnsVisible: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsAllColumnsVisible"])(table)
            },
            table_getIsSomeColumnsVisible: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsSomeColumnsVisible"])(table)
            },
            table_getToggleAllColumnsVisibilityHandler: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$visibility$2f$columnVisibilityFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getToggleAllColumnsVisibilityHandler"])(table)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-visibility/columnVisibilityFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getCanHide",
    ()=>column_getCanHide,
    "column_getIsVisible",
    ()=>column_getIsVisible,
    "column_getToggleVisibilityHandler",
    ()=>column_getToggleVisibilityHandler,
    "column_toggleVisibility",
    ()=>column_toggleVisibility,
    "getDefaultColumnVisibilityState",
    ()=>getDefaultColumnVisibilityState,
    "row_getVisibleCells",
    ()=>row_getVisibleCells,
    "row_getVisibleCellsByColumnId",
    ()=>row_getVisibleCellsByColumnId,
    "table_getIsAllColumnsVisible",
    ()=>table_getIsAllColumnsVisible,
    "table_getIsSomeColumnsVisible",
    ()=>table_getIsSomeColumnsVisible,
    "table_getToggleAllColumnsVisibilityHandler",
    ()=>table_getToggleAllColumnsVisibilityHandler,
    "table_getVisibleFlatColumns",
    ()=>table_getVisibleFlatColumns,
    "table_getVisibleLeafColumns",
    ()=>table_getVisibleLeafColumns,
    "table_resetColumnVisibility",
    ()=>table_resetColumnVisibility,
    "table_setColumnVisibility",
    ()=>table_setColumnVisibility,
    "table_toggleAllColumnsVisible",
    ()=>table_toggleAllColumnsVisible
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
;
// src/features/column-visibility/columnVisibilityFeature.utils.ts
/**
* Creates the default column visibility state.
*
* The feature default is an empty object, where missing column ids are treated
* as visible. Reset APIs use this value when `defaultState` is `true`.
*
* @example
* ```ts
* const visibility = getDefaultColumnVisibilityState()
* ```
*/ function getDefaultColumnVisibilityState() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
}
/**
* Updates this column's visibility when hiding is allowed.
*
* Passing `visible` stores that value. Omitting it flips the column's current
* visibility state. Group columns update their hideable leaf columns because
* visibility state is keyed by leaf column ids. Columns that cannot hide stay
* unchanged.
*
* @example
* ```ts
* column_toggleVisibility(column)
* ```
*/ function column_toggleVisibility(column, visible) {
    if (column_getCanHide(column)) table_setColumnVisibility(column.table, (old)=>{
        const next = Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])(), old);
        const nextVisible = visible ?? !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getIsVisible", column_getIsVisible);
        const leafColumns = column.getLeafColumns();
        for(let i = 0; i < leafColumns.length; i++){
            const leafColumn = leafColumns[i];
            if (column_getCanHide(leafColumn)) next[leafColumn.id] = nextVisible;
        }
        return next;
    });
}
/**
* Checks whether this column is visible.
*
* Leaf columns read `state.columnVisibility[column.id]`, where missing entries
* default to visible. Parent columns are visible when at least one child column
* is visible.
*
* @example
* ```ts
* const visible = column_getIsVisible(column)
* ```
*/ function column_getIsVisible(column) {
    const columnVisibility = column.table.atoms.columnVisibility?.get();
    if (!columnVisibility) return true;
    const childColumns = column.columns;
    if (childColumns.length) return childColumns.some((childColumn)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(childColumn, "getIsVisible", column_getIsVisible));
    return ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(columnVisibility, column.id) ? columnVisibility[column.id] : void 0) ?? true;
}
/**
* Checks whether this column is allowed to be hidden.
*
* Both `columnDef.enableHiding` and table `enableHiding` default to `true`.
*
* @example
* ```ts
* const canHide = column_getCanHide(column)
* ```
*/ function column_getCanHide(column) {
    return (column.columnDef.enableHiding ?? true) && (column.table.options.enableHiding ?? true);
}
/**
* Creates a checkbox-style handler that writes this column's visibility.
*
* The handler reads `event.target.checked`, so it is intended for visibility
* controls whose checked state means "visible".
*
* @example
* ```ts
* const onChange = column_getToggleVisibilityHandler(column)
* ```
*/ function column_getToggleVisibilityHandler(column) {
    return (e)=>{
        column_toggleVisibility(column, e.target.checked);
    };
}
/**
* Collects the cells from this row whose columns are visible.
*
* When column pinning is active, the result is ordered as start-pinned cells,
* center cells, then end-pinned cells.
*
* @example
* ```ts
* const visibleCells = row_getVisibleCells(row)
* ```
*/ function row_getVisibleCells(row) {
    const allCells = row.getAllCells();
    const visibleCells = [];
    for(let i = 0; i < allCells.length; i++){
        const cell = allCells[i];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(cell.column, "getIsVisible", column_getIsVisible)) visibleCells.push(cell);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderByColumnPinning"])(row.table, visibleCells, (cell)=>cell.column.id, ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(row, "getVisibleCellsByColumnId", row_getVisibleCellsByColumnId));
}
/**
* Builds a lookup map of this row's visible cells keyed by column id.
*
* Hidden columns are omitted from the map.
*
* @example
* ```ts
* const visibleCellsById = row_getVisibleCellsByColumnId(row)
* ```
*/ function row_getVisibleCellsByColumnId(row) {
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const allCells = row.getAllCells();
    for(let i = 0; i < allCells.length; i++){
        const cell = allCells[i];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(cell.column, "getIsVisible", column_getIsVisible)) result[cell.column.id] = cell;
    }
    return result;
}
/**
* Filters the flat column list down to visible columns.
*
* Parent/group columns are included when `column_getIsVisible` considers them
* visible.
*
* @example
* ```ts
* const columns = table_getVisibleFlatColumns(table)
* ```
*/ function table_getVisibleFlatColumns(table) {
    return table.getAllFlatColumns().filter((column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getIsVisible", column_getIsVisible));
}
/**
* Filters leaf columns down to those currently visible.
*
* This is the column list most row rendering code uses before pinning-specific
* partitioning.
*
* @example
* ```ts
* const columns = table_getVisibleLeafColumns(table)
* ```
*/ function table_getVisibleLeafColumns(table) {
    return table.getAllLeafColumns().filter((column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getIsVisible", column_getIsVisible));
}
/**
* Routes a column visibility updater through the table's visibility change handler.
*
* The updater may be a next visibility map or a function of the previous map,
* matching the instance `table.setColumnVisibility` behavior.
*
* @example
* ```ts
* table_setColumnVisibility(table, (old) => ({ ...old, age: false }))
* ```
*/ function table_setColumnVisibility(table, updater) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStateSlice"])(table, "columnVisibility", updater);
}
/**
* Resets `columnVisibility` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.columnVisibility` when
* it exists. Passing `true` ignores initial state and resets to `{}`.
*
* @example
* ```ts
* table_resetColumnVisibility(table)
* table_resetColumnVisibility(table, true)
* ```
*/ function table_resetColumnVisibility(table, defaultState) {
    table_setColumnVisibility(table, defaultState ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])() : Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])(), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.columnVisibility ?? {})));
}
/**
* Shows or hides every hideable leaf column.
*
* Columns that cannot hide stay visible when toggling all columns off.
*
* @example
* ```ts
* table_toggleAllColumnsVisible(table)
* ```
*/ function table_toggleAllColumnsVisible(table, value) {
    value = value ?? !table_getIsAllColumnsVisible(table);
    const visibility = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const leafColumns = table.getAllLeafColumns();
    for(let i = 0; i < leafColumns.length; i++){
        const column = leafColumns[i];
        visibility[column.id] = !value ? !column_getCanHide(column) : value;
    }
    table_setColumnVisibility(table, visibility);
}
/**
* Checks whether every leaf column is currently visible.
*
* Non-hideable columns are naturally visible because missing visibility entries
* default to `true`.
*
* @example
* ```ts
* const allVisible = table_getIsAllColumnsVisible(table)
* ```
*/ function table_getIsAllColumnsVisible(table) {
    return !table.getAllLeafColumns().some((column)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getIsVisible", column_getIsVisible));
}
/**
* Checks whether at least one leaf column is currently visible.
*
* This is useful for tri-state "show all columns" controls.
*
* @example
* ```ts
* const someVisible = table_getIsSomeColumnsVisible(table)
* ```
*/ function table_getIsSomeColumnsVisible(table) {
    return table.getAllLeafColumns().some((column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(column, "getIsVisible", column_getIsVisible));
}
/**
* Creates a checkbox-style handler that shows or hides all columns.
*
* The handler reads `event.target.checked`, so it is intended for controls whose
* checked state means "all columns visible".
*
* @example
* ```ts
* const onChange = table_getToggleAllColumnsVisibilityHandler(table)
* ```
*/ function table_getToggleAllColumnsVisibilityHandler(table) {
    return (e)=>{
        table_toggleAllColumnsVisible(table, e.target.checked);
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "globalFilteringFeature",
    ()=>globalFilteringFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/global-filtering/globalFilteringFeature.ts
/**
* Feature that adds global filtering state, defaults, and global filter APIs.
*/ const globalFilteringFeature = {
    getInitialState: (initialState)=>{
        return {
            globalFilter: void 0,
            ...initialState
        };
    },
    getDefaultTableOptions: (table)=>{
        return {
            onGlobalFilterChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("globalFilter", table),
            globalFilterFn: "auto",
            getColumnCanGlobalFilter: (column)=>{
                if ("enableGlobalFilter" in column.columnDef && column.columnDef.enableGlobalFilter === true) return true;
                const value = table.getCoreRowModel().flatRows.find((row)=>row.getAllCellsByColumnId()[column.id]?.getValue() != null)?.getAllCellsByColumnId()[column.id]?.getValue();
                return typeof value === "string" || typeof value === "number";
            }
        };
    },
    assignColumnPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("globalFilteringFeature", prototype, table, {
            column_getCanGlobalFilter: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanGlobalFilter"])(column)
            }
        });
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("globalFilteringFeature", table, {
            table_getGlobalAutoFilterFn: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalAutoFilterFn"])()
            },
            table_getGlobalFilterFn: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGlobalFilterFn"])(table)
            },
            table_setGlobalFilter: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setGlobalFilter"])(table, updater)
            },
            table_resetGlobalFilter: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$global$2d$filtering$2f$globalFilteringFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetGlobalFilter"])(table, defaultState)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_getCanGlobalFilter",
    ()=>column_getCanGlobalFilter,
    "table_getGlobalAutoFilterFn",
    ()=>table_getGlobalAutoFilterFn,
    "table_getGlobalFilterFn",
    ()=>table_getGlobalFilterFn,
    "table_resetGlobalFilter",
    ()=>table_resetGlobalFilter,
    "table_setGlobalFilter",
    ()=>table_setGlobalFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/column-filtering/filterFns.js [app-client] (ecmascript)");
;
;
// src/features/global-filtering/globalFilteringFeature.utils.ts
/**
* Checks whether this accessor column participates in global filtering.
*
* The column must have an accessor and pass column-level, table-level, and
* optional `getColumnCanGlobalFilter` checks.
*
* @example
* ```ts
* const canGlobalFilter = column_getCanGlobalFilter(column)
* ```
*/ function column_getCanGlobalFilter(column) {
    return (column.columnDef.enableGlobalFilter ?? true) && (column.table.options.enableGlobalFilter ?? true) && (column.table.options.enableFilters ?? true) && (column.table.options.getColumnCanGlobalFilter?.(column) ?? true) && !!column.accessorFn;
}
/**
* Provides the built-in automatic global filter function.
*
* Global filtering defaults to `includesString`, which gives search-box style
* matching across globally filterable columns.
*
* @example
* ```ts
* const filterFn = table_getGlobalAutoFilterFn()
* ```
*/ function table_getGlobalAutoFilterFn() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$column$2d$filtering$2f$filterFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["filterFn_includesString"];
}
/**
* Resolves the filter function used for global filtering.
*
* Function-valued `options.globalFilterFn` is returned directly, `'auto'`
* delegates to `table_getGlobalAutoFilterFn`, and string values are looked up in
* the table's filter function registry.
*
* @example
* ```ts
* const filterFn = table_getGlobalFilterFn(table)
* ```
*/ function table_getGlobalFilterFn(table) {
    const { globalFilterFn } = table.options;
    const filterFns = table._rowModelFns.filterFns;
    const filterFn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFunction"])(globalFilterFn) ? globalFilterFn : globalFilterFn === "auto" ? table_getGlobalAutoFilterFn() : filterFns?.[globalFilterFn];
    if (("TURBOPACK compile-time value", "development") === "development" && !filterFn && globalFilterFn != null) console.warn(`globalFilterFn '${String(globalFilterFn)}' is not registered`);
    return filterFn;
}
/**
* Routes a global filter updater through the table's global filter handler.
*
* The updater may be a next value or a function of the previous value, matching
* the instance `table.setGlobalFilter` behavior.
*
* @example
* ```ts
* table_setGlobalFilter(table, 'search text')
* ```
*/ function table_setGlobalFilter(table, updater) {
    table.options.onGlobalFilterChange?.(updater);
}
/**
* Resets `globalFilter` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.globalFilter`. Passing
* `true` ignores initial state and resets to `undefined`.
*
* @example
* ```ts
* table_resetGlobalFilter(table)
* table_resetGlobalFilter(table, true)
* ```
*/ function table_resetGlobalFilter(table, defaultState) {
    table_setGlobalFilter(table, defaultState ? void 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.globalFilter));
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-pagination/createPaginatedRowModel.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createPaginatedRowModel",
    ()=>createPaginatedRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.utils.js [app-client] (ecmascript)");
;
;
;
// src/features/row-pagination/createPaginatedRowModel.ts
/**
* Creates a memoized paginated row model factory.
*
* The factory reads the relevant table state atoms and options, then returns a row model function used by the table row-model pipeline.
*/ function createPaginatedRowModel() {
    return (_table)=>{
        const table = _table;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "rowPaginationFeature",
            table,
            fnName: "table.getPaginatedRowModel",
            memoDeps: ()=>[
                    table.getPrePaginatedRowModel(),
                    table.atoms.pagination?.get(),
                    !table.options.paginateExpandedRows ? table.atoms.expanded?.get() : void 0
                ],
            fn: ()=>_createPaginatedRowModel(table)
        });
    };
}
function _createPaginatedRowModel(table) {
    const prePaginatedRowModel = table.getPrePaginatedRowModel();
    const pagination = table.atoms.pagination?.get();
    if (!prePaginatedRowModel.rows.length) return prePaginatedRowModel;
    const { pageSize, pageIndex } = pagination ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultPaginationState"])();
    const { rows, flatRows, rowsById } = prePaginatedRowModel;
    let paginatedRows = rows;
    if (pageSize !== 1e400 || pageIndex !== 0) {
        const pageStart = pageSize * pageIndex;
        const pageEnd = pageStart + pageSize;
        paginatedRows = rows.slice(pageStart, pageEnd);
    }
    const paginatedRowModel = {
        rows: paginatedRows,
        flatRows,
        rowsById
    };
    const pageRowModel = table.options.paginateExpandedRows ? paginatedRowModel : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expandRowModel"])(table, paginatedRowModel);
    const pageRows = pageRowModel.rows;
    if (pageRows.every((row)=>!row.subRows.length && rowsById[row.id] === row) && (pageRows.every((row, i)=>!i || row.index > pageRows[i - 1].index) || new Set(pageRows).size === pageRows.length)) {
        pageRowModel.flatRows = pageRows.slice();
        return pageRowModel;
    }
    pageRowModel.flatRows = [];
    const seenFlatRows = /* @__PURE__ */ new Set();
    const handleRow = (row)=>{
        if (seenFlatRows.has(row.id)) return;
        seenFlatRows.add(row.id);
        pageRowModel.flatRows.push(row);
        if (row.subRows.length) row.subRows.forEach(handleRow);
    };
    pageRows.forEach(handleRow);
    return pageRowModel;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "rowPaginationFeature",
    ()=>rowPaginationFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/row-pagination/rowPaginationFeature.ts
/**
* Feature that adds pagination state and table APIs for page navigation.
*/ const rowPaginationFeature = {
    getInitialState: (initialState)=>{
        return {
            ...initialState,
            pagination: {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultPaginationState"])(),
                ...initialState.pagination
            }
        };
    },
    getDefaultTableOptions: (table)=>{
        return {
            onPaginationChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("pagination", table)
        };
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("rowPaginationFeature", table, {
            table_autoResetPageIndex: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_autoResetPageIndex"])(table)
            },
            table_setPagination: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setPagination"])(table, updater)
            },
            table_resetPagination: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetPagination"])(table, defaultState)
            },
            table_setPageIndex: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setPageIndex"])(table, updater)
            },
            table_resetPageIndex: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetPageIndex"])(table, defaultState)
            },
            table_setPageSize: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setPageSize"])(table, updater)
            },
            table_getPageCount: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPageCount"])(table)
            },
            table_resetPageSize: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetPageSize"])(table, defaultState)
            },
            table_getPageOptions: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPageOptions"])(table)
            },
            table_getCanPreviousPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getCanPreviousPage"])(table)
            },
            table_getCanNextPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getCanNextPage"])(table)
            },
            table_getCanLastPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getCanLastPage"])(table)
            },
            table_previousPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_previousPage"])(table)
            },
            table_nextPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_nextPage"])(table)
            },
            table_firstPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_firstPage"])(table)
            },
            table_lastPage: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_lastPage"])(table)
            },
            table_getRowCount: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$pagination$2f$rowPaginationFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getRowCount"])(table)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDefaultPaginationState",
    ()=>getDefaultPaginationState,
    "table_autoResetPageIndex",
    ()=>table_autoResetPageIndex,
    "table_firstPage",
    ()=>table_firstPage,
    "table_getCanLastPage",
    ()=>table_getCanLastPage,
    "table_getCanNextPage",
    ()=>table_getCanNextPage,
    "table_getCanPreviousPage",
    ()=>table_getCanPreviousPage,
    "table_getPageCount",
    ()=>table_getPageCount,
    "table_getPageOptions",
    ()=>table_getPageOptions,
    "table_getRowCount",
    ()=>table_getRowCount,
    "table_lastPage",
    ()=>table_lastPage,
    "table_nextPage",
    ()=>table_nextPage,
    "table_previousPage",
    ()=>table_previousPage,
    "table_resetPageIndex",
    ()=>table_resetPageIndex,
    "table_resetPageSize",
    ()=>table_resetPageSize,
    "table_resetPagination",
    ()=>table_resetPagination,
    "table_setPageIndex",
    ()=>table_setPageIndex,
    "table_setPageSize",
    ()=>table_setPageSize,
    "table_setPagination",
    ()=>table_setPagination
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
// src/features/row-pagination/rowPaginationFeature.utils.ts
const defaultPageIndex = 0;
const defaultPageSize = 10;
/**
* Creates the default pagination state used by the pagination feature.
*
* The feature default starts at the first page with a page size of 10. Reset
* APIs use this value when `defaultState` is `true`.
*
* @example
* ```ts
* const pagination = getDefaultPaginationState()
* ```
*/ function getDefaultPaginationState() {
    return {
        pageIndex: defaultPageIndex,
        pageSize: defaultPageSize
    };
}
/**
* Resets the page index when a page-altering change should return to page 0.
*
* The reset runs when `autoResetAll`, `autoResetPageIndex`, or the default
* client-side pagination behavior allows it. Manual pagination opts out unless
* the reset options explicitly opt back in.
*
* @example
* ```ts
* table_autoResetPageIndex(table)
* ```
*/ function table_autoResetPageIndex(table) {
    if (table.options.autoResetAll ?? table.options.autoResetPageIndex ?? !table.options.manualPagination) {
        if ((table.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex) === defaultPageIndex) return;
        table_resetPageIndex(table, true);
    }
}
/**
* Routes a pagination updater through the table's pagination change handler.
*
* The updater may be a next state object or a function of the previous
* `PaginationState`; controlled state and external atoms observe the same
* updater path as the instance API.
*
* @example
* ```ts
* table_setPagination(table, (old) => old)
* ```
*/ function table_setPagination(table, updater) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStateSlice"])(table, "pagination", updater);
}
/**
* Resets `pagination` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.pagination` when it
* exists. Passing `true` ignores initial state and resets to
* `{ pageIndex: 0, pageSize: 10 }`.
*
* @example
* ```ts
* table_resetPagination(table)
* table_resetPagination(table, true)
* ```
*/ function table_resetPagination(table, defaultState) {
    table_setPagination(table, defaultState ? getDefaultPaginationState() : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.pagination ?? getDefaultPaginationState()));
}
/**
* Updates `pagination.pageIndex` and clamps it to the known page range.
*
* Unknown page counts (`undefined` or `-1`) allow any non-negative page index.
* Known page counts clamp the index between `0` and `pageCount - 1`.
*
* @example
* ```ts
* table_setPageIndex(table, (old) => old)
* ```
*/ function table_setPageIndex(table, updater) {
    table_setPagination(table, (old)=>{
        let pageIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(updater, old.pageIndex);
        const maxPageIndex = typeof table.options.pageCount === "undefined" || table.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : table.options.pageCount - 1;
        pageIndex = Math.max(0, Math.min(pageIndex, maxPageIndex));
        return {
            ...old,
            pageIndex
        };
    });
}
/**
* Resets only `pagination.pageIndex`.
*
* With no argument, the reset uses `table.initialState.pagination?.pageIndex`
* or `0`. Passing `true` always resets the page index to `0`.
*
* @example
* ```ts
* table_resetPageIndex(table)
* table_resetPageIndex(table, true)
* ```
*/ function table_resetPageIndex(table, defaultState) {
    table_setPageIndex(table, defaultState ? defaultPageIndex : table.initialState.pagination?.pageIndex ?? defaultPageIndex);
}
/**
* Resets only `pagination.pageSize`.
*
* With no argument, the reset uses `table.initialState.pagination?.pageSize`
* or `10`. Passing `true` always resets the page size to `10`.
*
* @example
* ```ts
* table_resetPageSize(table)
* table_resetPageSize(table, true)
* ```
*/ function table_resetPageSize(table, defaultState) {
    table_setPageSize(table, defaultState ? defaultPageSize : table.initialState.pagination?.pageSize ?? defaultPageSize);
}
/**
* Updates `pagination.pageSize` while preserving the current top row.
*
* The new size is clamped to at least `1`, and `pageIndex` is recalculated so
* the row that was previously at the top of the page remains in view.
*
* @example
* ```ts
* table_setPageSize(table, (old) => old)
* ```
*/ function table_setPageSize(table, updater) {
    table_setPagination(table, (old)=>{
        const pageSize = Math.max(1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(updater, old.pageSize));
        const topRowIndex = old.pageSize === 1e400 ? 0 : old.pageSize * old.pageIndex;
        const pageIndex = pageSize === 1e400 ? 0 : Math.floor(topRowIndex / pageSize);
        return {
            ...old,
            pageIndex,
            pageSize
        };
    });
}
/**
* Builds the zero-based page indexes available for the current page count.
*
* Unknown or empty page counts return an empty array; otherwise the result is
* `[0, 1, ...pageCount - 1]`.
*
* @example
* ```ts
* const pageIndexes = table_getPageOptions(table)
* ```
*/ function table_getPageOptions(table) {
    const pageCount = table_getPageCount(table);
    let pageOptions = [];
    if (pageCount && pageCount > 0) pageOptions = [
        ...new Array(pageCount)
    ].fill(null).map((_, i)=>i);
    return pageOptions;
}
/**
* Checks whether the current page index can move backward.
*
* The first page is page index `0`, so only positive page indexes can navigate
* to a previous page.
*
* @example
* ```ts
* const canGoBack = table_getCanPreviousPage(table)
* ```
*/ function table_getCanPreviousPage(table) {
    return (table.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
}
/**
* Checks whether the current page index can move forward.
*
* A `pageCount` of `-1` means the caller does not know the total page count, so
* this returns `true`. A page count of `0` returns `false`.
*
* @example
* ```ts
* const canGoForward = table_getCanNextPage(table)
* ```
*/ function table_getCanNextPage(table) {
    const pageIndex = table.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex;
    const pageCount = table_getPageCount(table);
    if (pageCount === -1) return true;
    if (pageCount === 0) return false;
    return pageIndex < pageCount - 1;
}
/**
* Checks whether a known, finite last page exists after the current page.
*
* Unknown (`-1`), empty, and non-finite page counts do not have a navigable
* last page.
*
* @example
* ```ts
* const canGoToLastPage = table_getCanLastPage(table)
* ```
*/ function table_getCanLastPage(table) {
    const pageIndex = table.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex;
    const pageCount = table_getPageCount(table);
    return Number.isFinite(pageCount) && pageCount > 0 && pageIndex < pageCount - 1;
}
/**
* Moves the table to the previous page.
*
* This delegates to `table_setPageIndex` so pagination state ownership and
* updater semantics remain consistent.
*
* @example
* ```ts
* table_previousPage(table)
* ```
*/ function table_previousPage(table) {
    return table_setPageIndex(table, (old)=>old - 1);
}
/**
* Moves the table to the next page.
*
* This delegates to `table_setPageIndex` so pagination state ownership and
* updater semantics remain consistent.
*
* @example
* ```ts
* table_nextPage(table)
* ```
*/ function table_nextPage(table) {
    return table_setPageIndex(table, (old)=>{
        return old + 1;
    });
}
/**
* Moves the table to the first page.
*
* This is a convenience wrapper around `table_setPageIndex(table, 0)`.
*
* @example
* ```ts
* table_firstPage(table)
* ```
*/ function table_firstPage(table) {
    return table_setPageIndex(table, 0);
}
/**
* Moves the table to the last known page.
*
* Unknown, empty, and non-finite page counts do not have a navigable last
* page, so this does nothing for those states.
*
* @example
* ```ts
* table_lastPage(table)
* ```
*/ function table_lastPage(table) {
    const pageCount = table_getPageCount(table);
    if (!Number.isFinite(pageCount) || pageCount <= 0) return;
    return table_setPageIndex(table, pageCount - 1);
}
/**
* Resolves the number of pages for the current pagination state.
*
* `options.pageCount` wins for manual pagination. Otherwise the value is
* calculated from `table_getRowCount(table)` and the current `pageSize`.
*
* @example
* ```ts
* const pages = table_getPageCount(table)
* ```
*/ function table_getPageCount(table) {
    const configuredPageCount = table.options.pageCount;
    if (configuredPageCount != null) return configuredPageCount;
    const rowCount = table_getRowCount(table);
    const pageSize = table.atoms.pagination?.get()?.pageSize ?? defaultPageSize;
    if (pageSize === 1e400 && Number.isFinite(rowCount) && rowCount > 0) return 1;
    return Math.ceil(rowCount / pageSize);
}
/**
* Resolves the total row count used for pagination math.
*
* `options.rowCount` wins for manual pagination. Otherwise the count comes
* from the pre-paginated row model so filtering, grouping, sorting, and
* expansion are reflected before the page slice is applied.
*
* @example
* ```ts
* const rows = table_getRowCount(table)
* ```
*/ function table_getRowCount(table) {
    return table.options.rowCount ?? table.getPrePaginatedRowModel().rows.length;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-selection/rowSelectionFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "rowSelectionFeature",
    ()=>rowSelectionFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-selection/rowSelectionFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/row-selection/rowSelectionFeature.ts
/**
* Feature that adds row selection state and APIs for row and page selection.
*/ const rowSelectionFeature = {
    initTableInstanceData: (table)=>{
        table._lastSelectedRowId = null;
    },
    resetTableInstanceData: (table)=>{
        table._lastSelectedRowId = null;
    },
    getInitialState: (initialState)=>{
        return {
            rowSelection: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultRowSelectionState"])(),
            ...initialState
        };
    },
    getDefaultTableOptions: (table)=>{
        return {
            onRowSelectionChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("rowSelection", table),
            enableRowSelection: true,
            enableMultiRowSelection: true,
            enableRowRangeSelection: true,
            enableSubRowSelection: true,
            isRowRangeSelectionEvent: (event)=>{
                const rangeEvent = event;
                return Boolean(rangeEvent.shiftKey || rangeEvent.nativeEvent?.shiftKey);
            }
        };
    },
    assignRowPrototype: (prototype, table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("rowSelectionFeature", prototype, table, {
            row_toggleSelected: {
                fn: (row, value, opts)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_toggleSelected"])(row, value, opts)
            },
            row_getIsSelected: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getIsSelected"])(row)
            },
            row_getIsSomeSelected: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getIsSomeSelected"])(row),
                memoDeps: (row)=>[
                        row.subRows,
                        row.table.atoms.rowSelection?.get(),
                        row.table.options.enableRowSelection
                    ]
            },
            row_getIsAllSubRowsSelected: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getIsAllSubRowsSelected"])(row),
                memoDeps: (row)=>[
                        row.subRows,
                        row.table.atoms.rowSelection?.get(),
                        row.table.options.enableRowSelection
                    ]
            },
            row_getCanSelect: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getCanSelect"])(row)
            },
            row_getCanSelectSubRows: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getCanSelectSubRows"])(row)
            },
            row_getCanMultiSelect: {
                fn: (row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getCanMultiSelect"])(row)
            },
            row_getToggleSelectedHandler: {
                fn: (row, opts)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["row_getToggleSelectedHandler"])(row, opts)
            }
        });
        const { getIsSomeSelected } = prototype;
        prototype.getIsSomeSelected = function() {
            return this.subRows.length > 0 && getIsSomeSelected.call(this);
        };
    },
    constructTableAPIs: (table)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("rowSelectionFeature", table, {
            table_setRowSelection: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setRowSelection"])(table, updater)
            },
            table_resetRowSelection: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetRowSelection"])(table, defaultState)
            },
            table_toggleAllRowsSelected: {
                fn: (value, opts)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_toggleAllRowsSelected"])(table, value, opts)
            },
            table_toggleAllPageRowsSelected: {
                fn: (value, opts)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_toggleAllPageRowsSelected"])(table, value, opts)
            },
            table_getPreSelectedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getPreSelectedRowModel"])(table)
            },
            table_getSelectedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getSelectedRowModel"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getCoreRowModel()
                    ]
            },
            table_getFilteredSelectedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getFilteredSelectedRowModel"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getFilteredRowModel()
                    ]
            },
            table_getGroupedSelectedRowModel: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getGroupedSelectedRowModel"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getSortedRowModel()
                    ]
            },
            table_getSelectedRowIds: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getSelectedRowIds"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get()
                    ]
            },
            table_getIsAllRowsSelected: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsAllRowsSelected"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getFilteredRowModel(),
                        table.options.enableRowSelection,
                        table.options.enableSubRowSelection
                    ]
            },
            table_getIsAllPageRowsSelected: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsAllPageRowsSelected"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getPaginatedRowModel(),
                        table.options.enableRowSelection,
                        table.options.enableSubRowSelection
                    ]
            },
            table_getIsSomeRowsSelected: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsSomeRowsSelected"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get()
                    ]
            },
            table_getIsSomePageRowsSelected: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getIsSomePageRowsSelected"])(table),
                memoDeps: ()=>[
                        table.atoms.rowSelection?.get(),
                        table.getPaginatedRowModel(),
                        table.options.enableRowSelection
                    ]
            },
            table_getToggleAllRowsSelectedHandler: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getToggleAllRowsSelectedHandler"])(table)
            },
            table_getToggleAllPageRowsSelectedHandler: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$selection$2f$rowSelectionFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_getToggleAllPageRowsSelectedHandler"])(table)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-selection/rowSelectionFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDefaultRowSelectionState",
    ()=>getDefaultRowSelectionState,
    "isRowSelected",
    ()=>isRowSelected,
    "isSubRowSelected",
    ()=>isSubRowSelected,
    "row_getCanMultiSelect",
    ()=>row_getCanMultiSelect,
    "row_getCanSelect",
    ()=>row_getCanSelect,
    "row_getCanSelectSubRows",
    ()=>row_getCanSelectSubRows,
    "row_getIsAllSubRowsSelected",
    ()=>row_getIsAllSubRowsSelected,
    "row_getIsSelected",
    ()=>row_getIsSelected,
    "row_getIsSomeSelected",
    ()=>row_getIsSomeSelected,
    "row_getToggleSelectedHandler",
    ()=>row_getToggleSelectedHandler,
    "row_toggleSelected",
    ()=>row_toggleSelected,
    "selectRowsFn",
    ()=>selectRowsFn,
    "table_getFilteredSelectedRowModel",
    ()=>table_getFilteredSelectedRowModel,
    "table_getGroupedSelectedRowModel",
    ()=>table_getGroupedSelectedRowModel,
    "table_getIsAllPageRowsSelected",
    ()=>table_getIsAllPageRowsSelected,
    "table_getIsAllRowsSelected",
    ()=>table_getIsAllRowsSelected,
    "table_getIsSomePageRowsSelected",
    ()=>table_getIsSomePageRowsSelected,
    "table_getIsSomeRowsSelected",
    ()=>table_getIsSomeRowsSelected,
    "table_getPreSelectedRowModel",
    ()=>table_getPreSelectedRowModel,
    "table_getSelectedRowIds",
    ()=>table_getSelectedRowIds,
    "table_getSelectedRowModel",
    ()=>table_getSelectedRowModel,
    "table_getToggleAllPageRowsSelectedHandler",
    ()=>table_getToggleAllPageRowsSelectedHandler,
    "table_getToggleAllRowsSelectedHandler",
    ()=>table_getToggleAllRowsSelectedHandler,
    "table_resetRowSelection",
    ()=>table_resetRowSelection,
    "table_setRowSelection",
    ()=>table_setRowSelection,
    "table_toggleAllPageRowsSelected",
    ()=>table_toggleAllPageRowsSelected,
    "table_toggleAllRowsSelected",
    ()=>table_toggleAllRowsSelected
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$cloneRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/cloneRow.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
;
;
// src/features/row-selection/rowSelectionFeature.utils.ts
/**
* Creates the default row selection state.
*
* The feature default is an empty map, meaning no rows are selected. Reset APIs
* use this value when `defaultState` is `true`.
*
* @example
* ```ts
* const selection = getDefaultRowSelectionState()
* ```
*/ function getDefaultRowSelectionState() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
}
/**
* Routes a row selection updater through the table's selection change handler.
*
* The updater may be a next selection map or a function of the previous map,
* matching the instance `table.setRowSelection` behavior.
*
* @example
* ```ts
* table_setRowSelection(table, (old) => ({ ...old, [rowId]: true }))
* ```
*/ function table_setRowSelection(table, updater) {
    table.options.onRowSelectionChange?.(updater);
}
/**
* Resets `rowSelection` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.rowSelection` when it
* exists. Passing `true` ignores initial state and resets to `{}`.
*
* @example
* ```ts
* table_resetRowSelection(table)
* table_resetRowSelection(table, true)
* ```
*/ function table_resetRowSelection(table, defaultState) {
    table._lastSelectedRowId = null;
    table_setRowSelection(table, defaultState ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])() : Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])(), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.rowSelection ?? {})));
}
/**
* Selects or deselects every selectable row before grouping.
*
* Omitting `value` toggles based on `table_getIsAllRowsSelected(table)`.
* Selecting skips sub-rows whose ancestors block descent via
* `enableSubRowSelection`. Deselecting removes matching selectable ids from the
* existing selection map; rows that cannot be selected keep their selection
* unless `opts.deselectAll` is `true`.
*
* @example
* ```ts
* table_toggleAllRowsSelected(table)
* ```
*/ function table_toggleAllRowsSelected(table, value, opts) {
    table._lastSelectedRowId = null;
    table_setRowSelection(table, (old)=>{
        value = typeof value !== "undefined" ? value : !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(table, "getIsAllRowsSelected", table_getIsAllRowsSelected);
        if (opts?.deselectAll && !value) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
        const rowSelection = copyRowSelection(old);
        const isSelectable = value ? createSelectAllPredicate() : row_getCanSelect;
        table.getPreGroupedRowModel().flatRows.forEach((row)=>{
            if (isSelectable(row)) {
                if (value) rowSelection[row.id] = true;
                else delete rowSelection[row.id];
            }
        });
        return rowSelection;
    });
}
/**
* Selects or deselects every selectable row on the current page.
*
* Omitting `value` toggles based on `table_getIsAllPageRowsSelected(table)`.
* Child rows are included when sub-row selection allows it.
*
* @example
* ```ts
* table_toggleAllPageRowsSelected(table)
* ```
*/ function table_toggleAllPageRowsSelected(table, value, opts) {
    table._lastSelectedRowId = null;
    table_setRowSelection(table, (old)=>{
        const resolvedValue = typeof value !== "undefined" ? value : !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(table, "getIsAllPageRowsSelected", table_getIsAllPageRowsSelected);
        if (opts?.deselectAll && !resolvedValue) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
        const rowSelection = copyRowSelection(old);
        const { rows } = table.getRowModel();
        const selectRow = createRowSelector(table, rowSelection, resolvedValue, true, true);
        rows.forEach((row)=>selectRow(row.id));
        return rowSelection;
    });
}
/**
* Reads the row model before row selection is projected into selected rows.
*
* Selection does not alter the base row pipeline, so this returns the core row
* model.
*
* @example
* ```ts
* const rowsBeforeSelection = table_getPreSelectedRowModel(table)
* ```
*/ function table_getPreSelectedRowModel(table) {
    return table.getCoreRowModel();
}
function selectRowsIfAny(rowModel, table) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(table, "getIsSomeRowsSelected", table_getIsSomeRowsSelected) ? selectRowsFn(rowModel, table) : {
        rows: [],
        flatRows: [],
        rowsById: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])()
    };
}
/**
* Builds a row model containing selected rows from the core row model.
*
* If no row ids are selected, an empty row model is returned without walking
* the rows.
*
* @example
* ```ts
* const selectedRows = table_getSelectedRowModel(table)
* ```
*/ function table_getSelectedRowModel(table) {
    return selectRowsIfAny(table.getCoreRowModel(), table);
}
/**
* Builds a row model containing selected rows from the filtered row model.
*
* If no row ids are selected, an empty row model is returned without walking
* the rows.
*
* @example
* ```ts
* const selectedRows = table_getFilteredSelectedRowModel(table)
* ```
*/ function table_getFilteredSelectedRowModel(table) {
    return selectRowsIfAny(table.getFilteredRowModel(), table);
}
/**
* Builds a row model containing selected rows from the grouped row model.
*
* If no row ids are selected, an empty row model is returned without walking
* the rows.
*
* @example
* ```ts
* const selectedRows = table_getGroupedSelectedRowModel(table)
* ```
*/ function table_getGroupedSelectedRowModel(table) {
    return selectRowsIfAny(table.getSortedRowModel(), table);
}
/**
* Returns the ids of all selected rows.
*
* @example
* ```ts
* const selectedRowIds = table_getSelectedRowIds(table)
* ```
*/ function table_getSelectedRowIds(table) {
    return Object.keys(table.atoms.rowSelection?.get() ?? {});
}
/**
* Checks whether every selectable filtered row is selected.
*
* The result is false when there are no filtered rows or when selection state is
* empty. Sub-rows whose ancestors block descent via `enableSubRowSelection` are
* ignored, matching the rows that `table_toggleAllRowsSelected` selects.
*
* @example
* ```ts
* const allSelected = table_getIsAllRowsSelected(table)
* ```
*/ function table_getIsAllRowsSelected(table) {
    const { flatRows } = table.getFilteredRowModel();
    const rowSelection = table.atoms.rowSelection?.get() ?? {};
    const isSelectable = createSelectAllPredicate();
    return flatRows.length > 0 && Object.keys(rowSelection).length > 0 && flatRows.every((row)=>isRowSelected(row, rowSelection) || !isSelectable(row));
}
/**
* Checks whether every selectable row on the current page is selected.
*
* Non-selectable rows are ignored for this calculation, as are sub-rows whose
* ancestors block descent via `enableSubRowSelection`.
*
* @example
* ```ts
* const allPageRowsSelected = table_getIsAllPageRowsSelected(table)
* ```
*/ function table_getIsAllPageRowsSelected(table) {
    const paginationFlatRows = table.getPaginatedRowModel().flatRows;
    const rowSelection = table.atoms.rowSelection?.get() ?? {};
    const isSelectable = createSelectAllPredicate();
    let sawSelectableRow = false;
    for(let i = 0; i < paginationFlatRows.length; i++){
        const row = paginationFlatRows[i];
        if (!isRowSelected(row, rowSelection)) {
            if (isSelectable(row)) return false;
        } else sawSelectableRow ||= isSelectable(row);
    }
    return sawSelectableRow;
}
/**
* Checks whether at least one row id is selected.
*
* The result stays true when every row is selected.
*
* @example
* ```ts
* const someRowsSelected = table_getIsSomeRowsSelected(table)
* ```
*/ function table_getIsSomeRowsSelected(table) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(table, "getSelectedRowIds", table_getSelectedRowIds).length > 0;
}
/**
* Checks whether at least one selectable row on the current page is selected.
*
* @example
* ```ts
* const somePageRowsSelected = table_getIsSomePageRowsSelected(table)
* ```
*/ function table_getIsSomePageRowsSelected(table) {
    return table.getPaginatedRowModel().flatRows.some((row)=>isRowAllowed("enableRowSelection", row) && (row_getIsSelected(row) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callMemoOrStaticFn"])(row, "getIsSomeSelected", row_getIsSomeSelected)));
}
/**
* Creates a checkbox-style handler that selects or deselects all rows.
*
* The handler reads `event.target.checked`, so it is intended for controls whose
* checked state means "all rows selected".
*
* @example
* ```ts
* const onChange = table_getToggleAllRowsSelectedHandler(table)
* ```
*/ function table_getToggleAllRowsSelectedHandler(table) {
    return (e)=>{
        table_toggleAllRowsSelected(table, e.target.checked);
    };
}
/**
* Creates a checkbox-style handler that selects or deselects current page rows.
*
* The handler reads `event.target.checked`, so it is intended for controls whose
* checked state means "all page rows selected".
*
* @example
* ```ts
* const onChange = table_getToggleAllPageRowsSelectedHandler(table)
* ```
*/ function table_getToggleAllPageRowsSelectedHandler(table) {
    return (e)=>{
        table_toggleAllPageRowsSelected(table, e.target.checked);
    };
}
/**
* Selects or deselects this row.
*
* Omitting `value` toggles the row. Child rows are selected recursively unless
* `opts.selectChildren` is `false`, sub-row selection is disabled, or the row
* only supports single selection. Pass `deselectParents: true` to also remove
* ancestor row ids from the selection when this row is deselected.
*
* @example
* ```ts
* row_toggleSelected(row)
* row_toggleSelected(row, true)
* row_toggleSelected(row, false)
* row_toggleSelected(row, true, { selectChildren: false })
* row_toggleSelected(row, false, { deselectParents: true })
* ```
*/ function row_toggleSelected(row, value, opts) {
    const isSelected = row_getIsSelected(row);
    table_setRowSelection(row.table, (old)=>{
        value = typeof value !== "undefined" ? value : !isSelected;
        const rowSelection = copyRowSelection(old);
        createRowSelector(row.table, rowSelection, value, (opts?.selectChildren ?? true) && row_getCanMultiSelect(row))(row.id);
        if (!value && opts?.deselectParents) pruneAncestorRowIds(rowSelection, row);
        return rowSelection;
    });
}
/**
* Checks whether this row id is selected in `state.rowSelection`.
*
* Missing row ids are treated as not selected.
*
* @example
* ```ts
* const selected = row_getIsSelected(row)
* ```
*/ function row_getIsSelected(row) {
    return isRowSelected(row, row.table.atoms.rowSelection?.get() ?? {});
}
/**
* Checks whether some, but not all, selectable descendants are selected.
*
* This supports indeterminate selection UI for parent rows.
*
* @example
* ```ts
* const partial = row_getIsSomeSelected(row)
* ```
*/ function row_getIsSomeSelected(row) {
    return isSubRowSelected(row) === "some";
}
/**
* Checks whether all selectable descendants are selected.
*
* Rows without selectable descendants return false.
*
* @example
* ```ts
* const allChildrenSelected = row_getIsAllSubRowsSelected(row)
* ```
*/ function row_getIsAllSubRowsSelected(row) {
    return isSubRowSelected(row) === "all";
}
/**
* Checks whether this row can be selected.
*
* `options.enableRowSelection` may be a boolean or a row predicate; it defaults
* to `true`.
*
* @example
* ```ts
* const canSelect = row_getCanSelect(row)
* ```
*/ function row_getCanSelect(row) {
    return isRowAllowed("enableRowSelection", row);
}
/**
* Checks whether selecting this row should also select its subRows.
*
* `options.enableSubRowSelection` may be a boolean or a row predicate; it
* defaults to `true`.
*
* @example
* ```ts
* const canSelectChildren = row_getCanSelectSubRows(row)
* ```
*/ function row_getCanSelectSubRows(row) {
    return isRowAllowed("enableSubRowSelection", row);
}
/**
* Checks whether this row can be selected alongside other rows.
*
* `options.enableMultiRowSelection` may be a boolean or a row predicate; it
* defaults to `true`.
*
* @example
* ```ts
* const canMultiSelect = row_getCanMultiSelect(row)
* ```
*/ function row_getCanMultiSelect(row) {
    return isRowAllowed("enableMultiRowSelection", row);
}
/**
* Creates a checkbox-style handler that selects or deselects this row.
*
* The handler is a no-op when the row cannot be selected and reads
* `event.target.checked`. Shift events select or deselect the inclusive range
* from the most recent selectable row handled by this table. Pass
* `selectChildren: false` to limit changes to rows explicitly present in the
* display-order interval, and `deselectParents: true` to remove ancestor row
* ids from the selection when rows are deselected.
*
* @example
* ```ts
* const onChange = row_getToggleSelectedHandler(row)
* ```
*/ function row_getToggleSelectedHandler(row, opts) {
    const canSelect = row_getCanSelect(row);
    return (e)=>{
        if (!canSelect) return;
        const event = e;
        const table = row.table;
        const checked = event.target.checked;
        const anchorId = table._lastSelectedRowId;
        if (!(table.options.enableRowRangeSelection !== false && anchorId !== null && row_getCanMultiSelect(row) && (table.options.isRowRangeSelectionEvent?.(e) ?? false)) || !selectRowRange(row, anchorId, checked, opts)) row_toggleSelected(row, checked, opts);
        table._lastSelectedRowId = row.id;
    };
}
/**
* Resolves and mutates an inclusive interval in the table's latest logical
* display order.
*
* The anchor is resolved without throwing from the pre-pagination row model,
* then the core row model. Both endpoint display indexes must still identify
* those rows in the current order and both endpoints must support
* multi-selection. Eligible interval rows are applied through one row
* selection updater; non-selectable and non-multi-selectable rows are skipped.
* Returns `false` when the interaction should fall back to an ordinary toggle.
*/ function selectRowRange(row, anchorId, value, opts) {
    const includeChildren = opts?.selectChildren ?? true;
    const table = row.table;
    const rows = table.getRowsInDisplayOrder();
    const anchorRow = table.getPrePaginatedRowModel().rowsById[anchorId] ?? table.getCoreRowModel().rowsById[anchorId];
    if (!anchorRow) return false;
    const anchorIndex = anchorRow.getDisplayIndex();
    const rowIndex = row.getDisplayIndex();
    if (rows[anchorIndex]?.id !== anchorRow.id || rows[rowIndex]?.id !== row.id || !row_getCanMultiSelect(anchorRow) || !row_getCanMultiSelect(row)) return false;
    const start = Math.min(anchorIndex, rowIndex);
    const end = Math.max(anchorIndex, rowIndex);
    table_setRowSelection(table, (old)=>{
        const rowSelection = copyRowSelection(old);
        const selectRow = createRowSelector(table, rowSelection, value, includeChildren);
        for(let index = start; index <= end; index++){
            const rangeRow = rows[index];
            if (!row_getCanSelect(rangeRow) || !row_getCanMultiSelect(rangeRow)) continue;
            selectRow(rangeRow.id);
            if (!value && opts?.deselectParents) pruneAncestorRowIds(rowSelection, rangeRow);
        }
        return rowSelection;
    });
    return true;
}
/**
* Reads a selection option that is a boolean or a row predicate and defaults
* to `true`.
*/ function isRowAllowed(key, row) {
    const { options } = row.table;
    return typeof options[key] === "function" ? options[key](row) : options[key] ?? true;
}
function copyRowSelection(rowSelection) {
    const copy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    for (const rowId of Object.keys(rowSelection ?? {}))copy[rowId] = rowSelection[rowId];
    return copy;
}
/**
* Returns a function that selects or deselects one row, and its sub-rows if
* `includeChildren` is set, by mutating `rowSelection`.
*/ function createRowSelector(table, rowSelection, value, includeChildren, respectCanSelectOnDeselect) {
    const rowsById = table.getRow === table._coreGetRow ? table.getPrePaginatedRowModel().rowsById : void 0;
    const selectRow = (rowId)=>{
        const row = rowsById?.[rowId] ?? table.getRow(rowId, true);
        if (value) {
            if (!isRowAllowed("enableMultiRowSelection", row)) Object.keys(rowSelection).forEach((key)=>delete rowSelection[key]);
            if (isRowAllowed("enableRowSelection", row)) rowSelection[rowId] = true;
        } else if (!respectCanSelectOnDeselect || isRowAllowed("enableRowSelection", row)) delete rowSelection[rowId];
        if (includeChildren && row.subRows.length && isRowAllowed("enableSubRowSelection", row)) row.subRows.forEach((subRow)=>selectRow(subRow.id));
    };
    return selectRow;
}
/**
* Returns a predicate for whether a select-all cascade can reach a row: the row
* itself is selectable and no ancestor blocks descent via
* `enableSubRowSelection`.
*
* The predicate memoizes the per-ancestor verdict for one select-all pass, so
* ancestor chains shared by sibling rows are only walked (and the
* `enableSubRowSelection` predicate only invoked) once per unique ancestor.
*/ function createSelectAllPredicate() {
    const subtreeCache = /* @__PURE__ */ new Map();
    const isReachable = ({ parentId, table })=>{
        if (parentId === void 0 || table.options.enableSubRowSelection === true) return true;
        let selectable = subtreeCache.get(parentId);
        if (selectable === void 0) {
            const parent = table.getCoreRowModel().rowsById[parentId] ?? table.getRow(parentId, true);
            selectable = isRowAllowed("enableSubRowSelection", parent) && isReachable(parent);
            subtreeCache.set(parentId, selectable);
        }
        return selectable;
    };
    return (row)=>isRowAllowed("enableRowSelection", row) && isReachable(row);
}
function pruneAncestorRowIds(rowSelection, row) {
    const rowsById = row.table.getCoreRowModel().rowsById;
    let parentId = row.parentId;
    while(parentId !== void 0){
        delete rowSelection[parentId];
        parentId = (rowsById[parentId] ?? row.table.getRow(parentId, true)).parentId;
    }
}
function selectRowsRecursively(rows, rowSelection, selectedFlatRows, selectedRowsById) {
    const result = [];
    for(let i = 0; i < rows.length; i++){
        const row = rows[i];
        const isSelected = isRowSelected(row, rowSelection);
        if (isSelected) {
            selectedFlatRows.push(row);
            selectedRowsById[row.id] = row;
        }
        if (row.subRows.length) {
            const newSubRows = selectRowsRecursively(row.subRows, rowSelection, selectedFlatRows, selectedRowsById);
            if (isSelected) result.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$cloneRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneRowWithSubRows"])(row, newSubRows));
        } else if (isSelected) result.push(row);
    }
    return result;
}
/**
* Builds a row model containing rows selected by the current row selection state.
*
* The result is derived from the supplied row model, so selected ids absent from
* that model are not materialized as rows.
*
* @example
* ```ts
* const selectedRows = selectRowsFn(rowModel)
* ```
*/ function selectRowsFn(rowModel, table) {
    const newSelectedFlatRows = [];
    const newSelectedRowsById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeObjectMap"])();
    const rowSelection = table.atoms.rowSelection?.get() ?? {};
    return {
        rows: selectRowsRecursively(rowModel.rows, rowSelection, newSelectedFlatRows, newSelectedRowsById),
        flatRows: newSelectedFlatRows,
        rowsById: newSelectedRowsById
    };
}
/**
* Returns whether a row id is selected in the current row selection state.
*
* @example
* ```ts
* const selected = isRowSelected(row)
* ```
*/ function isRowSelected(row, rowSelection) {
    return !!((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"])(rowSelection, row.id) && rowSelection[row.id]);
}
/**
* Returns whether all, some, or none of a row's selectable descendants are selected.
*
* The result is used to drive indeterminate row selection UI.
*
* @example
* ```ts
* const selectedState = isSubRowSelected(row)
* ```
*/ function isSubRowSelected(row) {
    const { subRows, table } = row;
    const rowSelection = table.atoms.rowSelection?.get() ?? {};
    let someSelected = false;
    let allSelected = true;
    let someSelectable = false;
    for(let i = 0; i < subRows.length; i++){
        const subRow = subRows[i];
        if (isRowAllowed("enableRowSelection", subRow)) {
            someSelectable = true;
            if (isRowSelected(subRow, rowSelection)) someSelected = true;
            else allSelected = false;
        }
        if (subRow.subRows.length) {
            const nested = isSubRowSelected(subRow);
            if (nested) someSelected = someSelectable = true;
            if (nested !== "all") allSelected = false;
        }
        if (someSelected && !allSelected) return "some";
    }
    return someSelectable && allSelected ? "all" : false;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/constructedSortFns.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isConstructedSortFn",
    ()=>isConstructedSortFn,
    "markConstructedSortFn",
    ()=>markConstructedSortFn
]);
// src/features/row-sorting/constructedSortFns.ts
const constructedSortFns = /* @__PURE__ */ new WeakSet();
/**
* Records that calling a sort function gives the same result as passing its own
* `resolveDataValue` results to its own `sort`. The sorted row model then does
* that itself, so it can keep the resolved values between comparisons.
*/ /* @__NO_SIDE_EFFECTS__ */ function markConstructedSortFn(sortFn) {
    constructedSortFns.add(sortFn);
    return sortFn;
}
/**
* Whether a sort function was marked. Having a definition does not prove that.
* `Object.assign(customSortFn, sortFn_text)` copies one that is never used.
*/ function isConstructedSortFn(sortFn) {
    return constructedSortFns.has(sortFn);
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/createSortedRowModel.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createSortedRowModel",
    ()=>createSortedRowModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/featureStubs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$cloneRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/core/rows/cloneRow.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$constructedSortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/constructedSortFns.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.utils.js [app-client] (ecmascript)");
;
;
;
;
;
// src/features/row-sorting/createSortedRowModel.ts
/**
* Creates a memoized sorted row model factory.
*
* The factory reads the relevant table state atoms and options, then returns a row model function used by the table row-model pipeline.
*
* Register the sorting functions you use with the `sortFns` slot on the
* `features` option:
* `tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { alphanumeric: sortFn_alphanumeric } })`.
* Importing individual `sortFn_*` functions keeps unused built-ins out of
* your bundle; sorting functions passed directly to the `sortFn` column
* option need no registration at all.
*/ function createSortedRowModel() {
    return (_table)=>{
        const table = _table;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableMemo"])({
            feature: "rowSortingFeature",
            table,
            fnName: "table.getSortedRowModel",
            memoDeps: ()=>[
                    table.atoms.sorting?.get(),
                    table.getPreSortedRowModel()
                ],
            fn: ()=>_createSortedRowModel(table),
            onAfterUpdate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skipFirstRun"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$featureStubs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoResetPageIndex"])(table))
        });
    };
}
/** Whether `sort` cannot change what a resolved value holds. */ const isReusable = (value)=>typeof value !== "object" && typeof value !== "function";
function _createSortedRowModel(table) {
    const preSortedRowModel = table.getPreSortedRowModel();
    const sorting = table.atoms.sorting?.get();
    if (!preSortedRowModel.rows.length || !sorting?.length) return preSortedRowModel;
    const resolvedSorting = [];
    for (const { id, desc } of sorting){
        const column = table.getColumn(id);
        if (column && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanSort"])(column)) {
            const { sortUndefined, invertSorting } = column.columnDef;
            const sortFn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getSortFn"])(column);
            resolvedSorting.push({
                id,
                desc,
                sortUndefined,
                invertSorting,
                sortFn,
                isConstructed: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$constructedSortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isConstructedSortFn"])(sortFn),
                values: [],
                resolvedValues: []
            });
        }
    }
    if (!resolvedSorting.length) return preSortedRowModel;
    const sortedFlatRows = [];
    const sortRows = (rows)=>{
        if (rows.length < 2) return rows.slice();
        for(let i = 0; i < resolvedSorting.length; i++){
            const sort = resolvedSorting[i];
            sort.values = new Array(rows.length);
            sort.resolvedValues = new Array(rows.length);
        }
        const compare = (a, b)=>{
            const rowA = rows[a];
            const rowB = rows[b];
            for(let i = 0; i < resolvedSorting.length; i++){
                const sort = resolvedSorting[i];
                const { id, isConstructed, resolvedValues, sortFn, sortUndefined, values } = sort;
                let sortInt = 0;
                let valueA;
                let valueB;
                if (sortUndefined || isConstructed) {
                    valueA = values[a] ??= rowA.getValue(id);
                    valueB = values[b] ??= rowB.getValue(id);
                }
                if (sortUndefined && (valueA === void 0 || valueB === void 0)) {
                    if (valueA === valueB) continue;
                    sortInt = valueA === void 0 ? 1 : -1;
                    if (sortUndefined === "last") return sortInt;
                    if (sortUndefined === "first") return -sortInt;
                    sortInt *= sortUndefined;
                }
                if (sortInt === 0) {
                    if (isConstructed) {
                        const { resolveDataValue } = sortFn;
                        if (resolveDataValue) {
                            valueA = resolvedValues[a] ?? resolveDataValue(valueA);
                            valueB = resolvedValues[b] ?? resolveDataValue(valueB);
                            if (isReusable(valueA)) resolvedValues[a] = valueA;
                            if (isReusable(valueB)) resolvedValues[b] = valueB;
                        }
                        sortInt = sortFn.sort(valueA, valueB, rowA, rowB, id);
                    } else sortInt = sort.sortFn(rowA, rowB, id);
                }
                if (sortInt !== 0) return !sort.desc === !sort.invertSorting ? sortInt : -sortInt;
            }
            return rowA.index - rowB.index;
        };
        return rows.map((_, position)=>position).sort(compare).map((position)=>rows[position]);
    };
    const sortData = (rows)=>{
        const sortedData = sortRows(rows);
        let changed = false;
        for(let i = 0; i < sortedData.length; i++){
            const row = sortedData[i];
            if (row !== rows[i]) changed = true;
            const flatIndex = sortedFlatRows.length;
            sortedFlatRows.push(row);
            if (row.subRows.length) {
                const sortedSubRows = sortData(row.subRows);
                if (sortedSubRows !== row.subRows) {
                    sortedData[i] = sortedFlatRows[flatIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$core$2f$rows$2f$cloneRow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneRowWithSubRows"])(row, sortedSubRows);
                    changed = true;
                }
            }
        }
        return changed ? sortedData : rows;
    };
    return {
        rows: sortData(preSortedRowModel.rows.slice()),
        flatRows: sortedFlatRows,
        rowsById: preSortedRowModel.rowsById
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "rowSortingFeature",
    ()=>rowSortingFeature
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.utils.js [app-client] (ecmascript)");
;
;
// src/features/row-sorting/rowSortingFeature.ts
/**
* Feature that adds row sorting state, defaults, and column/table sorting APIs.
*/ const rowSortingFeature = {
    getInitialState (initialState) {
        return {
            sorting: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultSortingState"])(),
            ...initialState
        };
    },
    getDefaultColumnDef () {
        return {
            sortFn: "auto",
            sortUndefined: 1
        };
    },
    getDefaultTableOptions (table) {
        return {
            autoResetSorting: false,
            onSortingChange: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStateUpdater"])("sorting", table),
            isMultiSortEvent: (e)=>{
                return e.shiftKey;
            }
        };
    },
    assignColumnPrototype (prototype, table) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignPrototypeAPIs"])("rowSortingFeature", prototype, table, {
            column_getAutoSortFn: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getAutoSortFn"])(column)
            },
            column_getAutoSortDir: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getAutoSortDir"])(column)
            },
            column_getSortFn: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getSortFn"])(column)
            },
            column_toggleSorting: {
                fn: (column, desc, multi)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_toggleSorting"])(column, desc, multi)
            },
            column_getFirstSortDir: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getFirstSortDir"])(column)
            },
            column_getNextSortingOrder: {
                fn: (column, multi)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getNextSortingOrder"])(column, multi)
            },
            column_getCanSort: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanSort"])(column)
            },
            column_getCanMultiSort: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getCanMultiSort"])(column)
            },
            column_getIsSorted: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getIsSorted"])(column)
            },
            column_getSortIndex: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getSortIndex"])(column)
            },
            column_clearSorting: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_clearSorting"])(column)
            },
            column_getToggleSortingHandler: {
                fn: (column)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["column_getToggleSortingHandler"])(column)
            }
        });
    },
    constructTableAPIs (table) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["assignTableAPIs"])("rowSortingFeature", table, {
            table_autoResetSorting: {
                fn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_autoResetSorting"])(table)
            },
            table_setSorting: {
                fn: (updater)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_setSorting"])(table, updater)
            },
            table_resetSorting: {
                fn: (defaultState)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$rowSortingFeature$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_resetSorting"])(table, defaultState)
            }
        });
    }
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "column_clearSorting",
    ()=>column_clearSorting,
    "column_getAutoSortDir",
    ()=>column_getAutoSortDir,
    "column_getAutoSortFn",
    ()=>column_getAutoSortFn,
    "column_getCanMultiSort",
    ()=>column_getCanMultiSort,
    "column_getCanSort",
    ()=>column_getCanSort,
    "column_getFirstSortDir",
    ()=>column_getFirstSortDir,
    "column_getIsSorted",
    ()=>column_getIsSorted,
    "column_getNextSortingOrder",
    ()=>column_getNextSortingOrder,
    "column_getSortFn",
    ()=>column_getSortFn,
    "column_getSortIndex",
    ()=>column_getSortIndex,
    "column_getToggleSortingHandler",
    ()=>column_getToggleSortingHandler,
    "column_toggleSorting",
    ()=>column_toggleSorting,
    "getDefaultSortingState",
    ()=>getDefaultSortingState,
    "table_autoResetSorting",
    ()=>table_autoResetSorting,
    "table_resetSorting",
    ()=>table_resetSorting,
    "table_setSorting",
    ()=>table_setSorting
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$sortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/sortFns.js [app-client] (ecmascript)");
;
;
// src/features/row-sorting/rowSortingFeature.utils.ts
/**
* Creates the default sorting state.
*
* The feature default is an empty array, meaning no columns are sorted. Reset
* APIs use this value when `defaultState` is `true`.
*
* @example
* ```ts
* const sorting = getDefaultSortingState()
* ```
*/ function getDefaultSortingState() {
    return [];
}
/**
* Routes a sorting updater through the table's sorting change handler.
*
* The updater may be a next `SortingState` array or a function of the previous
* sorting state, matching the instance `table.setSorting` behavior. State
* owners receive an equality-guarded updater so structurally equal sorting
* values preserve the owner's existing reference.
*
* @example
* ```ts
* table_setSorting(table, (old) => [...old, { id: 'age', desc: true }])
* ```
*/ function table_setSorting(table, updater) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setStateSlice"])(table, "sorting", updater);
}
/**
* Resets `sorting` to the configured initial state or feature default.
*
* With no argument, the reset clones `table.initialState.sorting` when it
* exists. Passing `true` ignores initial state and resets to `[]`.
*
* @example
* ```ts
* table_resetSorting(table)
* table_resetSorting(table, true)
* ```
*/ function table_resetSorting(table, defaultState) {
    table_setSorting(table, defaultState ? [] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneState"])(table.initialState.sorting ?? []));
}
/**
* Resets sorting after the table data changes when explicitly enabled.
*
* Unlike other auto-reset behaviors, sorting is preserved by default. An
* explicit `autoResetAll` value takes precedence over `autoResetSorting`.
*
* @example
* ```ts
* table_autoResetSorting(table)
* ```
*/ function table_autoResetSorting(table) {
    if (!table.atoms.sorting) return;
    if (table.options.autoResetAll ?? table.options.autoResetSorting ?? false) table_resetSorting(table);
}
/**
* Chooses a built-in sorting function from sampled filtered row values.
*
* Date-like values use `datetime`, mixed text/numeric strings use
* `alphanumeric`, plain strings use `text`, and unknown values fall back to
* `basic`.
*
* @example
* ```ts
* const sortFn = column_getAutoSortFn(column)
* ```
*/ function column_getAutoSortFn(column) {
    const sortFns = column.table._rowModelFns.sortFns;
    const firstRows = column.table.getFilteredRowModel().flatRows.slice(0, 10);
    let sortFnName;
    let isString = false;
    for(let i = 0; i < firstRows.length; i++){
        const value = firstRows[i].getValue(column.id);
        if (Object.prototype.toString.call(value) === "[object Date]") {
            sortFnName = "datetime";
            break;
        }
        if (typeof value === "string") {
            isString = true;
            if (value.split(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$sortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reSplitAlphaNumeric"]).length > 1) {
                sortFnName = "alphanumeric";
                break;
            }
        }
    }
    if (!sortFnName && isString) sortFnName = "text";
    if (sortFnName) {
        let sortFn = sortFns?.[sortFnName];
        if (!sortFn) {
            if ("TURBOPACK compile-time truthy", 1) console.warn(`sortFn '${sortFnName}' (auto) for column '${column.id}' is not registered`);
            if (sortFnName === "alphanumeric") sortFn = sortFns?.text;
        }
        if (sortFn) return sortFn;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$sortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortFn_basic"];
}
/**
* Chooses the default first sort direction from sampled filtered row values.
*
* The first non-nullish value among the sampled rows decides: string columns
* start ascending so alphabetical order is natural; other value types (or
* columns with no non-nullish sample) start descending. Sampling past leading
* nullish values keeps the toggle cycle stable when sorting or a data swap
* moves an empty value into the first row.
*
* @example
* ```ts
* const direction = column_getAutoSortDir(column)
* ```
*/ function column_getAutoSortDir(column) {
    const firstRows = column.table.getFilteredRowModel().flatRows.slice(0, 10);
    for(let i = 0; i < firstRows.length; i++){
        const value = firstRows[i].getValue(column.id);
        if (value == null) continue;
        return typeof value === "string" ? "asc" : "desc";
    }
    return "desc";
}
/**
* Resolves the sorting function configured for a column.
*
* Function-valued `columnDef.sortFn` is returned directly, `'auto'` delegates
* to `column_getAutoSortFn`, and string values are looked up in the table's
* sorting function registry before falling back to `basic`.
*
* @example
* ```ts
* const sortFn = column_getSortFn(column)
* ```
*/ function column_getSortFn(column) {
    const sortFns = column.table._rowModelFns.sortFns;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFunction"])(column.columnDef.sortFn)) return column.columnDef.sortFn;
    if (column.columnDef.sortFn === "auto") return column_getAutoSortFn(column);
    const sortFn = sortFns?.[column.columnDef.sortFn];
    if (("TURBOPACK compile-time value", "development") === "development" && !sortFn) console.warn(`sortFn '${String(column.columnDef.sortFn)}' for column '${column.id}' is not registered`);
    return sortFn ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$sortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortFn_basic"];
}
/**
* Applies the next sorting state for this column.
*
* The toggle can add, replace, flip, or remove this column's sort entry. Multi
* sorting respects `enableMultiSort`, `enableMultiRemove`,
* `maxMultiSortColCount`, and the `multi` argument.
*
* @example
* ```ts
* column_toggleSorting(column, undefined, true)
* ```
*/ function column_toggleSorting(column, desc, multi) {
    const nextSortingOrder = column_getNextSortingOrder(column, multi && column_getCanMultiSort(column));
    const hasManualValue = typeof desc !== "undefined";
    table_setSorting(column.table, (old)=>{
        const existingIndex = old.findIndex((d)=>d.id === column.id);
        const existingSorting = existingIndex === -1 ? void 0 : old[existingIndex];
        let newSorting = [];
        let sortAction;
        const nextDesc = hasManualValue ? desc : nextSortingOrder === "desc";
        const isMultiMode = !!(old.length && column_getCanMultiSort(column) && multi);
        if (isMultiMode) {
            if (existingSorting) sortAction = "toggle";
            else sortAction = "add";
        } else if (existingSorting) sortAction = "toggle";
        else sortAction = "replace";
        if (sortAction === "toggle") {
            if (!hasManualValue) {
                if (!nextSortingOrder) sortAction = "remove";
            }
        }
        if (sortAction === "add") {
            newSorting = [
                ...old,
                {
                    id: column.id,
                    desc: nextDesc
                }
            ];
            newSorting.splice(0, newSorting.length - (column.table.options.maxMultiSortColCount ?? Number.MAX_SAFE_INTEGER));
        } else if (sortAction === "toggle") newSorting = isMultiMode ? old.map((d)=>{
            if (d.id === column.id) return {
                ...d,
                desc: nextDesc
            };
            return d;
        }) : [
            {
                id: column.id,
                desc: nextDesc
            }
        ];
        else if (sortAction === "remove") newSorting = isMultiMode ? old.filter((d)=>d.id !== column.id) : [];
        else newSorting = [
            {
                id: column.id,
                desc: nextDesc
            }
        ];
        return newSorting;
    });
}
/**
* Resolves the first direction used when this column begins sorting.
*
* Column-level `sortDescFirst` wins, then table-level `sortDescFirst`, then the
* auto direction inferred from sampled values.
*
* @example
* ```ts
* const firstDirection = column_getFirstSortDir(column)
* ```
*/ function column_getFirstSortDir(column) {
    return column.columnDef.sortDescFirst ?? column.table.options.sortDescFirst ?? column_getAutoSortDir(column) === "desc" ? "desc" : "asc";
}
/**
* Resolves the next sort order for this column's toggle cycle.
*
* The cycle starts with the first sort direction, flips between `asc` and
* `desc`, and can return `false` when sorting removal is enabled.
*
* @example
* ```ts
* const nextOrder = column_getNextSortingOrder(column)
* ```
*/ function column_getNextSortingOrder(column, multi) {
    const firstSortDirection = column_getFirstSortDir(column);
    const isSorted = column_getIsSorted(column);
    if (!isSorted) return firstSortDirection;
    if (isSorted !== firstSortDirection && (column.table.options.enableSortingRemoval ?? true) && (multi ? column.table.options.enableMultiRemove ?? true : true)) return false;
    return isSorted === "desc" ? "asc" : "desc";
}
/**
* Checks whether this accessor column can participate in sorting.
*
* The column must have an accessor and sorting must be enabled by both the
* column definition and table options.
*
* @example
* ```ts
* const canSort = column_getCanSort(column)
* ```
*/ function column_getCanSort(column) {
    return (column.columnDef.enableSorting ?? true) && (column.table.options.enableSorting ?? true) && !!column.accessorFn;
}
/**
* Checks whether this column can be added to a multi-sort state.
*
* Column-level `enableMultiSort` wins over table-level `enableMultiSort`; if
* neither is set, accessor columns can multi-sort by default.
*
* @example
* ```ts
* const canMultiSort = column_getCanMultiSort(column)
* ```
*/ function column_getCanMultiSort(column) {
    return column.columnDef.enableMultiSort ?? column.table.options.enableMultiSort ?? !!column.accessorFn;
}
/**
* Reads this column's current sort direction.
*
* The result is `false` when the column is not sorted, otherwise `'asc'` or
* `'desc'` based on the column's entry in `state.sorting`.
*
* @example
* ```ts
* const direction = column_getIsSorted(column)
* ```
*/ function column_getIsSorted(column) {
    const columnSort = column.table.atoms.sorting?.get()?.find((d)=>d.id === column.id);
    return !columnSort ? false : columnSort.desc ? "desc" : "asc";
}
/**
* Finds this column's position in the ordered `state.sorting` array.
*
* The result is `-1` when the column is not sorted.
*
* @example
* ```ts
* const index = column_getSortIndex(column)
* ```
*/ function column_getSortIndex(column) {
    return column.table.atoms.sorting?.get()?.findIndex((d)=>d.id === column.id) ?? -1;
}
/**
* Removes this column from the sorting state.
*
* Other sorted columns are preserved, including their relative order.
*
* @example
* ```ts
* column_clearSorting(column)
* ```
*/ function column_clearSorting(column) {
    table_setSorting(column.table, (old)=>old.length ? old.filter((d)=>d.id !== column.id) : []);
}
/**
* Creates a header event handler that toggles this column's sorting.
*
* The handler ignores events when the column cannot sort, and asks
* `options.isMultiSortEvent` whether the event should add to a multi-sort.
*
* @example
* ```ts
* const onClick = column_getToggleSortingHandler(column)
* ```
*/ function column_getToggleSortingHandler(column) {
    const canSort = column_getCanSort(column);
    return (e)=>{
        if (!canSort) return;
        column_toggleSorting(column, void 0, column_getCanMultiSort(column) ? column.table.options.isMultiSortEvent?.(e) : false);
    };
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/sortFns.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "constructSortFn",
    ()=>constructSortFn,
    "reSplitAlphaNumeric",
    ()=>reSplitAlphaNumeric,
    "sortFn_alphanumeric",
    ()=>sortFn_alphanumeric,
    "sortFn_alphanumericCaseSensitive",
    ()=>sortFn_alphanumericCaseSensitive,
    "sortFn_basic",
    ()=>sortFn_basic,
    "sortFn_datetime",
    ()=>sortFn_datetime,
    "sortFn_text",
    ()=>sortFn_text,
    "sortFn_textCaseSensitive",
    ()=>sortFn_textCaseSensitive,
    "sortFns",
    ()=>sortFns
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$constructedSortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/features/row-sorting/constructedSortFns.js [app-client] (ecmascript)");
;
// src/features/row-sorting/sortFns.ts
/**
* Regular expression used to split mixed text and numeric chunks.
*
* The alphanumeric sort functions use these chunks for natural sorting of
* strings like `item2` before `item10`.
*/ const reSplitAlphaNumeric = /([0-9]+)/gm;
/**
* Builds a `SortFn` from a value-level comparator plus an optional
* `resolveDataValue` normalizer.
*
* The `sort` comparator receives both rows' data values, each already passed
* through `resolveDataValue` when one is defined. Keeping normalization in the
* resolver means a variant of an existing sorting function only has to swap
* the resolver, not re-implement the comparison.
*
* Make `resolveDataValue` depend only on the value it receives. The sorted row
* model can reuse a primitive result for the rest of the sort.
*
* The definition is attached to the returned function, so a variant can be
* created by spreading a built-in sorting function and overriding what
* differs:
*
* ```ts
* const stripDiacritics = (value: string) =>
*   value.normalize('NFD').replace(/\p{Diacritic}/gu, '')
*
* const alphanumericIgnoreDiacritics = constructSortFn({
*   ...sortFn_alphanumeric,
*   resolveDataValue: (value) =>
*     stripDiacritics(sortFn_alphanumeric.resolveDataValue!(value)),
* })
* ```
*/ /* @__NO_SIDE_EFFECTS__ */ function constructSortFn(def) {
    const sortFn = Object.assign((rowA, rowB, columnId)=>{
        let dataValueA = rowA.getValue(columnId);
        let dataValueB = rowB.getValue(columnId);
        const resolveDataValue = sortFn.resolveDataValue;
        if (resolveDataValue) {
            dataValueA = resolveDataValue(dataValueA);
            dataValueB = resolveDataValue(dataValueB);
        }
        return sortFn.sort(dataValueA, dataValueB, rowA, rowB, columnId);
    }, def);
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$constructedSortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markConstructedSortFn"])(sortFn);
}
/**
* Sorts rows with the built-in alphanumeric strategy.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_alphanumeric = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$table$2d$core$40$9$2e$3$2e$7$2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$dist$2f$features$2f$row$2d$sorting$2f$constructedSortFns$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markConstructedSortFn"])(/* @__PURE__ */ Object.assign((rowA, rowB, columnId)=>{
    let dataValueA = rowA.getValue(columnId);
    let dataValueB = rowB.getValue(columnId);
    const resolveDataValue = sortFn_alphanumeric.resolveDataValue;
    if (resolveDataValue !== toLowerCase || sortFn_alphanumeric.sort !== compareAlphanumeric) {
        if (resolveDataValue) {
            dataValueA = resolveDataValue(dataValueA);
            dataValueB = resolveDataValue(dataValueB);
        }
        return sortFn_alphanumeric.sort(dataValueA, dataValueB, rowA, rowB, columnId);
    }
    return Number.isSafeInteger(dataValueA) && Number.isSafeInteger(dataValueB) && dataValueA >= 0 && dataValueB >= 0 ? compareBasic(dataValueA, dataValueB) : compareChunks(toString(dataValueA), toString(dataValueB), true);
}, {
    resolveDataValue: toLowerCase,
    sort: compareAlphanumeric
}));
/**
* Sorts rows with the built-in alphanumeric case sensitive strategy.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_alphanumericCaseSensitive = /* @__PURE__ */ constructSortFn({
    resolveDataValue: toString,
    sort: compareAlphanumeric
});
/**
* Sorts rows with the built-in text strategy.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_text = /* @__PURE__ */ constructSortFn({
    resolveDataValue: toLowerCase,
    sort: compareBasic
});
/**
* Sorts rows with the built-in text case sensitive strategy.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_textCaseSensitive = /* @__PURE__ */ constructSortFn({
    resolveDataValue: toString,
    sort: compareBasic
});
/**
* Sorts rows with the built-in datetime strategy.
*
* Invalid dates are ordered after valid ones.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_datetime = /* @__PURE__ */ constructSortFn({
    resolveDataValue: (dataValue)=>dataValue instanceof Date ? dataValue.getTime() : dataValue,
    sort: (dataValueA, dataValueB)=>dataValueA > dataValueB ? 1 : dataValueA < dataValueB ? -1 : Number(Number.isNaN(dataValueA)) - Number(Number.isNaN(dataValueB))
});
/**
* Sorts rows with the built-in basic strategy.
*
* This comparator returns ascending-order results; descending order is applied by the sorting row model.
*/ const sortFn_basic = /* @__PURE__ */ constructSortFn({
    sort: (dataValueA, dataValueB)=>{
        if (dataValueA === dataValueB) return 0;
        if (dataValueA > dataValueB) return 1;
        if (Number.isNaN(dataValueA)) return Number.isNaN(dataValueB) ? 0 : 1;
        return -1;
    }
});
function compareBasic(a, b) {
    return a === b ? 0 : a > b ? 1 : -1;
}
function toString(a) {
    return typeof a === "string" ? a : typeof a === "number" && isFinite(a) ? String(a) : "";
}
function toLowerCase(a) {
    return toString(a).toLowerCase();
}
function isDigit(charCode) {
    return (charCode ^ 48) <= 9;
}
function compareAlphanumeric(a, b) {
    return compareChunks(a, b);
}
function compareChunks(a, b, ignoreCase) {
    const aLen = a.length;
    const bLen = b.length;
    let ai = 0;
    let bi = 0;
    while(ai < aLen && bi < bLen){
        let ac = a.charCodeAt(ai);
        let bc = b.charCodeAt(bi);
        if (!isDigit(ac)) {
            if (ac !== bc || ac === 931) {
                if (isDigit(bc)) return ai ? 1 : -1;
                if (ignoreCase) {
                    if (ac > 127 || bc > 127) return compareChunks(a.toLowerCase(), b.toLowerCase());
                    ac += ac > 64 && ac < 91 ? 32 : 0;
                    bc += bc > 64 && bc < 91 ? 32 : 0;
                }
                if (ac !== bc) return ac > bc ? 1 : -1;
            }
            ai++;
            bi++;
            continue;
        }
        if (!isDigit(bc)) return ai ? -1 : 1;
        const aStart = ai;
        const bStart = bi;
        let aNumber = ac - 48;
        let bNumber = bc - 48;
        while(++ai < aLen && isDigit(ac = a.charCodeAt(ai)))aNumber = aNumber * 10 + ac - 48;
        while(++bi < bLen && isDigit(bc = b.charCodeAt(bi)))bNumber = bNumber * 10 + bc - 48;
        if (aNumber >= 1e15 && bNumber >= 1e15) {
            const aDigits = a.slice(aStart, ai).replace(/^0+/, "");
            const bDigits = b.slice(bStart, bi).replace(/^0+/, "");
            if (aDigits !== bDigits) return (aDigits.length === bDigits.length ? aDigits > bDigits : aDigits.length > bDigits.length) ? 1 : -1;
        } else if (aNumber !== bNumber) return aNumber > bNumber ? 1 : -1;
    }
    return countRemainingChunks(a, ai) - countRemainingChunks(b, bi);
}
function countRemainingChunks(str, index) {
    let count = 0;
    let wasDigit = index ? isDigit(str.charCodeAt(index - 1)) : void 0;
    for(; index < str.length; index++){
        const digit = isDigit(str.charCodeAt(index));
        if (digit !== wasDigit) count++;
        else if (!count) return 1;
        wasDigit = digit;
    }
    return count;
}
/**
* The built-in sorting function registry.
*
* Registering this full object opts out of tree-shaking: every built-in
* sorting function ends up in your bundle. Prefer importing the `sortFn_*`
* functions you actually use and registering just those in the `sortFns`
* slot, or passing them directly to the `sortFn` column option.
*
* @deprecated Import individual `sortFn_*` functions instead for a smaller
* bundle. This export still works and is not going away in v9, but built-in
* name resolution (including `sortFn: 'auto'`) only finds functions you
* register yourself.
*/ const sortFns = {
    alphanumeric: sortFn_alphanumeric,
    alphanumericCaseSensitive: sortFn_alphanumericCaseSensitive,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
    textCaseSensitive: sortFn_textCaseSensitive
};
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/helpers/tableFeatures.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "tableFeatures",
    ()=>tableFeatures
]);
// src/helpers/tableFeatures.ts
/**
* A helper function to help define the features that are to be imported and applied to a table instance.
* Use this utility to make it easier to have the correct type inference for the features that are being imported.
* **Note:** It is recommended to use this utility statically outside of a component.
*
* Alongside feature modules, this object carries everything else that is
* statically stitched into the table:
*
* - Row model factories (`sortedRowModel`, `filteredRowModel`, etc.)
* - Row model function registries (`sortFns`, `filterFns`, `aggregationFns`),
*   whose keys become the valid string values for `sortFn`, `filterFn`,
*   `globalFilterFn`, and `aggregationFn` with full inference
* - Type-only `tableMeta`/`columnMeta` slots for declaring per-table meta types
*   instead of using global declaration merging. The values are phantom
*   (ignored and stripped at runtime); only their types are used.
* @example
* ```
* import {
*   columnFilteringFeature,
*   createFilteredRowModel,
*   createSortedRowModel,
*   filterFn_includesString,
*   rowSortingFeature,
*   sortFn_alphanumeric,
*   sortFn_text,
*   tableFeatures,
* } from '@tanstack/react-table'
* const features = tableFeatures({
*   columnFilteringFeature,
*   rowSortingFeature,
*   filteredRowModel: createFilteredRowModel(),
*   sortedRowModel: createSortedRowModel(),
*   filterFns: { includesString: filterFn_includesString, myCustomFilterFn },
*   sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
*   tableMeta: {} as { updateData: (rowIndex: number, columnId: string, value: unknown) => void },
*   columnMeta: {} as { align?: 'left' | 'right' },
* });
* const table = useTable({ features, columns, data });
* ```
*/ function tableFeatures(features) {
    return features;
}
;
}),"[project]/node_modules/.pnpm/@tanstack+table-core@9.3.7/node_modules/@tanstack/table-core/dist/utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assignPrototypeAPIs",
    ()=>assignPrototypeAPIs,
    "assignTableAPIs",
    ()=>assignTableAPIs,
    "callMemoOrStaticFn",
    ()=>callMemoOrStaticFn,
    "cloneState",
    ()=>cloneState,
    "copyInstancePropertiesWithoutMemos",
    ()=>copyInstancePropertiesWithoutMemos,
    "flattenBy",
    ()=>flattenBy,
    "functionalUpdate",
    ()=>functionalUpdate,
    "getFunctionNameInfo",
    ()=>getFunctionNameInfo,
    "hasOwn",
    ()=>hasOwn,
    "isFunction",
    ()=>isFunction,
    "makeObjectMap",
    ()=>makeObjectMap,
    "makeStateUpdater",
    ()=>makeStateUpdater,
    "memo",
    ()=>memo,
    "setStateSlice",
    ()=>setStateSlice,
    "skipFirstRun",
    ()=>skipFirstRun,
    "stateSlicesEqual",
    ()=>stateSlicesEqual,
    "tableMemo",
    ()=>tableMemo
]);
// src/utils.ts
/**
* Applies a TanStack updater to a value.
*
* If the updater is a function it is called with the previous value; otherwise the updater value is returned directly.
*/ function functionalUpdate(updater, input) {
    return typeof updater === "function" ? updater(input) : updater;
}
/**
* Clones table state values while preserving non-plain objects.
*
* Plain objects and arrays are copied recursively so state updates can avoid mutating existing references.
*/ function cloneState(value) {
    if (Array.isArray(value)) return value.map(cloneState);
    if (value && typeof value === "object") {
        const proto = Object.getPrototypeOf(value);
        if (proto !== Object.prototype && proto !== null) return value;
        const copy = proto === null ? makeObjectMap() : {};
        const keys = Object.keys(value);
        for(let i = 0; i < keys.length; i++){
            const key = keys[i];
            Object.defineProperty(copy, key, {
                configurable: true,
                enumerable: true,
                value: cloneState(value[key]),
                writable: true
            });
        }
        return copy;
    }
    return value;
}
/**
* Copies prototype-instance own properties without carrying over lazy memo
* closures or the per-row cell cache, both of which are bound to the source
* instance (cached cells reference the source row).
*/ function copyInstancePropertiesWithoutMemos(target, source) {
    const keys = Object.keys(source);
    const targetRecord = target;
    for(let i = 0; i < keys.length; i++){
        const key = keys[i];
        if (!key.startsWith("_memo_") && key !== "_cellsCache") targetRecord[key] = source[key];
    }
    return target;
}
/**
* Creates an object intended only for string-keyed dictionary lookups.
*
* The null prototype keeps user-controlled ids such as `__proto__` and
* `hasOwnProperty` as plain data keys.
*/ function makeObjectMap() {
    return Object.create(null);
}
/**
* Checks whether an object owns a key, including null-prototype dictionaries.
*/ function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
}
/**
* Creates a table state updater for a single state slice.
*
* The updater writes through the table base atom for the slice and supports both value and functional updater forms.
*/ function makeStateUpdater(key, instance) {
    return (updater)=>{
        (instance.options.atoms?.[key] ?? instance.baseAtoms[key]).set((old)=>functionalUpdate(updater, old));
    };
}
/**
* Checks whether a value is an array or a plain (or null-prototype) object.
* Class instances, dates, and other exotic values compare by reference only,
* mirroring the `cloneState` plain-object policy.
*/ function isPlainContainer(value) {
    if (typeof value !== "object" || value === null) return false;
    if (Array.isArray(value)) return true;
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}
/**
* Returns every enumerable own key, including symbols and non-index array
* properties. Keeping key presence explicit distinguishes sparse array holes
* from entries whose value is `undefined`.
*/ function getEnumerableOwnKeys(value) {
    return Reflect.ownKeys(value).filter((key)=>Object.prototype.propertyIsEnumerable.call(value, key));
}
const MAX_STATE_COMPARE_DEPTH = 3;
/**
* Structurally compares two state slice values as deeply as stock feature
* state can nest and no deeper.
*
* Three container levels cover flat maps and arrays, arrays of state objects,
* array-valued filter values, and `columnResizing.columnSizingStart` tuples.
* Deeper containers and non-plain values compare by reference. A `false`
* result is always safe: the state update simply proceeds.
*/ function stateSlicesEqual(a, b) {
    return stateSlicesEqualAtDepth(a, b, MAX_STATE_COMPARE_DEPTH);
}
function stateSlicesEqualAtDepth(a, b, depth) {
    if (Object.is(a, b)) return true;
    if (depth <= 0 || !isPlainContainer(a) || !isPlainContainer(b)) return false;
    if (Array.isArray(a) || Array.isArray(b)) {
        if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    }
    const keysA = getEnumerableOwnKeys(a);
    const keysB = getEnumerableOwnKeys(b);
    if (keysA.length !== keysB.length) return false;
    const recordA = a;
    const recordB = b;
    for(let i = 0; i < keysA.length; i++){
        const key = keysA[i];
        if (!Object.prototype.propertyIsEnumerable.call(b, key)) return false;
        if (!stateSlicesEqualAtDepth(recordA[key], recordB[key], depth - 1)) return false;
    }
    return true;
}
/**
* Routes a state slice update through the slice's `on<State>Change` handler,
* preserving the owner's current reference for structural no-ops.
*
* Equality is evaluated inside the updater received by the state owner, never
* against the table's potentially stale controlled snapshot. This keeps
* same-tick updates composable in queued host containers such as React state,
* evaluates the original updater only when the owner applies it, and lets atom
* owners suppress notifications by returning their existing reference.
*
* A user-provided change handler is still invoked for a no-op because only that
* handler's state container can know its latest queued value. The guarded
* updater returns that container's previous reference, preventing a state write
* or render in state containers with identity bailout semantics.
*
* Hot-path slices that skip guarding entirely (selection maps that scale with
* row count, pointer-frequency resize state) call their change handler
* directly instead of routing through this util. Custom feature slices with a
* cheaper or semantic-aware comparison can pass `isEqual` to override the
* structural default.
*/ function setStateSlice(instance, key, updater, isEqual = stateSlicesEqual) {
    const onChangeKey = `on${key.charAt(0).toUpperCase()}${key.slice(1)}Change`;
    const onChange = instance.options[onChangeKey];
    if (!onChange) return;
    onChange((current)=>{
        const next = functionalUpdate(updater, current);
        return isEqual(current, next) ? current : next;
    });
}
/**
* Returns whether a value is a function.
*/ function isFunction(d) {
    return d instanceof Function;
}
/**
* Flattens a tree of nodes by recursively reading child nodes.
*
* The original nodes are preserved in depth-first order.
*/ function flattenBy(arr, getChildren) {
    const flat = [];
    const recurse = (subArr)=>{
        subArr.forEach((item)=>{
            flat.push(item);
            const children = getChildren(item);
            if (children.length) recurse(children);
        });
    };
    recurse(arr);
    return flat;
}
/**
* Creates a dependency-tracked memoized function for table internals.
*
* The memo recomputes only when its dependency tuple changes and can emit debug timing information.
*/ const memo = ({ fn, memoDeps, onAfterCompare, onAfterUpdate, onBeforeCompare, onBeforeUpdate })=>{
    let deps = [];
    let result;
    const memoizedFn = (depArgs)=>{
        onBeforeCompare?.();
        const newDeps = memoDeps?.(depArgs);
        let depsChanged = !newDeps || newDeps.length !== deps?.length;
        if (!depsChanged && newDeps) {
            for(let i = 0; i < newDeps.length; i++)if (newDeps[i] !== deps[i]) {
                depsChanged = true;
                break;
            }
        }
        onAfterCompare?.(depsChanged);
        if (!depsChanged) return result;
        deps = newDeps;
        onBeforeUpdate?.();
        result = fn(...newDeps ?? []);
        onAfterUpdate?.(result);
        return result;
    };
    return memoizedFn;
};
/**
* Wraps a callback so that its first invocation is skipped.
*
* Row-model `onAfterUpdate` hooks schedule auto-resets when their inputs
* change. The initial computation of a row model is not a change, so state
* resets must not fire for it — otherwise merely reading a row model on mount
* would wipe initial or controlled state.
*/ function skipFirstRun(fn) {
    let hasRun = false;
    return ()=>{
        if (!hasRun) {
            hasRun = true;
            return;
        }
        fn();
    };
}
/**
* Creates a table-aware memoized function.
*
* This wraps `memo` with table debug options and feature metadata so row models and derived APIs can share consistent diagnostics.
*/ function tableMemo({ feature, fnName, objectId, onAfterUpdate, table, ...memoOptions }) {
    const onAfterUpdateHandler = onAfterUpdate ? ()=>{
        const { schedule, untrack } = table._reactivity;
        schedule(()=>untrack(()=>onAfterUpdate()));
    } : void 0;
    if ("TURBOPACK compile-time truthy", 1) {
        let startCalcTime;
        let endCalcTime;
        let runCount = 0;
        const { debugAll } = table.options;
        const { parentName } = getFunctionNameInfo(fnName, ".");
        const debugByParent = table.options[`debug${(parentName != "table" ? parentName + "s" : parentName).replace(parentName, parentName.charAt(0).toUpperCase() + parentName.slice(1))}`];
        const debugByFeature = feature ? table.options[`debug${feature.charAt(0).toUpperCase() + feature.slice(1)}`] : false;
        const debug = debugAll || debugByParent || debugByFeature;
        const logTime = (time, depsChanged)=>{
            const runType = runCount === 0 ? "(1st run)" : depsChanged ? "(rerun #" + runCount + ")" : "(cache)";
            runCount++;
            console.groupCollapsed(`%c⏱ ${`${time.toFixed(1)} ms`.padStart(12)} %c${runType}%c ${fnName}%c ${objectId ? `(${fnName.split(".")[0]}Id: ${objectId})` : ""}`, `font-size: .6rem; font-weight: bold; ${depsChanged ? `color: hsl(
        ${Math.max(0, Math.min(120 - Math.log10(time) * 60, 120))}deg 100% 31%);` : ""} `, `color: ${runCount < 2 ? "#FF00FF" : "#FF1493"}`, "color: #666", "color: #87CEEB");
            console.info({
                feature,
                state: table.store.state,
                deps: memoOptions.memoDeps?.toString()
            });
            console.trace();
            console.groupEnd();
        };
        return memo({
            ...memoOptions,
            onBeforeCompare: ()=>{},
            onAfterCompare: (depsChanged)=>{},
            onBeforeUpdate: ()=>{
                if (debug) startCalcTime = performance.now();
            },
            onAfterUpdate: ()=>{
                if (debug) {
                    endCalcTime = performance.now();
                    const executionTime = Math.round((endCalcTime - startCalcTime) * 100) / 100;
                    logTime(executionTime, true);
                }
                onAfterUpdateHandler?.();
            }
        });
    }
    //TURBOPACK unreachable
    ;
}
/**
* Assumes that a function name is in the format of `parentName_fnKey` and returns the `fnKey` and `fnName` in the format of `parentName.fnKey`.
*
* Splits on the first separator only, so an internal API name such as
* `table__expandRows` has the `fnKey` `_expandRows`.
*/ function getFunctionNameInfo(staticFnName, splitBy = "_") {
    const [parentName, fnKey] = staticFnName.replace(splitBy, " ").split(" ");
    return {
        fnKey,
        fnName: `${parentName}.${fnKey}`,
        parentName
    };
}
/**
* Assigns Table API methods directly to the table instance.
* Unlike row/cell/column/header, the table is a singleton so methods are assigned directly.
*/ function assignTableAPIs(feature, table, apis) {
    for (const [staticFnName, { fn, memoDeps }] of Object.entries(apis)){
        const { fnKey, fnName } = getFunctionNameInfo(staticFnName);
        table[fnKey] = memoDeps ? tableMemo({
            memoDeps,
            fn,
            fnName,
            table,
            feature
        }) : fn;
    }
}
/**
* Assigns API methods to a prototype object for memory-efficient method sharing.
* All instances created with this prototype will share the same method references.
*
* For memoized methods, the memo state is lazily created and stored on each instance.
* This provides the best of both worlds: shared method code + per-instance caching.
*/ function assignPrototypeAPIs(feature, prototype, table, apis) {
    for (const [staticFnName, { fn, memoDeps }] of Object.entries(apis)){
        const { fnKey, fnName } = getFunctionNameInfo(staticFnName);
        if (memoDeps) {
            const memoKey = `_memo_${fnKey}`;
            prototype[fnKey] = function(...args) {
                if (!this[memoKey]) {
                    const self = this;
                    this[memoKey] = tableMemo({
                        memoDeps: (depArgs)=>memoDeps(self, depArgs),
                        fn: (...deps)=>fn(self, ...deps),
                        fnName,
                        objectId: self.id,
                        table,
                        feature
                    });
                }
                return this[memoKey](...args);
            };
        } else prototype[fnKey] = function(...args) {
            return fn(this, ...args);
        };
    }
}
/**
* Looks to run the memoized function with the builder pattern on the object if it exists, otherwise fall back to the static method passed in.
*/ function callMemoOrStaticFn(obj, fnKey, staticFn, ...args) {
    return obj[fnKey]?.(...args) ?? staticFn(obj, ...args);
}
;
})]);})()

//# sourceMappingURL=0s2v_%40tanstack_table-core_dist_0-cdpif47l91a._.js.map