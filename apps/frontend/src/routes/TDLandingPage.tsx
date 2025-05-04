import { FC, useState, useEffect } from 'react';
import Button from "../components/Button.tsx";
import { Link } from 'react-router-dom';
import {API_ROUTES} from "common/src/constants.ts";
import H from "../components/H.tsx";
import Card from "../components/Card.tsx";

interface leaderboard {
    initials: string;
    wave: number;
}

const TDLandingPage: FC = () => {

    const defaultLeaderboard = {
        initials: "",
        wave: 0,
    }

    const [leaderboards, setLeaderboards] = useState(defaultLeaderboard);
    const [show, setShow] = useState(false);

    const getLeaderboard = async () => {
        try {
            const response = await fetch(API_ROUTES.LEADERBOARD);
            if (!response.ok) throw new Error('Failed to fetch leaderboard');
            const data = await response.json();
            setLeaderboards(data);
        }
        catch (error) {
            console.error('Error fetching leaderboard', error);
        }
        finally {
            setShow(true);
        }
    }

    const formatData = (leaderboards: leaderboard[]) => {
        return leaderboards.map(leaderboard => [
            leaderboard.initials,
            leaderboard.wave.toString()
        ]);
    };

    return (
        <>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
                <b className="text-5xl">Oh No! A virus has arrived at the hospital! <br/> <br/>Help the Doctors slow down the virus attack before they breach containment!</b><br/>
                <p className="text-xl mb-5">Place up to 5 Doctors by clicking on a grid space. Try to last as long as you can!</p>
                <Link to="/td" className="mt-5">
                    <span className="bg-accent-500 text-white font-sans font-bold p-5 text-4xl rounded-full">Start Game</span>
                </Link>
                {show && leaderboards && Array.isArray(leaderboards) ? (
                        <Card className="m-10 p-5 w-auto">
                            <H text="Leaderboard" variant={4} />
                            <table className="w-100 mt-4 border-collapse table table-striped">
                                <thead className="bg-background-700">
                                <tr className="border border-black">
                                    <th className="border border-black">Rank</th>
                                    <th className="border border-black">Name</th>
                                    <th className="border border-black">Waves</th>
                                </tr>
                                </thead>
                                <tbody>
                                {leaderboards.map((lb: leaderboard, index: number) => (
                                    <tr key={`${lb.initials}-${lb.wave}`} className={`${index % 2 === 0 ? 'bg-background-400' : 'bg-background-500'}`}>
                                        <td className="border border-black">{index + 1}</td>
                                        <td className="border border-black">{lb.initials}</td>
                                        <td className="border border-black">{lb.wave}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </Card>
                ) : (
                <Button className="mt-10" variant="suggested" text="Click here to show the leaderboard" onClick={getLeaderboard}/>
                )}
            </div>
        </>
    )
}


export default TDLandingPage;
