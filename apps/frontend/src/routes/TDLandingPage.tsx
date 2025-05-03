import { FC } from 'react';
import Button from "../components/Button.tsx";


const TDLandingPage: FC = () => {
    return (
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
            <b className="text-5xl">Oh No! Viruses have arrived at the hospital! <br/>Place Doctors to stop the virus attack before they breach containment!</b><br/>
            <p className="text-xl">Place Doctors by clicking on a grid space. Try to last as long as you can!</p>
            <Button className="mt-5" variant="destructive" text="Click here to start!" onClick={startGame}/>
        </div>
    )
}
