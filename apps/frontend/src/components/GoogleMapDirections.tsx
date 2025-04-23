import { FC } from 'react';
import H from './H.tsx';
import Button from './Button.tsx';
import { Volume2 } from 'lucide-react';
import {playAllButton} from "./FloorPlanDirections.tsx";

interface Props {
    steps: google.maps.DirectionsStep[];
    destinationName: string;
}

const GoogleMapDirections: FC<Props> = ({ steps, destinationName }) => {
    const allSteps = [...steps.map((x: any) => x.navigationInstruction.instructions + ". "), `Arrive at ${destinationName}.`];

    const getDirections = () => {
        return allSteps.map((step: string, index: number) => {
            return (
                <div key={index} className="flex gap-2 items-center">
                    <Button
                        variant="regular"
                        icon={<Volume2 />}
                        onClick={() => {
                            console.log(step);
                            const fullText = step;
                            const utterance = new SpeechSynthesisUtterance(fullText);
                            utterance.lang = navigator.language || 'en-US';
                            speechSynthesis.speak(utterance);
                        }}
                    />
                    <span>{step}</span>
                </div>
            );
        });
    };

    return (
        <div className="absolute right-0 bottom-0 m-4 w-80 max-h-100 overflow-y-auto flex flex-col p-4 gap-2 bg-white shadow-sm rounded-2xl">
            <div className='flex gap-2 justify-center items-center'>
                {playAllButton(allSteps)}
                <H variant={5} className="text-center" text="Directions" />
            </div>
            {getDirections()}
        </div>
    );
};

export default GoogleMapDirections;
