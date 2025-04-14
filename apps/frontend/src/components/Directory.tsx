import { FC, useEffect, useState, MouseEvent } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import H from './H.tsx';
import Input from './Input.tsx';
import { PanelLeftClose } from 'lucide-react';

export interface HospitalLocation {
    department: string | null;
    name: string;
    floor: number;
    building: string;
    side: string | null;
    node_id: number;
}

interface Props {
    onSelect: (location: HospitalLocation) => void;
}

const Directory: FC<Props> = ({ onSelect }) => {
    const [locations, setLocations] = useState<HospitalLocation[]>([]);
    const [query, setQuery] = useState('');
    const [displayedLocations, setDisplayedLocations] = useState<HospitalLocation[]>([]);

    useEffect(() => {
        axios
            .get(API_ROUTES.HOSPITALLOCATION, {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => {
                console.log(response.data);
                setLocations(response.data);
                // sorting alphabetically
                setDisplayedLocations(
                    response.data.sort((a: HospitalLocation, b: HospitalLocation) =>
                        a.name > b.name ? 1 : -1
                    )
                );
            });
    }, []);

    function searchMatches(candidate: string, query: string) {
        const queryWords = query
            .trim()
            .replace(/[^a-zA-Z0-9 ]/g, '')
            .toLowerCase()
            .split(' ');
        const candidateWords = candidate
            .replace(/[^a-zA-Z0-9 ]/g, '')
            .toLowerCase()
            .split(' ');
        return candidateWords.some((c) =>
            queryWords.some((q) => {
                const regex = new RegExp(q);
                return regex.test(c);
            })
        );
    }

    function search(inputQuery: string) {
        if (inputQuery.length == 0) {
            setDisplayedLocations(locations.sort((a, b) => (a.name > b.name ? 1 : -1)));
        } else {
            setDisplayedLocations(
                locations
                    .filter((x) => searchMatches(x.name, inputQuery))
                    .sort((a, b) => (a.name > b.name ? 1 : -1))
            );
        }
    }

    interface EntryProps {
        text: string;
        onClick?: (event: MouseEvent<HTMLDivElement>) => void;
    }

    const DirectoryEntry: FC<EntryProps> = ({ text, onClick }) => (
        <div
            onClick={onClick}
            className={
                'p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors duration-100'
            }
        >
            {text}
        </div>
    );

    return (
        <div className="bg-white flex flex-col h-[calc(100vh-57px)] min-w-1/5 border-r border-gray-200">
            <div className="flex flex-col p-4 gap-2">
                <div className="flex items-center justify-between">
                    <H variant={5} text="Directory" />
                    <PanelLeftClose />
                </div>
                <Input
                    type="search"
                    placeholder="Search"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        search(e.target.value);
                    }}
                />
            </div>
            <div className="p-4 pt-0 overflow-y-auto">
                {displayedLocations.length > 0 ? (
                    displayedLocations.map((x) => (
                        <DirectoryEntry text={x.name} onClick={() => onSelect(x)} />
                    ))
                ) : (
                    <div className="text-gray-400 text-center p-2">No locations found</div>
                )}
            </div>
        </div>
    );
};

export default Directory;
