import {Node} from "common/src/nodes.ts";
import {API_ROUTES} from "common/src/constants.ts";
import axios from 'axios';
import {ZoomState} from './components/Canvas.tsx';

import { BuildingFloorAbbr } from './routes/Map.tsx';

export const nodeTypes = [
    {value: 'HALL', label: 'Hallway', unique: false, color: '#2b7fff', tailwindColor: 'accent-400'},
    {value: 'DEST', label: 'Destination', unique: false, color: '#05df72', tailwindColor: 'green-400'},
    {value: 'ELEV', label: 'Elevator', unique: true, color: '#90a1b9', tailwindColor: 'slate-400'},
    {value: 'PKLT', label: 'Parking Lot', unique: false, color: '#2b7fff', tailwindColor: 'accent-400'},
    {value: 'INIT', label: 'Dropoff Point', unique: true, color: '#00d5be', tailwindColor: 'cyan-400'},
    {value: 'EXIT', label: 'Entrance', unique: false, color: '#ff6467', tailwindColor: 'red-400'},
]

export const drawingSettings = {
    nodeColor: '#2b7fff',
    edgeColor: '#72a4ed',
    destinationColor: '#2b7fff',
    nodeRadius: 2,
    edgeWidth: 3
}

function drawPath(myRoute: Node[], ctx: CanvasRenderingContext2D, zoomState: ZoomState) {

    function drawNode(n: {xCoord: number, yCoord: number}) {
        ctx.beginPath();
        ctx.arc(
            n.xCoord * zoomState.imageScaling,
            n.yCoord * zoomState.imageScaling,
            drawingSettings.nodeRadius * zoomState.nodeScaling,
            0,
            2 * Math.PI
        );
        ctx.fill();
        ctx.stroke();
    }

    if (myRoute.length > 0) {
        ctx.lineWidth = drawingSettings.edgeWidth * zoomState.nodeScaling;
        ctx.strokeStyle = drawingSettings.edgeColor;
        ctx.beginPath();
        ctx.moveTo(myRoute[0].xCoord * zoomState.imageScaling, myRoute[0].yCoord * zoomState.imageScaling);
        for (let i = 1; i < myRoute.length; i++) {
            // draw edges
            ctx.lineTo(myRoute[i].xCoord * zoomState.imageScaling, myRoute[i].yCoord * zoomState.imageScaling);
            ctx.stroke();
            ctx.moveTo(myRoute[i].xCoord * zoomState.imageScaling, myRoute[i].yCoord * zoomState.imageScaling);
        }
        ctx.strokeStyle = drawingSettings.nodeColor;
        ctx.fillStyle = drawingSettings.nodeColor;

        for (let i = 0; i < myRoute.length; i++) {
            // draw nodes
            drawNode(myRoute[i])
        }
        ctx.strokeStyle = drawingSettings.destinationColor;
        const lastNode = myRoute[myRoute.length - 1];
        ctx.beginPath();
        ctx.arc(
            lastNode.xCoord * zoomState.imageScaling,
            lastNode.yCoord * zoomState.imageScaling,
            (drawingSettings.nodeRadius + drawingSettings.edgeWidth + 2) * zoomState.nodeScaling,
            0,
            2 * Math.PI
        )
        ctx.stroke();
    }
}

export function drawPathOnCanvas(canvas: HTMLCanvasElement, displayedRoute: Node[], floorPlan: string, zoomState: ZoomState) {

    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const image = new Image();
        image.src = floorPlan;
        image.onload = () => {
            ctx.drawImage(image, 0, 0, 640 * zoomState.imageScaling, 640 * zoomState.imageScaling);
            return drawPath(displayedRoute, ctx, zoomState);
        };
    }
    return []
}

export function drawFloorPlanOnly(canvas: HTMLCanvasElement, floorPlan: string, zoomState: ZoomState) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const image = new Image();
        image.src = floorPlan;
        image.onload = () => {
            ctx.drawImage(image, 0, 0, 640 * zoomState.imageScaling, 640 * zoomState.imageScaling);
        };
    }
}

export const setPath = async (floor: BuildingFloorAbbr,
                              destinationNodeID: number,
                              setDisplayedRoute: ((n: Node[]) => void)) => {

    const algoType = await axios.get(`${API_ROUTES.ALGORITHM}`).then((r) => r.data);
    console.log(algoType[0].name);

    await axios
        .get(
            `${API_ROUTES.NODEHANDLER}/${algoType[0].name}/-1/-1/${destinationNodeID}`, // CHANGE
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        )
        .then((response) => {
            console.log(response.data);
            setDisplayedRoute(response.data);
        });
};
