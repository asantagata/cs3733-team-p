import { FC, ReactNode } from 'react';
import { Dialog as HeadlessDialog, DialogPanel, DialogBackdrop } from '@headlessui/react';

interface Props {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    children: ReactNode;
}

const Dialog: FC<Props> = ({ isOpen, setIsOpen, children }) => (
    <HeadlessDialog open={isOpen} onClose={setIsOpen}>
        <DialogBackdrop
            transition
            className="fixed left-0 top-0 z-20 w-full h-full flex items-center justify-center bg-black/20 backdrop-blur-xs duration-300 ease-out data-[closed]:opacity-0"
        >
            <DialogPanel
                transition
                className="duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
            >
                {children}
            </DialogPanel>
        </DialogBackdrop>
    </HeadlessDialog>
);

export default Dialog;
