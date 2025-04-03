import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.tsx';

const User: FC = () => {
    const navigate = useNavigate();

    function logOut() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('username');
            localStorage.removeItem('password');
            localStorage.setItem('loggedIn', 'false');
            localStorage.removeItem('firstName');
            navigate('/');
        }
    }

    return (
        <main>
            {localStorage.getItem('loggedIn') == 'true' ? (
                <div className="p-10 text-center">
                    <p className="pb-10">Hi, {localStorage.getItem('firstName')}.</p>
                    <Button
                        type="submit"
                        variant="suggested"
                        text="Logout"
                        className="m-auto"
                        onClick={logOut}
                    />
                </div>
            ) : (
                <></>
            )}
        </main>
    );
};

export default User;
