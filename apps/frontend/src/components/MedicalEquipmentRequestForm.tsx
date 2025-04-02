import { useEffect, useState } from 'react';
import Input from "./Input.tsx";
import Button from "./Button.tsx";
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

const MedicalEquipmentRequestForm = () => {
    const [equipment, setEquipment] = useState('');
    const [location, setLocation] = useState('');
    const [expectedTime, setExpectedTime] = useState('');
    const [needEmployee, setNeedEmployee] = useState(false);
    const [employeeUsername, setEmployeeUsername] = useState('');
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        const getEmployees = async () => {
            await axios.get(API_ROUTES.EMPLOYEE, {
                headers: {
                    'Content-Type': 'application/json',
                }
            }).then((response) => {setEmployees(response.data)})
        }
        getEmployees();
        console.log("test");
    }, []);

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
    }

    return (
        <form onSubmit={submitMedicalEquipmentRequest}>
            <div className="mb-2">
                <label>Equipment:</label>

                <Input value={equipment} onChange={(e) => setEquipment(e.target.value)} />
                {/*}
                <input className="border" type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)} />
                {*/}
            </div>
            <div className="mb-2">
                <label>Location:</label>
                <Input value={location} onChange={(e) => setLocation(e.target.value)} />
                {/*}
                <input className="border" type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
                {*/}
            </div>
            <div>
                <label>Expected time:</label>
                <input className="border" type="datetime-local" value={expectedTime} onChange={(e) => setExpectedTime(e.target.value)} />
            </div>
            <div>
                <label>Associated employee?</label>
                <input type="checkbox" checked={needEmployee} onChange={(e) => {setNeedEmployee(!needEmployee);}}/>
            </div>

            {needEmployee && (
                <div>
                    <label>Select employee:</label>
                    <select onChange={(e) => setEmployeeUsername(e.target.value)}>
                        {...employees.map(employee => (
                            <option value={employee.username}>
                                {employee.firstName} {employee.lastName}
                            </option>

                        ))}
                    </select>
                </div>
            )}

            <Button type={"submit"} text={"Submit"} variant={"regular"}/>
            {/*}
            <button type="submit">Submit</button>
            {*/}
        </form>
    )
}

export default MedicalEquipmentRequestForm;