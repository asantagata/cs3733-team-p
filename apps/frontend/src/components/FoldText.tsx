import React, { FC, useState } from 'react';
import Button from './Button.tsx';

interface Props {
    text: string[];
    buttonTextClosed: string;
    buttonTextOpen: string;
    className: string;
    defaultStatus: 'OPEN' | 'CLOSED';
}

const FoldText: FC<Props> = ({ text, buttonTextClosed, buttonTextOpen, className, defaultStatus }) => {
    const def = (defaultStatus === 'OPEN')
    const [expanded, setExpanded] = useState(def);

    const toggleExpansion = () => {
        setExpanded(!expanded);
    }
    const handlePlayAudio = () => {
        const fullText = text.join('. ');
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.lang = navigator.language || 'en-US';
        speechSynthesis.speak(utterance);
    };

    const displayText = (
        <>
            {text.map((str: string, index: number) => (
                <div key={index}>{str}</div>
            ))}
        </>
    );

    return (
        !expanded ? (
            <div className={`font-sans bg-white shadow-sm rounded-2xl ${className}`}>
                <Button
                    variant='suggested'
                    text={buttonTextClosed}
                    onClick={toggleExpansion}
                />
            </div>
            ) : (
                <>
                    <div className={`font-sans p-2 bg-white shadow-sm rounded-2xl ${className}`}>
                        <div className="text-center">
                            <Button
                                variant='suggested'
                                text={buttonTextOpen}
                                onClick={toggleExpansion}
                            />
                            <Button
                                variant='regular'
                                text="🔊 Play Audio"
                                onClick={handlePlayAudio}
                            />
                        </div>
                        <br/>
                        <div className="flex flex-col gap-1">
                            {expanded && displayText}
                        </div>
                    </div>
                </>
            )
    )
}

export default FoldText;
