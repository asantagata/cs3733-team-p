import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

const MedicalEquipmentRequestForm = () => {
    const [equipment, setEquipment] = useState('');
    const [location, setLocation] = useState('');
    const [expectedTime, setExpectedTime] = useState('');
    const [needEmployee, setNeedEmployee] = useState(false);
    const [employeeID, setEmployeeID] = useState(-1);
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        console.log("test");
        getEmployees();
    }, []);

    async function getEmployees() {
        await axios.get(API_ROUTES.EMPLOYEE, {
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(response => setEmployees(response.data));
    }

    async function submitMedicalEquipmentRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            const data = JSON.stringify(

                {
                    serviceRequest:{
                        location: location,
                        expectedTime: expectedTime+":00Z",
                        isFulfilled: false,
                        employeeID: employeeID,
                    },
                    medicalEquipmentRequest: {
                        equipment: equipment,
                    }

                });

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
    }

    return (
        <form onSubmit={submitMedicalEquipmentRequest}>
            <div className="mb-2">
                <label>Equipment:</label>
                <input className="border" type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)} />
            </div>
            <div className="mb-2">
                <label>Location:</label>
                <input className="border" type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
                <label>Expected time:</label>
                <input className="border" type="datetime-local" value={expectedTime} onChange={(e) => setExpectedTime(e.target.value)} />
            </div>
            <div>
                <label>Associated employee?</label>
                <input type="checkbox" value={String(needEmployee)} onChange={(e) => setNeedEmployee(Boolean(e.target.value))}/>
            </div>
            <div style={{display: needEmployee? "block" : "none"}} >
                <label>Select employee:</label>
                <select onChange={(e) => setEmployeeID(Number(e.target.value))}>
                    {...employees.map(employee => (
                        <option value={employee.id}>
                            {employee.firstName} {employee.lastName}
                        </option>

                    ))}
                </select>
            </div>
            <button type="submit">Submit</button>
        </form>
    )
}

export default MedicalEquipmentRequestForm;