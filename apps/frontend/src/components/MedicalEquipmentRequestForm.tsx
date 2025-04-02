import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import Input from './Input';
import Button from './Button';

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
                expectedTime: expectedTime + ':00Z',
                isFulfilled: isFulfilled,
                time: new Date().toISOString(),
            });

            const res = await axios.post(API_ROUTES.SERVICEREQUEST, data, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (res.status === 200) {
                console.log('Created Service Request:', res.data);
            }
        } catch (error) {
            console.error('Error when submitting service request:', error);
        }
    }

    return (
        <form
            className="flex flex-col m-auto w-120 p-8 gap-4 rounded-xl border-1 border-gray-200 shadow-md"
            onSubmit={submitServiceRequest}
        >
            <h1 className="text-2xl font-bold text-center mb-4">Service Request Form</h1>
            <Input
                placeholder="Equipment"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
            />
            <Input
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            />
            <div className="flex flex-col gap-2">
                <label>Expected time:</label>
                <Input
                    type="datetime-local"
                    value={expectedTime}
                    onChange={(e) => setExpectedTime(e.target.value)}
                />
            </div>
            <div className="flex gap-2">
                <label>Is Fulfilled?</label>
                <input
                    className="border"
                    type="checkbox"
                    value={String(isFulfilled)}
                    onChange={(e) => setFulfilled(e.target.checked)}
                />
            </div>
            <Button type="submit" variant="suggested" text="Submit" className="m-auto" />
        </form>
    );
};

export default ServiceRequestForm;
