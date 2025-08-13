// src/App.tsx
import React, { useState } from 'react';
import BarcodeScanner from './components/BarcodeScanner';
import './App.css';

interface ScanResult {
  id: number;
  barcode: string;
  timestamp: string;
}

function App() {
  const [scannedCodes, setScannedCodes] = useState<ScanResult[]>([]);

  const handleScan = (result: string) => {
    const newScan = {
      id: scannedCodes.length + 1,
      barcode: result,
      timestamp: new Date().toLocaleString(),
    };
    setScannedCodes((prevCodes) => [...prevCodes, newScan]);
  };

  return (
    <div className="App">
      <h1>Escáner de Códigos de Barras</h1>
      <BarcodeScanner onScan={handleScan} />
      
      <h2>Resultados de Escaneo</h2>
      <table className="scans-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Código de Barras</th>
            <th>Hora de Escaneo</th>
          </tr>
        </thead>
        <tbody>
          {scannedCodes.map((scan) => (
            <tr key={scan.id}>
              <td>{scan.id}</td>
              <td>{scan.barcode}</td>
              <td>{scan.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
