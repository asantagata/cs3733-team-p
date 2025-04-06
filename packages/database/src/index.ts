export * from '../.prisma/client';

import { PrismaClient } from '../.prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Initializing database...');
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
            { location: 'ICU', expectedTime: new Date(), isFulfilled: false, username: 'alice' },
            { location: 'Lab', expectedTime: new Date(), isFulfilled: true, username: 'bob' },
            { location: 'Room 101', expectedTime: new Date(), isFulfilled: false },
            { location: 'Ward B', expectedTime: new Date(), isFulfilled: true, username: 'carol' },
            { location: 'ER', expectedTime: new Date(), isFulfilled: false },
            { location: 'MRI', expectedTime: new Date(), isFulfilled: true, username: 'dave' },
            { location: 'Admin', expectedTime: new Date(), isFulfilled: false },
            { location: 'Reception', expectedTime: new Date(), isFulfilled: false, username: 'eve' },
            { location: 'Ward A', expectedTime: new Date(), isFulfilled: true },
            { location: 'X-Ray', expectedTime: new Date(), isFulfilled: false, username: 'bob' },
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

    await prisma.hospitalLocation.createMany({
        data: [
            { department: 'Surgical Specialties', name: 'Audiology', floor: 3, building: '20 Patriot Place' },
            { department: 'Surgical Specialties', name: 'Plastic Surgery', floor: 3, building: '20 Patriot Place' },
            { department: 'Multi Specialty Clinic', name: 'Allergy', floor: 3, building: '22 Patriot Place' },
            { department: 'Orthopaedics', name: 'Podiatry', floor: 2, building: '20 Patriot Place' },
            { department: 'Rehabilitation Services', name: 'Cardiac Rehab', floor: 2, building: '20 Patriot Place' },
            { department: null, name: 'Pharmacy', floor: 1, building: '20 Patriot Place' },
        ]
    })
}

// main()
//   .then(() => console.log('✅ Seeded'))
//   .catch((e) => console.error(e))
//   .finally(() => prisma.$disconnect());

