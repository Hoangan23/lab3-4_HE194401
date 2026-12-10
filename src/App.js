import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StudentDetail from './pages/StudentDetail';
import Students from './pages/Students';
import studentRecords from './data/student';
import useFavorites from './hooks/useFavorites';
import './App.css';

const students = studentRecords.filter((student) => student.name.trim());

function App() {
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Navbar favoriteCount={favoriteIds.length} />
      <main className="container page">
        <Routes>
          <Route path="/" element={<Home students={students} />} />
          <Route
            path="/students"
            element={
              <Students
                students={students}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/students/:id" element={<StudentDetail students={students} />} />
          <Route path="/student" element={<Navigate to="/students" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
