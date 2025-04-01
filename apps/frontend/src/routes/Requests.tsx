import { FC } from 'react';
import ServiceRequestForm from '../components/ServiceRequestForm.tsx';

const Requests: FC = () => (
    <div className="p-10">
        <h1 className="font-bold text-xl">Requests</h1>
        <p>Hello World!</p>
        <ServiceRequestForm />
    </div>
);

export default Requests;
