import React, { useState } from 'react'
import LocationSearchInput from './LocationSearchInput'

export default function SearchBar({ onSearch }) {
  const [from, setFrom] = useState({ name: '', code: '', fullName: '' });
  const [to, setTo] = useState({ name: '', code: '', fullName: '' });
  const [date, setDate] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSearch({ from: from.name, to: to.name, date });
  };

  return (
    <form onSubmit={submit} className="mt-6 flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <LocationSearchInput
          value={from}
          onChange={setFrom}
          placeholder="From..."
          excludeLocation={to}
        />
      </div>
      <div className="flex-1">
        <LocationSearchInput
          value={to}
          onChange={setTo}
          placeholder="To..."
          excludeLocation={from}
        />
      </div>
      <input 
        value={date} 
        onChange={(e) => setDate(e.target.value)} 
        type="date" 
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      />
      <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Search</button>
    </form>
  )
}
