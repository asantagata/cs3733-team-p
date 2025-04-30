import {Node} from "common/src/nodes.ts";
import {buildingFromAbbr} from "./buildings.ts";
import { RouteStep } from './google-maps';

export type IconType = 'source' | 'straight' | 'left' | 'right' | 'destination' | 'elevator';

export interface Step {
    icon: IconType;
    text: string;
}

export function standardizeGoogleDirections(route: RouteStep[], destinationName: string): Step[] {
    return [...route.map((x, i) => {
        const maneuver = x.navigationInstruction ? x.navigationInstruction.maneuver : '';
        const mapInstruction = x.navigationInstruction ? x.navigationInstruction.instructions : '';
        const distance = x.localizedValues.distance.text;

        const icon: IconType = /right/i.test(maneuver) ? 'right'
            : /left/i.test(maneuver) ? 'left' : 'straight';
        const instruction = mapInstruction == ''
            ? `Continue for ${distance}.`
            : i == 0
            ? `${mapInstruction}.`
            : `In ${distance}, ${mapInstruction.charAt(0).toLowerCase()}${mapInstruction.substring(1)}.`

        return {icon: icon, text: instruction}
    }), {icon: 'destination', text: `Arrive at ${destinationName}.`}]
}

export const setDirections = (path: Node[], setDisplayedPath: (s: Step[]) => void, totalFinalNode: Node) => {
    function edgeDirection(n1: Node, n2: Node) {
        const xDiff = n1.xCoord - n2.xCoord;
        const yDiff = n1.yCoord - n2.yCoord;
        const angle = Math.atan2(yDiff, xDiff) / (Math.PI / 4) - 0.5 + 5;
        return angle;
    }

    function turnDirection(n1: Node, n2: Node, n3: Node) {
        const turns = ['', 'R', 'R', 'R', '', 'L', 'L', 'L'];
        const [angle1, angle2] = [Math.floor(edgeDirection(n1,n2)), Math.floor(edgeDirection(n2,n3))];
        const index = (8 + angle2 - angle1) % 8;
        //console.log(n1.node_id, n2.node_id, n3.node_id, index);
        return turns[index];
    }

    if (path.length == 0) {
        return;
    }
    const newPath: Node[] = path;
    const directions: Step[] = [];
    const floorNumber = path[0].floor;
    if (newPath[0].floor == '1') {
        directions.push({icon: "source", text: "Arrive at the parking lot."});
    } else {
        directions.push({icon: "elevator", text: 'Get off at floor ' + floorNumber + '.'});
    }


    const distanceHelper: {direction:string, distance:number, name:string }[] = [];
    let multiplier = 0;
    if(true) { //implement logic to detect if FEET is selected
        multiplier = buildingFromAbbr(newPath[0].building).feetPerPx;
    }
    else { //if FEET is not selected, default to METERS
        multiplier = buildingFromAbbr(newPath[0].building).metersPerPx;
    }

    //const feetPerPx = buildingFromAbbr(newPath[0].building).feetPerPx;
    //const metersPerPx:number = buildingFromAbbr(newPath[0].building).metersPerPx;

    for (let i = 1; i < newPath.length; i++) {

        distanceHelper.push({
            direction: (i == 1 ? '' : turnDirection(newPath[i-2], newPath[i-1], newPath[i])),
            distance: Math.floor(Math.sqrt(
                Math.pow(newPath[i-1].xCoord - newPath[i].xCoord, 2) +
                Math.pow(newPath[i-1].yCoord - newPath[i].yCoord, 2)) * multiplier),
            name: newPath[i].name!})

    }

    for (let i = 0; i < newPath.length - 1; i++) {
        directions.push({icon: distanceHelper[i].direction == 'L' ? 'left'
                : distanceHelper[i].direction == 'R' ? 'right'
                : 'straight',
            text: `${distanceHelper[i].direction == 'L'
                ? 'Turn left and proceed'
                : distanceHelper[i].direction == 'R'
                ? 'Turn right and proceed'
                :'Proceed'} ${distanceHelper[i].distance} feet${distanceHelper[i].name.length > 0? ` to ${distanceHelper[i].name}` : ''}.`});
    }


    // say to go to top floor if elevator
    if (newPath[newPath.length - 1].type == 'ELEV') {
        directions.push({icon: 'elevator', text: `Arrive at ${newPath[newPath.length - 1].name} to floor ${totalFinalNode.floor}.`})
    } else {
        directions.push({icon: 'destination', text: 'Arrive at ' + newPath[newPath.length - 1].name + '.'});
    }

    setDisplayedPath(directions);
};
