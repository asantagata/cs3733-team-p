import { FC } from 'react';
import LoginForm from '../components/LoginForm.tsx';

const Login: FC = () => (
    <main className="p-10">
        {localStorage.getItem('loggedIn') == 'true' ? <></> : <LoginForm />}
    </main>
);

export default Login;
