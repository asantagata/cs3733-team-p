import { FC } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Nav from './components/Nav.tsx';
import Index from './routes/Index.tsx';
import Map from './routes/Map.tsx';
import Requests from './routes/Requests.tsx';
import User from './routes/User.tsx';

const App: FC = () => (
    <BrowserRouter>
        <Nav />
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/map" element={<Map />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/user" element={<User />} />
        </Routes>
    </BrowserRouter>
);

export default App;
