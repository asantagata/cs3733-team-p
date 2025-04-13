import { FC, useState, useEffect } from 'react';
import axios from 'axios';

import RequestTable from '../components/RequestTable.tsx';
import RequestForm from '../components/RequestForm.tsx';
import { API_ROUTES } from 'common/src/constants.ts';

export interface ServiceRequest {
    locationName: string;
    priority: string;
    expectedTime: string;
    status: string;
    description: string;
    createdUsername: string;
    assignedUsername: string;
    EquipmentRequest?: {
        create: {
            equipment: string;
            reservationDuration: number;
        }
    }
    SanitationRequest?: {
        create: {
            hazardLevel: string;
            hazardType: string;
        }
    }
    SecurityRequest?: {
        create: {
            threatType: string;
            threatLevel: string;
        }
    }
    InterpreterRequest?: {
        create: {
            languageFrom: string;
        }
    }

}

/*
interface HospitalLocation {
    department: string | null;
    name: string;
    floor: number;
    building: string;
    side: string | null;
}

interface Employee {
    username: string;
    password: string;
    firstName: string;
    lastName: string;
}
*/

const Requests: FC = () => {
    const defaultExpectedTime = '2025-05-07T09:00';
    const [equipment, setEquipment] = useState('');
    const [issueDescription, setIssueDescription] = useState('');
    const [locationName, setLocationName] = useState('');
    const [expectedTime, setExpectedTime] = useState(defaultExpectedTime);
    const [needEmployee, setNeedEmployee] = useState(false);
    const [username, setUsername] = useState('');
    const [requests, setRequests] = useState<ServiceRequest[]>([]);

    const [request, setRequest] = useState<ServiceRequest>(
        {
            locationName: '',
            priority: '',
            expectedTime: '',
            status: '',
            description: '',
            createdUsername: '',
            assignedUsername: '',
        }
    );


    async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(request);
        try {
            const data = JSON.stringify(
                {
                    ...request,
                    expectedTime: request.expectedTime+':00Z',
                    assignedUsername: request.assignedUsername != ''? request.assignedUsername : null,
                }
            )
            console.log(data);
            const res = await axios.post(API_ROUTES.SERVICEREQUEST, data, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (res.status === 200) {
                console.log("Created Service Request:", res.data);
            }
        } catch (error) {
            console.error("Error when submitting service request:", error);
        }

        /*
        event.preventDefault();
        const newRequest: ServiceRequest = {
            issueDescription: issueDescription,
            locationName: locationName,
            expectedTime: expectedTime,
            otherLocationName: '',
            needEmployee: needEmployee,
            username: username,
        };
        setRequests([...requests, newRequest]);
        //setExpectedTime(defaultExpectedTime);
        //setNeedEmployee(false);
        event.preventDefault();

        try {
            const data = JSON.stringify(
                {
                    locationName: locationName,
                    expectedTime: expectedTime+':00Z',
                    isFulfilled: false,
                    username: needEmployee ? username : '',
                    Sanitation: {
                        create: {
                            issueDescription: issueDescription
                        }
                    }
                });
            console.log(data);
            const res = await axios.post(API_ROUTES.SANITATION, data, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (res.status === 200) {
                console.log("Created Service Request:", res.data);
            }
        } catch (error) {
            console.error("Error when submitting service request:", error);
        }

         */
    }




    return (
        <main className="p-10">
            <RequestForm
                request={request}
                setRequest={setRequest}
                onSubmit={submitRequest}
            />
        </main>
    );
};

export default Requests;
