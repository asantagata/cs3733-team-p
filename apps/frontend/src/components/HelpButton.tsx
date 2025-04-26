import { FC, useEffect, useState } from 'react';
import Button from './Button.tsx';
import HelpPopup from './HelpPopup.tsx';
import { Info } from 'lucide-react';

interface HelpButtonProps {
    popupHeader: string;
    popupBody: string;
    buttonVariant: 'suggested' | 'regular' | 'flat' | 'destructive';
}

const HelpButton: FC<HelpButtonProps> = ({
        popupHeader,
        popupBody,
        buttonVariant,
    }) => {
    const [showingPopup, setShowingPopup] = useState(false);

    return (
        <>
            <Button
                type="button"
                variant={buttonVariant}
                icon={<Info />}
                rounded={true}
                onClick={() => {
                    setShowingPopup(true);
                }}
            />
            <HelpPopup
                headerText={popupHeader}
                bodyText={popupBody}
                visible={[showingPopup, setShowingPopup]}
            />
        </>
    );
}

export default HelpButton;
