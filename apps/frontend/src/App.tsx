import { FC } from 'react';
import { Routes, Route, BrowserRouter, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext.tsx';
import Nav from './components/Nav.tsx';
import Index from './routes/Index.tsx';
import Map from './routes/Map.tsx';
import Requests from './routes/Requests.tsx';
import User from './routes/User.tsx';
import NotFound from './routes/NotFound.tsx';
import Login from './routes/Login.tsx';
import Employee from './routes/Employee.tsx';
import Servicereqs from './routes/Servicereqs.tsx';
import Assigned from './routes/Assigned.tsx';
import RequestData from './routes/RequestData.tsx';
import DirectoryCSV from './routes/DirectoryCSV.tsx';
import DirectoryView from './routes/DirectoryView.tsx';

const ProtectedRoute: FC = () => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? <Outlet /> : <NotFound />;
};

const App: FC = () => (
    <AuthProvider>
        <BrowserRouter>
            <Nav />
            <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/map" element={<Map />} />
                    <Route path="/requests" element={<Requests />} />
                    <Route path="/user" element={<User />} />
                    <Route path="/employee" element={<Employee />} />
                    <Route path="/servicereqs" element={<Servicereqs />} />
                    <Route path="/assigned" element={<Assigned />} />
                    <Route path="/requestdata" element={<RequestData />} />
                    <Route path="/directory/csv" element={<DirectoryCSV />} />
                    <Route path="/directory/view" element={<DirectoryView />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    </AuthProvider>
);

export default App;
