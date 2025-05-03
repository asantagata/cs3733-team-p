import { FC, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
//import { useAuth } from '../components/AuthContext.tsx';
import Button from '../components/Button.tsx';
import H from '../components/H.tsx';
import Card from '../components/Card.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { CircleUser, ChevronRight, RotateCcw } from 'lucide-react';
import {
    getStoredColor,
    storeColor,
    generatePalette,
    applyPalette,
    storePalette,
    resetToDefaultTheme,
} from '../colorUtils';
import { useAuth0 } from '@auth0/auth0-react';

const User: FC = () => {
    const { user, logout } = useAuth0();
    const handleLogout = () => {
        logout({logoutParams: {returnTo: window.location.origin}});
    };

    const isAdmin = user?.nickname === 'softengd25p' || user?.nickname === 'admind25p';

    const displayTypeOptions: SelectOption<string>[] = [
        { label: 'Breadth-First Search', value: 'breadthfirst' },
        { label: 'Depth-First Search', value: 'depthfirst' },
        { label: "Dijkstra's Algorithm", value: 'dijkstra' },
    ];
    const [displayedTypeOption, setDisplayedTypeOption] = useState<SelectOption<string>>(
        displayTypeOptions[0]
    );

    const updateAlgorithm = async (option: SelectOption<string>) => {
        if (!isAdmin) {
            return;  // Prevent non-admin users from updating the algorithm
        }
        try {
            const res = await axios.put(API_ROUTES.ALGORITHM + '/' + option.value, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            console.log(res.data);
        } catch (error) {
            console.error('Error fetching algorithm:', error);
        }
    };

    const [currentColor, setCurrentColor] = useState(getStoredColor() || '');

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newColor = e.target.value;
        setCurrentColor(newColor);

        const newPalette = generatePalette(newColor);
        applyPalette(newPalette);

        storeColor(newColor);
        storePalette(newPalette);
    };

    const handleResetTheme = () => {
        resetToDefaultTheme();
        const color = getStoredColor();
        if (color) setCurrentColor(color);
    };

    useEffect(() => {
        const color = getStoredColor();
        if (color) setCurrentColor(color);
    }, []);

    return (
        <main className="flex flex-col p-10 gap-5">
            <div className="flex gap-4 items-center mx-auto">
                <CircleUser className="w-20 h-20" />
                <H variant={3} text={`Hi, ${user?.nickname}.`} />
            </div>

            {isAdmin && (
            <div className="flex flex-col gap-2 w-150 mx-auto">
                <H className="ml-4" variant={5} text="Admin" />
                <div className="flex flex-col gap-1">
                    <Link to="/csv">
                        <Card className="flex justify-between p-4 gap-2 hover:bg-gray-100 transition-colors duration-300 rounded-b-md">
                            <span>View and Edit CSV</span>
                            <ChevronRight />
                        </Card>
                    </Link>
                    <Link to="/editor">
                        <Card className="flex justify-between p-4 gap-2 hover:bg-gray-100 transition-colors duration-300 rounded-md">
                            <span>View and Edit Nodes</span>
                            <ChevronRight />
                        </Card>
                    </Link>
                    <Card className="flex justify-between items-center gap-2 rounded-t-md">
                        <span className="p-4">Path Finding Algorithm</span>
                        <Select
                            className="w-60 pr-2"
                            selected={displayedTypeOption}
                            setSelected={(option) => {
                                updateAlgorithm(option);
                                setDisplayedTypeOption(option);
                            }}
                            options={displayTypeOptions}
                        />
                    </Card>
                </div>
            </div>
                )}
            <div className="flex flex-col gap-2 w-150 mx-auto">
                <H className="ml-4" variant={5} text="Theme" />
                <Card className="flex justify-between p-2 gap-2">
                    <input
                        className="w-8 h-8 m-1 rounded-full hover:cursor-pointer"
                        type="color"
                        value={currentColor}
                        onChange={handleColorChange}
                    />
                    <Button
                        className="flex items-center gap-1 hover:cursor-pointer"
                        variant="flat"
                        icon={<RotateCcw />}
                        onClick={handleResetTheme}
                    />
                </Card>
            </div>
            <Button
                className="mx-auto w-30 hover:cursor-pointer"
                variant="suggested"
                rounded
                text="Logout"
                onClick={handleLogout}
            />
        </main>
    );
};

export default User;
