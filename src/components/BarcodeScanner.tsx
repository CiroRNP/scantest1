// src/components/BarcodeScanner.tsx
import React from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';

interface BarcodeScannerProps {
  onScan: (result: string) => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan }) => {
  return (
    <Scanner
      onScan={(result) => {
        if (result && result.length > 0) {
          onScan(result[0].rawValue);
        }
      }}
      onError={(error) => {
        console.error(error);
      }}
    />
  );
};

export default BarcodeScanner;