import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();
const data = [
    { name: 'Medical', value: 0 },
    { name: 'Security', value: 0 },
    { name: 'Sanitation', value: 0 },
    { name: 'Interpreter', value: 0 },
    { name: 'Audio/Visual', value: 0 },
    { name: 'Facilities', value: 0 },
    { name: 'Transport', value: 0 },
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

router.get('/:type', async (req: Request, res: Response) => {
    try {
        res.json({ data1: data, data2: data2, data3: data3 });
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
});

router.post('/', async (req, res) => {
    const selectedType = req.body.data;

    console.log('Selected type is:', selectedType);

    try {
        if (selectedType === 'all') {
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
            console.log({ data1: data, data2: data2, data3: data3 });
            res.json({ data1: data, data2: data2, data3: data3 });
        } else {
            let includeOption = {};
            if (selectedType == 'equipment') {
                includeOption = {
                    EquipmentRequest: null,
                };
            } else if (selectedType == 'security') {
                includeOption = {
                    SecurityRequest: null,
                };
            } else if (selectedType == 'sanitation') {
                includeOption = {
                    SanitationRequest: null,
                };
            } else if (selectedType == 'interpreter') {
                includeOption = {
                    InterpreterRequest: null,
                };
            } else if (selectedType == 'audiovisual') {
                includeOption = {
                    AudioVisualRequest: null,
                };
            } else if (selectedType === 'facilities') {
                includeOption = {
                    FacilitiesRequest: null,
                };
            } else if (selectedType == 'transport') {
                includeOption = {
                    TransportRequest: null,
                };
            }
            const serviceRequest = await PrismaClient.serviceRequest.findMany({
                where: {
                    NOT: includeOption,
                },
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
            //console.log('POST: ', { data1: data, data2: data2, data3: data3 });
            res.json({ data1: data, data2: data2, data3: data3 });
        }
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
});

export default router;
