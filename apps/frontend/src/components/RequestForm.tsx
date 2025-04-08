import { useEffect, useState } from 'react';
import Input from './Input.tsx';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import Checkbox from './Checkbox.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { Link } from 'react-router-dom';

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

interface RequestFormProps {
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    setLocationName: (value: string) => void;
    expectedTime: string;
    setExpectedTime: (value: string) => void;
    needEmployee: boolean;
    setNeedEmployee: (value: boolean) => void;
    setEmployeeUsername: (value: string) => void;
    employees: Employee[];
    hospitalLocations: HospitalLocation[];
    requestTypes: string[];
    setRequestTypes: (value: string[]) => void;
    // equipment: string;
    // setEquipment: (value: string) => void;
    sanitationissuedescription: string;
    setSanitationissuedescription: (value: string) => void;
}

const RequestForm = ({
                         onSubmit,
                         setLocationName,
                         expectedTime,
                         setExpectedTime,
                         needEmployee,
                         setNeedEmployee,
                         setEmployeeUsername,
                         employees,
                         hospitalLocations,
                         requestTypes,
                         setRequestTypes,
                         // equipment,
                         // setEquipment,
                         sanitationissuedescription,
                         setSanitationissuedescription,
                     }: RequestFormProps) => {
    const [requestType, setRequestType] = useState('');

    return (
        <Card
            className="m-auto w-110"
            children={
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <H variant={4} text="Service Request Form" className="text-center mb-4" />
                    <div className="flex flex-col gap-2">
                        <label>Service Type: </label>
                        <select
                            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                            onChange={(e) => setRequestType(e.target.value)}
                        >
                            {...requestTypes.map((request) => (
                                <option value={request}>
                                    {request}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label>Select Location: </label>
                        <select
                            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                            onChange={(e) => setLocationName(e.target.value)}
                        >
                            {...hospitalLocations.map((location) => (
                                <option value={location.name}>
                                    {location.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label>Expected time: </label>
                        <Input
                            type="datetime-local"
                            value={expectedTime}
                            onChange={(e) => setExpectedTime(e.target.value)}
                        />
                    </div>
                    <Checkbox
                        label="Associated employee"
                        checked={needEmployee}
                        onChange={(checked) => {
                            setNeedEmployee(checked);
                        }}
                    />
                    {needEmployee && (
                        <div className="flex flex-col gap-2">
                            <label>Select employee: </label>
                            <select
                                className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                                onChange={(e) => setEmployeeUsername(e.target.value)}
                            >
                                {...employees.map((employee) => (
                                    <option value={employee.username}>
                                        {employee.firstName} {employee.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div>
                        {requestType === "Sanitation" ? (
                            <div className="flex flex-col gap-2">
                                <label>Sanitation Issue Description:</label>
                                <Input
                                    placeholder="Issue Description"
                                    value={sanitationissuedescription}
                                    onChange={(e) => setSanitationissuedescription(e.target.value)}
                                />
                            </div>
                        ) : (<div></div>) }
                        {/*{requestType === "Medical Equipment" ? (*/}
                        {/*    <div className="flex flex-col gap-2">*/}
                        {/*        <label>Equipment:</label>*/}
                        {/*        <Input*/}
                        {/*            placeholder="Equipment"*/}
                        {/*            value={equipment}*/}
                        {/*            onChange={(e) => setEquipment(e.target.value)}*/}
                        {/*        />*/}
                        {/*    </div>*/}
                        {/*) : (<div></div>) }*/}
                    </div>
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

export default RequestForm;
