import {Dispatch, FC, SetStateAction, useEffect, useState} from 'react';
import axios from 'axios';
import {API_ROUTES} from "common/src/constants.ts";
import {
    EquipmentRequestInt,
    InterpreterRequestInt,
    SanitationRequestInt,
    SecurityRequestInt,
    ServiceRequest
} from "frontend/Requests.ts";
import Button from "../components/Button.tsx"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import H from '../components/H.tsx';
import LoginForm from "../components/LoginForm.tsx";
import RequestForm from "../components/RequestForm.tsx";
import {request, requestType} from "../../Requests.ts";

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

interface SanitationRequest{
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

const RequestData: FC = () => {
    const a: string = 'flex p-2 gap-1 rounded-lg hover:bg-[#0002] transition-colors duration-100';
    const navigate = useNavigate();
    const [equipmentRequests, setEquipmentRequests] = useState<EquipmentRequest[]>([]);
    const [sanitationRequests, setSanitationRequests] = useState<SanitationRequest[]>([]);
    const [interpreterRequests, setInterpreterRequests] = useState<InterpreterRequest[]>([]);
    const [securityRequests, setSecurityRequests] = useState<SecurityRequest[]>([]);
    const [showingForm, setShowingForm] = useState(false);
    const defaultExpectedTime = '2025-05-07T09:00';
    const [requestType, setRequestType] = useState('');
    const [request, setRequest] = useState<ServiceRequest>(
        {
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
                }
            }
        }
    );

    async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(request);
        const additionalParams = request.additionalParams;
        try {
            const data = JSON.stringify(
                {
                    ...request,
                    additionalParams: undefined,
                    expectedTime: request.expectedTime + ':00Z',
                    assignedUsername: request.assignedUsername != '' ? request.assignedUsername : null,
                    EquipmentRequest: requestType !== 'Medical Equipment' ? undefined : additionalParams,
                    SanitationRequest: requestType !== 'Sanitation' ? undefined : additionalParams,
                    SecurityRequest: requestType !== 'Security' ? undefined : additionalParams,
                    InterpreterRequest: requestType !== 'Interpreter' ? undefined : additionalParams,
                }
            )
            console.log(data);
            const res = await axios.post(API_ROUTES.SERVICEREQUEST, data, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (res.status === 200) {
                console.log("Created Service Request:", res.data);
            }

            switch(requestType){
                case 'Medical Equipment':
                    getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests)
                    return;
                case 'Sanitation':
                    getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests)
                    return;
                case 'Security':
                    getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests)
                    return;
                case 'Interpreter':
                    getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests)
                    return;
                default:
                    break;


            }

        } catch (error) {
            console.error("Error when submitting service request:", error);
        }
    }

    async function getReqs(api_route: string, setter:
        Dispatch<SetStateAction<EquipmentRequest[]>>
        | Dispatch<SetStateAction<SanitationRequest[]>>
        | Dispatch<SetStateAction<SecurityRequest[]>>
        | Dispatch<SetStateAction<InterpreterRequest[]>>) {
        await axios.get(api_route, {
                headers: {
                    'Content-Type' : 'application/json'
                }

            }
        ).
        then((response) =>{
            setter(response.data)
        })
    }

    const deleteServiceRequest = async (id: string) => {
        try {
            const res = await axios.delete(API_ROUTES.SERVICEREQUEST+'/'+id)
            if (res.status === 200) {
                console.log("Deleted Service Request:", res.data);
            }
            getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests)
            getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests)
            getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests)
            getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests)
        } catch (error) {
            console.error("Error when submitting service request:", error);
        }
    }

    const [displayedType, setDisplayedType] = useState('equipment');
    useEffect(() => {
        getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests)
        getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests)
        getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests)
        getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests)
    }, []);

    function newRequest() {
        navigate('/requests');
    }

    const genericHeader = ['ID', 'Location', 'Priority', 'Expected Time', 'Status', 'Description', 'Assigned Employee'];

    const headers = {
        equipment: [...genericHeader, 'Equipment', 'Reservation Duration'],
        security: [...genericHeader, 'Threat Level', 'Threat Type'],
        sanitation: [...genericHeader, 'Hazard Level', 'Hazard Type'],
        interpreter: [...genericHeader, 'Language']
    }

    function genericStringify(r: ServiceRequestData) {
        return [r.id, r.locationName, r.priority, r.expectedTime.replace(/(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
            (match, year, month, date, hour, minute) =>
                `${month}/${date}/${year} ${Number(hour) > 12 ? Number(hour) - 12 : hour}:${minute} ${Number(hour) > 12 ? 'PM' : 'AM'}`),
            r.status, r.description, r.assignedUsername];
    }

    function createTable(type: string) {
        switch (type) {
            case 'equipment':
                return <Table headers={headers.equipment}
                              onDelete={deleteServiceRequest}
                              elements={
                    equipmentRequests.map((r: EquipmentRequest) =>
                        [...genericStringify(r.request),
                            r.equipment,
                            ((r.reservationDuration > 60 && r.reservationDuration % 60 != 0)
                                ? `${Math.floor(r.reservationDuration / 60)}h${r.reservationDuration % 60}m`
                                : r.reservationDuration > 60 ? `${Math.floor(r.reservationDuration / 60)}h`
                                : `${r.reservationDuration}m`)])
                } />
            case 'security':
                return <Table headers={headers.security}
                              onDelete={deleteServiceRequest}
                              elements={
                    securityRequests.map((r: SecurityRequest) =>
                        [...genericStringify(r.request),
                            r.threatLevel,
                            r.threatType])
                } />
            case 'sanitation':
                return <Table headers={headers.sanitation}
                              onDelete={deleteServiceRequest}
                              elements={
                    sanitationRequests.map((r: SanitationRequest) =>
                        [...genericStringify(r.request),
                            r.hazardLevel,
                            r.hazardType])
                } />
                break;
            case 'interpreter':
                return <Table headers={headers.interpreter}
                              onDelete={deleteServiceRequest}
                              elements={
                    interpreterRequests.map((r: InterpreterRequest) =>
                        [...genericStringify(r.request),
                            r.languageFrom])
                } />
                break;
            default:
                break;
        }
    }

    return (
        <main className= 'p-10 flex flex-col w-full gap-4'>
            <br />
            <div className='flex justify-between items-center'>
                <select className='p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200'
                onChange={(event) => setDisplayedType(event.target.value)}>
                    <option value='equipment'>Medical Equipment Requests</option>
                    <option value='security'>Security Requests</option>
                    <option value='sanitation'>Sanitation Requests</option>
                    <option value='interpreter'>Language Interpreter Requests</option>
                </select>
                <Button type="button" variant={"suggested"} text={"Make New Request"} onClick={() => {setShowingForm(true);}}/>
            </div>
            {/*<button onClick={() => console.log(equipmentRequests)}>Equipment Requests</button>
            <button onClick={() => console.log(securityRequests)}>Security Requests</button>
            <button onClick={() => console.log(sanitationRequests)}>Sanitation Requests</button>
            <button onClick={() => console.log(interpreterRequests)}>Interpreter Requests</button>*/}
            <br />
            <Card className='overflow-x-scroll w-auto mx-auto' children={
                createTable(displayedType)
            } />
            {/*}
            <RequestTable requests={equipmentRequests} caption="Pending Request Table" />
            {*/}
            {showingForm && (
                <div className="bg-black/40 fixed top-0 left-0 z-10 w-full h-full flex items-center justify-center">
                    <RequestForm
                        request={request}
                        setRequest={setRequest}
                        requestType={requestType}
                        setRequestType={setRequestType}
                        onSubmit={submitRequest}
                        onCancel={() => {setShowingForm(false);
                        }}
                    />
                </div>
            )}
        </main>
    );
}



export default RequestData;
