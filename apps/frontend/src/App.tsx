import { FC, useEffect } from 'react';
import { Routes, Route, BrowserRouter, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext.tsx';
import LoginForm, { LoginFormProvider } from './components/LoginForm.tsx';
import Nav from './components/Nav.tsx';
import Index from './routes/Index.tsx';
import Map from './routes/Map.tsx';
import User from './routes/User.tsx';
import About from './routes/About.tsx';
import Credits from './routes/Credits.tsx';
import NotFound from './routes/NotFound.tsx';
import Employee from './routes/Employee.tsx';
import Servicereqs from './routes/Servicereqs.tsx';
import Assigned from './routes/Assigned.tsx';
import RequestData from './routes/RequestData.tsx';
import DirectoryCSV from './routes/DirectoryCSV.tsx';
import Editor from './routes/Editor.tsx';
import { initializeTheme } from './colorUtils.ts';

const ProtectedRoute: FC = () => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? <Outlet /> : <NotFound />;
};

const App: FC = () => {
    useEffect(() => {
        initializeTheme();
    }, []);

    return (
        <AuthProvider>
            <LoginFormProvider>
                <BrowserRouter>
                    <Nav />
                    <LoginForm />
                    <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/map" element={<Map />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/credits" element={<Credits />} />

                        <Route element={<ProtectedRoute />}>
                            <Route path="/user" element={<User />} />
                            <Route path="/employee" element={<Employee />} />
                            <Route path="/servicereqs" element={<Servicereqs />} />
                            <Route path="/assigned" element={<Assigned />} />
                            <Route path="/requestdata" element={<RequestData />} />
                            <Route path="/csv" element={<DirectoryCSV />} />
                            <Route path="/editor" element={<Editor />} />
                        </Route>

                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </BrowserRouter>
            </LoginFormProvider>
        </AuthProvider>
    );
};

export default App;
