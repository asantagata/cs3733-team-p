import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import Input from './Input';
import Button from './Button';
import User from '../routes/User.tsx';
import { Route } from 'react-router-dom';

interface User {
    username: string;
    password: string;
    firstName: string;
}

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const defaultInputClassName = 'transition-all';
    const erroneousInputClassName = 'transition-all outline outline-red-400 bg-red-50 hover:bg-red-100 placeholder-red-300';
    const defaultInvalidMsgClassName = 'hidden';
    const erroneousInvalidMsgClassName = 'text-red-400 text-sm';
    const [inputClassName, setInputClassName] = useState(defaultInputClassName);
    const [invalidMsgClassName, setInvalidMsgClassName] = useState(defaultInvalidMsgClassName);

    function submitLoginForm(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const validLogins: User[] = [
            { username: 'jjburke', password: 'j', firstName: 'Jack' },
            { username: 'ccorpuz1', password: 'c', firstName: 'Caleb' },
            { username: 'madunn', password: 'm', firstName: 'Matt' },
            { username: 'rmgriffin', password: 'r', firstName: 'Ryan' },
            { username: 'pdo', password: 'm', firstName: 'Mai' },
            { username: 'menicolas', password: 'm', firstName: 'Michael' },
            { username: 'jrperveiler', password: 'j', firstName: 'Jack' },
            { username: 'ajsantagata', password: 'a', firstName: 'Alex' },
            { username: 'esshanbaum', password: 'e', firstName: 'Ethan' },
            { username: 'ztong', password: 'c', firstName: 'Chris' },
        ];
        const matchingLogins: User[] = validLogins.filter(
            (u) => u.username == username && u.password == password
        );
        const loginSuccessful: boolean = matchingLogins.length > 0;
        if (loginSuccessful) {
            localStorage.setItem('username', username);
            localStorage.setItem('password', password);
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('firstName', matchingLogins[0].firstName);
            navigate('/');
        } else {
            setInputClassName(erroneousInputClassName);
            setInvalidMsgClassName(erroneousInvalidMsgClassName);
        }
    }

    /*async function submitLoginForm(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            const data = JSON.stringify(
                {
                    username: username,
                    password: password,

                });

            console.log(data);
            // send data to /employee/login
            const res = await axios.post(API_ROUTES.LOGIN, data, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            // if found employee in database
            if (res.status === 200) {

                console.log('Login successful');
                // put link to the user page after logged in
                <Route path="/user" element={<User />} />

            }
        } catch (error) {
            console.error('Error when submitting login:', error);
        }
    }*/

    return (
        <form
            className="flex flex-col m-auto w-120 p-8 gap-4 rounded-xl border-1 border-gray-200 shadow-md"
            onSubmit={submitLoginForm}
        >
            <h1 className="text-2xl font-bold text-center mb-4">Staff Login</h1>
            <Input
                placeholder="Username"
                value={username}
                onChange={(e) => {
                    setUsername(e.target.value);
                    setInputClassName(defaultInputClassName);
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
                    setInputClassName(defaultInputClassName);
                    setInvalidMsgClassName(defaultInvalidMsgClassName);
                }}
                className={inputClassName}
            />
            <p className={invalidMsgClassName}>Invalid login</p>

            <Button type="submit" variant="suggested" text="Login" className="m-auto" />
        </form>
    );
};

export default LoginForm;
