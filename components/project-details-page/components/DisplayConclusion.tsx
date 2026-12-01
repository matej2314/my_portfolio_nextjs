import { getTranslations } from 'next-intl/server';

import { type Project } from '@/types/actionsTypes/actionsTypes';

export default async function DisplayConclusion({
	selectedProject,
	locale,
	variant = 'default',
}: {
	selectedProject: Project;
	locale: string;
	variant?: 'default' | 'pen';
}) {
	const t = await getTranslations('projectDetailsPage');
	const text = locale === 'en' ? selectedProject.conclusion : selectedProject.conclusion_pl;

	if (!text) return null;

	if (variant === 'pen') {
		return (
			<section className='border-t border-line pt-10'>
				<h2 className='font-display text-2xl font-medium tracking-tight text-ink-0 xl:text-3xl'>{t('conclusion')}</h2>
				<p className='mt-4 max-w-[38ch] text-pretty font-display text-xl leading-snug text-ink-1 xl:text-2xl'>
					{text}
				</p>
			</section>
		);
	}

	return (
		<div className='flex h-fit w-full flex-col items-center justify-center gap-4'>
			<h2 className='font-display text-3xl text-brand'>{t('conclusion')}</h2>
			<p className='max-w-[70ch] text-pretty font-display tracking-wide text-ink-1'>{text}</p>
		</div>
	);
}
