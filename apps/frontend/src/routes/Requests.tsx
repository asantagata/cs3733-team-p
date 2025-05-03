import { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import { API_ROUTES } from 'common/src/constants.ts';
import {
    ServiceRequest,
    ServiceRequestType,
    createServiceRequest,
    fetchServiceRequests,
    deleteServiceRequest as deleteRequest,
} from '../requests.ts';
import Button from '../components/Button.tsx';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import RequestForm from '../components/RequestForm.tsx';
import { Plus } from 'lucide-react';
import Notification from '../components/Notification.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import HelpButton from '../components/HelpButton.tsx';
import axios from 'axios';
import { Node } from 'common/src/nodes.ts';
import {useNavigate} from "react-router-dom";
import PieChartComponent, {renderProps} from '../components/PieChartComponent.tsx'
import BarChartComponent from "../components/BarChartComponent.tsx";

interface ServiceRequestData {
    id: string;
    locationName: string;
    priority: string;
    expectedTime: string;
    status: string;
    description: string;
    createdUsername: string;
    assignedUsername: string;
}

interface EquipmentRequestData {
    equipment: string;
    reservationDuration: number;
    request: ServiceRequestData;
}

interface SanitationRequestData {
    hazardLevel: string;
    hazardType: string;
    request: ServiceRequestData;
}

interface SecurityRequestData {
    threatLevel: string;
    threatType: string;
    request: ServiceRequestData;
}

interface InterpreterRequestData {
    languageFrom: string;
    request: ServiceRequestData;
}

interface AudioVisualRequestData {
    avequipment: string;
    request: ServiceRequestData;
}

interface FacilitiesRequestData {
    repairtype: string;
    damagelevel: number;
    request: ServiceRequestData;
}

interface TransportRequestData {
    otherlocation: string;
    transittype: string;
    request: ServiceRequestData;
}

interface ChartData {
    data1: {name : string, value: number}[];
    data2: {name : string, value: number}[];
    data3: {name : string, value: number}[];
}

const Requests: FC = () => {
    const [equipmentRequests, setEquipmentRequests] = useState<EquipmentRequestData[]>([]);
    const [sanitationRequests, setSanitationRequests] = useState<SanitationRequestData[]>([]);
    const [interpreterRequests, setInterpreterRequests] = useState<InterpreterRequestData[]>([]);
    const [securityRequests, setSecurityRequests] = useState<SecurityRequestData[]>([]);
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequestData[]>([]);
    const [facilitiesRequests, setFacilitiesRequests] = useState<FacilitiesRequestData[]>([]);
    const [transportRequests, setTransportRequests] = useState<TransportRequestData[]>([]);

    const [requestType, setRequestType] = useState<ServiceRequestType>('Interpreter');

    const defaultRequest: ServiceRequest = {
        locationName: '',
        priority: '',
        expectedTime: '',
        status: '',
        description: '',
        createdUsername: '',
        assignedUsername: '',
        typeParams: {
            create: {
                languageFrom: '',
            },
        },
    };

    const [request, setRequest] = useState<ServiceRequest>(defaultRequest);

    const [showingChart, setShowingChart] = useState(false);
    const [showingForm, setShowingForm] = useState(false);
    const [justSubmittedSuccessfully, setJustSubmittedSuccessfully] = useState(false);

    const [notifMessage, setNotifMessage] = useState('');
    const [notifVariant, setNotifVariant] = useState<'success' | 'failure' | 'warning'>('success');
    const [displayNotif, setDisplayNotif] = useState(false);
    const [showFilterOptions, setShowFilterOptions] = useState(false);

    const [displayLocationOptions, setDisplayLocationOptions] = useState<SelectOption<string>[]>([
        { value: 'All', label: 'Any Location' },
    ]);
    const navigate = useNavigate();
    useEffect(() => {
        axios
            .get(API_ROUTES.NODEHANDLER + '/directory', {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => {
                setDisplayLocationOptions([
                    { value: 'All', label: 'Any Location' },
                    ...response.data
                        .sort((a: Node, b: Node) => (a.name! > b.name! ? 1 : -1))
                        .map((l: Node) => {
                            return {
                                value: l.name,
                                label: l.name,
                            };
                        }),
                ]);
            });
    }, []);

    const [desiredLocation, setDesiredLocation] = useState<SelectOption<string>>(
        displayLocationOptions[0]
    );

    const displayPriorityOptions: SelectOption<string>[] = [
        { label: 'Any Priority', value: 'All' },
        { label: 'Low', value: 'Low' },
        { label: 'Medium', value: 'Medium' },
        { label: 'High', value: 'High' },
        { label: 'Emergency', value: 'Emergency' },
    ];

    const displayEmployeeOptions: SelectOption<string>[] = [
        { label: 'Any Employee', value: 'All' },
        { label: 'Jack Burke', value: 'jjburke' },
        { label: 'Caleb Corpuz', value: 'ccorpuz1' },
        { label: 'Matt Dunn', value: 'madunn' },
        { label: 'Ryan Griffin', value: 'rmgriffin' },
        { label: 'Mai Do', value: 'pdo' },
        { label: 'Michael Nicolas', value: 'menicolas' },
        { label: 'Jack Perveiler', value: 'jrperveiler' },
        { label: 'Alex Santagata', value: 'ajsantagata' },
        { label: 'Ethan Shanbaum', value: 'esshanbaum' },
        { label: 'Zhongyi Tong', value: 'ztong' },
    ];

    const displayStatusOptions: SelectOption<string>[] = [
        { label: 'Any Status', value: 'All' },
        { label: 'Unassigned', value: 'Unassigned' },
        { label: 'Assigned', value: 'Assigned' },
        { label: 'Working', value: 'Working' },
        { label: 'Done', value: 'Done' },
    ];

    const [desiredStatus, setDesiredStatus] = useState<SelectOption<string>>(
        displayStatusOptions[0]
    );

    const [reloadTable, setReloadTable] = useState(false);

    const [desiredPriority, setDesiredPriority] = useState<SelectOption<string>>(
        displayPriorityOptions[0]
    );

    const [desireEmployee, setDesireEmployee] = useState<SelectOption<string>>(
        displayEmployeeOptions[0]
    );

    function displayNotification(successful: boolean, message: string) {
        setDisplayNotif(true);
        setNotifVariant(successful ? 'success' : 'failure');
        setNotifMessage(message);
        window.setTimeout(() => {
            setDisplayNotif(false);
        }, 1500);
    }

    function checkFilter(sr: ServiceRequestData) {
        if (
            (desiredLocation.value.trim() == sr.locationName.trim() ||
                desiredLocation.value == 'All') &&
            (desiredPriority.value == sr.priority || desiredPriority.value == 'All') &&
            (desiredStatus.value == sr.status || desiredStatus.value == 'All') &&
            (desireEmployee.value == sr.assignedUsername || desireEmployee.value == 'All')
        ) {
            return true;
        } else {
            return false;
        }
    }

    async function submitServiceRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (request.locationName == '') {
            displayNotification(false, 'Invalid location!');
            return;
        }
        if (request.priority == '') {
            displayNotification(false, 'Invalid priority!');
            return;
        } // tweak
        if (request.expectedTime == '') {
            displayNotification(false, 'Invalid time!');
            return;
        } // tweak
        if (request.status == '') {
            displayNotification(false, 'Invalid status!');
            return;
        }
        if (request.assignedUsername == 'UNSET') {
            displayNotification(false, 'Invalid assignee!');
            return;
        }

        try {
            const result = await createServiceRequest(request, requestType);

            if (!result.success) {
                throw result.error;
            }

            setRequest(defaultRequest);

            switch (requestType) {
                case 'Medical Equipment':
                    getServiceRequests(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Sanitation':
                    getServiceRequests(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Security':
                    getServiceRequests(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Interpreter':
                    getServiceRequests(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Audio/Visual':
                    getServiceRequests(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Facilities':
                    getServiceRequests(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Transport':
                    getServiceRequests(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                default:
                    return;
            }
        } catch (error) {
            console.error('Error when submitting service request:', error);
            displayNotification(false, 'Error submitting request');
            return;
        }
    }

    const [chartData, setChartData] = useState<ChartData>()

    async function getChartData(type: string) {
        try {
            const res = await axios.get(API_ROUTES.CHARTS+"/"+type, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            console.log("GET: ", res.data);
            setChartData(res.data);

        } catch (error) {
            console.error('Error fetching requests:', error);
            return { success: false, error };
        }
    }

    async function getServiceRequests(
        apiRoute: string,
        setter:
            | Dispatch<SetStateAction<EquipmentRequestData[]>>
            | Dispatch<SetStateAction<SanitationRequestData[]>>
            | Dispatch<SetStateAction<SecurityRequestData[]>>
            | Dispatch<SetStateAction<InterpreterRequestData[]>>
            | Dispatch<SetStateAction<AudioVisualRequestData[]>>
            | Dispatch<SetStateAction<FacilitiesRequestData[]>>
            | Dispatch<SetStateAction<TransportRequestData[]>>
    ) {
        const result = await fetchServiceRequests(apiRoute);
        if (result.success) {
            setter(result.data);
        }
    }

    const deleteServiceRequest = async (id: string) => {
        const result = await deleteRequest(id);
        if (result.success) {
            getServiceRequests(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
            getServiceRequests(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
            getServiceRequests(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
            getServiceRequests(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
            getServiceRequests(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
            getServiceRequests(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
            getServiceRequests(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
        }
    };

    const displayTypeOptions: SelectOption<string>[] = [
        { label: 'Any Service Request', value: 'all' },
        { label: 'Medical Equipment Requests', value: 'equipment' },
        { label: 'Security Requests', value: 'security' },
        { label: 'Sanitation Requests', value: 'sanitation' },
        { label: 'Language Interpreter Requests', value: 'interpreter' },
        { label: 'Audio/Visual Requests', value: 'audiovisual' },
        { label: 'Facilities Requests', value: 'facilities' },
        { label: 'External Patient Transport Requests', value: 'transport' },
    ];
    const [displayedTypeOption, setDisplayedTypeOption] = useState<SelectOption<string>>(
        displayTypeOptions[0]
    );

    const [type,setType] = useState<string>('all');

    const sendTypeToBackend= async (type: string)=>{
        try{
            const response = await fetch(API_ROUTES.CHARTS,{
                method:'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({data: type}),
            });
            const data = await response.json();
            getChartData(type);
            console.log(data);
        }catch(error){
            console.error('Error when sending data from backend:', error);
            console.log("TRY: ", type)

        }
    };

    useEffect(() => {
        getServiceRequests(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
        getServiceRequests(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
        getServiceRequests(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
        getServiceRequests(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
        getServiceRequests(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
        getServiceRequests(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
        getServiceRequests(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
        getChartData("all");



    }, []);

    const genericHeader = [
        'ID',
        'Location',
        'Priority',
        'Expected Time',
        'Status',
        'Description',
        'Assigned Employee',
    ];

    const headers = {
        equipment: [...genericHeader, 'Equipment', 'Reservation Duration'],
        security: [...genericHeader, 'Threat Level', 'Threat Type'],
        sanitation: [...genericHeader, 'Hazard Level', 'Hazard Type'],
        interpreter: [...genericHeader, 'Language'],
        audiovisual: [...genericHeader, 'Equipment'],
        facilities: [...genericHeader, 'Repair Type', 'Damage Level'],
        transport: [...genericHeader, 'Other Location', 'Transport Type'],
    };

    function genericStringify(r: ServiceRequestData) {
        if (!checkFilter(r)) {
            return [];
        }
        return [
            r.id,
            r.locationName,
            r.priority,
            r.expectedTime.replace(
                /(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
                (match, year, month, date, hour, minute) =>
                    `${month}/${date}/${year} ${Number(hour) > 12 ? Number(hour) - 12 : hour}:${minute} ${Number(hour) > 12 ? 'PM' : 'AM'}`
            ),
            r.status,
            r.description,
            r.assignedUsername,
        ];
    }

    function createTable(type: string) {
        switch (type) {
            case 'all':
                return (
                    <div>
                        <Table
                            headers={['Type', ...genericHeader]}
                            onDelete={deleteServiceRequest}
                            customIDCol={1} // needed because id is in SECOND col
                            elements={[
                                ...equipmentRequests
                                    .map((r: EquipmentRequestData) => [
                                        'Equipment',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...securityRequests
                                    .map((r: SecurityRequestData) => [
                                        'Security',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...sanitationRequests
                                    .map((r: SanitationRequestData) => [
                                        'Sanitation',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...interpreterRequests
                                    .map((r: InterpreterRequestData) => [
                                        'Interpreter',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...audioVisualRequests
                                    .map((r: AudioVisualRequestData) => [
                                        'Audio/Visual',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...facilitiesRequests
                                    .map((r: FacilitiesRequestData) => [
                                        'Facilities',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                                ...transportRequests
                                    .map((r: TransportRequestData) => [
                                        'Transport',
                                        ...genericStringify(r.request),
                                    ])
                                    .filter((x) => x.length > 1),
                            ]}
                            key={
                                (reloadTable ? 0 : 1) +
                                equipmentRequests.length +
                                securityRequests.length +
                                sanitationRequests.length +
                                interpreterRequests.length +
                                audioVisualRequests.length +
                                facilitiesRequests.length +
                                transportRequests.length
                            }
                            alignments={[true, false, true, false, false, false, true, false]}
                        />
                        {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Types</label>
                                <BarChartComponent data={chartData!.data1}/>
                            </div>
                            <div className='flex flex-col'>
                                <div className="flex flex-col text-center p-2">
                                    <label>Service Request Priorities</label>
                                    <PieChartComponent data={chartData!.data2}/>
                                </div>
                                <div className="flex flex-col text-center p-2">
                                    <label> Service Request Status </label>
                                    <PieChartComponent data={chartData!.data3}/>
                                </div>
                            </div>
                        </Card>
                    )}
                    </div>
                );
            case 'equipment':
                return (
                    <div>
                        <Table
                            headers={headers.equipment}
                            onDelete={deleteServiceRequest}
                            elements={equipmentRequests
                                .filter((x) => checkFilter(x.request))
                                .map((r: EquipmentRequestData) => [
                                    ...genericStringify(r.request),
                                    r.equipment,
                                    r.reservationDuration > 60 && r.reservationDuration % 60 != 0
                                        ? `${Math.floor(r.reservationDuration / 60)}h${r.reservationDuration % 60}m`
                                        : r.reservationDuration > 60
                                            ? `${Math.floor(r.reservationDuration / 60)}h`
                                            : `${r.reservationDuration}m`,
                                ])}
                            key={(reloadTable ? 0 : 1) + equipmentRequests.length}
                            alignments={[false, true, false, false, false, true, false]}
                        />
                        {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Priorities</label>
                                <PieChartComponent data={chartData!.data2}/>
                            </div>
                            <div className="flex flex-col text-center p-2">
                                <label> Service Request Status </label>
                                <PieChartComponent data={chartData!.data3}/>
                            </div>
                        </Card>
                        )}
                    </div>
                );
            case 'security':
                return (
                    <div>
                        <Table
                            headers={headers.security}
                            onDelete={deleteServiceRequest}
                            elements={securityRequests
                                .filter((x) => checkFilter(x.request))
                                .map((r: SecurityRequestData) => [
                                    ...genericStringify(r.request),
                                    r.threatLevel,
                                    r.threatType,
                                ])}
                            key={(reloadTable ? 0 : 1) + securityRequests.length}
                            alignments={[false, true, false, false, false, true, false]}
                        />
                        {showingChart && (
                            <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                                <div className="flex flex-col text-center p-2">
                                    <label>Service Request Priorities</label>
                                    <PieChartComponent data={chartData!.data2}/>
                                </div>
                                <div className="flex flex-col text-center p-2">
                                    <label> Service Request Status </label>
                                    <PieChartComponent data={chartData!.data3}/>
                                </div>
                            </Card>
                        )}
                    </div>
                );
            case 'sanitation':
                return (
                <div>
                    <Table
                        headers={headers.sanitation}
                        onDelete={deleteServiceRequest}
                        elements={sanitationRequests
                            .filter((x) => checkFilter(x.request))
                            .map((r: SanitationRequestData) => [
                                ...genericStringify(r.request),
                                r.hazardLevel,
                                r.hazardType,
                            ])}
                        key={(reloadTable ? 0 : 1) + sanitationRequests.length}
                        alignments={[false, true, false, false, false, true, false]}
                    />
                    {showingChart && (
                    <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                        <div className="flex flex-col text-center p-2">
                            <label>Service Request Priorities</label>
                            <PieChartComponent data={chartData!.data2}/>
                        </div>
                        <div className="flex flex-col text-center p-2">
                            <label> Service Request Status </label>
                            <PieChartComponent data={chartData!.data3}/>
                        </div>
                    </Card>
                    )}
                </div>
                );
            case 'interpreter':
                return (
                <div>
                    <Table
                        headers={headers.interpreter}
                        onDelete={deleteServiceRequest}
                        elements={interpreterRequests
                            .filter((x) => checkFilter(x.request))
                            .map((r: InterpreterRequestData) => [
                                ...genericStringify(r.request),
                                r.languageFrom,
                            ])}
                        key={(reloadTable ? 0 : 1) + interpreterRequests.length}
                        alignments={[false, true, false, false, false, true, false]}
                    />
                    {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Priorities</label>
                                <PieChartComponent data={chartData!.data2}/>
                            </div>
                            <div className="flex flex-col text-center p-2">
                                <label> Service Request Status </label>
                                <PieChartComponent data={chartData!.data3}/>
                            </div>
                        </Card>
                    )}
                </div>
                );
            case 'audiovisual':
                return (
                <div>
                    <Table
                        headers={headers.audiovisual}
                        onDelete={deleteServiceRequest}
                        elements={audioVisualRequests
                            .filter((x) => checkFilter(x.request))
                            .map((r: AudioVisualRequestData) => [
                                ...genericStringify(r.request),
                                r.avequipment,
                            ])}
                        key={(reloadTable ? 0 : 1) + audioVisualRequests.length}
                        alignments={[false, true, false, false, false, true, false]}
                    />
                    {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Priorities</label>
                                <PieChartComponent data={chartData!.data2}/>
                            </div>
                            <div className="flex flex-col text-center p-2">
                                <label> Service Request Status </label>
                                <PieChartComponent data={chartData!.data3}/>
                            </div>
                        </Card>
                    )}
                </div>
                );
            case 'facilities':
                return (
                <div>
                    <Table
                        headers={headers.facilities}
                        onDelete={deleteServiceRequest}
                        elements={facilitiesRequests
                            .filter((x) => checkFilter(x.request))
                            .map((r: FacilitiesRequestData) => [
                                ...genericStringify(r.request),
                                r.repairtype,
                                `${r.damagelevel}`,
                            ])}
                        key={(reloadTable ? 0 : 1) + facilitiesRequests.length}
                        alignments={[false, true, false, false, false, true, false]}
                    />
                    {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Priorities</label>
                                <PieChartComponent data={chartData!.data2}/>
                            </div>
                            <div className="flex flex-col text-center p-2">
                                <label> Service Request Status </label>
                                <PieChartComponent data={chartData!.data3}/>
                            </div>
                        </Card>
                    )}
                </div>
                );
            case 'transport':
                return (
                <div>
                    <Table
                        headers={headers.transport}
                        onDelete={deleteServiceRequest}
                        elements={transportRequests
                            .filter((x) => checkFilter(x.request))
                            .map((r: TransportRequestData) => [
                                ...genericStringify(r.request),
                                r.otherlocation,
                                r.transittype,
                            ])}
                        key={(reloadTable ? 0 : 1) + transportRequests.length}
                        alignments={[false, true, false, false, false, true, false]}
                    />
                    {showingChart && (
                        <Card className=" justify-center flex p-4 gap-2 items-center flex-row">
                            <div className="flex flex-col text-center p-2">
                                <label>Service Request Priorities</label>
                                <PieChartComponent data={chartData!.data2}/>
                            </div>
                            <div className="flex flex-col text-center p-2">
                                <label> Service Request Status </label>
                                <PieChartComponent data={chartData!.data3}/>
                            </div>
                        </Card>
                    )}
                </div>
                );
            default:
                break;
        }
    }

    return (
        <main className="p-10 flex flex-col w-full gap-4">
            <Card className="flex p-2 gap-2 items-center">
                <HelpButton popupHeader="Service Requests" buttonVariant="flat">
                    <>
                        <p>The table below shows service requests that have been created.</p>
                        <br />
                        <p>
                            Use the dropdowns to sort by request type, location, priority level,
                            assignment status, and employee.
                        </p>
                        <br />
                        <p>
                            The New Request button will bring up a form to fill out to create a new
                            request.
                        </p>
                    </>
                </HelpButton>
                <Select
                    className="grow"
                    selected={displayedTypeOption}
                    setSelected={(option) => {
                        setType(option.value);
                        sendTypeToBackend(option.value);
                        setDisplayedTypeOption(option);
                    }}
                    options={displayTypeOptions}
                />
                <Select
                    className="grow"
                    selected={desiredLocation}
                    setSelected={(option) => {
                        setDesiredLocation(option);
                        setReloadTable(!reloadTable);
                    }}
                    options={displayLocationOptions}
                />
                <Select
                    className="grow"
                    selected={desiredPriority}
                    setSelected={(option) => {
                        setDesiredPriority(option);
                        setReloadTable(!reloadTable);
                    }}
                    options={displayPriorityOptions}
                />
                <Select
                    className="grow"
                    selected={desiredStatus}
                    setSelected={(option) => {
                        setDesiredStatus(option);
                        setReloadTable(!reloadTable);
                    }}
                    options={displayStatusOptions}
                />
                <Select
                    className="grow"
                    selected={desireEmployee}
                    setSelected={(option) => {
                        setDesireEmployee(option);
                        setReloadTable(!reloadTable);
                    }}
                    options={displayEmployeeOptions}
                />
                <Button
                    type="button"
                    variant={'regular'}
                    text={showingChart ? 'Hide Charts' : 'Show Charts'}
                    onClick={() => {
                        if(showingChart == false) {setShowingChart(true);}
                        else {setShowingChart(false);}
                    }}
                />
                <Button
                    type="button"
                    variant={'suggested'}
                    text={'New Request'}
                    icon={<Plus />}
                    onClick={() => {
                        setShowingForm(true);
                    }}
                />
            </Card>
            <Card className="overflow-x-scroll" children={createTable(displayedTypeOption.value)}/>

            <RequestForm
                request={request}
                setRequest={setRequest}
                requestType={requestType}
                setRequestType={setRequestType}
                onSubmit={submitServiceRequest}
                visible={[showingForm, setShowingForm]}
                justSubmittedSuccessfully={justSubmittedSuccessfully}
                setJustSubmittedSuccessfully={setJustSubmittedSuccessfully}
            />
            {displayNotif && <Notification message={notifMessage} variant={notifVariant} />}
        </main>
    );
};

export default Requests;
