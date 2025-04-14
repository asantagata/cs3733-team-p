import {Dispatch, FC, SetStateAction, useEffect, useState} from 'react';
import axios from 'axios';
import {API_ROUTES} from "common/src/constants.ts";
import {
    EquipmentRequestInt,
    InterpreterRequestInt,
    SanitationRequestInt,
    SecurityRequestInt,
    ServiceRequest
} from "./Requests.tsx";
import Button from "../components/Button.tsx"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import H from '../components/H.tsx';

interface ServiceRequestData {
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

    const genericHeader = ['Location', 'Priority', 'Expected Time', 'Status', 'Description', 'Assigned Employee'];

    const headers = {
        equipment: [...genericHeader, 'Equipment', 'Reservation Duration'],
        security: [...genericHeader, 'Threat Level', 'Threat Type'],
        sanitation: [...genericHeader, 'Hazard Level', 'Hazard Type'],
        interpreter: [...genericHeader, 'Language']
    }

    function genericStringify(r: ServiceRequestData) {
        return [r.locationName, r.priority, r.expectedTime.replace(/(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
            (match, year, month, date, hour, minute) =>
                `${month}/${date}/${year} ${Number(hour) > 12 ? Number(hour) - 12 : hour}:${minute} ${Number(hour) > 12 ? 'PM' : 'AM'}`),
            r.status, r.description, r.assignedUsername];
    }

    function createTable(type: string) {
        switch (type) {
            case 'equipment':
                return <Table headers={headers.equipment} elements={
                    equipmentRequests.map((r: EquipmentRequest) =>
                        [...genericStringify(r.request),
                            r.equipment,
                            ((r.reservationDuration > 60 && r.reservationDuration % 60 != 0)
                                ? `${Math.floor(r.reservationDuration / 60)}h${r.reservationDuration % 60}m`
                                : r.reservationDuration > 60 ? `${Math.floor(r.reservationDuration / 60)}h`
                                : `${r.reservationDuration}m`)])
                } />
            case 'security':
                return <Table headers={headers.security} elements={
                    securityRequests.map((r: SecurityRequest) =>
                        [...genericStringify(r.request),
                            r.threatLevel,
                            r.threatType])
                } />
            case 'sanitation':
                return <Table headers={headers.sanitation} elements={
                    sanitationRequests.map((r: SanitationRequest) =>
                        [...genericStringify(r.request),
                            r.hazardLevel,
                            r.hazardType])
                } />
                break;
            case 'interpreter':
                return <Table headers={headers.interpreter} elements={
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
        <main className="p-10 flex flex-col w-full gap-4">
            <br />
            <div className='flex justify-between items-center'>
                <select className='p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200'
                onChange={(event) => setDisplayedType(event.target.value)}>
                    <option value='equipment'>Medical Equipment Requests</option>
                    <option value='security'>Security Requests</option>
                    <option value='sanitation'>Sanitation Requests</option>
                    <option value='interpreter'>Language Interpreter Requests</option>
                </select>
                <Button type="button" variant={"suggested"} text={"Make New Request"} onClick={newRequest}/>
            </div>
            {/*<button onClick={() => console.log(equipmentRequests)}>Equipment Requests</button>
            <button onClick={() => console.log(securityRequests)}>Security Requests</button>
            <button onClick={() => console.log(sanitationRequests)}>Sanitation Requests</button>
            <button onClick={() => console.log(interpreterRequests)}>Interpreter Requests</button>*/}
            <br />
            <Card className='overflow-x-scroll' children={
                createTable(displayedType)
            } />
            {/*}
            <RequestTable requests={equipmentRequests} caption="Pending Request Table" />
            {*/}
        </main>
    );
}



export default RequestData;
