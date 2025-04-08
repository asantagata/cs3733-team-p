import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext.tsx';
import Button from '../components/Button.tsx';

const User: FC = () => {
    const navigate = useNavigate();

    const { user, logout } = useAuth();
    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <main>
            <div className="p-10 text-center">
                <p className="pb-10">Hi, {user?.firstName}.</p>
                <Button
                    type="submit"
                    variant="suggested"
                    text="Logout"
                    className="m-auto"
                    onClick={handleLogout}
                />
            </div>
        </main>
    );
};

export default User;
