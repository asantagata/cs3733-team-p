// import {FC} from 'react';
//
// const Employee: FC = () => (
//     <main className="p-10">
//         <h2>Employee endpoint</h2>
//         <p>Hello World!</p>
//     </main>
// )
//
// export default Employee;
import { FC, useEffect } from 'react';
import axios from 'axios';
import {API_ROUTES} from "common/src/constants.ts";

const Employee: FC = () => {
    useEffect(() => {
        axios.get(API_ROUTES.EMPLOYEE)
            .then(response => {
                console.log('Employee data:', response.data); // ✅ This logs the employee data
            })
            .catch(error => {
                console.error('Error fetching employee data:', error);
            });
    }, []);

    return (
        <main className="p-10">
            <h2>Employee endpoint</h2>
            <p>Check your console for employee data!</p>
        </main>
    );
};

export default Employee;
