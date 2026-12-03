
import './App.css';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;


