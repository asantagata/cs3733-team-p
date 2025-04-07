import {FC, useEffect, useState} from 'react';
import axios from 'axios';
import RequestTable from "../components/RequestTable.tsx";
import {API_ROUTES} from "common/src/constants.ts";
import {ServiceRequest} from "./Requests.tsx";
import Button from "../components/Button.tsx"
import { useNavigate } from 'react-router-dom';

const RequestData: FC = () => {
    const navigate = useNavigate();
    async function getMedEqReqs() {
        await axios.get(API_ROUTES.SERVICEREQUEST,{
            headers: {
                'Content-Type' : 'application/json'
            }
        }
    ).
        then((response) => {
            setMedEqReqs(response.data)
        })
    }

    const [medEqReqs, setMedEqReqs] = useState<ServiceRequest[]>([]);

    useEffect(() => {
        async function getMedEqReqs() {
            await axios.get(API_ROUTES.SERVICEREQUEST, {
                    headers: {
                        'Content-Type' : 'application/json'
                    }
                }
            ).
            then((response) =>{
            setMedEqReqs(response.data)
            })
        }
        getMedEqReqs()
    }, []);

    function newRequest() {
        navigate('/requests');
    }

    return (
        <main className="p-10 flex flex-col w-full gap-4">
            <br />
            <Button type="button" variant={"suggested"} text={"Make New Request"} className="m-auto" onClick={newRequest}/>
            <br />
            <RequestTable requests={medEqReqs} caption="Pending Request Table" />
        </main>
    );
}



export default RequestData;