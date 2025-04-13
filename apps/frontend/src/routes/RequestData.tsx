import {Dispatch, FC, SetStateAction, useEffect, useState} from 'react';
import axios from 'axios';
import RequestTable from "../components/RequestTable.tsx";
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
    const [equipmentRequests, setEquipmentRequests] = useState();
    const [sanitationRequests, setSanitationRequests] = useState();
    const [interpreterRequests, setInterpreterRequests] = useState();
    const [securityRequests, setSecurityRequests] = useState();

    useEffect(() => {
        async function getReqs(api_route: string, setter: Dispatch<SetStateAction<undefined>>) {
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
        getReqs(API_ROUTES.MEDICALEQUIPMENTREQUEST, setEquipmentRequests)
        getReqs(API_ROUTES.SANITATIONREQUEST, setSanitationRequests)
        getReqs(API_ROUTES.INTERPRETERREQUEST, setInterpreterRequests)
        getReqs(API_ROUTES.SECURITYREQUEST, setSecurityRequests)
    }, []);

    function newRequest() {
        navigate('/requests');
    }

    return (
        <main className="p-10 flex flex-col w-full gap-4">
            <br />
            <Button type="button" variant={"suggested"} text={"Make New Request"} className="m-auto" onClick={newRequest}/>
            <button onClick={() => console.log(equipmentRequests)}>Equipment Requests</button>
            <button onClick={() => console.log(securityRequests)}>Security Requests</button>
            <button onClick={() => console.log(sanitationRequests)}>Sanitation Requests</button>
            <button onClick={() => console.log(interpreterRequests)}>Interpreter Requests</button>
            <br />
            {/*}
            <RequestTable requests={equipmentRequests} caption="Pending Request Table" />
            {*/}
        </main>
    );
}



export default RequestData;
