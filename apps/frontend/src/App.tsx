//import { FC, useEffect } from 'react';
import { useEffect } from 'react';
//import { Routes, Route, BrowserRouter, Outlet, useNavigate } from 'react-router-dom';
import { Outlet, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './components/AuthContext.tsx';
// import LoginForm, { LoginFormProvider } from './components/LoginForm.tsx';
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
import Requests from './routes/Requests.tsx';
import DirectoryCSV from './routes/DirectoryCSV.tsx';
import Editor from './routes/Editor.tsx';
import TowerDefense from './routes/TowerDefense.tsx';
import TDLandingPage from './routes/TDLandingPage.tsx';
import Forum from './routes/Forum.tsx';
import { initializeTheme } from './colorUtils.ts';
import Chart from './components/Chart.tsx';
import ProtectedPage from './components/ProtectedPage.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Auth0Provider } from '@auth0/auth0-react';

// const ProtectedRoute: FC = () => {
//     const { isAuthenticated } = useAuth();
//     return isAuthenticated ? <Outlet /> : <NotFound />;
// };
//
// const App: FC = () => {
//     useEffect(() => {
//         initializeTheme();
//     }, []);
//
//     return (
//         <AuthProvider>
//             <LoginFormProvider>
//                 <BrowserRouter>
//                     <Nav />
//                     <LoginForm />
//                     <Routes>
//                         <Route path="/" element={<Index />} />
//                         <Route path="/map" element={<Map />} />
//
//                         <Route element={<ProtectedRoute />}>
//                             <Route path="/user" element={<User />} />
//                             <Route path="/employee" element={<Employee />} />
//                             <Route path="/servicereqs" element={<Servicereqs />} />
//                             <Route path="/assigned" element={<Assigned />} />
//                             <Route path="/requestdata" element={<Requests />} />
//                             <Route path="/csv" element={<DirectoryCSV />} />
//                             <Route path="/editor" element={<Editor />} />
//                         </Route>
//
//                         <Route path="*" element={<NotFound />} />
//                     </Routes>
//                 </BrowserRouter>
//             </LoginFormProvider>
//         </AuthProvider>
//     );
// };
//
function App() {
    useEffect(() => {
        initializeTheme();
    }, []);

    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <NotFound />,
            element: <Root />,
            children: [
                {
                    path: '',
                    element: <Index />,
                },
                {
                    path: '/map',
                    errorElement: <NotFound />,
                    element: <Map />,
                },
                {
                    path: '/about',
                    errorElement: <NotFound />,
                    element: <About />,
                },
                {
                    path: '/credits',
                    errorElement: <NotFound />,
                    element: <Credits />,
                },

                {
                    path: '/user',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={User} allowedNicknames={[]}/>,
                },
                {
                    path: '/employee',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Employee} allowedNicknames={['softengd25p', 'admind25p', 'staffd25p']}/>,
                },
                {
                    path: '/servicereqs',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Servicereqs} allowedNicknames={['softengd25p', 'admind25p', 'staffd25p']}/>,
                },
                {
                    path: '/assigned',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Assigned} allowedNicknames={['softengd25p', 'admind25p', 'staffd25p']}/>,
                },
                {
                    path: '/requestdata',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Requests} allowedNicknames={['softengd25p', 'admind25p', 'staffd25p']}/>,
                },
                {
                    path: '/csv',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={DirectoryCSV} allowedNicknames={['softengd25p', 'admind25p']}/>,
                },
                {
                    path: '/editor',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Editor} allowedNicknames={['softengd25p', 'admind25p']}/>,
                },
                {
                    path: '/forum',
                    errorElement: <NotFound />,
                    element: <ProtectedPage Page={Forum} allowedNicknames={[]}/>
                },
                {
                    path: '/game',
                    errorElement: <NotFound />,
                    element: <TDLandingPage />
                },
                {
                    path: '/td',
                    errorElement: <NotFound />,
                    element: <TowerDefense />,
                }
            ],
        },
    ]);

    return (
        // <GraphStateProvider>
        <RouterProvider router={router} />
        // </GraphStateProvider>
    );

    function Root() {
        const navigate = useNavigate();

        return (
            <Auth0Provider
                useRefreshTokens
                cacheLocation="localstorage"
                domain="dev-6sg6nqxqhfittb6l.us.auth0.com"
                clientId="QOMPVduI6WQcjafGUKUjPotsv0u5daak"
                onRedirectCallback={(appState) => {
                    navigate(appState?.returnTo || window.location.pathname);
                }}
                authorizationParams={{
                    redirect_uri: window.location.origin,
                    audience: '/api',
                    scope: 'open profile email offline_access',
                }}
            >
                <div className="w-full flex flex-col">
                    <Nav />
                    <Outlet />
                </div>
            </Auth0Provider>
        );
    }
}

export default App;
