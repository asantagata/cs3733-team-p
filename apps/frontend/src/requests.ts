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
        placeholder1: string;
    };
}

export interface FacilitiesRequestParams {
    create: {
        placeholder2: string;
    };
}

export interface TransportRequestParams {
    create: {
        placeholder3: string;
    };
}
