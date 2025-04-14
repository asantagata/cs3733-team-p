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
} from "frontend/Requests.ts";
import Button from "../components/Button.tsx"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import LoginForm from "../components/LoginForm.tsx";
import RequestForm from "../components/RequestForm.tsx";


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
                    expectedTime: request.expectedTime+':00Z',
                    assignedUsername: request.assignedUsername != ''? request.assignedUsername : null,
                    EquipmentRequest: requestType !== 'Medical Equipment'? undefined : additionalParams,
                    SanitationRequest: requestType !== 'Sanitation'? undefined : additionalParams,
                    SecurityRequest: requestType !== 'Security'? undefined : additionalParams,
                    InterpreterRequest: requestType !== 'Interpreter'? undefined : additionalParams,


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
        } catch (error) {
            console.error("Error when submitting service request:", error);
        }
    }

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
        <main>
            <br />
            <div className="p-10 flex flex-col w-full gap-4">
                <Button type="button" variant={"suggested"} text={"Make New Request"} className="m-auto" onClick={() => {setShowingForm(true);}}/>
            </div>
            <br />
            {/*}
            <RequestTable requests={equipmentRequests} caption="Pending Request Table" />
            {*/}
            {showingForm && (
                <div className="bg-black/40 fixed top-0 z-10 w-full h-full flex items-center justify-center">
                    <RequestForm
                        request={request}
                        setRequest={setRequest}
                        requestType={requestType}
                        setRequestType={setRequestType}
                        onSubmit={submitRequest}
                        onCancel={() => {
                            setShowingForm(false);
                        }}
                    />
                </div>
            )}
        </main>
    );
}



export default RequestData;
