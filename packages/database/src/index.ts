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
            { node_id: 67, xCoord: 200.680061699078, yCoord: 422.826318586953, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 68, xCoord: 184.832321477293, yCoord: 445.632229590425, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 69, xCoord: 143.722684169768, yCoord: 414.442678823662, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 70, xCoord: 121.264679465387, yCoord: 428.515019840683, floor: '3', building: 'PP', name: 'Vitals', type: 'DEST', isDirectory: true },
            { node_id: 71, xCoord: 123.641223453032, yCoord: 486.098021287242, floor: '3', building: 'PP', name: 'Vein Treatment', type: 'DEST', isDirectory: true },
            { node_id: 74, xCoord: 199.325008905722, yCoord: 337.661839780555, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 75, xCoord: 207.551507324493, yCoord: 344.059951052395, floor: '3', building: 'PP', name: 'Financial Counceling', type: 'DEST', isDirectory: true },
            { node_id: 76, xCoord: 235.95120909264, yCoord: 287.939375039399, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 77, xCoord: 177.827945418978, yCoord: 243.258852159707, floor: '3', building: 'PP', name: 'Physician Offices', type: 'DEST', isDirectory: true },
            { node_id: 79, xCoord: 117.025646529609, yCoord: 495.006219291941, floor: '3', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 78, xCoord: 128.897376812422, yCoord: 433.235740124761, floor: '3', building: 'PP', name: 'Main Corridor', type: 'HALL', isDirectory: false },
            { node_id: 27, xCoord: 217.043175586611, yCoord: 417.543593439256, floor: '3', building: 'PP', name: '3rd Floor Lobby', type: 'HALL', isDirectory: false },
            { node_id: 80, xCoord: 94.2168369573174, yCoord: 477.643054916201, floor: '3', building: 'PP', name: 'MA Stations', type: 'HALL', isDirectory: false },
            { node_id: 72, xCoord: 262.760452268243, yCoord: 351.920487757799, floor: '3', building: 'PP', name: '3rd Floor Check-out', type: 'HALL', isDirectory: false },
            { node_id: 73, xCoord: 216.263203032814, yCoord: 315.804868392311, floor: '3', building: 'PP', name: 'Exam Area', type: 'HALL', isDirectory: false },
            { node_id: 19, xCoord: 248, yCoord: 382, floor: '4', building: 'PP', name: '22 Elevator', type: 'ELEV', isDirectory: false },
            { node_id: 21, xCoord: 243, yCoord: 406, floor: '4', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 22, xCoord: 238, yCoord: 413, floor: '4', building: 'PP', name: 'Phlebotomy', type: 'DEST', isDirectory: true },
            { node_id: 24, xCoord: 280, yCoord: 379, floor: '4', building: 'PP', name: '4th Floor Check-in', type: 'DEST', isDirectory: true },
            { node_id: 66, xCoord: 210.369512165409, yCoord: 313.149847094801, floor: '4', building: 'PP', name: '22 Patriot Place Exam', type: 'DEST', isDirectory: true },
            { node_id: 20, xCoord: 233, yCoord: 402, floor: '4', building: 'PP', name: '4th Floor Lobby', type: 'HALL', isDirectory: false },
            { node_id: 23, xCoord: 267.966691989829, yCoord: 355.64875491481, floor: '4', building: 'PP', name: 'Corridor', type: 'HALL', isDirectory: false },
            { node_id: 29, xCoord: 400, yCoord: 180, floor: '1', building: 'CH', name: 'Parking lot dropoff', type: 'INIT', isDirectory: false },
            { node_id: 30, xCoord: 409, yCoord: 343, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 31, xCoord: 466, yCoord: 339, floor: '1', building: 'CH', name: 'Check-in', type: 'DEST', isDirectory: true },
            { node_id: 49, xCoord: 269.08508383108, yCoord: 284.071647007426, floor: '1', building: 'CH', name: 'Multi-Specialty Clinic', type: 'DEST', isDirectory: true },
            { node_id: 50, xCoord: 267.966691989829, yCoord: 423.870685889034, floor: '1', building: 'CH', name: 'Radiology', type: 'DEST', isDirectory: true },
            { node_id: 51, xCoord: 458.976144442892, yCoord: 263.480221763201, floor: '1', building: 'CH', name: 'Phlebotomy', type: 'DEST', isDirectory: true },
            { node_id: 52, xCoord: 456.67629647704, yCoord: 246.266231540358, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 59, xCoord: 269.904253344445, yCoord: 438.234571450235, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 60, xCoord: 223.014250933891, yCoord: 440.934376323976, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 61, xCoord: 219.640869465506, yCoord: 389.300608113683, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 63, xCoord: 236.84511495427, yCoord: 285.69559608388, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 64, xCoord: 341.082602327372, yCoord: 279.283559508745, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 65, xCoord: 357.949509669298, yCoord: 250.260657116032, floor: '1', building: 'CH', name: '', type: 'HALL', isDirectory: false },
            { node_id: 106, xCoord: 401.910094313557, yCoord: 207.656652360515, floor: '1', building: 'CH', name: 'North Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 53, xCoord: 403.791626167996, yCoord: 247.846491221294, floor: '1', building: 'CH', name: 'Lobby', type: 'HALL', isDirectory: false },
            { node_id: 62, xCoord: 246.290583065749, yCoord: 387.275754458378, floor: '1', building: 'CH', name: 'Exam Area', type: 'HALL', isDirectory: false },
            { node_id: 81, xCoord: 328.041490494867, yCoord: 154.100551664803, floor: '1', building: 'FK', name: 'Parkinglot dropoff', type: 'INIT', isDirectory: false },
            { node_id: 82, xCoord: 328.476365671383, yCoord: 180.422809121042, floor: '1', building: 'FK', name: 'Faulkner Main Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 83, xCoord: 400.7942252899, yCoord: 263.352173357419, floor: '1', building: 'FK', name: 'Radiology', type: 'DEST', isDirectory: true },
            { node_id: 84, xCoord: 245.421427600197, yCoord: 322.184802191731, floor: '1', building: 'FK', name: 'Emergency Department', type: 'DEST', isDirectory: true },
            { node_id: 85, xCoord: 265.753350775656, yCoord: 348.181648534276, floor: '1', building: 'FK', name: 'Endoscopy', type: 'DEST', isDirectory: true },
            { node_id: 87, xCoord: 427.060571192003, yCoord: 363.732056417026, floor: '1', building: 'FK', name: 'Operating Rooms', type: 'DEST', isDirectory: true },
            { node_id: 88, xCoord: 427.060571192003, yCoord: 392.278463225257, floor: '1', building: 'FK', name: 'Labs', type: 'DEST', isDirectory: true },
            { node_id: 89, xCoord: 445.435774371269, yCoord: 315.633316178499, floor: '1', building: 'FK', name: 'Recovery', type: 'DEST', isDirectory: true },
            { node_id: 90, xCoord: 285.532410534675, yCoord: 245.635962498042, floor: '1', building: 'FK', name: 'Admitting', type: 'DEST', isDirectory: true },
            { node_id: 91, xCoord: 356.68745263311, yCoord: 245.244915829436, floor: '1', building: 'FK', name: 'MRI/CT', type: 'DEST', isDirectory: true },
            { node_id: 94, xCoord: 300.386345891677, yCoord: 259.897531109547, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 95, xCoord: 285.351033584, yCoord: 259.897531109547, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 96, xCoord: 300.362514791194, yCoord: 274.926060912303, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 93, xCoord: 283.629997036412, yCoord: 275.383133327872, floor: '1', building: 'FK', name: 'Blood Draw Lab', type: 'DEST', isDirectory: true },
            { node_id: 92, xCoord: 317.356713756716, yCoord: 275.877281796292, floor: '1', building: 'FK', name: 'Cardiac Reahab', type: 'DEST', isDirectory: true },
            { node_id: 100, xCoord: 358.216008867467, yCoord: 304.702019824596, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 101, xCoord: 445.536204038875, yCoord: 304.866780020588, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 102, xCoord: 357.186289584785, yCoord: 379.352105217144, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 103, xCoord: 427.479030608405, yCoord: 379.187345021152, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 104, xCoord: 328.947253898329, yCoord: 323.374828628818, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 97, xCoord: 323.021571381328, yCoord: 260.010816661731, floor: '1', building: 'FK', name: '', type: 'HALL', isDirectory: false },
            { node_id: 98, xCoord: 329.163561176239, yCoord: 263.365022421201, floor: '1', building: 'FK', name: 'Lobby', type: 'HALL', isDirectory: false },
            { node_id: 105, xCoord: 266.175566426052, yCoord: 323.045308236834, floor: '1', building: 'FK', name: 'West Wing', type: 'HALL', isDirectory: false },
            { node_id: 99, xCoord: 357.759990911273, yCoord: 263.128650322569, floor: '1', building: 'FK', name: 'East Wing', type: 'HALL', isDirectory: false },
            { node_id: 107, xCoord: 152.045560221051, yCoord: 108.161915919725, floor: '1', building: 'FK', name: 'Belkin Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 108, xCoord: 141.723223278041, yCoord: 94.889007343065, floor: '1', building: 'FK', name: 'Dialysis', type: 'DEST', isDirectory: true },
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
            { node_id: 32, xCoord: 632.562432237611, yCoord: 278.479685452162, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 33, xCoord: 539.846225968966, yCoord: 288.750897397317, floor: '1', building: 'PP', name: 'Cardio', type: 'DEST', isDirectory: true },
            { node_id: 35, xCoord: 435.445909108499, yCoord: 217.417133261797, floor: '1', building: 'PP', name: 'CT', type: 'DEST', isDirectory: true },
            { node_id: 37, xCoord: 367.503565861156, yCoord: 285.749235474006, floor: '1', building: 'PP', name: 'Ultrasound', type: 'DEST', isDirectory: true },
            { node_id: 39, xCoord: 371.091515486797, yCoord: 299.403767274845, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 40, xCoord: 506.399290268211, yCoord: 378.254917973567, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 41, xCoord: 495.618647967499, yCoord: 336.937553243416, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 42, xCoord: 546.441675956572, yCoord: 318.973481621611, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 43, xCoord: 556.708954338203, yCoord: 299.213002837625, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 45, xCoord: 432.105099806355, yCoord: 226.577709058258, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 46, xCoord: 394.156170433968, yCoord: 210.477442121821, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 48, xCoord: 370.858741384908, yCoord: 426.10747051114, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 13, xCoord: 385.593569955504, yCoord: 378.863591664802, floor: '1', building: 'PP', name: '', type: 'HALL', isDirectory: false },
            { node_id: 36, xCoord: 399.936929257431, yCoord: 189.008300567933, floor: '1', building: 'PP', name: 'MRI', type: 'DEST', isDirectory: true },
            { node_id: 47, xCoord: 357.753320232525, yCoord: 435.298076476513, floor: '1', building: 'PP', name: '20 Patriot Place West Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 4, xCoord: 613.549770936346, yCoord: 281.834862385321, floor: '1', building: 'PP', name: '20 Patriot Place East Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 34, xCoord: 488.89302819186, yCoord: 316.62948512252, floor: '1', building: 'PP', name: '20 Patriot Place Exam Area', type: 'DEST', isDirectory: true },
            { node_id: 10, xCoord: 518, yCoord: 351, floor: '1', building: 'PP', name: '20 Patriot Place East Check-in', type: 'DEST', isDirectory: true },
            { node_id: 9, xCoord: 529.191438569662, yCoord: 371.022634666279, floor: '1', building: 'PP', name: '20 Patriot Place East Waiting Area', type: 'HALL', isDirectory: false },
            { node_id: 15, xCoord: 365, yCoord: 370, floor: '1', building: 'PP', name: '20 Patriot Place West Check-in', type: 'DEST', isDirectory: true },
            { node_id: 17, xCoord: 305, yCoord: 381, floor: '1', building: 'PP', name: '22 Patriot Place Entrance', type: 'EXIT', isDirectory: false },
            { node_id: 18, xCoord: 248.089922451508, yCoord: 380.154506437768, floor: '1', building: 'PP', name: '22 Patriot Place Elevator', type: 'ELEV', isDirectory: false },
            { node_id: 38, xCoord: 363.311942306518, yCoord: 303.548450084122, floor: '1', building: 'PP', name: 'Consult Area', type: 'HALL', isDirectory: false },
            { node_id: 44, xCoord: 464.811478469441, yCoord: 240.655572261502, floor: '1', building: 'PP', name: 'Sub-Waiting Area', type: 'HALL', isDirectory: false },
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
            { edge_id: 27, startNodeID: 30, endNodeID: 31, floor: '1', building: 'CH' },
            { edge_id: 51, startNodeID: 65, endNodeID: 53, floor: '1', building: 'CH' },
            { edge_id: 52, startNodeID: 53, endNodeID: 52, floor: '1', building: 'CH' },
            { edge_id: 54, startNodeID: 52, endNodeID: 51, floor: '1', building: 'CH' },
            { edge_id: 57, startNodeID: 65, endNodeID: 64, floor: '1', building: 'CH' },
            { edge_id: 58, startNodeID: 64, endNodeID: 49, floor: '1', building: 'CH' },
            { edge_id: 59, startNodeID: 63, endNodeID: 64, floor: '1', building: 'CH' },
            { edge_id: 60, startNodeID: 63, endNodeID: 62, floor: '1', building: 'CH' },
            { edge_id: 62, startNodeID: 62, endNodeID: 61, floor: '1', building: 'CH' },
            { edge_id: 63, startNodeID: 61, endNodeID: 60, floor: '1', building: 'CH' },
            { edge_id: 64, startNodeID: 60, endNodeID: 59, floor: '1', building: 'CH' },
            { edge_id: 65, startNodeID: 59, endNodeID: 50, floor: '1', building: 'CH' },
            { edge_id: 108, startNodeID: 29, endNodeID: 106, floor: '1', building: 'CH' },
            { edge_id: 109, startNodeID: 106, endNodeID: 53, floor: '1', building: 'CH' },
            { edge_id: 110, startNodeID: 53, endNodeID: 30, floor: '1', building: 'CH' },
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
            { edge_id: 38, startNodeID: 41, endNodeID: 44, floor: '1', building: 'PP' },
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
