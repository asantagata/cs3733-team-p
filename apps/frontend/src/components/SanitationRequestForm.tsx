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
    sanitationissuedescription: string;
    setSanitationissuedescription: (value: string) => void;
    locationName: string;
    setLocationName: (value: string) => void;
    expectedTime: string;
    setExpectedTime: (value: string) => void;
    needEmployee: boolean;
    setNeedEmployee: (value: boolean) => void;
    setEmployeeUsername: (value: string) => void;
    employees: Employee[];
}

const SanitationRequestForm = ({
                                         onSubmit,
                                         sanitationissuedescription,
                                         setSanitationissuedescription,
                                         locationName,
                                         setLocationName,
                                         expectedTime,
                                         setExpectedTime,
                                         needEmployee,
                                         setNeedEmployee,
                                         setEmployeeUsername,
                                         employees,
                                     }: RequestFormProps) => {

    const [hospitalLocations, setHospitalLocations] = useState<HospitalLocation[]>([]);

    useEffect(() => {
        const getHospitalLocations = async () => {
            await axios.get(API_ROUTES.HOSPITALLOCATION, {
                headers: {
                    'Content-Type': 'application/json',
                }
            }).then((response) => setHospitalLocations(response.data));
        }
        getHospitalLocations();
    }, []);

    return (
        <Card
            className="m-auto w-110"
            children={
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <H variant={4} text="Sanitation Request" className="text-center mb-4" />
                    <Input
                        placeholder="Sanitation issue description"
                        value={sanitationissuedescription}
                        onChange={(e) => setSanitationissuedescription(e.target.value)}
                    />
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

export default SanitationRequestForm;
