import { FC, useState, MouseEvent } from 'react';
import H from './H.tsx';
import Input from './Input.tsx';
import { Node } from 'common/src/nodes.ts';
import { buildings } from '../buildings.ts';
import { ChevronRight } from 'lucide-react';
import Card from './Card.tsx';

interface Props {
    onSelect: (location: Node) => void;
    selectedBuilding: string;
    selectedDepartment: Node | null;
    isGoogleMap: boolean;
    className?: string;
    locations: Node[];
    key: number;
    setDirectoryOpen?: (b: boolean[]) => void;
    directoryOpen?: boolean[];
}

const Directory: FC<Props> = ({
    onSelect,
    selectedBuilding,
    selectedDepartment,
    isGoogleMap,
    className,
    locations,
    setDirectoryOpen,
    directoryOpen,
}) => {
    const [query, setQuery] = useState('');
    const [displayedLocations, setDisplayedLocations] = useState<Node[]>(
        locations.sort((a: Node, b: Node) => (a.name! > b.name! ? 1 : -1))
    );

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
        isGoogleMap: boolean;
    }

    const DirectoryEntry: FC<EntryProps> = ({ text, onClick, thisDepartment, isGoogleMap }) => (
        <div
            onClick={onClick}
            className={
                `p-2 ${isGoogleMap && 'pl-[24px]'} rounded-lg select-none transition-colors duration-100 ` +
                (selectedDepartment != null && selectedDepartment == thisDepartment
                    ? 'font-bold bg-accent-400 text-white selected-directory-entry'
                    : 'hover:bg-background-100 active:bg-background-200 dark:hover:bg-background-800 dark:active:bg-background-700')
            }
        >
            {text}
        </div>
    );

    return (
        <Card
            className={`flex flex-col ${isGoogleMap ? 'max-h-[calc(100vh-257px)]' : 'max-h-[calc(100vh-57px-2em)]'} ${className}`}
        >
            <Input
                className="m-2"
                type="search"
                placeholder="Search Directory"
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    search(e.target.value);
                }}
            />
            <div className="p-2 pt-0 overflow-y-auto">
                {!isGoogleMap ? (
                    displayedLocations.length > 0 ? (
                        displayedLocations
                            .filter((x) => x.building == selectedBuilding)
                            .map((x) => (
                                <DirectoryEntry
                                    text={x.name!}
                                    onClick={() => onSelect(x)}
                                    thisDepartment={x}
                                    isGoogleMap={isGoogleMap}
                                />
                            ))
                    ) : (
                        <div className="text-background-400 dark:text-background-500 text-center p-2">
                            No locations found
                        </div>
                    )
                ) : (
                    buildings.map((building, idx) => (
                        <div>
                            <div
                                className="flex py-1 select-none sticky top-0 bg-background-50 dark:bg-background-900 hover:cursor-pointer"
                                onClick={() => {
                                    setDirectoryOpen!([
                                        ...directoryOpen!.map((x, i) => (i == idx ? !x : x)),
                                    ]);
                                }}
                            >
                                <ChevronRight
                                    className={`transition-all duration-200 ${directoryOpen![idx] ? 'rotate-[90deg]' : 'rotate-none'}`}
                                />
                                <H variant={6} text={building.buildingLong} />
                            </div>
                            {directoryOpen![idx] &&
                                (displayedLocations.filter(
                                    (x) => x.building == building.buildingAbbr
                                ).length > 0 ? (
                                    displayedLocations
                                        .filter((x) => x.building == building.buildingAbbr)
                                        .map((x) => (
                                            <DirectoryEntry
                                                text={x.name!}
                                                onClick={() => onSelect(x)}
                                                thisDepartment={x}
                                                isGoogleMap={isGoogleMap}
                                            />
                                        ))
                                ) : (
                                    <div className="text-background-400 dark:text-background-500 text-center p-2">
                                        No locations found
                                    </div>
                                ))}
                        </div>
                    ))
                )}
            </div>
        </Card>
    );
};

export default Directory;
