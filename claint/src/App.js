import './App.css';
import Game from './component/Game'
import User from './component/User'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from './component/Layout';
function App() {
  return (
    <Router>
      <Routes>
      <Route path="/" element={<Layout />} >
        <Route path="/" element={<User />} ></Route>
        <Route path="play" element={<Game />} ></Route>
        </Route>
      </Routes>
    </Router>
    // <User />

  );
}

export default App;
