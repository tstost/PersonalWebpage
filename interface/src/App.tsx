import { Outlet } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import AppHeader from "./components/app-header/app-header.tsx";
import './app.css';
import 'primeicons/primeicons.css';
import * as React from "react";

const App: React.FC = () => {
  return (
    <PrimeReactProvider>
      <header>
        <AppHeader />
      </header>

      <main>
        <Outlet />
      </main>
    </PrimeReactProvider>
  );
};

export default App;
