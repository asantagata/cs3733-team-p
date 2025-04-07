import { useEffect, useState } from 'react';
import Input from './Input.tsx';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { Link } from 'react-router-dom';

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
    cancelForm: (event: React.FormEvent<HTMLFormElement>) => void;
}

const MedicalEquipmentRequestForm = ({
    onSubmit,
    equipment,
    setEquipment,
    location,
    setLocation,
    expectedTime,
    setExpectedTime,
    needEmployee,
    setNeedEmployee,
    setEmployeeUsername,
    employees,
    cancelForm,
}: requestFormProps) => {


    return (
        <Card
            className="m-auto w-110"
            children={
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <H
                        variant={4}
                        text="Equipment Request"
                        className="text-center mb-4"
                    />
                    <Input
                        placeholder="Equipment"
                        value={equipment}
                        onChange={(e) => setEquipment(e.target.value)}
                    />
                    <Input
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                    <div className="flex flex-col gap-2">
                        <label>Expected time: </label>
                        <Input
                            type="datetime-local"
                            value={expectedTime}
                            onChange={(e) => setExpectedTime(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <label>Associated employee? </label>
                        <input
                            type="checkbox"
                            checked={needEmployee}
                            onChange={(e) => {
                                setNeedEmployee(!needEmployee);
                            }}
                        />
                    </div>
                    {needEmployee && (
                        <div className="flex flex-col gap-2">
                            <label>Select employee: </label>
                            <select
                                className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-100"
                                onChange={(e) =>
                                    setEmployeeUsername(e.target.value)
                                }
                            >
                                {...employees.map((employee) => (
                                    <option value={employee.username}>
                                        {employee.firstName} {employee.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div className="flex gap-4 grow">
                        <Link to ="/requestdata" className={"w-full"}>
                            <Button
                                type={'button'}
                                text={"Cancel"}
                                variant={'regular'}
                                className={"w-full"}
                            />
                        </Link>
                        <Button
                            type={'submit'}
                            text={'Submit'}
                            variant={'suggested'}
                            className={"w-full"}
                        />
                    </div>
                </form>
            }
        />
    );
};

export default MedicalEquipmentRequestForm;
