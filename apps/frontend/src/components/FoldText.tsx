import React, { FC, useState } from 'react';
import Button from './Button.tsx';

interface Props {
    text: string[];
    buttonTextClosed: string;
    buttonTextOpen: string;
}

const FoldText: FC<Props> = ({ text, buttonTextClosed, buttonTextOpen }) => {
    const [expanded, setExpanded] = useState(false);

    const toggleExpansion = () => {
        setExpanded(!expanded);
    }

    const displayText = (
        <>
            {text.map((str: string, index: number) => (
                <div key={index}>{str}</div>
            ))}
        </>
    );

    return (
        !expanded ? (
            <div className="absolute right-0 top-10 m-4 bg-white shadow-sm rounded-2xl">
                <div className="text-center">
                    <Button
                        variant='suggested'
                        rounded={false}
                        text={expanded ? buttonTextOpen : buttonTextClosed}
                        onClick={toggleExpansion}
                    />
                </div>
            </div>
            ) : (
                <>
                    <div className="absolute right-0 top-10 m-4 p-2 bg-white shadow-sm rounded-2xl">
                        <div className="text-center">
                            <Button
                                variant='suggested'
                                text={expanded ? buttonTextOpen : buttonTextClosed}
                                onClick={toggleExpansion}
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
