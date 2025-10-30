import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Scene from './pages/Scene';
import Player from './pages/Player';
import Cards from './pages/Cards';
import NFT from './pages/NFT';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/scene" element={<Scene />} />
        <Route path="/player" element={<Player />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/nft" element={<NFT />} />
      </Routes>
    </Router>
  );
}

export default App;
