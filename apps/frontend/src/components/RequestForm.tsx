import { useEffect, useState } from 'react';
import Input from './Input.tsx';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import Checkbox from './Checkbox.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { Link } from 'react-router-dom';
import Notification from './Notification.tsx';
import {ServiceRequest} from "../routes/Requests.tsx";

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
    request: ServiceRequest;
    setRequest: (request: ServiceRequest) => void;
    onSubmit: (request: React.FormEvent<HTMLFormElement>) => void;
}

const RequestForm = ({
    request,
    setRequest,
    onSubmit
}: RequestFormProps) => {

    const [requestType, setRequestType] = useState('');
    const requestTypes = ['Interpreter',
        'Sanitation',
        'Medical Equipment',
        'Security']
    const [showingNotif, setShowingNotif] = useState(false);
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [hospitalLocations, setHospitalLocations] = useState<HospitalLocation[]>([]);
    const [needEmployee, setNeedEmployee] = useState(false);

    const handleChangedSharedField = (event: React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLSelectElement>
        | React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setRequest({
            ...request,
            [name] : value,
        })
    };

    const handleChangedSpecificField = (event: React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLSelectElement>
        | React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setRequest({
            ...request,
            EquipmentRequest: requestType !== 'Medical Equipment' ? undefined : {
                create: {
                    ...request.EquipmentRequest.create,
                    [name]: name === 'reservationDuration' ? parseInt(value) : value
                }
            },
            SanitationRequest: requestType !== 'Sanitation' ? undefined : {
                create: {
                    ...request.SanitationRequest.create,
                    [name]: value
                }
            },
            SecurityRequest: requestType !== 'Security' ? undefined : {
                create: {
                    ...request.SecurityRequest.create,
                    [name]: value
                }
            },
            InterpreterRequest: requestType !== 'Interpreter' ? undefined : {
                create: {
                    ...request.InterpreterRequest.create,
                    [name]: name === 'reservationDuration' ? parseInt(value) : value
                }
            }
        })
    };

    const handleChangedType = (event: React.ChangeEvent<HTMLSelectElement> )=> {
        const type = event.target.value;
        setRequestType(type);
        setRequest({
            ...request,
            EquipmentRequest: type !== 'Medical Equipment' ? undefined : {
                create: {
                    equipment: '',
                    reservationDuration: 0
                }
            },
            SanitationRequest: type !== 'Sanitation' ? undefined : {
                create: {
                    hazardLevel: '',
                    hazardType: ''
                }
            },
            SecurityRequest: type !== 'Security' ? undefined : {
                create: {
                    threatLevel: '',
                    threatType: ''
                }
            },
            InterpreterRequest: type !== 'Interpreter' ? undefined : {
                create: {
                    languageFrom: ''
                }
            }
        })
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

    return (
        <Card className="m-auto w-110">
            <form onSubmit={
                (event: React.FormEvent<HTMLFormElement>) => {
                    onSubmit(event);
                    setShowingNotif(true);
                    window.setTimeout(() => {
                        setShowingNotif(false);
                    }, 1500);
                }
            } className="flex flex-col gap-4">
                <H variant={4} text="Service Request Form" className="text-center mb-4" />
                <div className="flex flex-col gap-2">
                    <label>Service Type: </label>
                    <select
                        className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                        onChange={handleChangedType}
                    >
                        {...requestTypes.map((request) => (
                            <option value={request}>{request}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label>Select Location: </label>
                    <select
                        name={'locationName'}
                        className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                        onChange={handleChangedSharedField}
                    >
                        {...hospitalLocations.map((location) => (
                            <option value={location.name}>{location.name}</option>
                        ))}
                    </select>
                </div>
                <div  className="flex flex-col gap-2">
                    <label>Priority: </label>
                    <select
                        name={'priority'}
                        className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                        onChange={handleChangedSharedField}
                    >
                        {['Low', 'Medium', 'High', 'Emergency'].map((priority) => (
                            <option value={priority}>{priority}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label>Expected time: </label>
                    <Input
                        type="datetime-local"
                        name='expectedTime'
                        value={request.expectedTime}
                        onChange={handleChangedSharedField}
                    />
                </div>
                <div  className="flex flex-col gap-2">
                    <label>Status: </label>
                    <select
                        name={'status'}
                        className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                        onChange={handleChangedSharedField}
                    >
                        {['Unassigned', 'Assigned', 'Working', 'Done'].map((status) => (
                            <option value={status}>{status}</option>
                        ))}
                    </select>
                </div>
                <div  className="flex flex-col gap-2">
                    <label>Description: </label>
                    <textarea
                        name={'description'}
                        onChange={handleChangedSharedField}
                        className='border'
                    ></textarea>
                </div>
                <input type={"hidden"} value={'pdo'} name={'createdUsername'} />
                <Checkbox
                    label="Associated employee"
                    checked={needEmployee}
                    onChange={(checked) => {
                        setNeedEmployee(checked);
                        setRequest(
                            {
                                ...request,
                                assignedUsername: ''
                            }
                        )
                    }}
                />
                {needEmployee && (
                    <div className="flex flex-col gap-2">
                        <label>Select employee: </label>
                        <select
                            name={'assignedUsername'}
                            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
                            onChange={handleChangedSharedField}
                        >
                            {...employees.map((employee) => (
                                <option value={employee.username}>
                                    {employee.firstName} {employee.lastName}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {requestType === "Medical Equipment" ? (
                    <div>
                        <div className="flex flex-col gap-2">
                            <label>Equipment:</label>
                            <Input
                                placeholder="Equipment"
                                name={"equipment"}
                                value={request.equipment}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Reservation Duration (minutes):</label>
                            <Input
                                placeholder="mins"
                                name={"reservationDuration"}
                                value={request.reservationDuration}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                    </div>

                ) : (<div></div>) }

                {requestType === "Sanitation" ? (
                    <div>
                        <div className="flex flex-col gap-2">
                            <label>Hazard Level:</label>
                            <Input
                                name={"hazardLevel"}
                                value={request.hazardLevel}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Hazard Type:</label>
                            <Input
                                name={"hazardType"}
                                value={request.hazardType}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                    </div>

                ) : (<div></div>) }

                {requestType === "Security" ? (
                    <div>
                        <div className="flex flex-col gap-2">
                            <label>Threat Level:</label>
                            <Input
                                name={"threatLevel"}
                                value={request.threatLevel}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Threat Type:</label>
                            <Input
                                name={"threatType"}
                                value={request.threatType}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                    </div>

                ) : (<div></div>) }

                {requestType === "Interpreter" ? (
                    <div>
                        <div className="flex flex-col gap-2">
                            <label>Language From:</label>
                            <Input
                                name={"languageFrom"}
                                value={request.languageFrom}
                                onChange={handleChangedSpecificField}
                            />
                        </div>
                    </div>

                ) : (<div></div>) }
                <div className="flex gap-4 grow">
                    <Link to="/requestdata" className={'w-full'}>
                        <Button
                            type={'button'}
                            text={'Cancel'}
                            variant={'regular'}
                            className={'w-full'}
                        />
                    </Link>
                    <Button
                        type={'submit'}
                        text={'Submit'}
                        variant={'suggested'}
                        className={'w-full'}
                    />
                </div>
                <p onClick={() => console.log(request)}>CLICK ME</p>
            </form>
            {showingNotif ? <Notification message='Request submitted!' variant='success' /> : <></>}
        </Card>
    );
};

export default RequestForm;
