import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Card from './Card.tsx';
import Input from './Input';
import Button from './Button';
import H from './H.tsx';

const LoginForm: FC<{onCancel: () => void}> = ({onCancel}: {onCancel: () => void}) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const erroneousInputClassName =
        'placeholder-red-300 border-red-300 hover:border-red-400 outline-red-400';
    const defaultInvalidMsgClassName = 'hidden';
    const erroneousInvalidMsgClassName = 'text-red-400 text-sm text-left';
    const [inputClassName, setInputClassName] = useState('');
    const [invalidMsgClassName, setInvalidMsgClassName] = useState(defaultInvalidMsgClassName);

    function submitLoginForm(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const loginSuccessful = login(username, password);

        if (loginSuccessful) {
            navigate('/map');
        } else {
            setInputClassName(erroneousInputClassName);
            setInvalidMsgClassName(erroneousInvalidMsgClassName);
        }
    }

    return (
        <Card className="m-auto w-100">
            <form className="flex flex-col gap-4" onSubmit={submitLoginForm}>
                <H variant={4} text="Staff Login" className="text-center mb-4" />
                <Input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => {
                        setUsername(e.target.value);
                        setInputClassName('');
                        setInvalidMsgClassName(defaultInvalidMsgClassName);
                    }}
                    className={inputClassName}
                />
                <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setInputClassName('');
                        setInvalidMsgClassName(defaultInvalidMsgClassName);
                    }}
                    className={inputClassName}
                />
                <p className={invalidMsgClassName}>Invalid login</p>
                <div className='grid grid-cols-2 w-100% gap-4'>
                    <Button variant='regular' text='Cancel' className='mt-2' onClick={onCancel} />
                    <Button type="submit" variant="suggested" text="Login" className="mt-2" />
                </div>
            </form>
        </Card>
    );
};

export default LoginForm;
