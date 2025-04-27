import { FC, useEffect, useId, useState } from 'react';
import Button from './Button.tsx';
import HelpPopup from './HelpPopup.tsx';
import { CircleHelp } from 'lucide-react';

interface HelpButtonProps {
    popupHeader: string;
    popupBody: string;
    buttonVariant: 'suggested' | 'regular' | 'flat' | 'destructive';
    rounded?: boolean;
    className?: string;
}

const HelpButton: FC<HelpButtonProps> = ({
        popupHeader,
        popupBody,
        buttonVariant,
        rounded,
        className,
    }) => {
    const [showingPopup, setShowingPopup] = useState(false);
    const id = useId();
    return (
        <>
            <div id={"HelpButton" + id}>
                <Button
                    type="button"
                    variant={buttonVariant}
                    icon={<CircleHelp />}
                    rounded={typeof rounded === 'undefined' ? false : rounded}
                    onClick={() => {
                        setShowingPopup(true);
                    }}
                    className={`w-10 h-10 hover:cursor-pointer ${className}`}
                    title="Click for Help"
                />
            </div>
            <HelpPopup
                headerText={popupHeader}
                bodyText={popupBody}
                visible={[showingPopup, setShowingPopup]}
                id={id}
            />

        </>
    );
}

export default HelpButton;
