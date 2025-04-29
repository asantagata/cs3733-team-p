import {Node} from "common/src/nodes.ts";


export const setDirections = (path: Node[], setDisplayedPath: (s: string[]) => void) => {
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

    for (let i = 1; i < newPath.length - 1; i++) {

        distanceHelper.push({direction:"",
                distance:Math.floor(Math.sqrt(
            Math.pow(newPath[i].xCoord - newPath[i+1].xCoord, 2) +
                    Math.pow(newPath[i].yCoord - newPath[i+1].yCoord, 2))),
            name:newPath[i].name!})

    }
    for (let i = 0; i < newPath.length - 2; i++) {
        directions.push(`${distanceHelper[i].direction == 'L'?'Turn left and proceed '
            :distanceHelper[i].direction=='R'?'Turn right and proceed '
                :'Proceed '}${distanceHelper[i].distance} feet${distanceHelper[i].name.length > 0? ` to ${distanceHelper[i].name}` : ''}.`);
    }
    directions.push('Arrive at ' + newPath[newPath.length - 1].name + '.');

    setDisplayedPath(directions);
};
