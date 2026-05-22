import Image from "next/image"

const TIERS = [
	{ capital: "1M", target: "5M" },
	{ capital: "3M", target: "30M" },
	{ capital: "5M", target: "50M" },
	{ capital: "10M", target: "100M" }
] as const

export const SectionCapitalStrategy = () => {
	return (
		<section className="bg-[#21130d] py-8 sm:py-14">
			<div className="container max-w-7xl mx-auto px-4">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
					<div className="order-2 lg:order-1">
						<span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold uppercase tracking-wider text-[#d6ae5b] border border-[#d6ae5b]/60 rounded-full">
							Hỗ trợ 1–1
						</span>

						<h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white leading-tight">
							Hắc Lâm{" "}
							<span className="text-[#d6ae5b]">BCR</span>
							<br />
							<span className="text-lg sm:text-xl font-bold normal-case text-white/90 mt-2 block">
								Kéo vốn — về bờ — bứt phá lợi nhuận
							</span>
						</h2>

						<p className="mt-5 text-gray-300 text-base sm:text-lg leading-relaxed">
							Đồng hành riêng từng anh em: phân tích cầu, gợi ý nhịp vào — thoát,
							quản lý vốn khoa học. Không hứa hẹn mơ hồ — chỉ rõ lộ trình từ vốn ban
							đầu đến mục tiêu kéo lên, từng bước một.
						</p>

						<ul className="mt-6 space-y-3">
							{TIERS.map((tier) => (
								<li
									key={tier.capital}
									className="flex items-center gap-3 rounded-lg border border-[#d6ae5b]/30 bg-black/30 px-4 py-3"
								>
									<span className="shrink-0 text-sm font-bold uppercase text-[#d6ae5b]">
										Vốn {tier.capital}
									</span>
									<span className="text-[#d6ae5b]/70" aria-hidden>
										→
									</span>
									<span className="text-sm sm:text-base font-semibold text-white">
										Kéo lên <span className="text-[#d6ae5b]">{tier.target}</span>
									</span>
								</li>
							))}
						</ul>

						<p className="mt-6 text-sm text-white/60 italic">
							* Mức vốn & mục tiêu tham khảo — chi tiết tư vấn qua Telegram / hotline.
						</p>
					</div>

					<div className="order-1 lg:order-2">
						<div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-[#d6ae5b]/40">
							<Image
								src="/keo-bcr.jpg"
								alt="Hắc Lâm BCR — Hỗ trợ 1-1, kéo vốn Baccarat"
								title="Hắc Lâm BCR — Chiến lược kéo vốn"
								width={1200}
								height={900}
								className="w-full h-auto object-cover"
								priority
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
