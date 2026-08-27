import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from './components/MainLayout';
import { KidsLayout } from './components/kids/KidsLayout';
import { Clube } from './screens/main/Clube';
import { ClicTempo } from './screens/main/ClicTempo';
import { Destemperados } from './screens/main/Destemperados';
import { Games } from './screens/main/Games';
import { Home } from './screens/main/Home';
import { IA } from './screens/main/IA';
import { Noticias } from './screens/main/Noticias';
import { Videos } from './screens/main/Videos';
import { KidsInicio } from './screens/kids/Inicio';
import { KidsJogos } from './screens/kids/Jogos';
import { KidsPais } from './screens/kids/Pais';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/destemperados" element={<Destemperados />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/clube" element={<Clube />} />
        <Route path="/clictempo" element={<ClicTempo />} />
        <Route path="/ia" element={<IA />} />
        <Route path="/games" element={<Games />} />
      </Route>

      <Route element={<KidsLayout />}>
        <Route path="/kids" element={<KidsInicio />} />
        <Route path="/kids/jogos" element={<KidsJogos />} />
        <Route path="/kids/pais" element={<KidsPais />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
