
import { FC, useEffect, useState } from 'react';
import axios from 'axios';
import {API_ROUTES} from "common/src/constants.ts";
import H from '../components/H';

interface HospitalLocation{
    department: string | null,
    name: string,
    floor: number,
    building: string,
    side: string | null
}


const Directory: FC = () => {
    const directoryFloor: string = 'p-4 bg-sky-100 border border-b-0 border-sky-300';
    const directoryBridge: string =
        'bg-blue-100 border border-blue-300 border-x-0 h-1/3 self-center';
    const directoryListItem: string = 'list-disc list-inside';
    const [locations, setLocations] = useState<HospitalLocation[]>([]);

    useEffect(() => {
        axios.get(API_ROUTES.HOSPITALLOCATION, {
            headers: {
                'Content-Type': 'application/json',
            }
        })
            .then((response) => {
                console.log(response.data);
                setLocations(response.data);
            })
    }, []);


    return (

        <main>
            <div className="p-10">
                <H variant={4} className="text-center" text="Directory" />
            </div>
            <div className="grid grid-cols-3 w-3xl m-auto">
                <h2 className="font-bold text-center">20 Patriot Place</h2>
                <div></div>
                <h2 className="font-bold text-center">22 Patriot Place</h2>
                <div className={directoryFloor}>
                    <b>Floor 4</b>
                    <ul>
                        <li className={directoryListItem}>Electromyography</li>
                        <li className={directoryListItem}>Day surgery center</li>
                        <li className={directoryListItem}>Nutrition</li>
                        <li className={directoryListItem}>Pain medicine</li>
                        <li className={directoryListItem}>Physiatry</li>
                        <li className={directoryListItem}>Pulmonary function texting</li>
                    </ul>
                </div>
                <div></div>
                <div className={directoryFloor}>
                    <b>Floor 4</b>
                    <ul>
                        <li className={directoryListItem}>Blood Draw/Phlebotomy</li>
                        <li className={directoryListItem}>Community Room</li>
                        <li className={directoryListItem}>Primary Care</li>
                    </ul>
                </div>
                <div className={directoryFloor}>
                    <b>Floor 3</b>
                    <ul>
                        <li className={directoryListItem}>Surgical specialties</li>
                        <li className={directoryListItem}>Sports Medicine Center</li>
                        <li className={directoryListItem}>Audiology</li>
                        <li className={directoryListItem}>X-Ray Suite</li>
                        <li className={directoryListItem}>ENT</li>
                        <li className={directoryListItem}>General and Gastrointestinal Surgery</li>
                        <li className={directoryListItem}>Plastic Surgery</li>
                        <li className={directoryListItem}>Thoracic Surgery</li>
                        <li className={directoryListItem}>Vascular Surgery</li>
                        <li className={directoryListItem}>Weight Management and Wellness</li>
                    </ul>
                </div>
                <div className={directoryBridge}></div>
                <div className={directoryFloor}>
                    <b>Floor 3</b>
                    <ul>
                        <li className={directoryListItem}>Multi Specialty Clinic</li>
                        <li className={directoryListItem}>Allergy</li>
                        <li className={directoryListItem}>Cardiac Arrhythmia</li>
                        <li className={directoryListItem}>Dermatology</li>
                        <li className={directoryListItem}>Endocrinology</li>
                        <li className={directoryListItem}>Gastroenterology</li>
                        <li className={directoryListItem}>Kidney (Renal) Medicine</li>
                        <li className={directoryListItem}>Neurology</li>
                        <li className={directoryListItem}>Neurosurgery</li>
                        <li className={directoryListItem}>Ophthalmology</li>
                        <li className={directoryListItem}>Optometry</li>
                        <li className={directoryListItem}>Pulmonology</li>
                        <li className={directoryListItem}>Rheumatology</li>
                        <li className={directoryListItem}>Vein Care Services</li>
                        <li className={directoryListItem}>Women's Health</li>
                        <li className={directoryListItem}>Patient Financial Services</li>
                    </ul>
                </div>
                <div className={directoryFloor}>
                    <b>Floor 2</b>
                    <ul>
                        <li className={directoryListItem}>Orthopaedics</li>
                        <li className={directoryListItem}>Hand and Upper Extremity</li>
                        <li className={directoryListItem}>Arthroplasty</li>
                        <li className={directoryListItem}>Pediatric Trauma</li>
                        <li className={directoryListItem}>Physiatry</li>
                        <li className={directoryListItem}>Podiatry</li>
                        <li className={directoryListItem}>Rehabilitation Services</li>
                        <li className={directoryListItem}>Cardiac Rehab</li>
                        <li className={directoryListItem}>Occupational Therapy</li>
                        <li className={directoryListItem}>Hand Therapy</li>
                        <li className={directoryListItem}>Upper Extremity</li>
                        <li className={directoryListItem}>Physical Therapy</li>
                        <li className={directoryListItem}>Speech - Language</li>
                        <li className={directoryListItem}>Clinical Lab</li>
                        <li className={directoryListItem}>Surgi-Care</li>
                    </ul>
                </div>
                <div></div>
                <div className={directoryFloor}>
                    <b>Floor 2</b>
                </div>
                <div className={directoryFloor}>
                    <b>Floor 1</b>
                    <ul>
                        <li className={directoryListItem}>Blood Draw/Phlebotomy</li>
                        <li className={directoryListItem}>Pharmacy</li>
                        <li className={directoryListItem}>Radiology</li>
                        <li className={directoryListItem}>Cardiovascular Services</li>
                        <li className={directoryListItem}>Urology</li>
                        <li className={directoryListItem}>Urgent Care Center</li>
                    </ul>
                </div>
                <div></div>
                <div className={directoryFloor}>
                    <b>Floor 1</b>
                    <ul>
                        <li className={directoryListItem}>MassGeneral Hospital for Children</li>
                        <li className={directoryListItem}>
                            Spaulding Outpatient Center for Children
                        </li>
                    </ul>
                </div>
            </div>
        </main>
    );
};

export default Directory;
