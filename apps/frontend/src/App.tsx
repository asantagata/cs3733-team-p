import { FC } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Nav from './components/Nav.tsx';
import Index from './routes/Index.tsx';
import Map from './routes/Map.tsx';
import Requests from './routes/Requests.tsx';
import User from './routes/User.tsx';
import NotFound from './routes/NotFound.tsx';
import Directory from './routes/Directory.tsx';
import Login from './routes/Login.tsx';

const App: FC = () => (
    <BrowserRouter>
        <Nav />
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/map" element={<Map />} />
            <Route path="/map/directory" element={<Directory />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/user" element={<User />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </BrowserRouter>
);

export default App;
