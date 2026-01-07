import { Routes, Route } from 'react-router-dom';
import LandingPage from './views/LandingPage';
import SignUp from './views/SignUp';
import HomePage from './HomePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home/*" element={<HomePage />} />
    </Routes>
  );
}

export default App;
