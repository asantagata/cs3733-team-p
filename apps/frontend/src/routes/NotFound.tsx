import { FC } from 'react';

const NotFound: FC = () => (
    <>
        <div className="text-center m-10 font-bold text-6xl">
            <h1>
                404 Error: Page Not Found
            </h1>
        </div>
        <hr />
        <div className="text-center m-4 text-lg">
            The page you were looking for was not found. Please use the navigation menu above to return to the home page.
        </div>
    </>
);

export default NotFound;