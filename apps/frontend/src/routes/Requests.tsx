import { FC } from 'react';
import ServiceRequestForm from '../components/ServiceRequestForm.tsx';
import LoginForm from "../components/LoginForm.tsx";

const Requests: FC = () => (
    <main className="p-10">
        {localStorage.getItem("loggedIn") == 'true'
            ? <ServiceRequestForm />
            : <div></div>}
    </main>
);

export default Requests;
