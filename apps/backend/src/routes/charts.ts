import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();
const data = [
    { name: 'Medical Equipment Requests', value: 0 },
    { name: 'Security Requests', value: 0 },
    { name: 'Sanitation Requests', value: 0 },
    { name: 'Language interpreter Requests', value: 0 },
    { name: 'Audio/Visual Requests', value: 0 },
    { name: 'Facilities Requests', value: 0 },
    { name: 'External Patient Transport Requests', value: 0 },
];

const data2 = [
    { name: 'Low', value: 0 },
    { name: 'Medium', value: 0 },
    { name: 'High', value: 0 },
    { name: 'Emergency', value: 0 },
];

const data3 = [
    { name: 'Unassigned', value: 0 },
    { name: 'Assigned', value: 0 },
    { name: 'Working', value: 0 },
    { name: 'Done', value: 0 },
];

router.get('/', async (req: Request, res: Response) => {
    try {
        const serviceRequest = await prismaClient.serviceRequest.findMany({
            include: {
                EquipmentRequest: true,
                SanitationRequest: true,
                SecurityRequest: true,
                InterpreterRequest: true,
                AudioVisualRequest: true,
                FacilitiesRequest: true,
                TransportRequest: true,
            },
        });
        data.forEach((item) => (item.value = 0));
        serviceRequest.forEach((sr) => {
            if (sr.EquipmentRequest) data[0].value++;
            if (sr.SecurityRequest) data[1].value++;
            if (sr.SanitationRequest) data[2].value++;
            if (sr.InterpreterRequest) data[3].value++;
            if (sr.AudioVisualRequest) data[4].value++;
            if (sr.FacilitiesRequest) data[5].value++;
            if (sr.TransportRequest) data[6].value++;
        });
        data2.forEach((item) => (item.value = 0));
        serviceRequest.forEach((sr) => {
            if (sr.priority == 'Low') data2[0].value++;
            if (sr.priority == 'Medium') data2[1].value++;
            if (sr.priority == 'High') data2[2].value++;
            if (sr.priority == 'Emergency') data2[3].value++;
        });

        data3.forEach((item) => (item.value = 0));
        serviceRequest.forEach((sr) => {
            if (sr.status == 'Unassigned') data3[0].value++;
            if (sr.status == 'Assigned') data3[1].value++;
            if (sr.status == 'Working') data3[2].value++;
            if (sr.status == 'Done') data3[3].value++;
        });
        res.json({ data, data2, data3 });
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
});

export default router;
