import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { Header } from './Components/Header/Header';
import { Board } from './Pages/Board/Board';

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Board />} />
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
