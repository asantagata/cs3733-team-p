import React, { FC, useState } from 'react';
import Button from './Button.tsx';

interface Props {
    text: string;
    buttonTextClosed: string;
    buttonTextOpen: string;
}

const FoldText: FC<Props> = ({ text, buttonTextClosed, buttonTextOpen }) => {
    const [expanded, setExpanded] = useState(false);

    const toggleExpansion = () => {
        setExpanded(!expanded);
    }

    const displayText = expanded ? text : ``;

    return (
        <>
            <div className="text-center">
                <Button
                    variant='suggested'
                    rounded={false}
                    text={expanded ? buttonTextOpen : buttonTextClosed}
                    onClick={toggleExpansion}
                    className=''
                />
            </div>
            <br/>
            <div className="whitespace-pre-wrap">
                {expanded && displayText}
            </div>
        </>
    )
}

export default FoldText;
