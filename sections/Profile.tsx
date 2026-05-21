const benefits = [
	{
		title: "Fast credit approval",
		icon: "⚡",
	},
	{
		title: "Free test drive at home",
		icon: "🚗",
	},
	{
		title: "High value trade-in",
		icon: "💰",
	},
];

export default function Profile() {
	return (
		<section className="bg-white py-20 sm:py-24">
			<div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
				<div className="relative mx-auto w-full max-w-md lg:max-w-none">
					<div className="absolute inset-0 -z-10 rounded-[2rem] bg-red-100/70 blur-3xl" />
					<div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50 p-4 shadow-sm">
						<div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-300">
							<img
								src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80"
								alt="Hyundai sales consultant portrait placeholder"
								className="h-full w-full object-cover object-center"
							/>
						</div>
					</div>
				</div>

				<div className="space-y-8">
					<div className="space-y-4">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">
							Profile / About Me
						</p>
						<h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
							Michael Tan
						</h2>
						<p className="text-base font-medium text-red-600">
							Official Hyundai Sales Consultant
						</p>
						<p className="max-w-2xl text-base leading-7 text-zinc-600">
							Hi, I’m Michael. I’m here to help you find the right Hyundai with a smooth, friendly, and transparent buying experience. From model selection to financing and delivery, I’ll guide you every step of the way.
						</p>
					</div>

					<div className="grid gap-4 sm:grid-cols-3">
						{benefits.map((benefit) => (
							<div
								key={benefit.title}
								className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4"
							>
								<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm text-white shadow-sm">
									<span aria-hidden="true">{benefit.icon}</span>
								</div>
								<div>
									<p className="text-sm font-semibold text-zinc-950">{benefit.title}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
