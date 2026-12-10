import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import StudentDetail from './pages/StudentDetail';
import useFavorites from './hooks/useFavorites';
import './App.css';

function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar favoritesCount={favorites.length} />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/students"
              element={
                <Students
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route path="/students/:id" element={<StudentDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
