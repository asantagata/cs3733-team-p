import { useEffect, useState } from 'react';
import Input from "./Input.tsx";
import Button from "./Button.tsx";
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

interface Employee {
    username: string;
    password: string;
    firstName: string;
    lastName: string;
}

interface requestFormProps {
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    equipment: string;
    setEquipment: (value: string) => void;
    location: string;
    setLocation: (value: string) => void;
    expectedTime: string;
    setExpectedTime: (value: string) => void;
    needEmployee: boolean;
    setNeedEmployee: (value: boolean) => void;
    setEmployeeUsername: (value: string) => void;
    employees: Employee[];
}

const MedicalEquipmentRequestForm = (
    {onSubmit, equipment, setEquipment, location, setLocation,
        expectedTime, setExpectedTime, needEmployee, setNeedEmployee,
        setEmployeeUsername, employees}: requestFormProps) => {

    return (
        <form onSubmit={onSubmit}>
            <div className="mb-2">
                <label>Equipment: </label>
                <Input value={equipment} onChange={(e) => setEquipment(e.target.value)} />
                {/*}
                <input className="border" type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)} />
                {*/}
            </div>
            <div className="mb-2">
                <label>Location: </label>
                <Input value={location} onChange={(e) => setLocation(e.target.value)} />
                {/*}
                <input className="border" type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
                {*/}
            </div>
            <div>
                <label>Expected time: </label>
                <input className="border" type="datetime-local" value={expectedTime} onChange={(e) => setExpectedTime(e.target.value)} />
            </div>
            <div>
                <label>Associated employee? </label>
                <input type="checkbox" checked={needEmployee} onChange={(e) => {setNeedEmployee(!needEmployee);}}/>
            </div>

            {needEmployee && (
                <div>
                    <label>Select employee: </label>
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