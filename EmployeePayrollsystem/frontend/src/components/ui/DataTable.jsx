import React from 'react';
import { Search, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import GlassCard from './GlassCard';

const DataTable = ({ title, columns, data, onSearch, onExport }) => {
  return (
    <GlassCard className="p-0 overflow-hidden">
      <div className="p-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <h5 className="mb-0 fw-semibold">{title}</h5>
        <div className="d-flex align-items-center gap-2">
          <div className="position-relative">
            <Search size={16} className="position-absolute text-muted" style={{ left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              className="form-control-custom form-control-sm" 
              placeholder="Search..." 
              style={{ paddingLeft: '32px' }}
              onChange={(e) => onSearch && onSearch(e.target.value)}
            />
          </div>
          <button onClick={onExport} className="btn btn-light btn-sm d-flex align-items-center gap-2 border">
            <Download size={16} /> Export
          </button>
        </div>
      </div>
      
      <div className="table-responsive">
        <table className="table table-hover mb-0" style={{ backgroundColor: 'transparent' }}>
          <thead className="bg-light">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="border-bottom text-muted fw-medium py-3 px-4" style={{ fontSize: '0.85rem', textTransform: 'uppercase' }}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="align-middle py-3 px-4 border-bottom">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center py-5 text-muted">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-3 border-top d-flex justify-content-between align-items-center bg-light">
        <span className="text-muted" style={{ fontSize: '0.85rem' }}>Showing 1 to 10 of {data.length} entries</span>
        <div className="d-flex gap-1">
          <button className="btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center p-1" disabled><ChevronLeft size={16} /></button>
          <button className="btn btn-sm btn-primary-custom d-flex align-items-center justify-content-center p-1 px-2">1</button>
          <button className="btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center p-1 px-2">2</button>
          <button className="btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center p-1"><ChevronRight size={16} /></button>
        </div>
      </div>
    </GlassCard>
  );
};

export default DataTable;
