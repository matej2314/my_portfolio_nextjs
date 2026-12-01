import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import ProjectDetailsBackNav from '@/components/project-details-page/ProjectDetailsBackNav';
import { type Project } from '@/types/actionsTypes/actionsTypes';

type Props = {
	project: Project;
	coverSrc: string | undefined;
	techChips: string[];
	leadText: string;
	navMode: 'intercept' | 'page';
};

export default async function ProjectDetailsExpandedHero({
	project,
	coverSrc,
	techChips,
	leadText,
	navMode,
}: Props) {
	const t = await getTranslations('projectDetailsPage');
	const demoUrl = project.project_URL?.trim() || '';
	const repoUrl = project.repo?.trim() || '';
	const hasDemo = demoUrl.length > 0;
	const hasRepo = repoUrl.length > 0;

	const primaryClass =
		'group inline-flex items-center gap-2 rounded-full bg-brand py-1.5 pl-5 pr-1.5 text-sm font-medium text-surface-0 transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-brand-bright active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60';
	const secondaryClass =
		'inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-tint px-5 py-2.5 text-sm font-medium text-brand transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-brand hover:text-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60';

	return (
		<header className='relative isolate w-full overflow-hidden border-b border-line'>
			<div className='absolute inset-0' aria-hidden>
				{coverSrc ? (
					<Image
						src={coverSrc}
						alt=''
						fill
						role='presentation'
						className='object-cover opacity-35 grayscale-[40%]'
						sizes='100vw'
						priority={navMode === 'intercept'}
					/>
				) : null}
				<div className='absolute inset-0 bg-[linear-gradient(180deg,oklch(0.16_0.005_255_/_0.55)_0%,var(--color-surface-0)_78%)]' />
				<div className='absolute inset-0 bg-brand/10 mix-blend-soft-light' />
			</div>

			<div className='relative z-[1] mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 pb-12 pt-8 xl:px-12 xl:pb-16 xl:pt-10'>
				<ProjectDetailsBackNav projectName={project.project_name} mode={navMode} />

				<div className='flex max-w-[46rem] flex-col gap-4'>
					<p className='text-sm text-ink-2'>
						{project.project_category || t('stackLabel')}
						{project.difficulty ? ` · ${project.difficulty}` : ''}
					</p>
					<h1 className='font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-ink-0'>
						{project.project_name}
					</h1>
					{leadText ? (
						<p className='max-w-[58ch] text-pretty text-base leading-relaxed text-ink-1 xl:text-lg'>
							{leadText}
						</p>
					) : null}
					<div className='flex flex-wrap items-center gap-3 pt-1'>
						{hasDemo ? (
							<a href={demoUrl} target='_blank' rel='noopener noreferrer' className={primaryClass}>
								{t('metaDemo')}
								<span className='flex size-8 items-center justify-center rounded-full bg-surface-0/10 text-base transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px'>
									↗
								</span>
							</a>
						) : null}
						{hasRepo ? (
							<a
								href={repoUrl}
								target='_blank'
								rel='noopener noreferrer'
								className={hasDemo ? secondaryClass : primaryClass}
							>
								{t('metaRepo')}
								{hasDemo ? null : (
									<span className='flex size-8 items-center justify-center rounded-full bg-surface-0/10 text-base transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px'>
										↗
									</span>
								)}
							</a>
						) : null}
						{!hasDemo && !hasRepo ? (
							<a href='#projectGallery' className={primaryClass}>
								{t('continueReading')}
								<span className='flex size-8 items-center justify-center rounded-full bg-surface-0/10 text-base transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px'>
									↓
								</span>
							</a>
						) : null}
					</div>
					{techChips.length > 0 ? (
						<ul className='flex flex-wrap gap-2'>
							{techChips.map(tech => (
								<li
									key={tech}
									className='rounded-full border border-line bg-surface-1/70 px-3 py-1 text-xs text-ink-1'
								>
									{tech}
								</li>
							))}
						</ul>
					) : null}
				</div>
			</div>
		</header>
	);
}
