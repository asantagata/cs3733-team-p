import React, { useEffect, useState } from 'react';
import Button from '../components/Button.tsx';
import { API_ROUTES } from 'common/src/constants';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import { useAuth } from '../components/AuthContext.tsx';

// define type for hospital directory row
interface DirectoryEntry {
    node_id: number;
    xCoord: number;
    yCoord: number;
    floor: string;
    building: string;
    name: string;
    type: string;
    isDirectory: boolean;
}

const DirectoryView: React.FC = () => {
    const [data, setData] = useState<DirectoryEntry[]>([]);
    const navigate = useNavigate();
    const headers = [
        'node_id',
        'xCoord',
        'yCoord',
        'floor',
        'building',
        'name',
        'type',
        'isDirectory',
    ];
    const { isAuthenticated } = useAuth();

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
            {isAuthenticated ? (
                <div className="p-6">
                    <div className="mb-6 flex justify-between items-center">
                        <h1 className="text-2xl font-bold">Current Directory Data</h1>
                        <Button
                            variant="suggested"
                            text="Import or Export Directory as CSV"
                            onClick={() => navigate('/directory/csv')}
                        />
                    </div>

                    <Card className="m-auto w-fit z-0 overflow-x-auto">
                        <Table
                            headers={headers.map((x) =>
                                x.replace(/^\w| \w/g, (match) => match.toUpperCase())
                            )}
                            elements={data.map((row) => [
                                row.node_id.toString(),
                                row.xCoord.toString(),
                                row.yCoord.toString(),
                                row.floor,
                                row.building,
                                row.name ?? '',
                                row.type,
                                row.isDirectory.toString(),
                            ])}
                        />
                    </Card>
                </div>
            ) : (
                <></>
            )}
        </main>
    );
};

export default DirectoryView;
