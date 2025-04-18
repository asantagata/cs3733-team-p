import { FC, useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

export interface ServiceRequest {
    locationName: string;
    priority: string;
    expectedTime: string;
    status: string;
    description: string;
    createdUsername: string;
    assignedUsername: string;
    additionalParams: EquipmentRequestInt | SanitationRequestInt | SecurityRequestInt | InterpreterRequestInt | AudioVisualRequestInt | FacilitiesRequestInt | TransportRequestInt;
}

export interface EquipmentRequestInt {
    create: {
        equipment: string;
        reservationDuration: number;
    }
}

export interface SanitationRequestInt {
    create: {
        hazardLevel: string;
        hazardType: string;
    }
}

export interface SecurityRequestInt {
    create: {
        threatLevel: string;
        threatType: string;
    }
}

export interface InterpreterRequestInt {
    create: {
        languageFrom: string;
    }
}

export interface AudioVisualRequestInt {
    create: {
        placeholder1: string;
    }
}

export interface FacilitiesRequestInt {
    create: {
        placeholder2: string;
    }
}

export interface TransportRequestInt {
    create: {
        placeholder3: string;
    }
}


export const defaultExpectedTime = '2025-05-07T09:00';
export const [requestType, setRequestType] = useState('');
export const [request, setRequest] = useState<ServiceRequest>(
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


export async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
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
                AudioVisualRequest: requestType !== 'Audio/Visual' ? undefined : additionalParams,
                FacilitiesRequest: requestType !== 'Facilities' ? undefined : additionalParams,
                TransportRequest: requestType !== 'Transport' ? undefined : additionalParams,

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
