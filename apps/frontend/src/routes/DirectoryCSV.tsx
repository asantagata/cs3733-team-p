import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";

type Directory = {
    department: string | undefined;
    name: string | undefined;
    floor: string | undefined;
    building: string | undefined;
    side: string | null
};

const ImportDisplay: React.FC = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [data, setData] = useState<Directory[]>([]);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const parseCSVtoJSON = async (file: File) => {
        const text = await file.text();
        const lines = text.trim().split("\n");
        const headers = lines[0].split(",").map((h) => h.trim());

        const data: Directory[] = lines.slice(1).map((line) => {
            const values = line.split(",").map((v) => v.trim());
            const obj: Partial<Directory> = {};
            return {
                department: obj.department,
                name: obj.name,
                floor: obj.floor,
                building: obj.building,
                side: obj.side || null,
            };
        });

        setData(data);

        console.log(data);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            parseCSVtoJSON(file);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Import and Display CSV</h1>

            <div className="mb-4">
                <Button onClick={handleImportClick}>Import CSV</Button>
                <input
                    type="file"
                    accept=".csv"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                />
            </div>

            {data.length > 0 && (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Floor</TableHead>
                            <TableHead>Building</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((row, idx) => (
                            <TableRow key={idx}>
                                <TableCell>{row.name}</TableCell>
                                <TableCell>{row.department || "N/A"}</TableCell>
                                <TableCell>{row.floor}</TableCell>
                                <TableCell>{row.building}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </div>
    );
};

export default ImportDisplay;
