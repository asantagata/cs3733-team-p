import { FC } from 'react'
import { Node, Edge } from 'common/src/nodes.ts';
import H from './H.tsx';
import Button from './Button.tsx';

interface Props {
    selectedNode: Node | null,
    onMoveClick: () => void,
    movingNode: boolean,
    setMovingNode: (b: boolean) => void
}

const EditorSidebar: FC<Props> = ({selectedNode, onMoveClick, movingNode, setMovingNode}) => {
    const buildingNames = {
        'PP': 'Patriot Place',
        'CH': 'Chestnut Hill'
    }

    return (<div className="flex p-4 flex-col absolute right-0 top-[57px] m-4 max-h-[calc(100vh-89px)] bg-white shadow-sm rounded-2xl">
        <H variant={5} text={selectedNode == null ? 'No node selected' : `Selected node #${selectedNode.node_id}`} />
        {selectedNode != null && <>
            <p className='text-gray-400'>Building: {buildingNames[selectedNode.building as 'PP' | 'CH']}</p>
            <p className='text-gray-400'>Floor: {selectedNode.floor}</p>
            <div className='flex gap-4 items-center'>
                <p>Position: ({Math.floor(selectedNode.xCoord)}, {Math.floor(selectedNode.yCoord)})</p>
                {movingNode
                    ? <Button type='button' variant='flat' text='Moving' onClick={() => setMovingNode(false)} />
                    : <Button type='button' variant='regular' text='Move' onClick={onMoveClick} />}
            </div>

        </>}
    </div>)
}

export default EditorSidebar;
