import react, { useMemo, useState, useCallback } from 'react';
import './DataTable.scss';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import EditCustomerDialog from './EditCustomerDialog';
import type { Row } from './types';

type Props = {
  data: Row[];
  onEdit?: (row: Row) => void;
};

const DataTable: react.FC<Props> = ({ data, onEdit }) => {
  const [sorting, setSorting] = useState<any>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<Row | null>(null);
  const [countryFilterOpen, setCountryFilterOpen] = useState(false);
  const [countryFilter, setCountryFilter] = useState<Set<string>>(new Set());

  const handleEdit = useCallback((row: Row) => {
    setEditingRow(row);
    setModalOpen(true);
  }, []);

  const columns = useMemo<ColumnDef<Row>[]>(
    () => [
      { accessorKey: 'id', header: 'ID' },
      {
        accessorKey: 'entity',
        header: 'Entity',
        cell: info => <a className="entity-link">{String(info.getValue() ?? '-')}</a>
      },
      {
        accessorKey: 'gender',
        header: 'Gender',
        cell: info => {
          const g = String(info.getValue() ?? '').toLowerCase();
          return <span className={`gender-chip ${g}`}>{String(info.getValue() ?? '-')}</span>
        }
      },
      { accessorKey: 'requestDate', header: 'Request date' },
      {
        accessorKey: 'country',
        header: () => (
          <div className="column-with-filter">
            <span>Country</span>
            <button className="filter-trigger" onClick={() => setCountryFilterOpen(v => !v)} title="Filter">▾</button>
          </div>
        )
      },
      {
        id: 'actions',
        header: '',
        cell: info => (
          <button className="edit-btn" onClick={() => handleEdit(info.row.original as Row)} title="Edit">✏️</button>
        ),
      },
    ],
    [handleEdit]
  );

  const filteredData = useMemo(() => {
    if (!countryFilter || countryFilter.size === 0) return data || [];
    return (data || []).filter(d => countryFilter.has(d.country || ''));
  }, [data, countryFilter]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });

  const countryOptions = useMemo(() => {
    const list = (data || []).map(d => d.country).filter(Boolean) as string[];
    return Array.from(new Set(list));
  }, [data]);

  const handleSave = useCallback((updated: Row) => {
    // notify parent
    onEdit?.(updated);
    setModalOpen(false);
    setEditingRow(null);
  }, [onEdit]);

  const handleCancel = useCallback(() => {
    setModalOpen(false);
    setEditingRow(null);
  }, []);

  return (
    <div className="sample-table">
      <div className="table-controls">
        <div className="controls-left">Showing {table.getRowModel().rows.length} rows</div>
        <div className="controls-right">
          <label>Page size: </label>
          <select
            value={table.getState().pagination.pageSize}
            onChange={e => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 50].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {countryFilterOpen && (
          <div className="country-filter-panel">
            {(countryOptions || []).map(c => (
              <label key={c} className="country-filter-item">
                <input
                  type="checkbox"
                  checked={countryFilter.has(c)}
                  onChange={e => {
                    setCountryFilter(prev => {
                      const next = new Set(prev);
                      if (e.target.checked) next.add(c); else next.delete(c);
                      return next;
                    })
                  }}
                />
                <span>{c}</span>
              </label>
            ))}
            <div className="country-filter-actions">
              <button className="clear-filter" onClick={() => setCountryFilter(new Set())}>Clear</button>
            </div>
          </div>
        )}
      </div>

      <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} onClick={header.column.getToggleSortingHandler()}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  <span>
                    {header.column.getIsSorted() === 'asc' ? ' 🔼' : header.column.getIsSorted() === 'desc' ? ' 🔽' : ''}
                  </span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          Previous
        </button>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          Next
        </button>
      </div>
      <EditCustomerDialog
        open={modalOpen}
        initialRow={editingRow}
        options={countryOptions}
        onClose={handleCancel}
        onSave={handleSave}
      />
    </div>
  );
};

export default DataTable;
