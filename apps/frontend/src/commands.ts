import { Node } from 'common/src/nodes.ts';
import { SelectOption } from './components/Select.tsx';
import { TravelMode } from './google-maps';
import {
    BuildingAbbr,
    BuildingFloorAbbr,
    buildingFromAbbr,
    buildings,
    floorSeparatedToWhole,
} from './buildings.ts';
import { Step } from './directions.ts';

interface ParsedCommand {
    action:
        | 'setDestinationNode'
        | 'setTabState'
        | 'setTravelMode'
        | 'setCanvasFloor'
        | 'setDestinationBuilding'
        | 'toggleDirections'
        | 'setSource'
        | 'noOp';
    parameter: string | number | boolean;
}

export function parseCommand(
    badCommand: string,
    nodes: Node[],
    travelModeOptions: SelectOption<TravelMode>[],
    tabState: boolean, // true = googlemap
    selectedBuilding: BuildingAbbr
): ParsedCommand[] {

    const addressRegex = /(?<=\W|^)(connecticut|rhode island|new york|new hampshire|vermont|maine|boston|cambridge,? ma|(?:\d+? [\w -]+? (?:road|street|lane|avenue|boulevard|place|circle|rd|st|ln|ave|blvd)(?:[, ]+\w+[, ]+(?:massachusetts|mass|connecticut|rhode island|new york|new hampshire|vermont|maine|ct|ma|ri|ny|nyc|nh|vt|me))?))(?=\W|$)/

    function parseRest(
        command: string,
        parsedCommandSoFar: ParsedCommand[],
        parsedSection: string,
        newParsedCommand: ParsedCommand
    ) {
        const newCommand = command
            .replace(new RegExp(`(\\W|^)${parsedSection.replace(/[- ]/g, '[- ]?')}`), '')
            .replace(/ +/g, ' ');
        return parseCommandRecursive(newCommand, [...parsedCommandSoFar, newParsedCommand]);
    }

    function commandContains(command: string, text: string) {
        const regex = new RegExp(`.*(\\W|^)${text.replace(/[- ]/g, '[- ]?')}(\\W|$).*`);
        return regex.test(command);
    }

    function parseCommandRecursive(
        command: string,
        parsedCommandSoFar: ParsedCommand[]
    ): ParsedCommand[] {
        for (const n of nodes) {
            if (commandContains(command, n.name!.toLowerCase())) {

                let nodeOfChoice: Node | null = n; // BIG DIFFERENCE!

                if (tabState) {
                    const desiredBuildings: BuildingAbbr[] = []
                    for (const b of buildings) {
                        if (commandContains(command, b.buildingLong.toLowerCase().split(' ')[0])
                            || commandContains(command, b.buildingAbbr.toLowerCase())) {
                            desiredBuildings.push(b.buildingAbbr);
                        }
                    }
                    if (desiredBuildings.length > 0) {
                        nodeOfChoice = nodes.find((x) =>
                            desiredBuildings.includes(buildingFromAbbr(x.building).buildingAbbr)
                            && x.name!.toLowerCase().trim().replace(/[- ]/g, '')
                            == n.name!.toLowerCase().trim().replace(/[- ]/g, '')) ?? null;
                        if (nodeOfChoice == null) { // "there is no phlebotomy in chestnut hill...!"
                            return parseRest(command, parsedCommandSoFar, n.name!.toLowerCase(), {
                                action: 'noOp',
                                parameter: '',
                            });
                        } else {
                            return parseRest(command, parsedCommandSoFar, n.name!.toLowerCase(), {
                                action: 'setDestinationNode',
                                parameter: nodeOfChoice.node_id,
                            });
                        }
                    }
                }

                // not deferring to command. check selectedbuilding instead
                const nodeInSelectedBuilding: Node | null =
                    nodes.find((x) =>
                        selectedBuilding == buildingFromAbbr(x.building).buildingAbbr
                        && x.name!.toLowerCase().trim().replace(/[- ]/g, '')
                        == n.name!.toLowerCase().trim().replace(/[- ]/g, '')) ?? null

                if (nodeInSelectedBuilding) {
                    return parseRest(command, parsedCommandSoFar, nodeInSelectedBuilding.name!.toLowerCase(), {
                        action: 'setDestinationNode',
                        parameter: nodeInSelectedBuilding.node_id,
                    });
                }

                return parseRest(command, parsedCommandSoFar, n.name!.toLowerCase(), {
                    action: 'noOp',
                    parameter: '',
                });
            }
        }
        for (const m of ['google map', 'hospital map', 'floor plan', 'floor map']) {
            if (commandContains(command, m)) {
                return parseRest(command, parsedCommandSoFar, m, {
                    action: 'setTabState',
                    parameter: m == 'google map',
                });
            }
        }
        for (const o of travelModeOptions) {
            if (commandContains(command, o.label.toLowerCase())) {
                return parseRest(command, parsedCommandSoFar, o.label.toLowerCase(), {
                    action: 'setTravelMode',
                    parameter: o.value,
                });
            }
        }
        for (const f of ['first floor', '1st floor', 'floor 1', 'floor one']) {
            if (commandContains(command, f)) {
                return parseRest(command, parsedCommandSoFar, f, {
                    action: 'setCanvasFloor',
                    parameter: 'DOWN',
                });
            }
        }
        for (const f of ['floor']) {
            // command contains 'floor' but not 'one'
            if (commandContains(command, f)) {
                return parseRest(command, parsedCommandSoFar, f, {
                    action: 'setCanvasFloor',
                    parameter: 'UP',
                });
            }
        }
        for (const b of buildings) {
            if (commandContains(command, b.buildingLong.toLowerCase().split(' ')[0])) {
                return parseRest(
                    command,
                    parsedCommandSoFar,
                    b.buildingLong.toLowerCase().split(' ')[0],
                    { action: 'setDestinationBuilding', parameter: b.buildingAbbr }
                );
            } else if (commandContains(command, b.buildingAbbr.toLowerCase())) {
                return parseRest(command, parsedCommandSoFar, b.buildingAbbr.toLowerCase(), {
                    action: 'setDestinationBuilding',
                    parameter: b.buildingAbbr,
                });
            }
        }
        for (const p of ['play', 'directions', 'cancel', 'stop', 'shut up', 'stfu', 'shut the fuck up']) {
            if (commandContains(command, p)) {
                return parseRest(command, parsedCommandSoFar, p, {
                    action: 'toggleDirections',
                    parameter: '',
                });
            }
        }
        if (addressRegex.test(command)) {
            const match = command.match(addressRegex);
            if (match) {
                return parseCommandRecursive(
                    command.replace(addressRegex, ' '),
                    [...parsedCommandSoFar,
                        {action: 'setSource', parameter: match[0]}]
                )
            }
        }
        return parsedCommandSoFar;
    }

    const wholeCommand = badCommand.toLowerCase().trim()
    const command = ' ' + wholeCommand + ' ';
    return parseCommandRecursive(command, []).filter((x) => x.action != 'noOp');
}

export function handleCommands(
    commands: ParsedCommand[],
    nodes: Node[],
    selectLocation: (n: Node) => void,
    setTabState: (b: boolean) => void,
    travelModeOptions: SelectOption<TravelMode>[],
    setTravelMode: (s: SelectOption<TravelMode>) => void,
    directoryOpen: boolean[],
    setDirectoryOpen: (b: boolean[]) => void,
    destinationNodeID: number,
    setCanvasFloor: (b: BuildingFloorAbbr) => void,
    setCanvasDestinationNodeID: (n: number) => void,
    elevator20PP1NodeID: number,
    setReloadFloorButton: (b: boolean) => void,
    reloadFloorButton: boolean,
    setSelectedBuilding: (s: SelectOption<BuildingAbbr>) => void,
    setFloor: (b: BuildingFloorAbbr) => void,
    setDestinationNodeID: (n: number) => void,
    setDisplayedPath: (s: Step[]) => void,
    setSelectedDepartment: (n: Node | null) => void,
    setHospitalLocation: (g: google.maps.LatLngLiteral) => void,
    tabState: boolean,
    setUserAddress: (s: string) => void,
    handleAddressSubmit: (s: string) => void
) {
    let alreadyToggledDirections = false;
    for (const c of commands) {
        console.log(c);
        switch (c.action) {
            case 'setDestinationNode':
                const selectedNode = nodes.find((n) => n.node_id == c.parameter)!;
                console.log(selectedNode);
                window.setTimeout(function () {
                    selectLocation(selectedNode);
                    setDirectoryOpen([
                        ...directoryOpen.map((x, i) =>
                            i == buildings.findIndex((x) => x.buildingAbbr == selectedNode.building)
                                ? true
                                : directoryOpen[i]
                        ),
                    ]);
                    window.setTimeout(function() {
                        document
                            .getElementsByClassName('selected-directory-entry')[0]
                            .scrollIntoView({behavior: 'smooth', block: 'center'});
                    }, 20);
                }, 20);
                break;
            case 'setTabState':
                setTabState(c.parameter == true);
                break;
            case 'setTravelMode':
                setTravelMode(travelModeOptions.find((x) => x.value == c.parameter)!);
                break;
            case 'setCanvasFloor':
                if (destinationNodeID == -1) break;
                const destinationNode = nodes.find((x) => x.node_id == destinationNodeID)!;
                if (destinationNode.floor == '1') break;
                if (destinationNode.building != 'PP') break;
                console.log(destinationNode);
                if (c.parameter == 'UP') {
                    setCanvasFloor(floorSeparatedToWhole(destinationNode.floor, 'PP').abbr);
                    setCanvasDestinationNodeID(destinationNodeID);
                } else {
                    setCanvasFloor('PP-1');
                    setCanvasDestinationNodeID(elevator20PP1NodeID);
                }
                setReloadFloorButton(!reloadFloorButton);
                break;
            case 'setDestinationBuilding':
                if (!tabState) break;
                const newBuilding = buildingFromAbbr(c.parameter.toString())!;
                const option: SelectOption<BuildingAbbr> = {
                    label: newBuilding.buildingLong,
                    value: newBuilding.buildingAbbr,
                };
                setSelectedBuilding(option);
                setHospitalLocation(newBuilding.latLng);
                setFloor(newBuilding.firstFloor);
                setCanvasFloor(newBuilding.firstFloor);
                setDestinationNodeID(-1);
                setCanvasDestinationNodeID(-1);
                setSelectedDepartment(null);
                setDisplayedPath([]);
                break;
            case 'toggleDirections':
                if (alreadyToggledDirections) break;
                alreadyToggledDirections = true;
                const buttonAsElement =
                    document.getElementsByClassName('directions-play-button')[0];
                if (buttonAsElement instanceof HTMLElement) {
                    buttonAsElement.click();
                }
                break;
            case 'setSource':
                setUserAddress(c.parameter.toString());
                handleAddressSubmit(c.parameter.toString());
                break;
            default:
                break;
        }
    }
}
