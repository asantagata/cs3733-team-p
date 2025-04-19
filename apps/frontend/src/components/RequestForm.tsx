import { FC, useEffect, useState } from 'react';
import Input from './Input.tsx';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import Checkbox from './Checkbox.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import Dialog from './Dialog.tsx';
import Select, { SelectOption } from './Select.tsx';
import NumberInput from './NumberInput.tsx';
import {
    ServiceRequest,
    InterpreterRequestInt,
    SecurityRequestInt,
    SanitationRequestInt,
    EquipmentRequestInt,
    AudioVisualRequestInt,
    FacilitiesRequestInt,
    TransportRequestInt,
} from '../requests.ts';

interface Node {
    node_id: number;
    xCoord: number;
    yCoord: number;
    floor: string;
    building: string;
    name: string;
    type: string;
    isDirectory: boolean;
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
    requestType: string;
    setRequestType: (type: string) => void;
    onSubmit: (request: React.FormEvent<HTMLFormElement>) => void;
    visible: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
    justSubmittedSuccessfully: boolean;
    setJustSubmittedSuccessfully: (b: boolean) => void;
}

const RequestForm: FC<RequestFormProps> = ({
    request,
    setRequest,
    requestType,
    setRequestType,
    onSubmit,
    visible: [showingForm, setShowingForm],
    justSubmittedSuccessfully,
    setJustSubmittedSuccessfully,
}) => {
    const requestTypes = [
        'Interpreter',
        'Sanitation',
        'Medical Equipment',
        'Security',
        'Audio/Visual',
        'Facilities',
        'Transport',
    ];

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [hospitalLocations, setHospitalLocations] = useState<Node[]>([]);
    const [needEmployee, setNeedEmployee] = useState(false);
    const [security, setSecurity] = useState<SecurityRequestInt>({
        create: {
            threatLevel: '',
            threatType: '',
        },
    });

    const [equipment, setEquipment] = useState<EquipmentRequestInt>({
        create: {
            equipment: '',
            reservationDuration: 0,
        },
    });

    const [sanitation, setSanitation] = useState<SanitationRequestInt>({
        create: {
            hazardLevel: '',
            hazardType: '',
        },
    });
    const [interpreter, setInterpreter] = useState<InterpreterRequestInt>({
        create: {
            languageFrom: '',
        },
    });

    const [audioVisual, setAudioVisual] = useState<AudioVisualRequestInt>({
        create: {
            placeholder1: '',
        },
    });

    const [facilities, setFacilities] = useState<FacilitiesRequestInt>({
        create: {
            placeholder2: '',
        },
    });

    const [transport, setTransport] = useState<TransportRequestInt>({
        create: {
            placeholder3: '',
        },
    });

    const requestTypeOptions: SelectOption<string>[] = requestTypes.map((type) => ({
        label: type,
        value: type,
    }));
    const [requestTypeOption, setRequestTypeOption] = useState<SelectOption<string>>(
        requestTypeOptions[0]
    );

    const [locationOption, setLocationOption] = useState<SelectOption<string>>({
        label: 'Select a location',
        value: '',
    });
    const [priorityOption, setPriorityOption] = useState<SelectOption<string>>({
        label: 'Select a priority',
        value: '',
    });
    const [statusOption, setStatusOption] = useState<SelectOption<string>>({
        label: 'Select a status',
        value: '',
    });
    const [employeeOption, setEmployeeOption] = useState<SelectOption<string>>({
        label: 'Select an employee',
        value: 'UNSET',
    });

    const handleChangedSharedField = (
        event:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLSelectElement>
            | React.ChangeEvent<HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        setRequest({
            ...request,
            [name]: value,
        });
    };

    const swapAdditionalParams = (reqType: string) => {
        if (reqType === 'Interpreter') {
            setRequest({
                ...request,
                additionalParams: interpreter,
            });
        }
        if (reqType === 'Sanitation') {
            setRequest({
                ...request,
                additionalParams: sanitation,
            });
        }
        if (reqType === 'Medical Equipment') {
            setRequest({
                ...request,
                additionalParams: equipment,
            });
        }
        if (reqType === 'Security') {
            setRequest({
                ...request,
                additionalParams: security,
            });
        }
        if (reqType === 'Audio/Visual') {
            setRequest({
                ...request,
                additionalParams: audioVisual,
            });
        }
        if (reqType === 'Facilities') {
            setRequest({
                ...request,
                additionalParams: facilities,
            });
        }
        if (reqType === 'Transport') {
            setRequest({
                ...request,
                additionalParams: transport,
            });
        }
    };

    const handleChangedSpecificField = (
        event:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLSelectElement>
            | React.ChangeEvent<HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        if (requestType === 'Interpreter') {
            setInterpreter({
                create: {
                    ...interpreter.create,
                    [name]: value,
                },
            });
        }
        if (requestType === 'Sanitation') {
            setSanitation({
                create: {
                    ...sanitation.create,
                    [name]: value,
                },
            });
        }
        if (requestType === 'Medical Equipment') {
            setEquipment({
                create: {
                    ...equipment.create,
                    [name]: name === 'reservationDuration' ? parseInt(value) : value,
                },
            });
        }
        if (requestType === 'Security') {
            setSecurity({
                create: {
                    ...security.create,
                    [name]: value,
                },
            });
        }
        if (requestType === 'Audio/Visual') {
            setAudioVisual({
                create: {
                    ...audioVisual.create,
                    [name]: value,
                },
            });
        }
        if (requestType === 'Facilities') {
            setFacilities({
                create: {
                    ...facilities.create,
                    [name]: value,
                },
            });
        }
        if (requestType === 'Transport') {
            setTransport({
                create: {
                    ...transport.create,
                    [name]: value,
                },
            });
        }
    };

    const handleChangedType = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const type = event.target.value;
        setRequestType(type);
        if (type === 'Interpreter') {
            setRequest({
                ...request,
                additionalParams: interpreter,
            });
        }
        if (type === 'Sanitation') {
            setRequest({
                ...request,
                additionalParams: sanitation,
            });
        }
        if (type === 'Medical Equipment') {
            setRequest({
                ...request,
                additionalParams: equipment,
            });
        }
        if (type === 'Security') {
            setRequest({
                ...request,
                additionalParams: security,
            });
        }
        if (type === 'Audio/Visual') {
            setRequest({
                ...request,
                additionalParams: audioVisual,
            });
        }
        if (type === 'Facilities') {
            setRequest({
                ...request,
                additionalParams: facilities,
            });
        }
        if (type === 'Transport') {
            setRequest({
                ...request,
                additionalParams: transport,
            });
        }
    };

    useEffect(() => {
        const getEmployees = async () => {
            await axios
                .get(API_ROUTES.EMPLOYEE, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                })
                .then((response) => {
                    setEmployees(response.data);
                });
        };
        getEmployees();
        const getHospitalLocations = async () => {
            await axios
                .get(API_ROUTES.NODEHANDLER + '/directory', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                })
                .then((response) => setHospitalLocations(response.data));
        };
        getHospitalLocations();
        console.log('test');
    }, []);

    useEffect(() => {
        if (justSubmittedSuccessfully) {
            setJustSubmittedSuccessfully(false);
            setNeedEmployee(false);
            setShowingForm(false);
            setRequestType('Interpreter');
        }
    }, [justSubmittedSuccessfully]);

    const nameSubheading = 'm-0 text-xs text-accent-500';

    return (
        <Dialog isOpen={showingForm} setIsOpen={setShowingForm}>
            <Card className="w-110 max-h-[calc(100vh-64px)] overflow-y-auto">
                <form onSubmit={onSubmit}>
                    <div className="flex flex-col p-8 gap-4">
                        <H variant={4} text="Service Request Form" className="text-center mb-4" />
                        <div className="flex flex-col gap-2">
                            <label>Service Type: </label>
                            <Select
                                selected={requestTypeOption}
                                setSelected={(option) => {
                                    setRequestTypeOption(option);
                                    setRequestType(option.value);
                                    swapAdditionalParams(option.value);
                                }}
                                options={requestTypeOptions}
                            />
                            {requestType == 'Medical Equipment' && (
                                <p className={nameSubheading}></p>
                            )}
                            {requestType == 'Interpreter' && <p className={nameSubheading}></p>}
                            {requestType == 'Security' && <p className={nameSubheading}></p>}
                            {requestType == 'Audio/Visual' && <p className={nameSubheading}></p>}
                            {requestType == 'Facilities' && <p className={nameSubheading}></p>}
                            {requestType == 'Transport' && <p className={nameSubheading}></p>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Select Location: </label>
                            <Select
                                selected={locationOption}
                                setSelected={(option) => {
                                    setLocationOption(option);
                                    setRequest({
                                        ...request,
                                        locationName: option.value,
                                    });
                                }}
                                options={hospitalLocations.map((location) => ({
                                    label: location.name,
                                    value: location.name,
                                }))}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Priority: </label>
                            <Select
                                selected={priorityOption}
                                setSelected={(option) => {
                                    setPriorityOption(option);
                                    setRequest({
                                        ...request,
                                        priority: option.value,
                                    });
                                }}
                                options={['Low', 'Medium', 'High', 'Emergency'].map((priority) => ({
                                    label: priority,
                                    value: priority,
                                }))}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Expected time: </label>
                            <Input
                                type="datetime-local"
                                name="expectedTime"
                                value={request.expectedTime}
                                onChange={handleChangedSharedField}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Status: </label>
                            <Select
                                selected={statusOption}
                                setSelected={(option) => {
                                    setStatusOption(option);
                                    setRequest({
                                        ...request,
                                        status: option.value,
                                    });
                                }}
                                options={['Unassigned', 'Assigned', 'Working', 'Done'].map(
                                    (status) => ({ label: status, value: status })
                                )}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>Description: </label>
                            <textarea
                                name={'description'}
                                onChange={handleChangedSharedField}
                                className="border"
                            ></textarea>
                        </div>
                        <input type={'hidden'} value={'pdo'} name={'createdUsername'} />
                        <Checkbox
                            label="Associated employee"
                            checked={needEmployee}
                            onChange={(checked) => {
                                setNeedEmployee(checked);
                                setRequest({
                                    ...request,
                                    assignedUsername: checked ? 'UNSET' : '',
                                });
                            }}
                        />
                        {needEmployee && (
                            <div className="flex flex-col gap-2">
                                <label>Select employee: </label>
                                <Select
                                    selected={employeeOption}
                                    setSelected={(option) => {
                                        setEmployeeOption(option);
                                        setRequest({
                                            ...request,
                                            assignedUsername: option.value,
                                        });
                                    }}
                                    options={employees.map((employee) => ({
                                        value: employee.username,
                                        label: `${employee.firstName} ${employee.lastName}`,
                                    }))}
                                />
                            </div>
                        )}
                        {requestType === 'Medical Equipment' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Equipment:</label>
                                    <Input
                                        placeholder="Equipment"
                                        name={'equipment'}
                                        value={equipment.create.equipment}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label>Reservation Duration (minutes):</label>
                                    <NumberInput
                                        name={'reservationDuration'}
                                        value={equipment.create.reservationDuration}
                                        onChange={handleChangedSpecificField}
                                        min={0}
                                        step={5}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Sanitation' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Hazard Level:</label>
                                    <Input
                                        name={'hazardLevel'}
                                        value={sanitation.create.hazardLevel}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label>Hazard Type:</label>
                                    <Input
                                        name={'hazardType'}
                                        value={sanitation.create.hazardType}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Security' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Threat Level:</label>
                                    <Input
                                        name={'threatLevel'}
                                        value={security.create.threatLevel}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label>Threat Type:</label>
                                    <Input
                                        name={'threatType'}
                                        value={security.create.threatType}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Interpreter' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Language From:</label>
                                    <Input
                                        name={'languageFrom'}
                                        value={interpreter.create.languageFrom}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Audio/Visual' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Placeholder 1:</label>
                                    <Input
                                        name={'placeholder1'}
                                        value={audioVisual.create.placeholder1}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Facilities' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Placeholder 2:</label>
                                    <Input
                                        name={'placeholder2'}
                                        value={facilities.create.placeholder2}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                        {requestType === 'Transport' && (
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label>Placeholder 3:</label>
                                    <Input
                                        name={'placeholder3'}
                                        value={transport.create.placeholder3}
                                        onChange={handleChangedSpecificField}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-2 p-8 gap-4 bg-gray-100 sticky bottom-0">
                        <Button
                            type={'button'}
                            text={'Cancel'}
                            variant={'regular'}
                            onClick={() => {
                                setNeedEmployee(false);
                                setShowingForm(false);
                                setRequestType('Interpreter');
                            }}
                        />
                        <Button
                            onClick={() => {
                                swapAdditionalParams(requestType);
                            }}
                            type={'submit'}
                            text={'Submit'}
                            variant={'suggested'}
                        />
                    </div>
                </form>
            </Card>
        </Dialog>
    );
};

export default RequestForm;
