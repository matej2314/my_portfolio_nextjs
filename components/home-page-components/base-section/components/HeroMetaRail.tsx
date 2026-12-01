'use client';

import { motion, useReducedMotion } from 'motion/react';

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

type HeroMetaRailProps = {
	location: string;
	year: string;
};

export default function HeroMetaRail({ location, year }: HeroMetaRailProps) {
	const reduced = useReducedMotion();

	return (
		<motion.aside
			aria-label='Profile meta'
			className='flex w-full max-w-sm flex-col gap-2 border-t border-line pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0'
			initial={reduced ? false : { opacity: 0, x: 18 }}
			animate={{ opacity: 1, x: 0 }}
			transition={reduced ? { duration: 0 } : { delay: 0.45, duration: 0.75, ease: EASE_EXPO }}
		>
			<p className='text-sm leading-relaxed text-ink-1'>{location}</p>
			<p className='text-sm leading-relaxed text-ink-1'>{year}</p>
		</motion.aside>
	);
}
