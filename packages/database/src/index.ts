export * from '../.prisma/client';

import { PrismaClient } from '../.prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Initializing database...');

    await prisma.equipmentRequest.deleteMany({});
    await prisma.securityRequest.deleteMany({});
    await prisma.sanitationRequest.deleteMany({});
    await prisma.interpreterRequest.deleteMany({});
    await prisma.employee.deleteMany({});
    await prisma.serviceRequest.deleteMany({});
    await prisma.hospitalLocation.deleteMany({});
    await prisma.nodesInEdges.deleteMany({});
    await prisma.node.deleteMany({});
    await prisma.edge.deleteMany({});

    await prisma.node.createMany({
        data: [
            {xCoord: 298, yCoord: 551, floor: '20PP-1'}, // Parking lot start
            {xCoord: 359, yCoord: 455, floor: '20PP-1'}, // Parking lot top right
            {xCoord: 643, yCoord: 350, floor: '20PP-1'},
            {xCoord: 626, yCoord: 258, floor: '20PP-1'},
            {xCoord: 600, yCoord: 300, floor: '20PP-1'},
            {xCoord: 587, yCoord: 294, floor: '20PP-1'},
            {xCoord: 573, yCoord: 315, floor: '20PP-1'},
            {xCoord: 584, yCoord: 352, floor: '20PP-1'},
            {xCoord: 527, yCoord: 374, floor: '20PP-1'},
            {xCoord: 518, yCoord: 351, floor: '20PP-1'}, // 20 right check in
            {xCoord: 345, yCoord: 444, floor: '20PP-1'}, // Parking lot 20 entrance
            {xCoord: 390, yCoord: 390, floor: '20PP-1'},
            {xCoord: 385, yCoord: 375, floor: '20PP-1'},
            {xCoord: 376, yCoord: 380, floor: '20PP-1'},
            {xCoord: 365, yCoord: 370, floor: '20PP-1'}, // 20 left check in
            {xCoord: 304, yCoord: 422, floor: '20PP-1'}, // Parking lot top left
            {xCoord: 305, yCoord: 381, floor: '20PP-1'}, // Parking lot 22 entrance
            {xCoord: 245, yCoord: 380, floor: '20PP-1'}, // 22-1 elevator
            {xCoord: 248, yCoord: 382, floor: '22PP-4'}, // elevators
            {xCoord: 233, yCoord: 402, floor: '22PP-4'},
            {xCoord: 243, yCoord: 406, floor: '22PP-4'},
            {xCoord: 238, yCoord: 413, floor: '22PP-4'}, // phlebotomy check-in
            {xCoord: 270, yCoord: 352, floor: '22PP-4'},
            {xCoord: 280, yCoord: 379, floor: '22PP-4'}, // check-in
            {xCoord: 235, yCoord: 374, floor: '22PP-3'}, // 22-3 Elevators
            {xCoord: 240, yCoord: 386, floor: '22PP-3'},
            {xCoord: 220, yCoord: 413, floor: '22PP-3'},
            {xCoord: 223, yCoord: 442, floor: '22PP-3'}, // 22-3 Check-in Desk
            {xCoord: 466, yCoord: 339, floor: 'CH-1'}, // Check in desk
            {xCoord: 409, yCoord: 433, floor: 'CH-1'},
            {xCoord: 400, yCoord: 180, floor: 'CH-1'}, // Parking Lot
        ]
    });

    await prisma.edge.createMany({
        data: [
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
            {distance: 4},
        ]
    });


    await prisma.nodesInEdges.createMany({
        data: [
            {node_id: 1, edge_id: 1},
            {node_id: 2, edge_id: 1},
            {node_id: 2, edge_id: 2},
            {node_id: 3, edge_id: 2},
            {node_id: 3, edge_id: 3},
            {node_id: 4, edge_id: 3},
            {node_id: 4, edge_id: 4},
            {node_id: 5, edge_id: 4},
            {node_id: 5, edge_id: 5},
            {node_id: 6, edge_id: 5},
            {node_id: 6, edge_id: 6},
            {node_id: 7, edge_id: 6},
            {node_id: 7, edge_id: 7},
            {node_id: 8, edge_id: 7},
            {node_id: 8, edge_id: 8},
            {node_id: 9, edge_id: 8},
            {node_id: 9, edge_id: 9},
            {node_id: 10, edge_id: 9},
            {node_id: 2, edge_id: 10},
            {node_id: 11, edge_id: 10},
            {node_id: 11, edge_id: 11},
            {node_id: 12, edge_id: 11},
            {node_id: 12, edge_id: 12},
            {node_id: 13, edge_id: 12},
            {node_id: 13, edge_id: 13},
            {node_id: 14, edge_id: 13},
            {node_id: 14, edge_id: 14},
            {node_id: 15, edge_id: 14},
            {node_id: 11, edge_id: 15},
            {node_id: 16, edge_id: 15},
            {node_id: 16, edge_id: 16},
            {node_id: 17, edge_id: 16},
            {node_id: 17, edge_id: 17},
            {node_id: 18, edge_id: 17},
            {node_id: 19, edge_id: 18},
            {node_id: 20, edge_id: 18},
            {node_id: 20, edge_id: 19},
            {node_id: 21, edge_id: 19},
            {node_id: 21, edge_id: 20},
            {node_id: 22, edge_id: 20},
            {node_id: 19, edge_id: 21},
            {node_id: 23, edge_id: 21},
            {node_id: 23, edge_id: 22},
            {node_id: 24, edge_id: 22},
            {node_id: 25, edge_id: 23},
            {node_id: 26, edge_id: 23},
            {node_id: 26, edge_id: 24},
            {node_id: 27, edge_id: 24},
            {node_id: 27, edge_id: 25},
            {node_id: 28, edge_id: 25},
            {node_id: 31, edge_id: 26},
            {node_id: 30, edge_id: 26},
            {node_id: 30, edge_id: 27},
            {node_id: 29, edge_id: 27},
        ]
    })


    await prisma.hospitalLocation.createMany({
         data: [

             // These locations do not have the correct nodes! They have different nodes to make errors go away

             { department: 'Surgical Specialties', name: 'Audiology', floor: 3, building: '20 Patriot Place', side: 'L', node_id: 6  },
             { department: 'Surgical Specialties', name: 'Plastic Surgery', floor: 3, building: '20 Patriot Place', side: 'L', node_id: 1 },
             { department: 'Multi Specialty Clinic', name: 'Allergy', floor: 3, building: '22 Patriot Place', node_id: 2},
             { department: 'Orthopaedics', name: 'Podiatry', floor: 2, building: '20 Patriot Place', side: 'L', node_id: 3 },
             { department: 'Rehabilitation Services', name: 'Cardiac Rehab', floor: 2, building: '20 Patriot Place', side: 'R', node_id: 4 },
             { department: null, name: 'Pharmacy', floor: 1, building: '20 Patriot Place', side: 'L', node_id: 5 },
         ]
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
        ]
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
                assignedUsername: 'jjburke'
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
                assignedUsername: 'menicolas'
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
                assignedUsername: null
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
                assignedUsername: 'jjburke'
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
                assignedUsername: null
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
                assignedUsername: 'jrperveiler'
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
                assignedUsername: null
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
                assignedUsername: 'ztong'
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
                assignedUsername: null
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
                assignedUsername: 'pdo'
            }
        ]
    });


    await prisma.equipmentRequest.createMany({
        data: [
            { request_id: 1, equipment: 'Ventilator', reservationDuration: 2 },
            { request_id: 2, equipment: 'Microscope', reservationDuration: 4 },
            { request_id: 4, equipment: 'ECG Machine', reservationDuration: 7},
            { request_id: 6, equipment: 'MRI Scanner', reservationDuration: 1},
            { request_id: 8, equipment: 'Thermometer', reservationDuration: 8},
        ]
    });

    await prisma.sanitationRequest.createMany({
        data: [
            {
                request_id: 3,
                hazardType: 'Chemical Spill',
                hazardLevel: 'High'
            },
            {
                request_id: 5,
                hazardType: 'Biohazard Waste',
                hazardLevel: 'Medium'
            },
            {
                request_id: 9,
                hazardType: 'General Debris',
                hazardLevel: 'Low'
            },
            {
                request_id: 10,
                hazardType: 'Sharps Disposal',
                hazardLevel: 'Medium'
            }
        ]
    });

    await prisma.securityRequest.createMany({
        data: [
            {
                request_id: 6,
                threatLevel: 'High',
                threatType: 'Unauthorized Access'
            },
            {
                request_id: 2,
                threatLevel: 'Medium',
                threatType: 'Suspicious Package'
            },
            {
                request_id: 4,
                threatLevel: 'Low',
                threatType: 'Loitering'
            },
            {
                request_id: 7,
                threatLevel: 'High',
                threatType: 'Theft'
            },
            {
                request_id: 8,
                threatLevel: 'Medium',
                threatType: 'Disturbance'
            }
        ]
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
            {
                request_id: 6,
                languageFrom: 'Arabic',
            },
            {
                request_id: 7,
                languageFrom: 'Russian',
            },
            {
                request_id: 8,
                languageFrom: 'Vietnamese',
            }
        ]
    });


}

/*main()
  .then(() => console.log('✅ Seeded'))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());*/


