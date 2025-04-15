import React, { useEffect, useState } from 'react';
import Button from '../components/Button.tsx';
import { API_ROUTES } from 'common/src/constants';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card.tsx';
import Table from '../components/Table.tsx';
import { useAuth } from '../components/AuthContext.tsx';

// define type for hospital directory row
interface DirectoryEntry {
    name: string;
    department: string | null;
    floor: number;
    building: string;
    side: string | null;
    node_id: number;
}

const DirectoryView: React.FC = () => {
    const [data, setData] = useState<DirectoryEntry[]>([]);
    const navigate = useNavigate();
    const headers = ['name', 'department', 'floor', 'building', 'side', 'node ID'];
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
                                row.name,
                                row.department ?? '',
                                row.floor.toString(),
                                row.building,
                                row.side ?? '',
                                row.node_id.toString(),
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
