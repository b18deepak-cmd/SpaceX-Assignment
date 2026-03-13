import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './Components/Header/Header';
import LaunchList from './Components/LaunchList/LaunchList';
import LaunchDetails from './Components/LaunchDetails/LaunchDetails';

const App = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  return (
    <BrowserRouter>
      <Header
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
      />

      <Routes>
        <Route
          path="/"
          element={<LaunchList search={search} filter={filter} />}
        />

        <Route path="/launch/:id" element={<LaunchDetails />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
