// src/components/MultiSelectDropdown.jsx
import React, { useState } from 'react';
import './assets/MultiSelectDropdown.css'; // for styling
import usePerfLogger from '../hooks/usePerfLogger'; // ✅ Import perf hook

const MultiSelectDropdown = ({ options }) => {
  const perf = usePerfLogger('dropdown'); // ✅ Initialize logger

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);

  const handleSelect = (option) => {
    if (selected.find((s) => s.id === option.id)) return;
    if (selected.length >= 10) return;

    perf.time('select'); // ✅ Start timer
    setSelected([...selected, option]);
    perf.timeEnd('select'); // ✅ End timer
  };

  const handleRemove = (id) => {
    setSelected(selected.filter((item) => item.id !== id));
  };

  perf.time('filter'); // ✅ Start filter timer
  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(query.toLowerCase()) &&
    !selected.some((s) => s.id === option.id)
  );
  perf.timeEnd('filter'); // ✅ End filter timer

  return (
    <div className="dropdown-container">
      <input
        type="text"
        placeholder="Search and select..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="dropdown-input"
      />

      {query && (
        <ul className="dropdown-options">
          {filteredOptions.slice(0, 20).map((option) => (
            <li
              key={option.id}
              onClick={() => handleSelect(option)}
              className="dropdown-option"
            >
              {option.name}
            </li>
          ))}
        </ul>
      )}

      <div className="selected-items">
        <strong>Selected ({selected.length}/10):</strong>
        <ul>
          {selected.map((item) => (
            <li key={item.id}>
              {item.name}
              <button onClick={() => handleRemove(item.id)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MultiSelectDropdown;
