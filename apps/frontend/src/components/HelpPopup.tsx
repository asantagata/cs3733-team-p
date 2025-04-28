import { FC, Dispatch, SetStateAction } from 'react';
import Button from './Button.tsx';
import Card from './Card.tsx';
import H from './H.tsx';
import { Dialog as HeadlessDialog, DialogPanel, DialogBackdrop } from '@headlessui/react';
import { X } from 'lucide-react';

interface HelpPopupProps {
    headerText: string;
    children: JSX.Element;
    visible: [boolean, Dispatch<SetStateAction<boolean>>];
    id: string;
}

const HelpPopup: FC<HelpPopupProps> = ({
        headerText,
        children,
        visible: [showingPopup, setShowingPopup],
        id,
    }) => {

    const button = document.getElementById("HelpButton" + id);
    const width = window.innerWidth;
    const height = window.innerHeight;
    let buttonOnLeft = false;
    let buttonOnTop = false;
    let bottomButton, leftButton, topButton, rightButton;
    if (button !== null) {
        bottomButton = button.getBoundingClientRect().bottom;
        leftButton = button.getBoundingClientRect().left;
        topButton = button.getBoundingClientRect().top;
        rightButton = button.getBoundingClientRect().right;
        buttonOnLeft = (rightButton < width/2);
        buttonOnTop = (bottomButton < height/2);
    }

    return (
        <HeadlessDialog open={showingPopup} onClose={setShowingPopup}>
            <DialogBackdrop
                transition
                className="fixed left-0 top-0 z-20 w-full h-full bg-black/20 duration-300 ease-out data-[closed]:opacity-0"
            >
                <DialogPanel
                    transition
                    className="absolute duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
                    style={
                        buttonOnLeft && buttonOnTop ? {
                            top: bottomButton! - 5,
                            left: rightButton! - 5
                        } : !buttonOnLeft && buttonOnTop ? {
                            top: bottomButton! - 5,
                            right: width - leftButton! - 5
                        } : buttonOnLeft && !buttonOnTop ? {
                            bottom: height - topButton! - 5,
                            left: rightButton! - 5
                        } : !buttonOnLeft && !buttonOnTop ?{
                            bottom: height - topButton! - 5,
                            right: width - leftButton! - 5
                        } : {}
                    }
                >
                    <Card className="w-175 max-h-[calc(100vh-64px)] overflow-y-auto">
                        <div className="flex flex-col items-end p-2 pb-0">
                            <Button
                                type="button"
                                icon={<X/>}
                                variant="regular"
                                onClick={() => {
                                    setShowingPopup(false);
                                }}
                                className="w-7 h-7 sticky hover:cursor-pointer"
                            />
                        </div>
                        <div>
                            <div className="text-center pb-4">
                                <H variant={4} text={headerText} />
                            </div>
                            <hr/>
                            <div className="font-sans text-lg pt-7 pl-12 pr-12 pb-8">
                                {children}
                            </div>
                        </div>
                    </Card>
                </DialogPanel>
            </DialogBackdrop>
        </HeadlessDialog>
    )
}

export default HelpPopup;
