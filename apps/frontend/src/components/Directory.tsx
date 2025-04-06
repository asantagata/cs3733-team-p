import { FC, useEffect, useState, MouseEvent } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import H from './H.tsx';
import Input from './Input.tsx';

export interface HospitalLocation {
    department: string | null;
    name: string;
    floor: number;
    building: string;
    side: string | null;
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
        className?: string;
        onClick?: (event: MouseEvent<HTMLDivElement>) => void;
    }

    const DirectoryEntry: FC<EntryProps> = ({ text, className, onClick }) => (
        <div onClick={onClick} className={`p-2 border-b border-b-[#E5E7EB] ${className}`}>
            {text}
        </div>
    );

    return (
        <div className="bg-accent-300 flex flex-col h-[calc(100vh-56px)] p-2 w-80 text-white">
            <H variant={5} text="Directory" />
            <div className="pb-2">
                <Input
                    className="text-black text-sm"
                    placeholder="Search"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        search(e.target.value);
                    }}
                />
            </div>
            <div className="bg-white grow text-black width-full overflow-y-auto">
                {displayedLocations.length > 0 ? (
                    displayedLocations.map((x) => (
                        <DirectoryEntry text={x.name} onClick={() => onSelect(x)} />
                    ))
                ) : (
                    <div className="italic text-gray-400 text-center p-2">No locations found</div>
                )}
            </div>
        </div>
    );
};

export default Directory;
