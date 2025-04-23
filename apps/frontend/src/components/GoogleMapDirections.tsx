import { FC } from 'react';
import H from './H.tsx';
import Button from './Button.tsx';
import { Volume2 } from 'lucide-react';

interface Props {
    steps: google.maps.DirectionsStep[];
}

const GoogleMapDirections: FC<Props> = ({ steps }) => {
    const getDirections = () => {
        return steps.map((step: any, index: number) => {
            return (
                <div key={index} className="flex gap-2 items-center">
                    <Button
                        variant="regular"
                        icon={<Volume2 />}
                        onClick={() => {
                            console.log(step.navigationInstruction.instructions);
                            const fullText = step.navigationInstruction.instructions;
                            const utterance = new SpeechSynthesisUtterance(fullText);
                            utterance.lang = navigator.language || 'en-US';
                            speechSynthesis.speak(utterance);
                        }}
                    />
                    <span>{step.navigationInstruction.instructions}</span>
                </div>
            );
        });
    };

    return (
        <div className="absolute right-0 bottom-0 m-4 w-80 h-100 overflow-y-auto flex flex-col p-4 gap-2 bg-white shadow-sm rounded-2xl">
            <H variant={5} className="text-center" text="Directions" />
            {getDirections()}
        </div>
    );
};

export default GoogleMapDirections;
