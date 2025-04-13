import { FC } from 'react';
import { ServiceRequest } from '../routes/Requests.tsx';
import H from './H.tsx';
import Card from './Card.tsx';

interface Props {
    requests: ServiceRequest[];
    caption: string;
}

const RequestTable: FC<Props> = ({
    requests,
    caption,
}: {
    requests: ServiceRequest[];
    caption: string;
}) => {
    const td = 'p-3';

    return (
        <Card className="m-auto w-auto">
            <H variant={4} text="Pending Request Table" className="text-center mb-4" />
            <table className="m-auto">
                <thead>
                    <tr>
                        {/*<th className={td}>Type</th>*/}
                        <th className={td}>Location</th>
                        <th className={td}>Expected Time</th>
                        <th className={td}>Assigned Employee</th>
                        <th className={td}>Description/Request</th>
                    </tr>
                </thead>
                <tbody>
                    {...requests.map((r) => (
                        <tr className="odd:bg-gray-50">
                            {/*<td className={td}>{r.requestType}</td>*/}
                            <td className={td}>{r.locationName ? r.locationName : r.otherLocationName}</td>
                            <td className={td}>{r.expectedTime
                                .replace(/(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
                                    (match, year, month, date, hour, minute) =>
                                        `${month}/${date}/${year} ${Number(hour) > 12 ? Number(hour) - 12 : hour}:${minute} ${Number(hour) > 12 ? 'PM' : 'AM'}`)}</td>
                            <td className={td}>{r.username}</td>
                            <td className={td}>{r.issueDescription? r.issueDescription : ''}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    );
};

export default RequestTable;
