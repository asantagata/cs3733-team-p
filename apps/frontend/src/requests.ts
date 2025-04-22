import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

export type ServiceRequestType =
    | 'Medical Equipment'
    | 'Sanitation'
    | 'Security'
    | 'Interpreter'
    | 'Audio/Visual'
    | 'Facilities'
    | 'Transport';

export interface ServiceRequest {
    locationName: string;
    priority: string;
    expectedTime: string;
    status: string;
    description: string;
    createdUsername: string;
    assignedUsername: string;
    typeParams: ServiceRequestTypeParams;
}

type ServiceRequestTypeParams =
    | EquipmentRequestParams
    | SanitationRequestParams
    | SecurityRequestParams
    | InterpreterRequestParams
    | AudioVisualRequestParams
    | FacilitiesRequestParams
    | TransportRequestParams;

export interface EquipmentRequestParams {
    create: {
        equipment: string;
        reservationDuration: number;
    };
}

export interface SanitationRequestParams {
    create: {
        hazardLevel: string;
        hazardType: string;
    };
}

export interface SecurityRequestParams {
    create: {
        threatLevel: string;
        threatType: string;
    };
}

export interface InterpreterRequestParams {
    create: {
        languageFrom: string;
    };
}

export interface AudioVisualRequestParams {
    create: {
        avequipment: string;
    };
}

export interface FacilitiesRequestParams {
    create: {
        repairtype: string;
        damagelevel: number;
    };
}

export interface TransportRequestParams {
    create: {
        otherlocation: string;
        transittype: string;
    };
}

export async function createServiceRequest(
    request: ServiceRequest,
    requestType: ServiceRequestType
) {
    try {
        const additionalParams = request.typeParams;
        const data = JSON.stringify({
            ...request,
            additionalParams: undefined,
            typeParams: undefined,
            expectedTime: request.expectedTime + ':00Z',
            assignedUsername: request.assignedUsername !== '' ? request.assignedUsername : null,
            EquipmentRequest: requestType !== 'Medical Equipment' ? undefined : additionalParams,
            SanitationRequest: requestType !== 'Sanitation' ? undefined : additionalParams,
            SecurityRequest: requestType !== 'Security' ? undefined : additionalParams,
            InterpreterRequest: requestType !== 'Interpreter' ? undefined : additionalParams,
            AudioVisualRequest: requestType !== 'Audio/Visual' ? undefined : additionalParams,
            FacilitiesRequest: requestType !== 'Facilities' ? undefined : additionalParams,
            TransportRequest: requestType !== 'Transport' ? undefined : additionalParams,
        });

        const res = await axios.post(API_ROUTES.SERVICEREQUEST, data, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        return { success: true, data: res.data };
    } catch (error) {
        console.error('Error when submitting service request:', error);
        return { success: false, error };
    }
}

export async function fetchServiceRequests(apiRoute: string) {
    try {
        const res = await axios.get(apiRoute, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return { success: true, data: res.data };
    } catch (error) {
        console.error('Error fetching requests:', error);
        return { success: false, error };
    }
}

export async function deleteServiceRequest(id: string) {
    try {
        const res = await axios.delete(API_ROUTES.SERVICEREQUEST + '/' + id);
        return { success: true, data: res.data };
    } catch (error) {
        console.error('Error when deleting service request:', error);
        return { success: false, error };
    }
}
