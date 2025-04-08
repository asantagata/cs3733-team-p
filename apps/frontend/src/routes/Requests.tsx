import { FC, useState, useEffect } from 'react';
import axios from 'axios';

import RequestTable   from "../components/RequestTable.tsx";
import RequestForm from "../components/RequestForm.tsx";
import {API_ROUTES} from "common/src/constants.ts";

/*export interface ServiceRequest {
    equipment: string;
    location: string;
    expectedTime: string;
    needEmployee: boolean;
    employeeUsername: string;
}
 */

export interface ServiceRequest {
    sanitationissuedescription: string;
    //equipment: string;
    locationName: string;
    expectedTime: string;
    needEmployee: boolean;
    employeeUsername: string;
}

interface HospitalLocation {
    department: string | null;
    name: string;
    floor: number;
    building: string;
    side: string | null;
}


const Requests: FC = () => {
    const defaultExpectedTime = '2025-05-07T09:00';
    const [equipment, setEquipment] = useState('');
    const [sanitationissuedescription,setSanitationissuedescription] = useState('');
    const [locationName, setLocationName] = useState('');
    const [expectedTime, setExpectedTime] = useState(defaultExpectedTime);
    const [needEmployee, setNeedEmployee] = useState(false);
    const [employeeUsername, setEmployeeUsername] = useState('');
    const [employees, setEmployees] = useState([
        { username: 'Please Select One:', password: 'Please Select One:', firstName: 'Please', lastName: 'Select One:' },
        { username: 'jjburke', password: 'j', firstName: 'Jack', lastName: 'Burke' },
        { username: 'ccorpuz1', password: 'c', firstName: 'Caleb', lastName: 'Corpuz' },
        { username: 'madunn', password: 'm', firstName: 'Matt', lastName: 'Dunn' },
        { username: 'rmgriffin', password: 'r', firstName: 'Ryan', lastName: 'Griffin' },
        { username: 'pdo', password: 'm', firstName: 'Mai', lastName: 'Do' },
        { username: 'menicolas', password: 'm', firstName: 'Michael', lastName: 'Nicolas' },
        { username: 'jrperveiler', password: 'j', firstName: 'Jack', lastName: 'Perveiler' },
        { username: 'ajsantagata', password: 'a', firstName: 'Alex', lastName: 'Santagata' },
        { username: 'esshanbaum', password: 'e', firstName: 'Ethan', lastName: 'Shanbaum' },
        { username: 'ztong', password: 'c', firstName: 'Chris', lastName: 'Tong' },
    ]);
    const [hospitalLocations, setHospitalLocations] = useState<HospitalLocation[]>([]);
    const [requestType, setRequestTypes] = useState(['Please Select One:', 'Sanitation', 'Medical Equipment']);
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
    function submitSanitationRequest(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        const newRequest: ServiceRequest = {
            sanitationissuedescription: sanitationissuedescription,
            locationName: locationName,
            expectedTime: expectedTime,
            needEmployee: needEmployee,
            employeeUsername: employeeUsername,
        };
        setRequests([...requests, newRequest]);
        setExpectedTime(defaultExpectedTime);
        setNeedEmployee(false);
    }
    useEffect(() => {
        /*
        const getEmployees = async () => {
            await axios.get(API_ROUTES.EMPLOYEE, {
                headers: {
                    'Content-Type': 'application/json',
                }
            }).then((response) => {setEmployees(response.data)})
        }
        getEmployees();
        */
        const getHospitalLocations = async () => {
            await axios.get(API_ROUTES.HOSPITALLOCATION, {
                headers: {
                    'Content-Type': 'application/json',
                }
            }).then((response) => setHospitalLocations(response.data));
        }
        getHospitalLocations();
        console.log("test");
    }, []);

    /*
    async function getEmployees() {
        await axios.get(API_ROUTES.EMPLOYEE, {
            headers: {
                'Content-Type': 'application/json',
            }
        }).then((response) => {setEmployees(response.data)})
    }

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
            {localStorage.getItem('loggedIn') == 'true' ? (
                <>
                    <RequestForm
                        onSubmit={submitSanitationRequest}
                        sanitationissuedescription={sanitationissuedescription}
                        setSanitationissuedescription={setSanitationissuedescription}
                        setLocationName={setLocationName}
                        expectedTime={expectedTime}
                        setExpectedTime={setExpectedTime}
                        needEmployee={needEmployee}
                        setNeedEmployee={setNeedEmployee}
                        setEmployeeUsername={setEmployeeUsername}
                        employees={employees}
                        requestTypes={requestType}
                        setRequestTypes={setRequestTypes}
                        hospitalLocations={hospitalLocations}
                    />
                    {requests.length > 0 ? (
                        <RequestTable requests={requests} caption="Requests" />
                    ) : (
                        <></>
                    )}
                </>
            ) : (
                <></>
            )}
        </main>
    );
};

export default Requests;
