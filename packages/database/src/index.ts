export * from '../.prisma/client';

import { PrismaClient } from '../.prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Initializing database...');
    await prisma.hospitalLocation.createMany({
         data: [
             { department: 'Surgical Specialties', name: 'Audiology', floor: 3, building: '20 Patriot Place', side: 'L'  },
             { department: 'Surgical Specialties', name: 'Plastic Surgery', floor: 3, building: '20 Patriot Place', side: 'L' },
             { department: 'Multi Specialty Clinic', name: 'Allergy', floor: 3, building: '22 Patriot Place'},
             { department: 'Orthopaedics', name: 'Podiatry', floor: 2, building: '20 Patriot Place', side: 'L' },
             { department: 'Rehabilitation Services', name: 'Cardiac Rehab', floor: 2, building: '20 Patriot Place', side: 'R' },
             { department: null, name: 'Pharmacy', floor: 1, building: '20 Patriot Place', side: 'L' },
         ]
     })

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
            { locationName: 'Audiology', expectedTime: new Date(), isFulfilled: false, username: 'jjburke' },
            { locationName: 'Allergy', expectedTime: new Date(), isFulfilled: true, username: 'menicolas' },
            { otherLocationName: 'Janitor Closet', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Audiology', expectedTime: new Date(), isFulfilled: true, username: 'jjburke' },
            { otherLocationName: 'East Annex', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Podiatry', expectedTime: new Date(), isFulfilled: true, username: 'jrperveiler' },
            { locationName: 'Plastic Surgery', expectedTime: new Date(), isFulfilled: false },
            { locationName: 'Cardiac Rehab', expectedTime: new Date(), isFulfilled: false, username: 'ztong' },
            { locationName: 'Pharmacy', expectedTime: new Date(), isFulfilled: true },
            { locationName: 'Cardiac Rehab', expectedTime: new Date(), isFulfilled: false, username: 'pdo' },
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

