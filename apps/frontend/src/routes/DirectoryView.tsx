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

interface EdgeEntry {
    edge_id: number;
    startNodeID: number;
    endNodeID: number;
    floor: string;
    building: string;
}

const DirectoryView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'nodes' | 'edges'>('nodes');
    const [data, setData] = useState<DirectoryEntry[]>([]);
    const [edgeData, setEdgeData] = useState<EdgeEntry[]>([]);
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
    const edgeHeaders = ['edge_id', 'startNodeID', 'endNodeID', 'floor', 'building'];
    const { isAuthenticated } = useAuth();

    // Fetch the current hospital directory data on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${API_ROUTES.DIRECTORYCSV}/export`);
                const response_edge = await fetch(`${API_ROUTES.DIRECTORYCSV}/export/edge`);
                if (!response.ok) throw new Error('Failed to fetch node data.');
                if (!response_edge.ok) throw new Error('Failed to fetch edge data.');
                const result = await response.json();
                const result_edge = await response_edge.json();
                setData(result);
                setEdgeData(result_edge);
            } catch (error) {
                console.error('Error fetching node data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <main className="p-10">
            {isAuthenticated ? (
                <div className="p-6">
                    <div className="mb-6 flex justify-between items-center">
                        <h1 className="text-2xl font-bold">Current Node Data</h1>
                        <Button
                            variant="suggested"
                            text="Import or Export Directory as CSV"
                            onClick={() => navigate('/directory/csv')}
                        />
                    </div>

                    <div className="mb-4 flex gap-4">
                        <button
                            className={`px-4 py-2 rounded ${
                                activeTab === 'nodes' ? 'bg-blue-700 text-white' : 'bg-gray-200'
                            }`}
                            onClick={() => setActiveTab('nodes')}
                        >
                            Node Table
                        </button>
                        <button
                            className={`px-4 py-2 rounded ${
                                activeTab === 'edges' ? 'bg-blue-700 text-white' : 'bg-gray-200'
                            }`}
                            onClick={() => setActiveTab('edges')}
                        >
                            Edge Table
                        </button>
                    </div>

                    <Card className="m-auto w-fit z-0 overflow-x-auto">
                        {activeTab === 'nodes' ? (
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
                        ) : (
                            <Table
                                headers={edgeHeaders.map((x) =>
                                    x.replace(/^\w| \w/g, (match) => match.toUpperCase())
                                )}
                                elements={edgeData.map((row) => [
                                    row.edge_id.toString(),
                                    row.startNodeID.toString(),
                                    row.endNodeID.toString(),
                                    row.floor,
                                    row.building,
                                ])}
                            />
                        )}
                    </Card>
                </div>
            ) : (
                <></>
            )}
        </main>
    );
};

export default DirectoryView;
