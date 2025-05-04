import { FC, useState, useEffect } from 'react';
import Button from "../components/Button.tsx";
import { Link } from 'react-router-dom';
import {API_ROUTES} from "common/src/constants.ts";
import Table from '../components/Table.tsx';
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
                <b className="text-5xl">Oh No! Viruses have arrived at the hospital! <br/> <br/>Place Doctors to stop the virus attack before they breach containment!</b><br/>
                <p className="text-xl mb-5">Place Doctors by clicking on a grid space. Try to last as long as you can!</p>
                <Link to="/td" className="mt-5">
                    <span className="bg-accent-500 text-white font-sans font-bold p-3 rounded-full">Click here to start!</span>
                </Link>
                {show && leaderboards && Array.isArray(leaderboards) ? (
                        <Card className="m-10 p-10 w-auto">
                            <table className="w-100 mt-4 border-collapse">
                                <thead className="bg-background-500">
                                <tr className="">
                                    <th>Rank</th>
                                    <th>Name</th>
                                    <th>Waves</th>
                                </tr>
                                </thead>
                                <tbody>
                                {leaderboards.map((lb: leaderboard, index: number) => (
                                    <tr key={`${lb.initials}-${lb.wave}`}>
                                        <td>{index + 1}</td>
                                        <td>{lb.initials}</td>
                                        <td>{lb.wave}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </Card>
                ) : (
                <Button className="mt-5" variant="suggested" text="Click here to show the leaderboard" onClick={getLeaderboard}/>
                )}
            </div>
        </>
    )
}


export default TDLandingPage;
