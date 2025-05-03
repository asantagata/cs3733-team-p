import { FC, useState } from 'react';
import H from './H.tsx';
import Button from './Button.tsx';
import { Volume2, Square } from 'lucide-react';
import HelpButton from './HelpButton.tsx';
import { Step, IconType } from '../directions.ts';
import {
    CornerUpLeft as TurnLeft,
    CornerUpRight as TurnRight,
    ArrowUp as Straight,
    ChevronUpSquare as Elevator,
    CircleSmall as Source,
    MapPin as Destination,
    Ruler,
} from 'lucide-react';
import Card from './Card.tsx';

interface Props {
    steps: Step[];
    useMeters: boolean;
    setUseMeters: (b: boolean) => void;
}

const icons: Map<IconType, React.JSX.Element> = new Map([
    ['left', <TurnLeft />],
    ['right', <TurnRight />],
    ['straight', <Straight />],
    ['elevator', <Elevator />],
    ['source', <Source />],
    ['destination', <Destination />],
]);

export const playAllButton = (steps: Step[]) => {
    const allSteps = steps.map((x) => x.text).join(' ');
    const [playingAll, setPlayingAll] = useState(false);
    return playingAll ? (
        <Button
            variant="regular"
            icon={<Square />}
            onClick={() => {
                setPlayingAll(false);
                speechSynthesis.cancel();
            }}
            className="directions-play-button hover:cursor-pointer"
            title="Stop Listening"
        />
    ) : (
        <Button
            variant="regular"
            icon={<Volume2 />}
            onClick={() => {
                setPlayingAll(true);
                const fullText = allSteps;
                const utterance = new SpeechSynthesisUtterance(fullText);
                utterance.lang = navigator.language || 'en-US';
                speechSynthesis.speak(utterance);
                utterance.onend = () => {
                    setPlayingAll(false);
                };
            }}
            className="directions-play-button hover:cursor-pointer"
            title="Listen to All Directions"
        />
    );
};

const Directions: FC<Props> = ({ steps, useMeters, setUseMeters }) => {
    const getDirections = () => {
        return steps.map((step: Step, index: number) => {
            return (
                <div key={index} className="flex gap-2 items-center">
                    <div className="p-2">{icons.get(step.icon)}</div>
                    <span>{step.text}</span>
                </div>
            );
        });
    };

    return (
        steps.length > 0 && (
            <Card className="max-h-100 absolute right-0 bottom-0 m-4 w-80 overflow-y-auto flex flex-col p-4 gap-2">
                <div className="flex gap-2 justify-between items-center">
                    <div className="flex items-center gap-2">
                        <HelpButton
                            popupHeader="Audio Directions"
                            buttonVariant="flat"
                            rounded={true}
                        >
                            <>
                                <p>
                                    Press the audio button at the top of the Directions section to
                                    play all audio directions sequentially.
                                </p>
                                <br />
                                <p>
                                    Each individual audio direction may be played using the audio
                                    button next to that direction.
                                </p>
                            </>
                        </HelpButton>
                        <H variant={5} className="text-center" text="Directions" />
                    </div>
                    <div className="flex items-center gap-2">
                        {playAllButton(steps)}
                        <Button
                            icon={<Ruler />}
                            variant="regular"
                            onClick={() => {
                                setUseMeters(!useMeters);
                            }}
                        />
                    </div>
                </div>
                {getDirections()}
            </Card>
        )
    );
};

export default Directions;
