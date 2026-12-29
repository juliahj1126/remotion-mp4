// 원본: https://www.remotion.dev/elements/text/circle-marker/ (원하는 글자를 감싸도록 수정)
import {Circle} from '@remotion/rough-notation';
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

export const CircleMarker: React.FC<{readonly children: string}> = ({children}) => {
	const frame = useCurrentFrame();

	return (
		<Circle
			name="Circle annotation"
			progress={interpolate(frame, [4, 30], [0, 1], {
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
				easing: [Easing.bezier(0.42, 0, 0.58, 1)],
				posterize: 3,
			})}
			seed={interpolate(frame, [0, 120], [1, 120], {extrapolateRight: 'clamp', posterize: 6})}
			roughness={1.5}
			strokeWidth={9}
			color="#ffd84d"
			padding={{left: 14, right: 24, top: 4, bottom: 4}}
			box="inside"
		>
			{children}
		</Circle>
	);
};
