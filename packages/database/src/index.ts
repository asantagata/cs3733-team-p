export * from '../.prisma/client';

import { PrismaClient } from '../.prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Initializing database...');

    await prisma.equipmentRequest.deleteMany({});
    await prisma.securityRequest.deleteMany({});
    await prisma.sanitationRequest.deleteMany({});
    await prisma.interpreterRequest.deleteMany({});
    await prisma.audioVisualRequest.deleteMany({});
    await prisma.facilitiesRequest.deleteMany({});
    await prisma.transportRequest.deleteMany({});
    await prisma.employee.deleteMany({});
    await prisma.serviceRequest.deleteMany({});
    await prisma.node.deleteMany({});
    await prisma.edge.deleteMany({});

    await prisma.node.createMany({
        data: [
            {
                node_id: 1,
                xCoord: 298,
                yCoord: 551,
                floor: '1',
                building: 'PP',
                name: 'Patriot Place parking lot dropoff',
                type: 'INIT',
                isDirectory: false,
            },
            {
                node_id: 2,
                xCoord: 359,
                yCoord: 455,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'PKLT',
                isDirectory: false,
            },
            {
                node_id: 3,
                xCoord: 643,
                yCoord: 350,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'PKLT',
                isDirectory: false,
            },
            {
                node_id: 4,
                xCoord: 626,
                yCoord: 258,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'PKLT',
                isDirectory: false,
            },
            {
                node_id: 5,
                xCoord: 600,
                yCoord: 300,
                floor: '1',
                building: 'PP',
                name: '20 Patriot Place Entrance',
                type: 'EXIT',
                isDirectory: false,
            },
            {
                node_id: 6,
                xCoord: 587,
                yCoord: 294,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 7,
                xCoord: 573,
                yCoord: 315,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 8,
                xCoord: 584,
                yCoord: 352,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 9,
                xCoord: 527,
                yCoord: 374,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 10,
                xCoord: 518,
                yCoord: 351,
                floor: '1',
                building: 'PP',
                name: '20 East Check-in',
                type: 'DEST',
                isDirectory: true,
            },
            {
                node_id: 11,
                xCoord: 345,
                yCoord: 444,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 12,
                xCoord: 390,
                yCoord: 390,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 13,
                xCoord: 385,
                yCoord: 375,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 14,
                xCoord: 376,
                yCoord: 380,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 15,
                xCoord: 365,
                yCoord: 370,
                floor: '1',
                building: 'PP',
                name: '20 West Check-in',
                type: 'DEST',
                isDirectory: true,
            },
            {
                node_id: 16,
                xCoord: 304,
                yCoord: 422,
                floor: '1',
                building: 'PP',
                name: '',
                type: 'PKLT',
                isDirectory: false,
            },
            {
                node_id: 17,
                xCoord: 305,
                yCoord: 381,
                floor: '1',
                building: 'PP',
                name: '22 Entrance',
                type: 'EXIT',
                isDirectory: false,
            },
            {
                node_id: 18,
                xCoord: 245,
                yCoord: 380,
                floor: '1',
                building: 'PP',
                name: '22 Elevator',
                type: 'ELEV',
                isDirectory: false,
            },
            {
                node_id: 19,
                xCoord: 248,
                yCoord: 382,
                floor: '4',
                building: 'PP',
                name: '22 Elevator',
                type: 'ELEV',
                isDirectory: false,
            },
            {
                node_id: 20,
                xCoord: 233,
                yCoord: 402,
                floor: '4',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 21,
                xCoord: 243,
                yCoord: 406,
                floor: '4',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 22,
                xCoord: 238,
                yCoord: 413,
                floor: '4',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 23,
                xCoord: 270,
                yCoord: 352,
                floor: '4',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 24,
                xCoord: 280,
                yCoord: 379,
                floor: '4',
                building: 'PP',
                name: 'Check-in',
                type: 'DEST',
                isDirectory: true,
            },
            {
                node_id: 25,
                xCoord: 235,
                yCoord: 374,
                floor: '3',
                building: 'PP',
                name: '22 Elevator',
                type: 'ELEV',
                isDirectory: false,
            },
            {
                node_id: 26,
                xCoord: 240,
                yCoord: 386,
                floor: '3',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 27,
                xCoord: 220,
                yCoord: 413,
                floor: '3',
                building: 'PP',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 28,
                xCoord: 223,
                yCoord: 442,
                floor: '3',
                building: 'PP',
                name: 'Check-in',
                type: 'HALL',
                isDirectory: true,
            },
            {
                node_id: 29,
                xCoord: 400,
                yCoord: 180,
                floor: '1',
                building: 'CH',
                name: 'Parking lot dropoff',
                type: 'INIT',
                isDirectory: false,
            },
            {
                node_id: 30,
                xCoord: 409,
                yCoord: 343,
                floor: '1',
                building: 'CH',
                name: '',
                type: 'HALL',
                isDirectory: false,
            },
            {
                node_id: 31,
                xCoord: 466,
                yCoord: 339,
                floor: '1',
                building: 'CH',
                name: 'Check-in',
                type: 'DEST',
                isDirectory: true,
            },
        ],
    });

    await prisma.edge.createMany({
        data: [
            { edge_id: 1, startNodeID: 1, endNodeID: 2, floor: '1', building: 'PP' },
            { edge_id: 2, startNodeID: 2, endNodeID: 3, floor: '1', building: 'PP' },
            { edge_id: 3, startNodeID: 3, endNodeID: 4, floor: '1', building: 'PP' },
            { edge_id: 4, startNodeID: 4, endNodeID: 5, floor: '1', building: 'PP' },
            { edge_id: 5, startNodeID: 5, endNodeID: 6, floor: '1', building: 'PP' },
            { edge_id: 6, startNodeID: 6, endNodeID: 7, floor: '1', building: 'PP' },
            { edge_id: 7, startNodeID: 7, endNodeID: 8, floor: '1', building: 'PP' },
            { edge_id: 8, startNodeID: 8, endNodeID: 9, floor: '1', building: 'PP' },
            { edge_id: 9, startNodeID: 9, endNodeID: 10, floor: '1', building: 'PP' },
            { edge_id: 10, startNodeID: 2, endNodeID: 11, floor: '1', building: 'PP' },
            { edge_id: 11, startNodeID: 11, endNodeID: 12, floor: '1', building: 'PP' },
            { edge_id: 12, startNodeID: 12, endNodeID: 13, floor: '1', building: 'PP' },
            { edge_id: 13, startNodeID: 13, endNodeID: 14, floor: '1', building: 'PP' },
            { edge_id: 14, startNodeID: 14, endNodeID: 15, floor: '1', building: 'PP' },
            { edge_id: 15, startNodeID: 11, endNodeID: 16, floor: '1', building: 'PP' },
            { edge_id: 16, startNodeID: 16, endNodeID: 17, floor: '1', building: 'PP' },
            { edge_id: 17, startNodeID: 17, endNodeID: 18, floor: '1', building: 'PP' },
            { edge_id: 18, startNodeID: 19, endNodeID: 20, floor: '4', building: 'PP' },
            { edge_id: 19, startNodeID: 20, endNodeID: 21, floor: '4', building: 'PP' },
            { edge_id: 20, startNodeID: 21, endNodeID: 22, floor: '4', building: 'PP' },
            { edge_id: 21, startNodeID: 19, endNodeID: 23, floor: '4', building: 'PP' },
            { edge_id: 22, startNodeID: 23, endNodeID: 24, floor: '4', building: 'PP' },
            { edge_id: 23, startNodeID: 25, endNodeID: 26, floor: '3', building: 'PP' },
            { edge_id: 24, startNodeID: 26, endNodeID: 27, floor: '3', building: 'PP' },
            { edge_id: 25, startNodeID: 27, endNodeID: 28, floor: '3', building: 'PP' },
            { edge_id: 26, startNodeID: 29, endNodeID: 30, floor: '1', building: 'CH' },
            { edge_id: 27, startNodeID: 30, endNodeID: 31, floor: '1', building: 'CH' },
        ],
    });

    await prisma.employee.createMany({
        data: [
            { username: 'jjburke', password: 'j', firstName: 'Jack', lastName: 'Burke' },
            { username: 'ccorpuz1', password: 'c', firstName: 'Caleb', lastName: 'Corpuz' },
            { username: 'madunn', password: 'm', firstName: 'Matt', lastName: 'Dunn' },
            { username: 'rmgriffin', password: 'r', firstName: 'Ryan', lastName: 'Griffin' },
            { username: 'pdo', password: 'm', firstName: 'Mai', lastName: 'Do' },
            { username: 'menicolas', password: 'm', firstName: 'Michael', lastName: 'Nicolas' },
            { username: 'jrperveiler', password: 'j', firstName: 'Jack', lastName: 'Perveiler' },
            { username: 'ajsantagata', password: 'a', firstName: 'Alex', lastName: 'Santagata' },
            { username: 'esshanbaum', password: 'e', firstName: 'Ethan', lastName: 'Shanbaum' },
            { username: 'ztong', password: 'c', firstName: 'Chris', lastName: 'Tong' },
        ],
    });

    await prisma.serviceRequest.createMany({
        data: [
            {
                //id: 1,
                locationName: 'Audiology',
                priority: 'Low',
                expectedTime: new Date(),
                status: 'Assigned',
                description: 'Routine equipment delivery for Audiology department.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'jjburke',
            },
            {
                //id: 2,
                locationName: 'Allergy',
                priority: 'Medium',
                expectedTime: new Date(),
                status: 'Assigned',
                description: 'Supplies delivery for Allergy department.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'menicolas',
            },
            {
                //id: 3,
                locationName: 'Janitor Closet',
                priority: 'Low',
                expectedTime: new Date(),
                status: 'Unassigned',
                description: 'Janitorial tools restocking needed.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: null,
            },
            {
                //id: 4,
                locationName: 'Audiology',
                priority: 'Emergency',
                expectedTime: new Date(),
                status: 'Done',
                description: 'Previous request for Audiology completed.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'jjburke',
            },
            {
                //id: 5,
                locationName: 'East Annex',
                priority: 'Emergency',
                expectedTime: new Date(),
                status: 'Unassigned',
                description: 'East Annex area needs inspection setup.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: null,
            },
            {
                //id: 6,
                locationName: 'Podiatry',
                priority: 'High',
                expectedTime: new Date(),
                status: 'Working',
                description: 'Podiatry equipment in transit.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'jrperveiler',
            },
            {
                //id: 7,
                locationName: 'Plastic Surgery',
                priority: 'High',
                expectedTime: new Date(),
                status: 'Unassigned',
                description: 'Plastic surgery area requires tool setup.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: null,
            },
            {
                //id: 8,
                locationName: 'Cardiac Rehab',
                priority: 'Low',
                expectedTime: new Date(),
                status: 'Working',
                description: 'Ongoing setup in Cardiac Rehab.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'ztong',
            },
            {
                //id: 9,
                locationName: 'Pharmacy',
                priority: 'Medium',
                expectedTime: new Date(),
                status: 'Unassigned',
                description: 'Urgent restock of Pharmacy materials required.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: null,
            },
            {
                //id: 10,
                locationName: 'Cardiac Rehab',
                priority: 'Medium',
                expectedTime: new Date(),
                status: 'Done',
                description: 'Cardiac Rehab task completed and logged.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'pdo',
            },
            {
                //id: 11,
                locationName: 'Cardiac Rehab',
                priority: 'Low',
                expectedTime: new Date(),
                status: 'Working',
                description: 'Ongoing setup in Cardiac Rehab.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'ztong',
            },
            {
                //id: 12,
                locationName: 'Pharmacy',
                priority: 'Medium',
                expectedTime: new Date(),
                status: 'Unassigned',
                description: 'Urgent restock of Pharmacy materials required.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: null,
            },
            {
                //id: 13,
                locationName: 'Cardiac Rehab',
                priority: 'Medium',
                expectedTime: new Date(),
                status: 'Done',
                description: 'Cardiac Rehab task completed and logged.',
                createdTime: new Date(),
                createdUsername: 'Wilson',
                assignedUsername: 'pdo',
            },
        ],
    });

    await prisma.equipmentRequest.createMany({
        data: [
            {
                request_id: 1,
                equipment: 'Ventilator',
                reservationDuration: 2,
            },
            {
                request_id: 2,
                equipment: 'Microscope',
                reservationDuration: 4,
            },
            {
                request_id: 8,
                equipment: 'Thermometer',
                reservationDuration: 8,
            },
        ],
    });

    await prisma.sanitationRequest.createMany({
        data: [
            {
                request_id: 9,
                hazardType: 'General Debris',
                hazardLevel: 'Low',
            },
            {
                request_id: 10,
                hazardType: 'Sharps Disposal',
                hazardLevel: 'Medium',
            },
        ],
    });

    await prisma.securityRequest.createMany({
        data: [
            {
                request_id: 6,
                threatLevel: 'High',
                threatType: 'Unauthorized Access',
            },
            {
                request_id: 4,
                threatLevel: 'Low',
                threatType: 'Loitering',
            },
            {
                request_id: 7,
                threatLevel: 'High',
                threatType: 'Theft',
            },
        ],
    });

    await prisma.interpreterRequest.createMany({
        data: [
            {
                request_id: 3,
                languageFrom: 'Spanish',
            },
            {
                request_id: 5,
                languageFrom: 'Mandarin',
            },
        ],
    });

    await prisma.audioVisualRequest.createMany({
        data: [
            {
                request_id: 11,
                avequipment: 'Xbox'
            },
        ],
    });

    await prisma.facilitiesRequest.createMany({
        data: [
            {
                request_id: 12,
                repairtype: 'Ventilation',
                damagelevel: 5,
            },
        ],
    });

    await prisma.transportRequest.createMany({
        data: [
            {
                request_id: 13,
                otherlocation: 'Faulkner',
                transittype: 'Helicopter'
            },
        ],
    });

    await prisma.algorithm.createMany({
        data: [
            { name: 'breadthfirst'}
        ]
    })
}

// main()
//     .then(() => console.log('✅ Seeded'))
//     .catch((e) => console.error(e))
//     .finally(() => prisma.$disconnect());
