import { FC, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

const Assigned: FC = () => {
    useEffect(() => {
        axios
            .get(API_ROUTES.ASSIGNED)
            .then((response) => {
                console.log('Service Request with assigned employee:', response.data); // ✅ This logs the employee data
            })
            .catch((error) => {
                console.error('Error fetching Service Request with assigned employee:', error);
            });
    }, []);

    return (
        <main className="p-10">
            <h2>service request with assigned employee endpoint</h2>
            <p>Check your console for Service request with assigned employee data!</p>
        </main>
    );
};

export default Assigned;
