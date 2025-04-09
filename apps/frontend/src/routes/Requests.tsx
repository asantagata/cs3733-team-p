import { FC, useState, useEffect } from 'react';
import axios from 'axios';

import RequestTable from '../components/RequestTable.tsx';
import RequestForm from '../components/RequestForm.tsx';
import { API_ROUTES } from 'common/src/constants.ts';

/*export interface ServiceRequest {
    equipment: string;
    location: string;
    expectedTime: string;
    needEmployee: boolean;
    employeeUsername: string;
}
 */

export interface ServiceRequest {
    issueDescription: string;
    //equipment: string;
    locationName: string | null;
    otherLocationName: string | null;
    expectedTime: string;
    needEmployee: boolean;
    username: string;
}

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


const Requests: FC = () => {
    const defaultExpectedTime = '2025-05-07T09:00';
    const [equipment, setEquipment] = useState('');
    const [issueDescription, setIssueDescription] = useState('');
    const [locationName, setLocationName] = useState('');
    const [expectedTime, setExpectedTime] = useState(defaultExpectedTime);
    const [needEmployee, setNeedEmployee] = useState(false);
    const [username, setUsername] = useState('');
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [hospitalLocations, setHospitalLocations] = useState<HospitalLocation[]>([]);
    const [requestType, setRequestTypes] = useState([
        'Please Select One:',
        'Sanitation',
        'Medical Equipment',
    ]);
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    /*
    function submitMedicalEquipmentRequest(event: React.FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        const newRequest: ServiceRequest = {
            equipment: equipment,
            location: location,
            expectedTime: expectedTime,
            needEmployee: needEmployee,
            employeeUsername: employeeUsername,
        };
        setRequests([...requests, newRequest]);
        setEquipment('');
        setLocation('');
        setExpectedTime(defaultExpectedTime);
        setNeedEmployee(false);
    }
*/
    async function submitSanitationRequest(event: React.FormEvent<HTMLFormElement>) {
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
    }
    useEffect(() => {
        const getEmployees = async () => {
            await axios.get(API_ROUTES.EMPLOYEE, {
                headers: {
                    'Content-Type': 'application/json',
                }
            }).then((response) => {setEmployees(response.data)})
        }
        getEmployees();

        const getHospitalLocations = async () => {
            await axios
                .get(API_ROUTES.HOSPITALLOCATION, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                })
                .then((response) => setHospitalLocations(response.data));
        };
        getHospitalLocations();
        console.log('test');
    }, []);

    /*

    async function submitMedicalEquipmentRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(needEmployee)
        try {
            const data = JSON.stringify(
                {
                    location: location,
                    expectedTime: expectedTime+":00Z",
                    isFulfilled: false,
                    username: needEmployee ? employeeUsername : "",
                    MedicalEquipment: {
                        create: {
                            equipment: equipment
                        }
                    }

                });
            console.log(data);
            const res = await axios.post(API_ROUTES.MEDICALEQUIPMENTREQUEST, data, {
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
    }*/
    /*
    return (
        <main className="p-10">
            {localStorage.getItem('loggedIn') == 'true' ? (
                <>
                    <MedicalEquipmentRequestForm
                        onSubmit={submitMedicalEquipmentRequest}
                        equipment={equipment}
                        setEquipment={setEquipment}
                        location={location}
                        setLocation={setLocation}
                        expectedTime={expectedTime}
                        setExpectedTime={setExpectedTime}
                        needEmployee={needEmployee}
                        setNeedEmployee={setNeedEmployee}
                        setEmployeeUsername={setEmployeeUsername}
                        employees={employees}
                    />
                    {requests.length > 0 ? (
                        <MedicalEquipmentRequestTable requests={requests} caption="Requests" />
                    ) : (
                        <></>
                    )}
                </>
            ) : (
                <></>
            )}
        </main>
    );*/
    return (
        <main className="p-10">
            <RequestForm
                onSubmit={submitSanitationRequest}
                issueDescription={issueDescription}
                setIssueDescription={setIssueDescription}
                setLocationName={setLocationName}
                expectedTime={expectedTime}
                setExpectedTime={setExpectedTime}
                needEmployee={needEmployee}
                setNeedEmployee={setNeedEmployee}
                setEmployeeUsername={setUsername}
                employees={employees}
                requestTypes={requestType}
                setRequestTypes={setRequestTypes}
                hospitalLocations={hospitalLocations}
            />
            {requests.length > 0 ? <RequestTable requests={requests} caption="Requests" /> : <></>}
        </main>
    );
};

export default Requests;
