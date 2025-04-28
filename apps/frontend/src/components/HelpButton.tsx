import { FC, useId, useState, ReactNode } from 'react';
import Button from './Button.tsx';
import HelpPopup from './HelpPopup.tsx';
import { CircleHelp } from 'lucide-react';

interface HelpButtonProps {
    popupHeader: string;
    children: JSX.Element
    buttonVariant: 'suggested' | 'regular' | 'flat' | 'destructive';
    rounded?: boolean;
    className?: string;
}

const HelpButton: FC<HelpButtonProps> = ({
        popupHeader,
        children,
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
                visible={[showingPopup, setShowingPopup]}
                id={id}
            >
                {children}
            </HelpPopup>

        </>
    );
}

export default HelpButton;
