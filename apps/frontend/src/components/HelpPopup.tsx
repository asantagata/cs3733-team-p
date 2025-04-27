import { FC, useEffect, useState } from 'react';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import Dialog from './Dialog.tsx';
import { X } from 'lucide-react';

interface HelpPopupProps {
    headerText: string;
    bodyText: string;
    visible: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
}

const HelpPopup: FC<HelpPopupProps> = ({
        headerText,
        bodyText,
        visible: [showingPopup, setShowingPopup],
    }) => {

    return (
        <Dialog isOpen={showingPopup} setIsOpen={setShowingPopup}>
            <Card className="w-100 max-h-[calc(100vh-64px)] overflow-y-auto">
                <div className="flex flex-col items-end p-2 pb-0">
                    <Button
                        type="button"
                        icon={<X/>}
                        variant="regular"
                        onClick={() => {
                            setShowingPopup(false);
                        }}
                        className="w-10 sticky"
                    />
                </div>
                <div>
                    <div className="text-center pb-4">
                        <H variant={4} text={headerText} />
                    </div>
                    <hr/>
                    <p className="font-sans whitespace-pre-line text-lg pt-7 pl-12 pr-12 pb-8">{bodyText}</p>
                </div>
            </Card>
        </Dialog>
    )
}

export default HelpPopup;
