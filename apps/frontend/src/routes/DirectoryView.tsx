import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { API_ROUTES } from 'common/src/constants';
import { useNavigate } from 'react-router-dom';

// define type for hospital directory row
interface DirectoryEntry {
    name: string;
    department: string | null;
    floor: number;
    building: string;
    side: string | null;
}

const DirectoryView: React.FC = () => {
    const [data, setData] = useState<DirectoryEntry[]>([]);
    const navigate = useNavigate();

    // Fetch the current hospital directory data on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${API_ROUTES.DIRECTORYCSV}/export`);
                if (!response.ok) throw new Error('Failed to fetch directory data.');
                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error('Error fetching directory data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <main className="p-10">
            {localStorage.getItem('loggedIn') == 'true' ? (
                <div className="p-6">
                    <div className="mb-6 flex justify-between items-center">
                        <h1 className="text-2xl font-bold">Current Directory Data</h1>
                        <Button onClick={() => navigate('/directory/csv')}>
                            Import or Export Directory as CSV
                        </Button>
                    </div>

                    <Table className="w-full">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Department</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Floor</TableHead>
                                <TableHead>Building</TableHead>
                                <TableHead>Side</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((entry, idx) => (
                                <TableRow key={idx}>
                                    <TableCell>{entry.department ?? 'N/A'}</TableCell>
                                    <TableCell>{entry.name}</TableCell>
                                    <TableCell>{entry.floor}</TableCell>
                                    <TableCell>{entry.building}</TableCell>
                                    <TableCell>{entry.side ?? 'N/A'}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <></>
            )}
        </main>
    );
};

export default DirectoryView;
