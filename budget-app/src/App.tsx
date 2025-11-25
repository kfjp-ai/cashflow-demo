import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BudgetProvider } from './context/BudgetContext';
import Layout from './components/Layout';
import InputData from './pages/InputData';
import Overview from './pages/Overview';
import Reports from './pages/Reports';

function App() {
  return (
    <BudgetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/input" replace />} />
            <Route path="input" element={<InputData />} />
            <Route path="overview" element={<Overview />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BudgetProvider>
  );
}

export default App;
