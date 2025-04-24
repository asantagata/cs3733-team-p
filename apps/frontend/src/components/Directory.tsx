import { FC, useEffect, useState, MouseEvent } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import H from './H.tsx';
import Input from './Input.tsx';
import { Node } from 'common/src/nodes.ts';
import { buildings, Building } from '../routes/Map.tsx';
import { ChevronRight } from 'lucide-react';

interface Props {
    onSelect: (location: Node) => void;
    selectedBuilding: string;
    selectedDepartment: Node | null;
    isGoogleMap: boolean;
    className?: string;
}

const Directory: FC<Props> = ({
    onSelect,
    selectedBuilding,
    selectedDepartment,
    isGoogleMap,
    className,
}) => {
    const [locations, setLocations] = useState<Node[]>([]);
    const [query, setQuery] = useState('');
    const [displayedLocations, setDisplayedLocations] = useState<Node[]>([]);

    useEffect(() => {
        axios
            .get(API_ROUTES.NODEHANDLER + '/directory', {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => {
                console.log(response.data);
                setLocations(response.data);
                // sorting alphabetically
                setDisplayedLocations(
                    response.data.sort((a: Node, b: Node) => (a.name! > b.name! ? 1 : -1))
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
            setDisplayedLocations(locations.sort((a, b) => (a.name! > b.name! ? 1 : -1)));
        } else {
            setDisplayedLocations(
                locations
                    .filter((x) => searchMatches(x.name!, inputQuery))
                    .sort((a, b) => (a.name! > b.name! ? 1 : -1))
            );
        }
    }

    interface EntryProps {
        text: string;
        onClick?: (event: MouseEvent<HTMLDivElement>) => void;
        thisDepartment: Node;
    }

    const DirectoryEntry: FC<EntryProps> = ({ text, onClick, thisDepartment }) => (
        <div
            onClick={onClick}
            className={
                'p-2 rounded-lg transition-colors duration-100 ' +
                (selectedDepartment != null && selectedDepartment == thisDepartment
                    ? 'font-bold bg-accent-400 text-white'
                    : 'hover:bg-gray-100 active:bg-gray-200')
            }
        >
            {text}
        </div>
    );

    const [directoryOpen, setDirectoryOpen] = useState(buildings.map((x) => false));

    return (
        <div
            className={`flex flex-col ${isGoogleMap ? 'max-h-[calc(100vh-257px)]' : 'max-h-[calc(100vh-57px-2em)]'} bg-white shadow-sm rounded-2xl ${className}`}
        >
            <div className="flex flex-col p-4 gap-2">
                <H variant={5} text="Directory" />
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
                {!isGoogleMap ?
                    (displayedLocations.length > 0 ? (
                        displayedLocations
                            .filter((x) => x.building == selectedBuilding)
                            .map((x) => (
                                <DirectoryEntry
                                    text={x.name!}
                                    onClick={() => onSelect(x)}
                                    thisDepartment={x}
                                />
                            ))
                    ) : (
                        <div className="text-gray-400 text-center p-2">No locations found</div>
                    ))
                : (buildings.map((building, idx) => (
                    <div>
                        <div className='flex select-none sticky top-0 bg-white' onClick={() => {
                            console.log(idx);
                            setDirectoryOpen(
                                [...directoryOpen.map((x, i) => i == idx ? !x : x)]
                            );}}>
                            <div className={`transition-all duration-200 ${directoryOpen[idx] ? 'rotate-[90deg]' : 'rotate-none'}`} >
                                <ChevronRight />
                            </div>
                            <H variant={6} text={building.buildingLong} />
                        </div>
                        {directoryOpen[idx] && (displayedLocations
                            .filter((x) => x.building == building.buildingAbbr)
                            .length > 0 ? (
                            displayedLocations
                                .filter((x) => x.building == building.buildingAbbr)
                                .map((x) => (
                                    <DirectoryEntry
                                        text={x.name!}
                                        onClick={() => onSelect(x)}
                                        thisDepartment={x}
                                    />
                                ))
                        ) : (
                            <div className="text-gray-400 text-center p-2">No locations found</div>
                        ))}
                    </div>
                )))}
            </div>
        </div>
    );
};

export default Directory;
