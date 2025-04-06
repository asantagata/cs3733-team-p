import {FC, useEffect, useState} from 'react';
import axios from 'axios';
import MedicalEquipmentRequestTable from "../components/MedicalEquipmentRequestTable.tsx";
import {API_ROUTES} from "common/src/constants.ts";
import {ServiceRequest} from "./Requests.tsx";


const RequestData: FC = () => {
    async function getMedEqReqs() {
        await axios.get(API_ROUTES.SERVICEREQUEST,{
            headers: {
                'Content-Type'
            :
                'application/json'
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
                        'Content-Type':
                            'application/json'
                    }

                }
            ).
            then((response) =>{
            setMedEqReqs(response.data)
            })
        }

        getMedEqReqs()
    }, []);

    return (
        <main className="p-10">
            <MedicalEquipmentRequestTable requests={medEqReqs} caption="Medical Equipment Request Table" />
        </main>
    );
}



export default RequestData;