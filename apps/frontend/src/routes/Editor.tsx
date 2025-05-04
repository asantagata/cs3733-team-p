import { FC, useState } from 'react';
import Canvas from '../components/Canvas.tsx';
import H from '../components/H.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import { BuildingFloorAbbr, buildingFloors } from '../buildings.ts';
import { nodeTypes } from '../canvas-routing.ts';
import Card from '../components/Card.tsx';

const Editor: FC = () => {
    const options = buildingFloors.map((x) => {
        return { value: x.abbr, label: x.long };
    });

    const [locationOption, setLocationOption] = useState<SelectOption<BuildingFloorAbbr>>(
        options[0]
    );

    return (
        <main>
            <Card className="p-2 fixed m-4 z-20">
                <Select
                    selected={locationOption}
                    setSelected={(option: SelectOption<BuildingFloorAbbr>) =>
                        setLocationOption(option)
                    }
                    options={options}
                />
            </Card>
            <div className="bg-[#C3F1D5] w-full">
                <div className="mx-auto my-0 w-fit pr-8">
                    <Canvas floor={locationOption.value} isEditor={true} />
                </div>
            </div>
            <Card className="max-w-[calc((100vw-591px-6em)/2)] p-4 fixed m-4 z-10 left-0 bottom-0 flex flex-col gap-2">
                <H variant={6} text="Instructions" className="text-center" />
                <ul className="list-disc ml-4">
                    <li>
                        <b>Click</b> on any node to select it
                    </li>
                    <li>
                        <b>Drag</b> a selected node to update its location
                    </li>
                    <li>
                        <b>Edit</b> any field, such as name, type, or edges
                    </li>
                    <li>
                        Check <b>Add to directory</b> to make a node appear in the directory
                    </li>
                    <li>
                        <b>Submit your changes</b> once you are done!
                    </li>
                </ul>
                <H variant={6} text="Key" className="text-center" />
                <div className="grid grid-cols-2 gap-2">
                    {nodeTypes.map((x) => (
                        <div className="flex gap-2 items-center">
                            <div
                                className="rounded-full w-4 h-4"
                                style={{ background: x.color }}
                            ></div>
                            <p>{x.label}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </main>
    );
};

export default Editor;
