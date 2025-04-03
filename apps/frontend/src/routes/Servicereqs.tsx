import { FC, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

const Servicereqs: FC = () => {
    useEffect(() => {
        axios
            .get(API_ROUTES.SERVICEREQUEST)
            .then((response) => {
                console.log('Service Request data:', response.data); // ✅ This logs the employee data
            })
            .catch((error) => {
                console.error('Error fetching Service Request data:', error);
            });
    }, []);

    return (
        <main className="p-10">
            <h2>service request endpoint</h2>
            <p>Check your console for Service request data!</p>
        </main>
    );
};
export default Servicereqs;
