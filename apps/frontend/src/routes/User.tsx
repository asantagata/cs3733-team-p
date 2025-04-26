import { FC } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext.tsx';
import Button from '../components/Button.tsx';
import H from '../components/H.tsx';
import Card from '../components/Card.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

const User: FC = () => {
    const navigate = useNavigate();

    const { user, logout } = useAuth();
    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const displayTypeOptions: SelectOption<string>[] = [
        { label: 'Breadth-First Search', value: 'breadthfirst' },
        { label: 'Depth-First Search', value: 'depthfirst' },
    ];
    const [displayedTypeOption, setDisplayedTypeOption] = useState<SelectOption<string>>(
        displayTypeOptions[0]
    );

    const updateAlgorithm = async (option: SelectOption<string>) => {
        setDisplayedTypeOption(option);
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

    return (
        <main>
            <div className="p-10 text-center">
                <H variant={3} text={`Hi, ${user?.firstName}.`} className="mb-4" />
                <Card
                    className="mb-4 w-fit mx-auto p-6"
                    children={
                        <div>
                            <H variant={5} text={`Use admin powers`} className="mb-4" />
                            <Link to="/csv" className="">
                                <Button
                                    type="submit"
                                    variant="suggested"
                                    text="View and Edit CSV"
                                    className="mr-1 mt-1"
                                />
                            </Link>
                            <Link to="/editor">
                                <Button
                                    type="submit"
                                    variant="suggested"
                                    text="Edit nodes"
                                    className="ml-1 mt-1"
                                />
                            </Link>
                            <Select
                                className="w-70 mt-2"
                                selected={displayedTypeOption}
                                setSelected={(option) => {
                                    updateAlgorithm(option);
                                }}
                                options={displayTypeOptions}
                            />
                        </div>
                    }
                />
                <Button
                    type="submit"
                    variant="suggested"
                    text="Logout"
                    className="m-auto"
                    onClick={handleLogout}
                />
            </div>
        </main>
    );
};

export default User;
