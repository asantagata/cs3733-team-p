import { FC } from 'react';
import H from './H.tsx';
import Button from './Button.tsx';
import { Volume2 } from 'lucide-react';

interface Props {
    steps: string[];
}

const FloorPlanDirections: FC<Props> = ({ steps }) => {
    const getDirections = () => {
        return steps.map((step: string, index: number) => {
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
        <div className="max-h-[calc(100vh-257px)] absolute right-0 bottom-0 m-4 w-80 overflow-y-auto flex flex-col p-4 gap-2 bg-white shadow-sm rounded-2xl">
            <H variant={5} className="text-center" text="Directions" />
            {getDirections()}
        </div>
    );
};

export default FloorPlanDirections;
