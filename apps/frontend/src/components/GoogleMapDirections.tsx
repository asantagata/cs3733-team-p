import { FC, useEffect, useState } from 'react';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import FoldText from './FoldText.tsx';

interface Props {
    steps: google.maps.DirectionsStep[];
}



const GoogleMapDirections: FC<Props> = ({ steps }) => {

    const getDirections = (): string[] => {
        return steps.map((step: any, index: number) => {
            return (
                (index + 1 + '. ' + step.navigationInstruction.instructions)
            )
        }, '');
    };

    return (
        <>
            <FoldText
                text={getDirections()}
                buttonTextClosed={'Show Text Directions'}
                buttonTextOpen={'Hide Text Directions'}
                defaultStatus={'OPEN'}
                className="absolute right-0 top-10 m-4"
            />

        </>
    );
};

export default GoogleMapDirections;
