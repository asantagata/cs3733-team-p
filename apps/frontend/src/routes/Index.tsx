import { FC } from 'react';
import Splash from "../images/fxb-brighamhealth-700x400.jpg";

const Index: FC = () => (
    <div id="root" className="container">
        <div className="row">
            <div className="col text-center">
                <h1>Welcome!</h1>
                <p>Use the buttons above to navigate the site.
                    The map icon brings you to the hospital map.
                    The speech bubble brings you to the service request form.
                    The profile icon allows you to log in.</p>

            </div>
        </div>
        <div className="row">
            <img src = {Splash} alt="hopital"/>
        </div>
    </div>
);

export default Index;
