export * from '../.prisma/client';

import { PrismaClient } from '../.prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Initializing database...');
    // await prisma.hospitalLocation.createMany({
    //     data: [
    //         { department: 'Surgical Specialties', name: 'Audiology', floor: 3, building: '20 Patriot Place', side: 'L'  },
    //         { department: 'Surgical Specialties', name: 'Plastic Surgery', floor: 3, building: '20 Patriot Place', side: 'L' },
    //         { department: 'Multi Specialty Clinic', name: 'Allergy', floor: 3, building: '22 Patriot Place'},
    //         { department: 'Orthopaedics', name: 'Podiatry', floor: 2, building: '20 Patriot Place', side: 'L' },
    //         { department: 'Rehabilitation Services', name: 'Cardiac Rehab', floor: 2, building: '20 Patriot Place', side: 'R' },
    //         { department: null, name: 'Pharmacy', floor: 1, building: '20 Patriot Place', side: 'L' },
    //     ]
    // })

    await prisma.employee.createMany({
        data: [
            { username: 'alice', password: 'pw1', role: 'admin', firstName: 'Alice', lastName: 'Smith' },
            { username: 'bob', password: 'pw2', role: 'tech', firstName: 'Bob', lastName: 'Brown' },
            { username: 'carol', password: 'pw3', role: 'nurse', firstName: 'Carol', lastName: 'Davis' },
            { username: 'dave', password: 'pw4', role: 'staff', firstName: 'Dave', lastName: 'Miller' },
            { username: 'eve', password: 'pw5', role: 'support', firstName: 'Eve', lastName: 'Wilson' },
        ]
    });

    await prisma.serviceRequest.createMany({
        data: [
            { locationName: 'Audiology', expectedTime: new Date(), isFulfilled: false, username: 'alice' },
            { locationName: 'Allergy', expectedTime: new Date(), isFulfilled: true, username: 'bob' },
            { otherLocationName: 'Janitor Closet', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Audiology', expectedTime: new Date(), isFulfilled: true, username: 'carol' },
            { locationName: 'East Annex', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Podiatry', expectedTime: new Date(), isFulfilled: true, username: 'dave' },
            { locationName: 'Plastic Surgery', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Cardiac Rehab', expectedTime: new Date(), isFulfilled: false, username: 'eve' },
            { locationName: 'Pharmacy', expectedTime: new Date(), isFulfilled: true },
            { locationName: 'Cardiac Rehab', expectedTime: new Date(), isFulfilled: false, username: 'bob' },
        ]
    });

    await prisma.medicalEquipment.createMany({
        data: [
            { request_id: 1, equipment: 'Ventilator' },
            { request_id: 2, equipment: 'Microscope' },
            { request_id: 4, equipment: 'ECG Machine' },
            { request_id: 6, equipment: 'MRI Scanner' },
            { request_id: 8, equipment: 'Thermometer' },
        ]
    });

    await prisma.sanitation.createMany({
        data: [
            {request_id: 3, issueDescription: 'Uncleaned medical equipment'},
            {request_id: 5, issueDescription: 'Overflowing faucet'},
            {request_id: 9, issueDescription: 'Bio leak'},
            {request_id: 10, issueDescription: 'Chemical equipment is tainted'},
        ]
    })

}

//main()
//   .then(() => console.log('✅ Seeded'))
//   .catch((e) => console.error(e))
//   .finally(() => prisma.$disconnect());

