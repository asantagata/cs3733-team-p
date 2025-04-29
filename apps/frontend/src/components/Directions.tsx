import { FC, useState } from 'react';
import H from './H.tsx';
import Button from './Button.tsx';
import { Volume2, Square } from 'lucide-react';
import HelpButton from './HelpButton.tsx';

interface Props {
    steps: string[];
}

export const playAllButton = (steps: string[]) => {
    const allSteps = steps.join(' ');
    const [playingAll, setPlayingAll] = useState(false);
    return playingAll ? (
        <Button
            variant="regular"
            icon={<Square />}
            onClick={() => {
                setPlayingAll(false);
                speechSynthesis.cancel();
            }}
            className='directions-play-button hover:cursor-pointer'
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
            className='directions-play-button hover:cursor-pointer'
            title="Listen to All Directions"
        />
    );
};

const Directions: FC<Props> = ({ steps }) => {
    const getDirections = () => {
        return steps.map((step: string, index: number) => {
            return (
                <div key={index} className="flex gap-2 items-center">
                    <Button
                        variant="regular"
                        icon={<Volume2 />}
                        onClick={() => {
                            const fullText = step;
                            const utterance = new SpeechSynthesisUtterance(fullText);
                            utterance.lang = navigator.language || 'en-US';
                            speechSynthesis.speak(utterance);
                        }}
                        className="hover:cursor-pointer"
                        title="Listen to this Direction"
                    />
                    <span>{step}</span>
                </div>
            );
        });
    };

    return (
        steps.length > 0 && (
            <div className="max-h-[calc(100vh-257px)] absolute right-0 bottom-0 m-4 w-80 overflow-y-auto flex flex-col p-4 gap-2 bg-white shadow-sm rounded-2xl">
                <div className="flex gap-2 justify-center items-center">
                    {playAllButton(steps)}
                    <H variant={5} className="text-center" text="Directions" />
                    <HelpButton
                        popupHeader="Audio Directions"
                        buttonVariant="flat"
                        rounded={true}
                    >
                        <>
                            <p>Press the audio button at the top of the Directions section to play all audio directions sequentially.</p><br/>
                            <p>Each individual audio direction may be played using the audio button next to that direction.</p>
                        </>
                    </HelpButton>
                </div>
                {getDirections()}
            </div>
        )
    );
};

export default Directions;
