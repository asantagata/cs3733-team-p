import { FC, useEffect, useState, MouseEvent } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import H from './H.tsx';
import Input from './Input.tsx';
import { Node } from '../../../../packages/common/src/nodes.ts';

// export interface Node {
//     department: string | null;
//     name: string;
//     floor: number;
//     building: string;
//     side: string | null;
//     node_id: number;
// }

interface Props {
    onSelect: (location: Node) => void;
    selectedBuilding: string;
    selectedDepartment: Node | null;
    className?: string;
}

const Directory: FC<Props> = ({ onSelect, selectedBuilding, selectedDepartment, className }) => {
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

    return (
        <div
            className={`flex flex-col absolute left-0 m-4 w-80 max-h-[calc(100vh-89px)] bg-white shadow-sm rounded-2xl ${className}`}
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
                {displayedLocations.length > 0 ? (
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
                )}
            </div>
        </div>
    );
};

export default Directory;
