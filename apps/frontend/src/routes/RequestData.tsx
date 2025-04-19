import { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { ServiceRequest } from '../requests.ts';
import Button from '../components/Button.tsx';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import RequestForm from '../components/RequestForm.tsx';
import { Plus } from 'lucide-react';
import Notification from '../components/Notification.tsx';
import Select, { SelectOption } from '../components/Select.tsx';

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

interface EquipmentRequest {
    equipment: string;
    reservationDuration: number;
    request: ServiceRequestData;
}

interface SanitationRequest {
    hazardLevel: string;
    hazardType: string;
    request: ServiceRequestData;
}

interface SecurityRequest {
    threatLevel: string;
    threatType: string;
    request: ServiceRequestData;
}

interface InterpreterRequest {
    languageFrom: string;
    request: ServiceRequestData;
}

interface AudioVisualRequest {
    placeholder1: string;
    request: ServiceRequestData;
}

interface FacilitiesRequest {
    placeholder2: string;
    request: ServiceRequestData;
}

interface TransportRequest {
    placeholder3: string;
    request: ServiceRequestData;
}

const RequestData: FC = () => {
    const [equipmentRequests, setEquipmentRequests] = useState<EquipmentRequest[]>([]);
    const [sanitationRequests, setSanitationRequests] = useState<SanitationRequest[]>([]);
    const [interpreterRequests, setInterpreterRequests] = useState<InterpreterRequest[]>([]);
    const [securityRequests, setSecurityRequests] = useState<SecurityRequest[]>([]);
    const [audioVisualRequests, setAudioVisualRequests] = useState<AudioVisualRequest[]>([]);
    const [facilitiesRequests, setFacilitiesRequests] = useState<FacilitiesRequest[]>([]);
    const [transportRequests, setTransportRequests] = useState<TransportRequest[]>([]);
    const [showingForm, setShowingForm] = useState(false);
    const [requestType, setRequestType] = useState('Interpreter');
    const [justSubmittedSuccessfully, setJustSubmittedSuccessfully] = useState(false);
    const [request, setRequest] = useState<ServiceRequest>({
        locationName: '',
        priority: '',
        expectedTime: '',
        status: '',
        description: '',
        createdUsername: '',
        assignedUsername: '',
        additionalParams: {
            create: {
                languageFrom: '',
            },
        },
    });

    const [notifMessage, setNotifMessage] = useState('');
    const [notifVariant, setNotifVariant] = useState<'success' | 'failure' | 'warning'>('success');
    const [displayNotif, setDisplayNotif] = useState(false);

    function displayNotification(successful: boolean, message: string) {
        console.log(successful, message);
        setDisplayNotif(true);
        setNotifVariant(successful ? 'success' : 'failure');
        setNotifMessage(message);
        window.setTimeout(() => {
            setDisplayNotif(false);
        }, 1500);
    }

    async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(request);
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
        const additionalParams = request.additionalParams;
        try {
            console.log(request);
            const data = JSON.stringify({
                ...request,
                additionalParams: undefined,
                expectedTime: request.expectedTime + ':00Z',
                assignedUsername: request.assignedUsername != '' ? request.assignedUsername : null,
                EquipmentRequest:
                    requestType !== 'Medical Equipment' ? undefined : additionalParams,
                SanitationRequest: requestType !== 'Sanitation' ? undefined : additionalParams,
                SecurityRequest: requestType !== 'Security' ? undefined : additionalParams,
                InterpreterRequest: requestType !== 'Interpreter' ? undefined : additionalParams,
                AudioVisualRequest: requestType !== 'Audio/Visual' ? undefined : additionalParams,
                FacilitiesRequest: requestType !== 'Facilities' ? undefined : additionalParams,
                TransportRequest: requestType !== 'Transport' ? undefined : additionalParams,
            });
            console.log(data);
            const res = await axios.post(API_ROUTES.SERVICEREQUEST, data, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (res.status === 200) {
                console.log('Created Service Request:', res.data);
            }

            setRequest({
                locationName: '',
                priority: '',
                expectedTime: '',
                status: '',
                description: '',
                createdUsername: '',
                assignedUsername: '',
                additionalParams: {
                    create: {
                        languageFrom: '',
                    },
                },
            });

            switch (requestType) {
                case 'Medical Equipment':
                    getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Sanitation':
                    getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Security':
                    getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Interpreter':
                    getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Audio/Visual':
                    getReqs(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Facilities':
                    getReqs(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
                    setJustSubmittedSuccessfully(true);
                    displayNotification(true, 'Request submitted!');
                    return;
                case 'Transport':
                    getReqs(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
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

    async function getReqs(
        api_route: string,
        setter:
            | Dispatch<SetStateAction<EquipmentRequest[]>>
            | Dispatch<SetStateAction<SanitationRequest[]>>
            | Dispatch<SetStateAction<SecurityRequest[]>>
            | Dispatch<SetStateAction<InterpreterRequest[]>>
            | Dispatch<SetStateAction<AudioVisualRequest[]>>
            | Dispatch<SetStateAction<FacilitiesRequest[]>>
            | Dispatch<SetStateAction<TransportRequest[]>>
    ) {
        await axios
            .get(api_route, {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => {
                setter(response.data);
            });
    }

    const deleteServiceRequest = async (id: string) => {
        try {
            const res = await axios.delete(API_ROUTES.SERVICEREQUEST + '/' + id);
            if (res.status === 200) {
                console.log('Deleted Service Request:', res.data);
            }
            getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
            getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
            getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
            getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
            getReqs(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
            getReqs(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
            getReqs(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
        } catch (error) {
            console.error('Error when submitting service request:', error);
        }
    };

    const displayTypeOptions: SelectOption<string>[] = [
        { label: 'Medical Equipment Requests', value: 'equipment' },
        { label: 'Security Requests', value: 'security' },
        { label: 'Sanitation Requests', value: 'sanitation' },
        { label: 'Language Interpreter Requests', value: 'interpreter' },
        { label: 'Audio/Visual', value: 'audiovisual' },
        { label: 'Facilities', value: 'facilities' },
        { label: 'External Patient Transport', value: 'transport' },
    ];
    const [displayedTypeOption, setDisplayedTypeOption] = useState<SelectOption<string>>(
        displayTypeOptions[0]
    );

    useEffect(() => {
        getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests);
        getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests);
        getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests);
        getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests);
        getReqs(API_ROUTES.AUDIOVISUALREQUEST, setAudioVisualRequests);
        getReqs(API_ROUTES.FACILITIESREQUEST, setFacilitiesRequests);
        getReqs(API_ROUTES.TRANSPORTREQUEST, setTransportRequests);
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
        audiovisual: [...genericHeader, 'Test 1'],
        facilities: [...genericHeader, 'Test 2'],
        transport: [...genericHeader, 'Test 3'],
    };

    function genericStringify(r: ServiceRequestData) {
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
            case 'equipment':
                return (
                    <Table
                        headers={headers.equipment}
                        onDelete={deleteServiceRequest}
                        elements={equipmentRequests.map((r: EquipmentRequest) => [
                            ...genericStringify(r.request),
                            r.equipment,
                            r.reservationDuration > 60 && r.reservationDuration % 60 != 0
                                ? `${Math.floor(r.reservationDuration / 60)}h${r.reservationDuration % 60}m`
                                : r.reservationDuration > 60
                                  ? `${Math.floor(r.reservationDuration / 60)}h`
                                  : `${r.reservationDuration}m`,
                        ])}
                    />
                );
            case 'security':
                return (
                    <Table
                        headers={headers.security}
                        onDelete={deleteServiceRequest}
                        elements={securityRequests.map((r: SecurityRequest) => [
                            ...genericStringify(r.request),
                            r.threatLevel,
                            r.threatType,
                        ])}
                    />
                );
            case 'sanitation':
                return (
                    <Table
                        headers={headers.sanitation}
                        onDelete={deleteServiceRequest}
                        elements={sanitationRequests.map((r: SanitationRequest) => [
                            ...genericStringify(r.request),
                            r.hazardLevel,
                            r.hazardType,
                        ])}
                    />
                );
            case 'interpreter':
                return (
                    <Table
                        headers={headers.interpreter}
                        onDelete={deleteServiceRequest}
                        elements={interpreterRequests.map((r: InterpreterRequest) => [
                            ...genericStringify(r.request),
                            r.languageFrom,
                        ])}
                    />
                );
            case 'audiovisual':
                return (
                    <Table
                        headers={headers.audiovisual}
                        onDelete={deleteServiceRequest}
                        elements={audioVisualRequests.map((r: AudioVisualRequest) => [
                            ...genericStringify(r.request),
                            r.placeholder1,
                        ])}
                    />
                );
            case 'facilities':
                return (
                    <Table
                        headers={headers.facilities}
                        onDelete={deleteServiceRequest}
                        elements={facilitiesRequests.map((r: FacilitiesRequest) => [
                            ...genericStringify(r.request),
                            r.placeholder2,
                        ])}
                    />
                );
            case 'transport':
                return (
                    <Table
                        headers={headers.transport}
                        onDelete={deleteServiceRequest}
                        elements={transportRequests.map((r: TransportRequest) => [
                            ...genericStringify(r.request),
                            r.placeholder3,
                        ])}
                    />
                );
            default:
                break;
        }
    }

    return (
        <main className="p-10 flex flex-col w-full gap-4">
            <div className="flex justify-between items-center">
                <Select
                    selected={displayedTypeOption}
                    setSelected={(option) => {
                        setDisplayedTypeOption(option);
                    }}
                    options={displayTypeOptions}
                />
                <Button
                    type="button"
                    variant={'suggested'}
                    text={'Make New Request'}
                    icon={<Plus />}
                    onClick={() => {
                        setShowingForm(true);
                    }}
                />
            </div>
            <Card className="overflow-x-scroll" children={createTable(displayedTypeOption.value)} />
            <RequestForm
                request={request}
                setRequest={setRequest}
                requestType={requestType}
                setRequestType={setRequestType}
                onSubmit={submitRequest}
                visible={[showingForm, setShowingForm]}
                justSubmittedSuccessfully={justSubmittedSuccessfully}
                setJustSubmittedSuccessfully={setJustSubmittedSuccessfully}
            />
            {displayNotif && <Notification message={notifMessage} variant={notifVariant} />}
        </main>
    );
};

export default RequestData;
