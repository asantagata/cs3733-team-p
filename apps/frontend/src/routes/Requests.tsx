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
    additionalParams: EquipmentRequestInt | SanitationRequestInt | SecurityRequestInt | InterpreterRequestInt;
}

export interface EquipmentRequestInt {
    create: {
        equipment: string;
        reservationDuration: number;
    }
}

export interface SanitationRequestInt {
    create: {
        hazardLevel: string;
        hazardType: string;
    }
}

export interface SecurityRequestInt {
    create: {
        threatLevel: string;
        threatType: string;
    }
}

export interface InterpreterRequestInt {
    create: {
        languageFrom: string;
    }
}

const Requests: FC = () => {
    const defaultExpectedTime = '2025-05-07T09:00';
    const [requestType, setRequestType] = useState('');

    const [request, setRequest] = useState<ServiceRequest>(
        {
            locationName: '',
            priority: '',
            expectedTime: '',
            status: '',
            description: '',
            createdUsername: '',
            assignedUsername: '',
            additionalParams: {
                    create: {
                        languageFrom: '',
                    }
            }
        }
    );


    async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(request);
        const additionalParams = request.additionalParams;
        try {
            const data = JSON.stringify(
                {
                    ...request,
                    additionalParams: undefined,
                    expectedTime: request.expectedTime+':00Z',
                    assignedUsername: request.assignedUsername != ''? request.assignedUsername : null,
                    EquipmentRequest: requestType !== 'Medical Equipment'? undefined : additionalParams,
                    SanitationRequest: requestType !== 'Sanitation'? undefined : additionalParams,
                    SecurityRequest: requestType !== 'Security'? undefined : additionalParams,
                    InterpreterRequest: requestType !== 'Interpreter'? undefined : additionalParams,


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
        */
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
                requestType={requestType}
                setRequestType={setRequestType}
                onSubmit={submitRequest}
            />
        </main>
    );
};

export default Requests;
