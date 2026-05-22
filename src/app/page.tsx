"use client"

import {
	SectionAboutUs,
	SectionBlogs,
	SectionContact,
	SectionEvents,
	SectionFeatures,
	SectionFeedback,
	SectionMedia,
	SectionServices,
	SectionSlide,
	SectionCapitalStrategy,
	SectionStorySuccess
} from "@/components/sections"

export default function Page() {
	return (
		<>
			<div className="min-h-screen flex flex-col justify-center">
				<SectionSlide />
				<SectionCapitalStrategy />
				<SectionFeatures />
				{/* <SectionContact /> */}
				<SectionAboutUs />
				{/* <SectionMedia /> */}
				<SectionServices />
				<SectionFeedback />
				{/* <SectionStorySuccess /> */}
				<SectionBlogs />
				<SectionEvents />
			</div>
		</>
	)
}
