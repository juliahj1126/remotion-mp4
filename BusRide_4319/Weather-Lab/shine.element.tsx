// 원본: https://www.remotion.dev/elements/commerce/shine/ (자식 요소를 감싸도록 수정)
import {shine} from '@remotion/effects/shine';
import React from 'react';
import {HtmlInCanvas, interpolate, useCurrentFrame} from 'remotion';

export const Shine: React.FC<{
	readonly children: React.ReactNode;
	readonly width: number;
	readonly height: number;
}> = ({children, width, height}) => {
	const frame = useCurrentFrame();

	return (
		<HtmlInCanvas
			effects={[
				shine({
					// 1.5초마다 빛줄기가 한 번 지나갑니다.
					progress: interpolate(frame % 45, [0, 36], [0, 1], {extrapolateRight: 'clamp'}),
					angle: 30,
					haloSigma: 70,
					coreSigma: 22,
					haloIntensity: 0.7,
					coreIntensity: 1,
				}),
			]}
			name="Shine"
			width={width}
			height={height}
		>
			{children}
		</HtmlInCanvas>
	);
};
