import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

const ServiceRequestForm = () => {
    const [equipment, setEquipment] = useState('');
    const [location, setLocation] = useState('');
    const [expectedTime, setExpectedTime] = useState('');
    const [isFulfilled, setFulfilled] = useState(false);


    async function submitServiceRequest(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            const data = JSON.stringify({
                equipment: equipment,
                location: location,
                expectedTime: expectedTime+":00Z",
                isFulfilled: isFulfilled,
                time: new Date().toISOString()
            });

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

    return (
        <form onSubmit={submitServiceRequest}>
            <div className="mb-2">
                <label>Equipment:</label>
                <input className="border" type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)} />
            </div>
            <div className="mb-2">
                <label>Location:</label>
                <input className="border" type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
                <label>Expected time:</label>
                <input className="border" type="datetime-local" value={expectedTime} onChange={(e) => setExpectedTime(e.target.value)} />
            </div>
            <div>
                <label>Is Fulfilled?</label>
                <input className="border" type="checkbox" value={String(isFulfilled)} onChange={(e) => setFulfilled(e.target.checked)} />
            </div>

            <button type="submit">Submit</button>
        </form>
    )
}

export default ServiceRequestForm;