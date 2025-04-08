import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button.tsx';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table.tsx';
//import { parse, ParseResult } from 'papaparse';
//import { unparse } from 'papaparse';
import { API_ROUTES } from 'common/src/constants.ts';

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
            ParseCSVtoJSON(file).then((data) => {
                const parsedJsonData = [];

                for (let i = 0; i < data.length; i++) {
                    parsedJsonData.push({
                        department: data[i].department,
                        name: data[i].name,
                        floor: data[i].floor,
                        building: data[i].building,
                        side: data[i].side,
                    });
                }
                // extract headers from first row
                if (data.length > 0) {
                    const extractedHeaders = Object.keys(data[0]);
                    setHeaders(extractedHeaders);
                }

                console.log(parsedJsonData); // show parsed in console
                setData(parsedJsonData); // update state to trigger re-display of table
            });
        }
    };

    // Send parsed data to backend API to update the database
    const sendDataToBackend = async (dataToSend: CSVData[]) => {
        try {
            const response = await fetch(API_ROUTES.DIRECTORYCSV, {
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
            const response = await fetch(`${API_ROUTES.DIRECTORYCSV}/export`);
            if (!response.ok) throw new Error('Failed to fetch export data');

            const jsonData: CSVData[] = await response.json();

            // Convert JSON to CSV
            const csv = UnparseCSV(jsonData);

            // Create a blob and download
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'directory_data.csv');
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

    return (
        <main className="p-10">
            {localStorage.getItem('loggedIn') == 'true' ? (
                <div className="p-6">
                    <h1 className="text-2xl font-bold mb-4">Import and Export CSV</h1>

                    <div className="mb-4">
                        <Button onClick={handleImportClick}>Import CSV</Button>
                        <input
                            type="file"
                            accept=".csv"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        <Button onClick={handleExport} className="ml-2">
                            Export CSV
                        </Button>
                    </div>

                    {data.length > 0 && (
                        <Button onClick={() => sendDataToBackend(data)}>Submit Data</Button>
                    )}

                    {backendMessage && (
                        <p
                            className={`text-sm mt-2 ${isError ? 'text-red-600' : 'text-green-600'}`}
                        >
                            {backendMessage}
                        </p>
                    )}

                    <div className="z-0">
                        {data.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {headers.map((header) => (
                                            <TableHead key={header}>
                                                {header.charAt(0).toUpperCase() + header.slice(1)}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data.map((row, idx) => (
                                        <TableRow key={idx}>
                                            {headers.map((header) => (
                                                <TableCell key={header}>
                                                    {row[header] ?? 'N/A'}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </div>
                </div>
            ) : (
                <></>
            )}
        </main>
    );
};

export default ImportDisplay;
