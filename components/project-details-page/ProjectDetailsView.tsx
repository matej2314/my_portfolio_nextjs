import { getUserLocale } from '@/lib/locale';
import { getProjectImages, getProjects } from '@/actions/projects';

import ContactModal from '@/components/ContactModal';
import DisplayConclusion from '@/components/project-details-page/components/DisplayConclusion';
import DisplayGoalDescription from '@/components/project-details-page/components/DisplayGoalDescription';
import GallerySection from '@/components/project-details-page/components/GallerySection';
import ProjectDetailsExpandedHero from '@/components/project-details-page/ProjectDetailsExpandedHero';
import ProjectDetailsFooterNav from '@/components/project-details-page/ProjectDetailsFooterNav';

import { type Project } from '@/types/actionsTypes/actionsTypes';

type Props = {
	selectedProject: Project;
	variant?: 'page' | 'intercept';
};

function techChipsFromProject(project: Project) {
	return (project.technologies ?? '')
		.split(',')
		.map(s => s.trim())
		.filter(Boolean);
}

function leadFromProject(project: Project, locale: string) {
	return locale === 'en'
		? project.project_description ?? ''
		: project.description_pl || project.project_description || '';
}

function splitLead(text: string): { sentence: string; rest: string } {
	const trimmed = text.trim();
	if (!trimmed) return { sentence: '', rest: '' };
	const match = /^.+?[.!?…](?=\s|$)/.exec(trimmed);
	if (!match || match[0].length >= trimmed.length) return { sentence: trimmed, rest: '' };
	return { sentence: match[0].trim(), rest: trimmed.slice(match[0].length).trim() };
}

export default async function ProjectDetailsView({ selectedProject, variant = 'page' }: Props) {
	const locale = await getUserLocale();
	const isIntercept = variant === 'intercept';
	const navMode = isIntercept ? 'intercept' : 'page';

	const [imgEntry] = await getProjectImages([selectedProject]);
	const coverSrc = imgEntry?.images?.[0];
	const chips = techChipsFromProject(selectedProject);
	const lead = splitLead(leadFromProject(selectedProject, locale));

	const all = await getProjects();
	const list = !('error' in all) ? all.projects : [];
	const idx = list.findIndex(p => String(p.id) === String(selectedProject.id));
	const prev =
		idx > 0 ? { id: String(list[idx - 1]!.id), name: list[idx - 1]!.project_name } : null;
	const next =
		idx >= 0 && idx < list.length - 1
			? { id: String(list[idx + 1]!.id), name: list[idx + 1]!.project_name }
			: null;

	return (
		<div
			className='relative flex min-h-0 flex-1 flex-col bg-surface-0 text-ink-1'
			data-project-enter-end
			data-project-id={selectedProject.id}
		>
			<ProjectDetailsExpandedHero
				project={selectedProject}
				coverSrc={coverSrc}
				techChips={chips}
				leadText={lead.sentence}
				navMode={navMode}
			/>
			<div className='mx-auto flex w-full min-w-0 max-w-[1440px] flex-col gap-10 px-5 py-12 md:gap-12 xl:px-12 xl:pb-20 xl:pt-16'>
				{lead.rest ? (
					<p className='max-w-[70ch] text-pretty text-sm leading-relaxed text-ink-2'>{lead.rest}</p>
				) : null}
				<DisplayGoalDescription selectedProject={selectedProject} locale={locale} variant='pen' part='goal' />
				<div id='projectGallery' tabIndex={-1} className='scroll-mt-8 py-4 outline-none xl:py-10'>
					<GallerySection
						projectId={selectedProject.id}
						projectName={selectedProject.project_name}
						variant='pen'
					/>
				</div>
				<DisplayGoalDescription
					selectedProject={selectedProject}
					locale={locale}
					variant='pen'
					part='assumptions'
				/>
				<DisplayConclusion selectedProject={selectedProject} locale={locale} variant='pen' />
				{!isIntercept ? <ProjectDetailsFooterNav prev={prev} next={next} /> : null}
			</div>
			<ContactModal />
		</div>
	);
}
