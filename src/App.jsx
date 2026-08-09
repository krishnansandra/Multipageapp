import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Users from './pages/Users';
import UserDetail from './pages/UserDetail';
import Footer from './pages/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/users" element={<Users />} />

          <Route
            path="/users/:id"
            element={<UserDetail />}
          />

        </Routes>
      </main>
      <Footer/>
    </>
  );
}

export default App;