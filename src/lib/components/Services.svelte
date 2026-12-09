<script>
	import Icon from "@iconify/svelte";
	import { onMount } from "svelte";
	import { t } from "$lib/i18n/store.js";

	let mobile = false;

	onMount(() => {
		const mql = window.matchMedia("(max-width: 768px)");
		mobile = mql.matches;
		const handler = (e) => (mobile = e.matches);
		mql.addEventListener("change", handler);
		return () => mql.removeEventListener("change", handler);
	});

	$: servicesT = $t.services;

	// Données structurelles (icônes + clé i18n), contenu fusionné avec les traductions
	$: services = [
		{ key: "showcase",    icon: "ph:browser-bold",        ...servicesT.items.showcase },
		{ key: "webapp",      icon: "ph:cpu-bold",            ...servicesT.items.webapp },
		{ key: "ecommerce",   icon: "ph:shopping-bag-bold",   ...servicesT.items.ecommerce },
		{ key: "automation",  icon: "ph:intersect-bold",      ...servicesT.items.automation },
		{ key: "uiux",        icon: "ph:framer-logo-bold",    ...servicesT.items.uiux },
		{ key: "maintenance", icon: "ph:hard-drives-bold",    ...servicesT.items.maintenance }
	];
</script>

<section class="py-12 md:py-24 overflow-hidden">
	<div class="max-w-7xl mx-auto px-4 md:px-6">
		<!-- Header -->
		<div class="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 border-b border-black/50 dark:border-white/50 pb-8 md:pb-12">
			<div class="max-w-3xl">
				<h2 class="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-gray-900 dark:text-white mb-4 md:mb-6">{servicesT.eyebrow}</h2>
				<h3 class="text-4xl md:text-6xl lg:text-9xl font-black text-black dark:text-white tracking-tighter leading-[0.9] md:leading-[0.85]">
					{servicesT.titleLine1} <br/> <span class="text-gray-900 dark:text-gray-200 italic font-thin">{servicesT.titleLine2}</span>
				</h3>
			</div>
			<div class="mt-4 md:mt-0">
				<p class="text-xs text-black dark:text-gray-400 max-w-xs leading-tight">
					{servicesT.intro}
				</p>
			</div>
		</div>

		<!-- Version MOBILE : cartes empilées, contenu entièrement visible -->
		{#if mobile}
			<ul class="flex flex-col gap-6">
				{#each services as service, i (service.key)}
					<li class="border-b border-black/20 dark:border-white/30 py-4 bg-white/50 dark:bg-black/50">
						<div class="flex items-center gap-3 mb-3">
							<Icon icon={service.icon} class="text-2xl text-black dark:text-white" />
							<span class="text-xl font-bold tracking-tight text-black dark:text-white">{service.title}</span>
						</div>
						<p class="text-xs text-gray-700 dark:text-gray-300 mb-3">{service.description}</p>
						<div class="flex flex-wrap gap-2">
							{#each service.features as feature}
								<span class="px-2 py-0.5 text-[9px] uppercase tracking-widest font-bold border border-black/30 dark:border-white/50 text-gray-600 dark:text-gray-300 rounded">
									{feature}
								</span>
							{/each}
						</div>
					</li>
				{/each}
			</ul>

		<!-- Version DESKTOP : marquee au hover -->
		{:else}
			<ul class="flex flex-col">
				{#each services as service, i (service.key)}
					<li 
						class="group grid grid-cols-[2.5rem_1fr] items-center border-b border-black/20 dark:border-white/30 py-8 
						       transition-colors duration-300 hover:bg-black dark:hover:bg-white
						       sm:grid-cols-[3rem_1fr]"
					>
						<!-- Icône fixe -->
						<span class="font-mono text-2xl text-gray-900 dark:text-gray-400 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
							<Icon icon={service.icon} />
						</span>

						<!-- Conteneur du marquee -->
						<div class="marquee-container overflow-hidden w-full">
							<div class="marquee-track group-hover:animate-marquee">
								<div class="w-1/2 flex items-center gap-x-5 sm:gap-x-8 whitespace-nowrap overflow-hidden">
									<span class="text-2xl font-bold tracking-tight text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
										{service.title}
									</span>
									<span class="text-xs text-gray-700 dark:text-gray-300 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
										{service.description}
									</span>
									<div class="flex gap-1.5">
										{#each service.features as feature}
											<span class="px-2 py-0.5 text-[9px] uppercase tracking-widest font-bold border border-black/30 dark:border-white/50 text-gray-600 dark:text-gray-300 rounded 
											             group-hover:border-white/50 dark:group-hover:border-black/50 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
												{feature}
											</span>
										{/each}
									</div>
								</div>
								<div class="w-1/2 flex items-center gap-x-5 sm:gap-x-8 whitespace-nowrap overflow-hidden" aria-hidden="true">
									<span class="text-xl font-bold tracking-tight text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
										{service.title}
									</span>
									<span class="text-xs text-gray-700 dark:text-gray-300 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
										{service.description}
									</span>
									<div class="flex gap-1.5">
										{#each service.features as feature}
											<span class="px-2 py-0.5 text-[9px] uppercase tracking-widest font-bold border border-black/30 dark:border-white/50 text-gray-600 dark:text-gray-300 rounded 
											             group-hover:border-white/50 dark:group-hover:border-black/50 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
												{feature}
											</span>
										{/each}
									</div>
								</div>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>

<style>
	.marquee-track {
		display: flex;
		width: 200%; 
		will-change: transform;
	}

	.group:hover .marquee-track {
		animation: marquee-scroll 20s linear infinite;
	}

	@keyframes marquee-scroll {
		0% {
			transform: translateX(0);
		}
		100% {
			transform: translateX(-50%);
		}
	}
</style>