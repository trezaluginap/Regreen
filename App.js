import 'react-native-gesture-handler'; // Harus diimpor di bagian paling atas file
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
// Pastikan path ini benar

const App = () => {
  return <AppNavigator />;
};

export default App;
