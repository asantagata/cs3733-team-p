import { Node } from 'common/src/nodes.ts';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';
import { ZoomState } from './components/Canvas.tsx';
import { BuildingFloorAbbr } from './buildings.ts';

export const nodeTypes = [
    { value: 'HALL', label: 'Hallway', unique: false, color: '#2b7fff' },
    { value: 'DEST', label: 'Destination', unique: false, color: '#05df72' },
    { value: 'ELEV', label: 'Elevator', unique: true, color: '#90a1b9' },
    { value: 'PKLT', label: 'Parking Lot', unique: false, color: '#f3dd5b' },
    { value: 'INIT', label: 'Dropoff Point', unique: true, color: '#00d5be' },
    { value: 'EXIT', label: 'Entrance', unique: false, color: '#ff6467' },
];

export const drawingSettings = {
    nodeColor: '#2b7fff',
    edgeColor: '#72a4ed',
    destinationColor: '#2b7fff',
    animatedNodeColor: '#ffffff',
    nodeRadius: 2,
    edgeWidth: 3,
    gradOffset: 0.0,
};

let animationFrame: number | null = null;
function drawPath(myRoute: Node[], ctx: CanvasRenderingContext2D, zoomState: ZoomState) {
    drawingSettings.gradOffset += 0.01;

    if (drawingSettings.gradOffset > 0.9) {
        drawingSettings.gradOffset = 0.0;
    }

    function drawNode(n: { xCoord: number; yCoord: number }, big: boolean) {
        if (big) {
            ctx.strokeStyle = drawingSettings.nodeColor;
            ctx.fillStyle = drawingSettings.nodeColor;
        }
        ctx.beginPath();
        ctx.arc(
            n.xCoord * zoomState.imageScaling,
            n.yCoord * zoomState.imageScaling,
            big ? drawingSettings.nodeRadius * zoomState.nodeScaling
                : drawingSettings.edgeWidth * zoomState.nodeScaling / 8,
            0,
            2 * Math.PI
        );
        ctx.fill();
        ctx.stroke();
        if (big) {
            ctx.strokeStyle = drawingSettings.edgeColor;
            ctx.fillStyle = drawingSettings.edgeColor;
        }
    }

    if (myRoute.length > 0) {
        ctx.lineWidth = drawingSettings.edgeWidth * zoomState.nodeScaling;
        ctx.strokeStyle = drawingSettings.edgeColor;
        ctx.beginPath();
        ctx.moveTo(
            myRoute[0].xCoord * zoomState.imageScaling,
            myRoute[0].yCoord * zoomState.imageScaling
        );
        for (let i = 1; i < myRoute.length; i++) {
            // draw edges
            const x1 = myRoute[i - 1].xCoord * zoomState.imageScaling;
            const y1 = myRoute[i - 1].yCoord * zoomState.imageScaling;
            const x2 = myRoute[i].xCoord * zoomState.imageScaling;
            const y2 = myRoute[i].yCoord * zoomState.imageScaling;

            const grad = ctx.createLinearGradient(x1, y1, x2, y2);
            grad.addColorStop(drawingSettings.gradOffset, drawingSettings.edgeColor);
            grad.addColorStop(drawingSettings.gradOffset + 0.05, drawingSettings.animatedNodeColor);
            grad.addColorStop(drawingSettings.gradOffset + 0.1, drawingSettings.edgeColor);

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.lineWidth = drawingSettings.edgeWidth * zoomState.nodeScaling;
            ctx.strokeStyle = grad;
            ctx.stroke();
            ctx.moveTo(x2, y2);
        }
        ctx.strokeStyle = drawingSettings.edgeColor;
        ctx.fillStyle = drawingSettings.edgeColor;

        for (let i = 0; i < myRoute.length; i++) {
            // draw nodes
            drawNode(myRoute[i], (i == 0 || i == myRoute.length - 1));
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
        );
        ctx.stroke();
    }
}

export function drawPathOnCanvas(
    canvas: HTMLCanvasElement,
    displayedRoute: Node[],
    floorPlan: string,
    zoomState: ZoomState
) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const image = new Image();
        image.src = floorPlan;
        image.onload = () => {
            const animate = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(
                    image,
                    0,
                    0,
                    640 * zoomState.imageScaling,
                    640 * zoomState.imageScaling
                );
                animationFrame = requestAnimationFrame(animate);
                return drawPath(displayedRoute, ctx, zoomState);
            };

            if (animationFrame !== null) {
                cancelAnimationFrame(animationFrame); // Avoid double animation
            }

            animationFrame = requestAnimationFrame(animate);
        };
    }
    return [];
}

export function drawFloorPlanOnly(
    canvas: HTMLCanvasElement,
    floorPlan: string,
    zoomState: ZoomState
) {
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

export const setPath = async (
    floor: BuildingFloorAbbr,
    destinationNodeID: number,
    setDisplayedRoute: (n: Node[]) => void
) => {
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
