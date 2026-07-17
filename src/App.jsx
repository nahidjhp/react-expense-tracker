import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { DataProvider } from './context/DataContext.jsx';
import AuthScreen from './components/AuthScreen.jsx';
  import AppShell from './components/AppShell.jsx';

function Root() {
  const { user } = useAuth();
  if (!user) return <AuthScreen />;
  return (
    <DataProvider>
      <AppShell />
    </DataProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}
