import {Node} from "common/src/nodes.ts";
import {buildingFromAbbr} from "./buildings.ts";


export const setDirections = (path: Node[], setDisplayedPath: (s: string[]) => void, totalFinalNode: Node) => {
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
    const directions: string[] = [];
    const floorNumber = path[0].floor;
    if (newPath[0].floor == '1') {
        directions.push('Arrive at the parking lot.');
        //const entranceNode = newPath.find((n) => n.type == 'EXIT');
        //if (entranceNode) directions.push('Enter through the ' + entranceNode!.name + '.');
    } else {
        directions.push('Get off at floor ' + floorNumber + '.');
    }


    const distanceHelper: {direction:string, distance:number, name:string }[] = [];
    const feetPerPx = buildingFromAbbr(newPath[0].building).feetPerPx;

    for (let i = 1; i < newPath.length; i++) {

        distanceHelper.push({
            direction: (i == 1 ? '' : turnDirection(newPath[i-2], newPath[i-1], newPath[i])),
            distance: Math.floor(Math.sqrt(
                Math.pow(newPath[i-1].xCoord - newPath[i].xCoord, 2) +
                Math.pow(newPath[i-1].yCoord - newPath[i].yCoord, 2)) * feetPerPx),
            name: newPath[i].name!})

    }

    for (let i = 0; i < newPath.length - 1; i++) {
        directions.push(`${distanceHelper[i].direction == 'L'
            ? 'Turn left and proceed'
            : distanceHelper[i].direction == 'R'
            ? 'Turn right and proceed'
            :'Proceed'} ${distanceHelper[i].distance} feet${distanceHelper[i].name.length > 0? ` to ${distanceHelper[i].name}` : ''}.`);
    }
    directions.push('Arrive at ' + newPath[newPath.length - 1].name + '.');

    // say to go to top floor if elevator
    if (newPath[newPath.length - 1].type == 'ELEV') {
        directions.push(`Go to floor ${totalFinalNode.floor}.`)
    }

    setDisplayedPath(directions);
};
