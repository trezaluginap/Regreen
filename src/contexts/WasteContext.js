import React, {createContext, useState, useContext} from 'react';

// Membuat konteks untuk Waste Stats
const WasteContext = createContext();

// Provider untuk mengelola state statistik limbah
export const WasteProvider = ({children}) => {
  const [wasteStats, setWasteStats] = useState({
    byCategory: [],
    byStatus: [],
    addedPerMonth: [],
  });

  const updateWasteStats = newStats => {
    setWasteStats(prevStats => ({
      ...prevStats,
      ...newStats,
    }));
  };

  return (
    <WasteContext.Provider value={{wasteStats, updateWasteStats}}>
      {children}
    </WasteContext.Provider>
  );
};

// Hook untuk mengakses konteks
export const useWasteContext = () => useContext(WasteContext);
