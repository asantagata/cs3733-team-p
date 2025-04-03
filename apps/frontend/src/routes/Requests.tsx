import { FC } from 'react';

import MedicalEquipmentRequestForm from '../components/MedicalEquipmentRequestForm.tsx';

const Requests: FC = () => (
    <main className="p-10">
        {localStorage.getItem("loggedIn") == 'true'
            ? <MedicalEquipmentRequestForm />
            : <div></div>}
    </main>
);

export default Requests;
