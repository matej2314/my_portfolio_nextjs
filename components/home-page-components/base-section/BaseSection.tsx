import { getTranslations } from 'next-intl/server';

import { defaultData } from '@/lib/defaultData';

import HeroTitle from './components/HeroTitle';
import HomeSubHeader from './components/HomeSubHeader';
import HeroCtas from './components/HeroCtas';
import HeroScrollHint from './components/HeroScrollHint';
import HeroEyebrow from './components/HeroEyebrow';
import HeroMetaRail from './components/HeroMetaRail';

export default async function BaseSection() {
	const t = await getTranslations('homePage');
	const availableForWork = defaultData.baseSectionSubHeader.availableForWork;
	return (
		<section id='baseSection' tabIndex={-1} className='relative z-[1] flex min-h-0 w-full flex-1 flex-col justify-center'>
			<div className='relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 px-5 pb-10 pt-6 xl:grid-cols-12 xl:gap-10 xl:px-10 xl:pb-14 xl:pt-6'>
				<div className='flex flex-col items-start xl:col-span-7'>
					{availableForWork && <HeroEyebrow label={t('baseSection.eyebrow')} />}
					<div className='mt-4'>
						<HeroTitle title={defaultData.floatingBoxesData.fullName} />
					</div>
					<p className='mt-3 font-display text-lg font-medium tracking-tight text-ink-1 sm:text-xl'>
						{t('floatingContact.roleBadge')}
					</p>
					<p className='mt-2 max-w-[36ch] text-pretty text-base leading-snug text-ink-2'>{t('baseSection.title')}</p>
					<div className='mt-4'>
						<HomeSubHeader />
					</div>
					<p className='mt-4 max-w-[62ch] text-pretty text-base leading-relaxed text-ink-1'>{t('baseSection.baseDescription')}</p>
					<HeroCtas />
				</div>

				<div className='xl:col-span-5 xl:flex xl:justify-end'>
					<HeroMetaRail location={t('baseSection.metaLocation')} year={t('baseSection.metaYear')} />
				</div>
			</div>

			<HeroScrollHint />
		</section>
	);
}
