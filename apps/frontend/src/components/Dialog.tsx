import { FC, ReactNode } from 'react';

const Dialog: FC<{ visible: boolean; children: ReactNode }> = ({ visible, children }) =>
    visible ? (
        <div className="bg-black/40 fixed left-0 top-0 z-20 w-full h-full flex items-center justify-center">
            {children}
        </div>
    ) : (
        <></>
    );

export default Dialog;
