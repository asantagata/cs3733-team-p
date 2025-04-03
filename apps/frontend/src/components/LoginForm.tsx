import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import Input from './Input';
import Button from './Button';
import User from "../routes/User.tsx";
import {Route} from "react-router-dom";

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    async function submitLoginForm(event: React.FormEvent<HTMLFormElement>) {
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
            console.error('Error when submitting service request:', error);
        }
    }

    return (
        <form
            className="flex flex-col m-auto w-120 p-8 gap-4 rounded-xl border-1 border-gray-200 shadow-md"
            onSubmit={submitLoginForm}
        >
            <h1 className="text-2xl font-bold text-center mb-4">Staff Login</h1>
            <Input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <Button type="submit" variant="suggested" text="Login" className="m-auto" />
        </form>
    );
};

export default LoginForm;
