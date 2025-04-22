import { FC } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext.tsx';
import Button from '../components/Button.tsx';
import H from '../components/H.tsx';
import Card from '../components/Card.tsx';
import Select, {SelectOption} from "../components/Select.tsx";
import {useState} from 'react';

interface Props {
    method: string;
}


const User: React.FC<Props> = ({method}) => {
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

    return (
        <main>
            <div className="p-10 text-center">
                <H variant={3} text={`Hi, ${user?.firstName}.`} className='mb-4' />
                <Card className='mb-4 w-fit mx-auto p-6' children={
                    <div>
                        <H variant={5} text={`Use admin powers`} className='mb-4' />
                        <Link to="/directory/view" className=''>
                            <Button
                                type="submit"
                                variant="suggested"
                                text="View CSV"
                                className="mr-1 mt-1"
                            />
                        </Link>
                        <Link to='/editor'>
                            <Button
                                type='submit'
                                variant='suggested'
                                text='Edit nodes'
                                className='ml-1 mt-1' />
                        </Link>
                        <Select
                            className="w-70"
                            selected={displayedTypeOption}
                            setSelected={(option) => {
                                setDisplayedTypeOption(option);
                            }}
                            options={displayTypeOptions}
                        />
                    </div>
                } />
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
