// src/App.js
import React from 'react';
import MultiSelectDropdown from './components/MultiSelectDropdown';
import parameters from './components/data/parameterData.json'; // ✅ <-- import the JSON file

function App() {
  return (
    <div className="App">
      <h2>Multi-Select Dropdown (Max 10)</h2>
      <MultiSelectDropdown options={parameters} /> {/* ✅ pass as prop */}
    </div>
  );
}

export default App;
