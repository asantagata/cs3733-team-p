import React, { useRef, useState, useEffect } from 'react';
import Button from '../components/Button.tsx';
import MapButton from '../components/MapButton.tsx';
import Table from '../components/Table.tsx';
import Card from '../components/Card.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import HelpButton from '../components/HelpButton.tsx';

// define interface for a CSV row
interface CSVData {
    [key: string]: string;
}

/*
1. user click import to trigger hidden file input via fileInputRef
2. user select file : trigger onChange which call handleFileChange
3. handleFileChange pass the file to ParseCSVtoJSON()
4. ParseCSVtoJSON() get text, parse text to JSON array, return array to handleFileChange
5. handleFileChange extract headers, data store in data and render table.
*/

const ImportDisplay: React.FC = () => {
    const fileInputRef = useRef<HTMLInputElement>(null); //create a refer to the hidden input file
    const [data, setData] = useState<CSVData[]>([]); // state store parsed CSV rows
    const [headers, setHeaders] = useState<string[]>([]); //state store header

    // variables for notify sending status: success or error
    const [backendMessage, setBackendMessage] = useState<string | null>(null);
    const [isError, setIsError] = useState<boolean>(false);

    // track if current Tab is displaying Node or Edge
    const [activeTab, setActiveTab] = useState<'nodeState' | 'edgeState'>('nodeState');

    const [initNodes, setInitNodes] = useState<CSVData[]>([]);
    const [initEdges, setInitEdges] = useState<CSVData[]>([]);
    const [justImported, setJustImported] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${API_ROUTES.DIRECTORYCSV}/export`);
                const response_edge = await fetch(`${API_ROUTES.DIRECTORYCSV}/export/edge`);
                if (!response.ok) throw new Error('Failed to fetch node data.');
                if (!response_edge.ok) throw new Error('Failed to fetch edge data.');
                const result = await response.json();
                const result_edge = await response_edge.json();
                setInitNodes(result);
                setInitEdges(result_edge);
                setHeaders(Object.keys(result[0]));
                setData(result);
            } catch (error) {
                console.error('Error fetching node data:', error);
            }
        };

        fetchData();
    }, []);

    // ask user for input file when button is clicked
    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    // Async function to parse uploaded CSV file to JSON using PapaParse
    const ParseCSVtoJSON = async (file: File): Promise<CSVData[]> => {
        return new Promise<CSVData[]>((resolve, reject) => {
            const reader = new FileReader();

            // if successful read the uploaded file, load
            reader.onload = () => {
                try {
                    const text = reader.result as string;
                    const jsonData = ParseCSV(text);
                    resolve(jsonData);
                } catch (err) {
                    reject(err);
                }
            };
            // file read error
            reader.onerror = (error) => reject(error);
            // read CSV as text
            reader.readAsText(file);
        });
    };

    // Convert raw CSV string to JSON
    const ParseCSV = (csv: string): CSVData[] => {
        const lines = csv.trim().split(/\r?\n/);
        const headers = lines[0].split(',').map((h) => h.trim());

        return lines.slice(1).map((line) => {
            const values = line.split(',');
            const row: CSVData = {};
            headers.forEach((header, i) => {
                row[header] = values[i]?.trim() ?? '';
            });
            return row;
        });
    };

    // Convert JSON data to CSV string
    const UnparseCSV = (jsonArray: CSVData[]): string => {
        if (jsonArray.length === 0) return '';

        const headers = Object.keys(jsonArray[0]);
        const rows = jsonArray.map((row) => headers.map((h) => row[h] ?? '').join(','));
        return [headers.join(','), ...rows].join('\n');
    };

    // take in uploaded file and convert to JSON to use
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            ParseCSVtoJSON(file).then((newData) => {
                console.log(newData);
                //const parsedJsonData = [];
                //
                // for (let i = 0; i < data.length; i++) {
                //     parsedJsonData.push({
                //         node_id: data[i].node_id,
                //         xCoord: data[i].xCoord,
                //         yCoord: data[i].yCoord,
                //         floor: data[i].floor,
                //         building: data[i].building,
                //         name: data[i].name,
                //         type: data[i].type,
                //         isDirectory: data[i].isDirectory,
                //     });
                // }
                // extract headers from first row
                if (newData.length > 0) {
                    const extractedHeaders = Object.keys(newData[0]);
                    setHeaders(extractedHeaders);
                }

                //console.log(parsedJsonData); // show parsed in console
                if (activeTab == 'nodeState')
                    setData(newData); // update state to trigger re-display of table
                else setData(newData);
                setJustImported(!justImported);
            });
        }
    };

    // Send parsed data to backend API to update the database
    const sendDataToBackend = async (dataToSend: CSVData[]) => {
        try {
            // check if sending Node or Edge
            const import_endpoint =
                activeTab === 'nodeState'
                    ? API_ROUTES.DIRECTORYCSV + '/import'
                    : API_ROUTES.DIRECTORYCSV + '/import/edge';

            // send to the correct back-endpoint
            const response = await fetch(import_endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSend),
            });

            // wait for backend to update sending data status: success or error
            const result = await response.json();

            if (!response.ok) {
                // if error
                //throw new Error(result.error || 'Failed to upload data');
                setIsError(true);
                setBackendMessage(result.error || 'Failed to upload data');
                return;
            } else {
                // if not error
                setIsError(false);
                setBackendMessage(result.message); // show success message
                if (activeTab == 'nodeState') {
                    setInitNodes(data);
                } else {
                    setInitEdges(data);
                }

                await fetch(API_ROUTES.NODEHANDLER + '/graph', {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                });
            }

            // Auto-clear message after 5 seconds
            setTimeout(() => {
                setBackendMessage(null);
            }, 5000);
        } catch (error) {
            setIsError(true);
            setBackendMessage('Failed to send data to backend.');
            console.error('Error sending data to backend:', error);

            // Auto-clear error after 5 seconds
            setTimeout(() => {
                setBackendMessage(null);
            }, 5000);
        }
    };

    // Handle exporting CSV file of current directory database
    const handleExport = async () => {
        try {
            // check if getting data from Node or Edge
            const export_endpoint =
                activeTab === 'nodeState'
                    ? API_ROUTES.DIRECTORYCSV + '/export'
                    : API_ROUTES.DIRECTORYCSV + '/export/edge';

            const response = await fetch(export_endpoint);
            if (!response.ok) throw new Error('Failed to fetch export data');

            const jsonData: CSVData[] = await response.json();

            // Convert JSON to CSV
            const csv = UnparseCSV(jsonData);

            // Create a blob and download
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute(
                'download',
                activeTab === 'nodeState' ? 'node_data.csv' : 'edge_data.csv'
            );
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Export Error:', error);
            setIsError(true);
            setBackendMessage('Failed to export directory CSV.');
            setTimeout(() => setBackendMessage(null), 5000);
        }
    };

    function nodeState() {
        if (initNodes.length > 0) {
            setData(initNodes);
            setHeaders(Object.keys(initNodes[0]));
        } else {
            setData([]);
            setHeaders([]);
        }
    }

    function edgeState() {
        if (initEdges.length > 0) {
            setData(initEdges);
            setHeaders(Object.keys(initEdges[0]));
        } else {
            setData([]);
            setHeaders([]);
        }
    }

    return (
        <main className="p-10">
            <div>
                <h1 className="text-2xl font-bold mb-4">Import and Export CSV</h1>
                <div className="flex items-center">
                    <MapButton
                        text1="Nodes CSV"
                        text2="Edges CSV"
                        onClick1={() => {
                            setActiveTab('nodeState');
                            nodeState();
                        }}
                        onClick2={() => {
                            setActiveTab('edgeState');
                            edgeState();
                        }}
                        className="static w-fit ml-0 mr-2"
                    />
                    <HelpButton popupHeader="CSV Import/Export" buttonVariant="suggested">
                        <>
                            <p>
                                Use the buttons to the left to switch between displaying the table
                                of Nodes and the table of Edges from the database.
                            </p>
                            <br />
                            <p>
                                Use the Import button to import a Node or Edge CSV file into the
                                table below.
                            </p>
                            <br />
                            <p>
                                Use the Export button to export the current Node or Edge table to a
                                CSV file.
                            </p>
                            <br />
                            <p>Use the Submit Data button to send imported data to the backend.</p>
                        </>
                    </HelpButton>
                </div>

                <div className="mb-4 flex flex-row gap-2">
                    <Button
                        onClick={handleImportClick}
                        text="Import CSV"
                        variant="regular"
                        type="button"
                    />
                    <input
                        type="file"
                        accept=".csv"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    <Button
                        onClick={handleExport}
                        text="Export CSV"
                        variant="regular"
                        type="button"
                    />

                    {data.length > 0 && (
                        <Button
                            onClick={() => sendDataToBackend(data)}
                            text="Submit Data"
                            variant="suggested"
                            type="button"
                            className="hover:cursor-pointer"
                        />
                    )}
                </div>

                {backendMessage && (
                    <p className={`text-sm mt-2 ${isError ? 'text-red-600' : 'text-green-600'}`}>
                        {backendMessage}
                    </p>
                )}

                {data.length > 0 && (
                    <Card className="m-auto w-full z-0 overflow-x-auto">
                        <Table
                            headers={headers.map((x) =>
                                x.replace(/^\w| \w/g, (match) => match.toUpperCase())
                            )}
                            elements={data.map((row) => headers.map((header) => row[header]))}
                            className="m-auto"
                            key={headers.length + (justImported ? 20 : 30)}
                        />
                    </Card>
                )}
            </div>
        </main>
    );
};

export default ImportDisplay;
