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
            { node_id: 25, xCoord: 235, yCoord: 374, floor: '3', building: 'PP', name: '22 Elevator', type: 'ELEV', isDirectory: false },
            { node_id: 26, xCoord: 240, yCoord: 386, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 28, xCoord: 223, yCoord: 442, floor: '3', building: 'PP', name: '3rd Floor Check-in', type: 'DEST', isDirectory: true },
            { node_id: 67, xCoord: 200.6800617, yCoord: 422.8263186, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 68, xCoord: 184.8323215, yCoord: 445.6322296, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 69, xCoord: 143.7226842, yCoord: 414.4426788, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 70, xCoord: 121.2646795, yCoord: 428.5150198, floor: '3', building: 'PP', name: 'Vitals', type: 'DEST', isDirectory: true },
            { node_id: 71, xCoord: 123.6412235, yCoord: 486.0980213, floor: '3', building: 'PP', name: 'Vein Treatment', type: 'DEST', isDirectory: true },
            { node_id: 74, xCoord: 199.3250089, yCoord: 337.6618398, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 75, xCoord: 207.5515073, yCoord: 344.0599511, floor: '3', building: 'PP', name: 'Financial Counceling', type: 'DEST', isDirectory: true },
            { node_id: 76, xCoord: 235.9512091, yCoord: 287.939375, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 77, xCoord: 177.8279454, yCoord: 243.2588522, floor: '3', building: 'PP', name: 'Physician Offices', type: 'DEST', isDirectory: true },
            { node_id: 79, xCoord: 117.0256465, yCoord: 495.0062193, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 78, xCoord: 128.8973768, yCoord: 433.2357401, floor: '3', building: 'PP', name: 'Main Corridor', type: 'HALL', isDirectory: false },
            { node_id: 27, xCoord: 217.0431756, yCoord: 417.5435934, floor: '3', building: 'PP', name: '3rd Floor Lobby', type: 'HALL', isDirectory: false },
            { node_id: 80, xCoord: 94.21683696, yCoord: 477.6430549, floor: '3', building: 'PP', name: 'MA Stations', type: 'HALL', isDirectory: false },
            { node_id: 72, xCoord: 262.7604523, yCoord: 351.9204878, floor: '3', building: 'PP', name: '3rd Floor Check-out', type: 'HALL', isDirectory: false },
            { node_id: 73, xCoord: 216.263203, yCoord: 315.8048684, floor: '3', building: 'PP', name: 'Exam Area', type: 'HALL', isDirectory: false },
            { node_id: 19, xCoord: 248, yCoord: 382, floor: '4', building: 'PP', name: '22 Elevator', type: 'ELEV', isDirectory: false },
            { node_id: 21, xCoord: 243, yCoord: 406, floor: '4', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 22, xCoord: 238, yCoord: 413, floor: '4', building: 'PP', name: 'Phlebotomy', type: 'DEST', isDirectory: true },
            { node_id: 24, xCoord: 280, yCoord: 379, floor: '4', building: 'PP', name: '4th Floor Check-in', type: 'DEST', isDirectory: true },
            { node_id: 66, xCoord: 210.3695122, yCoord: 313.1498471, floor: '4', building: 'PP', name: '22 Patriot Place Exam', type: 'DEST', isDirectory: true },
            { node_id: 20, xCoord: 233, yCoord: 402, floor: '4', building: 'PP', name: '4th Floor Lobby', type: 'HALL', isDirectory: false },
            { node_id: 23, xCoord: 267.966692, yCoord: 355.6487549, floor: '4', building: 'PP', name: 'Corridor', type: 'HALL', isDirectory: false },
            { node_id: 81, xCoord: 328.0414905, yCoord: 154.1005517, floor: '1', building: 'FK', name: 'Parkinglot dropoff', type: 'INIT', isDirectory: false },
            { node_id: 82, xCoord: 328.4763657, yCoord: 180.4228091, floor: '1', building: 'FK', name: 'Faulkner Main Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 83, xCoord: 400.7942253, yCoord: 263.3521734, floor: '1', building: 'FK', name: 'Radiology', type: 'DEST', isDirectory: true },
            { node_id: 84, xCoord: 245.4214276, yCoord: 322.1848022, floor: '1', building: 'FK', name: 'Emergency Department', type: 'DEST', isDirectory: true },
            { node_id: 85, xCoord: 265.7533508, yCoord: 348.1816485, floor: '1', building: 'FK', name: 'Endoscopy', type: 'DEST', isDirectory: true },
            { node_id: 87, xCoord: 427.0605712, yCoord: 363.7320564, floor: '1', building: 'FK', name: 'Operating Rooms', type: 'DEST', isDirectory: true },
            { node_id: 88, xCoord: 427.0605712, yCoord: 392.2784632, floor: '1', building: 'FK', name: 'Labs', type: 'DEST', isDirectory: true },
            { node_id: 89, xCoord: 445.4357744, yCoord: 315.6333162, floor: '1', building: 'FK', name: 'Recovery', type: 'DEST', isDirectory: true },
            { node_id: 90, xCoord: 285.5324105, yCoord: 245.6359625, floor: '1', building: 'FK', name: 'Admitting', type: 'DEST', isDirectory: true },
            { node_id: 91, xCoord: 356.6874526, yCoord: 245.2449158, floor: '1', building: 'FK', name: 'MRI/CT', type: 'DEST', isDirectory: true },
            { node_id: 94, xCoord: 300.3863459, yCoord: 259.8975311, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 95, xCoord: 285.3510336, yCoord: 259.8975311, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 96, xCoord: 300.3625148, yCoord: 274.9260609, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 93, xCoord: 283.629997, yCoord: 275.3831333, floor: '1', building: 'FK', name: 'Blood Draw Lab', type: 'DEST', isDirectory: true },
            { node_id: 92, xCoord: 317.3567138, yCoord: 275.8772818, floor: '1', building: 'FK', name: 'Cardiac Reahab', type: 'DEST', isDirectory: true },
            { node_id: 100, xCoord: 358.2160089, yCoord: 304.7020198, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 101, xCoord: 445.536204, yCoord: 304.86678, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 102, xCoord: 357.1862896, yCoord: 379.3521052, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 103, xCoord: 427.4790306, yCoord: 379.187345, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 104, xCoord: 328.9472539, yCoord: 323.3748286, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 97, xCoord: 323.0215714, yCoord: 260.0108167, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 98, xCoord: 329.1635612, yCoord: 263.3650224, floor: '1', building: 'FK', name: 'Lobby', type: 'HALL', isDirectory: false },
            { node_id: 105, xCoord: 266.1755664, yCoord: 323.0453082, floor: '1', building: 'FK', name: 'West Wing', type: 'HALL', isDirectory: false },
            { node_id: 99, xCoord: 357.7599909, yCoord: 263.1286503, floor: '1', building: 'FK', name: 'East Wing', type: 'HALL', isDirectory: false },
            { node_id: 107, xCoord: 152.0455602, yCoord: 108.1619159, floor: '1', building: 'FK', name: 'Belkin Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 108, xCoord: 141.7232233, yCoord: 94.88900734, floor: '1', building: 'FK', name: 'Dialysis', type: 'DEST', isDirectory: true },
            { node_id: 1, xCoord: 298, yCoord: 551, floor: '1', building: 'PP', name: 'Patriot Place parking lot dropoff', type: 'INIT', isDirectory: false },
            { node_id: 2, xCoord: 359, yCoord: 455, floor: '1', building: 'PP', name: '', type: 'PKLT', isDirectory: false },
            { node_id: 3, xCoord: 643, yCoord: 350, floor: '1', building: 'PP', name: '', type: 'PKLT', isDirectory: false },
            { node_id: 6, xCoord: 587, yCoord: 294, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 7, xCoord: 573, yCoord: 315, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 8, xCoord: 584, yCoord: 352, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 11, xCoord: 345, yCoord: 444, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 12, xCoord: 390, yCoord: 390, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 14, xCoord: 376, yCoord: 380, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 16, xCoord: 304, yCoord: 422, floor: '1', building: 'PP', name: '', type: 'PKLT', isDirectory: false },
            { node_id: 5, xCoord: 600, yCoord: 300, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 32, xCoord: 632.5624322, yCoord: 278.4796855, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 33, xCoord: 539.846226, yCoord: 288.7508974, floor: '1', building: 'PP', name: 'Cardio', type: 'DEST', isDirectory: true },
            { node_id: 35, xCoord: 435.4459091, yCoord: 217.4171333, floor: '1', building: 'PP', name: 'CT', type: 'DEST', isDirectory: true },
            { node_id: 37, xCoord: 367.5035659, yCoord: 285.7492355, floor: '1', building: 'PP', name: 'Ultrasound', type: 'DEST', isDirectory: true },
            { node_id: 39, xCoord: 371.0915155, yCoord: 299.4037673, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 40, xCoord: 506.3992903, yCoord: 378.254918, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 41, xCoord: 495.618648, yCoord: 336.9375532, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 42, xCoord: 546.441676, yCoord: 318.9734816, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 43, xCoord: 556.7089543, yCoord: 299.2130028, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 45, xCoord: 432.1050998, yCoord: 226.5777091, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 46, xCoord: 394.1561704, yCoord: 210.4774421, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 48, xCoord: 370.8587414, yCoord: 426.1074705, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 13, xCoord: 385.59357, yCoord: 378.8635917, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 36, xCoord: 399.9369293, yCoord: 189.0083006, floor: '1', building: 'PP', name: 'MRI', type: 'DEST', isDirectory: true },
            { node_id: 47, xCoord: 357.7533202, yCoord: 435.2980765, floor: '1', building: 'PP', name: '20 Patriot Place West Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 4, xCoord: 613.5497709, yCoord: 281.8348624, floor: '1', building: 'PP', name: '20 Patriot Place East Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 34, xCoord: 488.8930282, yCoord: 316.6294851, floor: '1', building: 'PP', name: '20 Patriot Place Exam Area', type: 'DEST', isDirectory: true },
            { node_id: 10, xCoord: 518, yCoord: 351, floor: '1', building: 'PP', name: '20 Patriot Place East Check-in', type: 'DEST', isDirectory: true },
            { node_id: 9, xCoord: 529.1914386, yCoord: 371.0226347, floor: '1', building: 'PP', name: '20 Patriot Place East Waiting Area', type: 'HALL', isDirectory: false },
            { node_id: 15, xCoord: 365, yCoord: 370, floor: '1', building: 'PP', name: '20 Patriot Place West Check-in', type: 'DEST', isDirectory: true },
            { node_id: 17, xCoord: 305, yCoord: 381, floor: '1', building: 'PP', name: '22 Patriot Place Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 18, xCoord: 248.0899225, yCoord: 380.1545064, floor: '1', building: 'PP', name: '22 Patriot Place Elevator', type: 'ELEV', isDirectory: false },
            { node_id: 38, xCoord: 363.3119423, yCoord: 303.5484501, floor: '1', building: 'PP', name: 'Consult Area', type: 'HALL', isDirectory: false },
            { node_id: 44, xCoord: 464.8114785, yCoord: 240.6555723, floor: '1', building: 'PP', name: 'Sub-Waiting Area', type: 'HALL', isDirectory: false },
            { node_id: 29, xCoord: 400, yCoord: 180, floor: '1', building: 'CH', name: 'Parking lot dropoff', type: 'INIT', isDirectory: false },
            { node_id: 30, xCoord: 409, yCoord: 343, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 31, xCoord: 466, yCoord: 339, floor: '1', building: 'CH', name: 'Check-in', type: 'DEST', isDirectory: true },
            { node_id: 49, xCoord: 269.0850838, yCoord: 284.071647, floor: '1', building: 'CH', name: 'Multi-Specialty Clinic', type: 'DEST', isDirectory: true },
            { node_id: 50, xCoord: 267.966692, yCoord: 423.8706859, floor: '1', building: 'CH', name: 'Radiology', type: 'DEST', isDirectory: true },
            { node_id: 51, xCoord: 458.9761444, yCoord: 263.4802218, floor: '1', building: 'CH', name: 'Phlebotomy', type: 'DEST', isDirectory: true },
            { node_id: 52, xCoord: 456.6762965, yCoord: 246.2662315, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 59, xCoord: 269.9042533, yCoord: 438.2345715, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 60, xCoord: 223.0142509, yCoord: 440.9343763, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 61, xCoord: 219.6408695, yCoord: 389.3006081, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 63, xCoord: 236.845115, yCoord: 285.6955961, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 64, xCoord: 341.0826023, yCoord: 279.2835595, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 65, xCoord: 357.9495097, yCoord: 250.2606571, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 106, xCoord: 401.9100943, yCoord: 207.6566524, floor: '1', building: 'CH', name: 'North Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 53, xCoord: 403.7916262, yCoord: 247.8464912, floor: '1', building: 'CH', name: 'Lobby', type: 'HALL', isDirectory: false },
            { node_id: 62, xCoord: 246.2905831, yCoord: 387.2757545, floor: '1', building: 'CH', name: 'Exam Area', type: 'HALL', isDirectory: false },
        ]
    });

    await prisma.edge.createMany({
        data: [
            { edge_id: 18, startNodeID: 19, endNodeID: 20, floor: '4', building: 'PP' },
            { edge_id: 19, startNodeID: 20, endNodeID: 21, floor: '4', building: 'PP' },
            { edge_id: 20, startNodeID: 21, endNodeID: 22, floor: '4', building: 'PP' },
            { edge_id: 21, startNodeID: 19, endNodeID: 23, floor: '4', building: 'PP' },
            { edge_id: 22, startNodeID: 23, endNodeID: 24, floor: '4', building: 'PP' },
            { edge_id: 66, startNodeID: 23, endNodeID: 66, floor: '4', building: 'PP' },
            { edge_id: 83, startNodeID: 82, endNodeID: 81, floor: '1', building: 'FK' },
            { edge_id: 84, startNodeID: 98, endNodeID: 82, floor: '1', building: 'FK' },
            { edge_id: 85, startNodeID: 98, endNodeID: 97, floor: '1', building: 'FK' },
            { edge_id: 86, startNodeID: 98, endNodeID: 99, floor: '1', building: 'FK' },
            { edge_id: 87, startNodeID: 99, endNodeID: 91, floor: '1', building: 'FK' },
            { edge_id: 88, startNodeID: 99, endNodeID: 83, floor: '1', building: 'FK' },
            { edge_id: 89, startNodeID: 99, endNodeID: 100, floor: '1', building: 'FK' },
            { edge_id: 90, startNodeID: 100, endNodeID: 101, floor: '1', building: 'FK' },
            { edge_id: 91, startNodeID: 101, endNodeID: 89, floor: '1', building: 'FK' },
            { edge_id: 92, startNodeID: 102, endNodeID: 100, floor: '1', building: 'FK' },
            { edge_id: 93, startNodeID: 102, endNodeID: 103, floor: '1', building: 'FK' },
            { edge_id: 94, startNodeID: 103, endNodeID: 87, floor: '1', building: 'FK' },
            { edge_id: 95, startNodeID: 103, endNodeID: 88, floor: '1', building: 'FK' },
            { edge_id: 96, startNodeID: 104, endNodeID: 98, floor: '1', building: 'FK' },
            { edge_id: 97, startNodeID: 104, endNodeID: 105, floor: '1', building: 'FK' },
            { edge_id: 100, startNodeID: 105, endNodeID: 85, floor: '1', building: 'FK' },
            { edge_id: 101, startNodeID: 105, endNodeID: 84, floor: '1', building: 'FK' },
            { edge_id: 102, startNodeID: 97, endNodeID: 94, floor: '1', building: 'FK' },
            { edge_id: 103, startNodeID: 94, endNodeID: 96, floor: '1', building: 'FK' },
            { edge_id: 104, startNodeID: 96, endNodeID: 92, floor: '1', building: 'FK' },
            { edge_id: 105, startNodeID: 96, endNodeID: 93, floor: '1', building: 'FK' },
            { edge_id: 106, startNodeID: 94, endNodeID: 95, floor: '1', building: 'FK' },
            { edge_id: 107, startNodeID: 95, endNodeID: 90, floor: '1', building: 'FK' },
            { edge_id: 111, startNodeID: 107, endNodeID: 81, floor: '1', building: 'FK' },
            { edge_id: 112, startNodeID: 108, endNodeID: 107, floor: '1', building: 'FK' },
            { edge_id: 23, startNodeID: 25, endNodeID: 26, floor: '3', building: 'PP' },
            { edge_id: 24, startNodeID: 26, endNodeID: 27, floor: '3', building: 'PP' },
            { edge_id: 25, startNodeID: 27, endNodeID: 28, floor: '3', building: 'PP' },
            { edge_id: 69, startNodeID: 69, endNodeID: 68, floor: '3', building: 'PP' },
            { edge_id: 70, startNodeID: 68, endNodeID: 67, floor: '3', building: 'PP' },
            { edge_id: 71, startNodeID: 67, endNodeID: 27, floor: '3', building: 'PP' },
            { edge_id: 72, startNodeID: 77, endNodeID: 76, floor: '3', building: 'PP' },
            { edge_id: 73, startNodeID: 76, endNodeID: 73, floor: '3', building: 'PP' },
            { edge_id: 74, startNodeID: 73, endNodeID: 74, floor: '3', building: 'PP' },
            { edge_id: 75, startNodeID: 74, endNodeID: 75, floor: '3', building: 'PP' },
            { edge_id: 76, startNodeID: 73, endNodeID: 72, floor: '3', building: 'PP' },
            { edge_id: 77, startNodeID: 72, endNodeID: 26, floor: '3', building: 'PP' },
            { edge_id: 78, startNodeID: 78, endNodeID: 69, floor: '3', building: 'PP' },
            { edge_id: 79, startNodeID: 78, endNodeID: 70, floor: '3', building: 'PP' },
            { edge_id: 80, startNodeID: 80, endNodeID: 78, floor: '3', building: 'PP' },
            { edge_id: 81, startNodeID: 79, endNodeID: 80, floor: '3', building: 'PP' },
            { edge_id: 82, startNodeID: 79, endNodeID: 71, floor: '3', building: 'PP' },
            { edge_id: 1, startNodeID: 1, endNodeID: 2, floor: '1', building: 'PP' },
            { edge_id: 2, startNodeID: 2, endNodeID: 3, floor: '1', building: 'PP' },
            { edge_id: 4, startNodeID: 4, endNodeID: 5, floor: '1', building: 'PP' },
            { edge_id: 5, startNodeID: 5, endNodeID: 6, floor: '1', building: 'PP' },
            { edge_id: 6, startNodeID: 6, endNodeID: 7, floor: '1', building: 'PP' },
            { edge_id: 7, startNodeID: 7, endNodeID: 8, floor: '1', building: 'PP' },
            { edge_id: 8, startNodeID: 8, endNodeID: 9, floor: '1', building: 'PP' },
            { edge_id: 9, startNodeID: 9, endNodeID: 10, floor: '1', building: 'PP' },
            { edge_id: 10, startNodeID: 2, endNodeID: 11, floor: '1', building: 'PP' },
            { edge_id: 12, startNodeID: 12, endNodeID: 13, floor: '1', building: 'PP' },
            { edge_id: 13, startNodeID: 13, endNodeID: 14, floor: '1', building: 'PP' },
            { edge_id: 14, startNodeID: 14, endNodeID: 15, floor: '1', building: 'PP' },
            { edge_id: 15, startNodeID: 11, endNodeID: 16, floor: '1', building: 'PP' },
            { edge_id: 16, startNodeID: 16, endNodeID: 17, floor: '1', building: 'PP' },
            { edge_id: 17, startNodeID: 17, endNodeID: 18, floor: '1', building: 'PP' },
            { edge_id: 30, startNodeID: 3, endNodeID: 32, floor: '1', building: 'PP' },
            { edge_id: 31, startNodeID: 11, endNodeID: 47, floor: '1', building: 'PP' },
            { edge_id: 33, startNodeID: 48, endNodeID: 12, floor: '1', building: 'PP' },
            { edge_id: 34, startNodeID: 48, endNodeID: 47, floor: '1', building: 'PP' },
            { edge_id: 35, startNodeID: 40, endNodeID: 9, floor: '1', building: 'PP' },
            { edge_id: 36, startNodeID: 40, endNodeID: 41, floor: '1', building: 'PP' },
            { edge_id: 37, startNodeID: 41, endNodeID: 34, floor: '1', building: 'PP' },
            { edge_id: 39, startNodeID: 13, endNodeID: 38, floor: '1', building: 'PP' },
            { edge_id: 41, startNodeID: 38, endNodeID: 39, floor: '1', building: 'PP' },
            { edge_id: 42, startNodeID: 39, endNodeID: 37, floor: '1', building: 'PP' },
            { edge_id: 43, startNodeID: 44, endNodeID: 45, floor: '1', building: 'PP' },
            { edge_id: 44, startNodeID: 45, endNodeID: 46, floor: '1', building: 'PP' },
            { edge_id: 45, startNodeID: 45, endNodeID: 35, floor: '1', building: 'PP' },
            { edge_id: 46, startNodeID: 36, endNodeID: 46, floor: '1', building: 'PP' },
            { edge_id: 47, startNodeID: 41, endNodeID: 42, floor: '1', building: 'PP' },
            { edge_id: 48, startNodeID: 42, endNodeID: 43, floor: '1', building: 'PP' },
            { edge_id: 49, startNodeID: 43, endNodeID: 33, floor: '1', building: 'PP' },
            { edge_id: 50, startNodeID: 32, endNodeID: 4, floor: '1', building: 'PP' },
            { edge_id: 113, startNodeID: 44, endNodeID: 34, floor: '1', building: 'PP' },
            { edge_id: 27, startNodeID: 30, endNodeID: 31, floor: '1', building: 'CH' },
            { edge_id: 51, startNodeID: 65, endNodeID: 53, floor: '1', building: 'CH' },
            { edge_id: 52, startNodeID: 53, endNodeID: 52, floor: '1', building: 'CH' },
            { edge_id: 54, startNodeID: 52, endNodeID: 51, floor: '1', building: 'CH' },
            { edge_id: 57, startNodeID: 65, endNodeID: 64, floor: '1', building: 'CH' },
            { edge_id: 58, startNodeID: 64, endNodeID: 49, floor: '1', building: 'CH' },
            { edge_id: 60, startNodeID: 63, endNodeID: 62, floor: '1', building: 'CH' },
            { edge_id: 62, startNodeID: 62, endNodeID: 61, floor: '1', building: 'CH' },
            { edge_id: 63, startNodeID: 61, endNodeID: 60, floor: '1', building: 'CH' },
            { edge_id: 64, startNodeID: 60, endNodeID: 59, floor: '1', building: 'CH' },
            { edge_id: 65, startNodeID: 59, endNodeID: 50, floor: '1', building: 'CH' },
            { edge_id: 108, startNodeID: 29, endNodeID: 106, floor: '1', building: 'CH' },
            { edge_id: 109, startNodeID: 106, endNodeID: 53, floor: '1', building: 'CH' },
            { edge_id: 110, startNodeID: 53, endNodeID: 30, floor: '1', building: 'CH' },
            { edge_id: 114, startNodeID: 63, endNodeID: 49, floor: '1', building: 'CH' },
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
