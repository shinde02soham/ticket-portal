
import React from 'react';
import './SearchFilter.css';

function SearchFilter({
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  setCurrentPage
}) {
  return (
    <div className="search-filter">
      <input
        placeholder="Search Ticket"
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select
        value={filterStatus}
        onChange={e => {
          setFilterStatus(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="All">All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="Closed">Closed</option>
      </select>
    </div>
  );
}

export default SearchFilter;
