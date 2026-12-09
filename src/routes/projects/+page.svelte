<script>
    import Icon from "@iconify/svelte";
    import { fade } from 'svelte/transition';
    import { t } from "$lib/i18n/store.js";

    $: pT = $t.projects;

    // Structure : clé i18n + données non traduisibles
    const projectsMeta = [
        {
            key: "kleoquote",
            title: "KleoQuote",
            tech: ["Nuxt 4", "Vue 3", "TypeScript", "Pinia", "Tailwind CSS", "shadcn-vue"],
            image: "/kleoquote1.jpg",
            link: "https://kleoquote.netlify.app/",
            gallery: ["/kleoquote1.jpg", "/kleoquote2.jpg", "/kleoquote3.jpg", "/kleoquote4.jpg", "/kleoquote5.jpg", "/kleoquote6.jpg"],
            featured: true
        },
        {
            key: "cvita",
            title: "CVita",
            tech: ["SvelteKit", "Svelte", "Tailwind CSS", "TypeScript"],
            image: "/cvita.jpg",
            link: "https://cvvita.netlify.app/",
            gallery: ["/cvita1.jpg", "/cvita2.jpg", "/cvita3.jpg", "/cvita4.jpg", "/cvita5.jpg"],
            featured: true
        },
        {
            key: "sekora",
            title: "SekOra",
            tech: ["Svelte", "Tailwind CSS", "Django", "MySQL", "Redis", "Docker"],
            image: "/eboss.jpg",
            link: "https://sekoraa.netlify.app/",
            gallery: ["/eboss 2.jpg", "/eboss 3.jpg", "/eboss 4.jpg", "/eboss 5.jpg", "/eboss 6.jpg", "/eboss 7.jpg"],
            featured: true
        },
        {
            key: "bookly",
            title: "Bookly",
            tech: ["Vue", "Tailwind CSS", "Laravel", "MySQL"],
            image: "/1bookly.png",
            github: "https://github.com/KiadyNirina/Bookly",
            gallery: ["/2bookly.png", "/3bookly.png", "/4bookly.png", "/5bookly.png", "/6bookly.png", "/7bookly.png"],
            featured: true
        },
        {
            key: "cookup",
            title: "CookUp",
            tech: ["SvelteKit", "Tailwind CSS", "Spoonacular API"],
            image: "/Cookup1.png",
            link: "https://cookuup.netlify.app/",
            gallery: ["/Cookup2.png", "/Cookup3.png", "/Cookup4.png"],
            featured: true
        },
        {
            key: "realtalk",
            title: "Real-Talk",
            tech: ["Svelte", "Laravel", "MySQL"],
            image: "/real_talk.jpg",
            github: "https://github.com/KiadyNirina/Real_talk",
            gallery: ["/real_talk.jpg", "/real_talk 2.jpg"]
        },
        {
            key: "datalens",
            title: "Datalens",
            tech: ["Python", "Flask", "Plotly", "Tailwind CSS"],
            image: "/Datalens1.png",
            github: "https://github.com/KiadyNirina/Datalens",
            gallery: ["/Datalens2.png", "/Datalens3.png", "/Datalens4.png"]
        }
    ];

    // Fusion données structurelles + traductions
    $: projects = projectsMeta.map((meta) => ({
        ...meta,
        ...pT.items[meta.key]
    }));

    // 🎯 Filtres
    let filterType = 'All';
    let filterStatus = 'All';

    $: filterOptions = [
        { key: 'All', label: pT.filters.all },
        { key: 'Freelance', label: pT.filters.freelance },
        { key: 'Perso', label: pT.filters.personal }
    ];

    $: statusFilterOptions = [
        { key: 'All', label: pT.filtersStatus.all },
        { key: 'En ligne', label: pT.filtersStatus.online },
        { key: 'En cours', label: pT.filtersStatus.inProgress }
    ];

    function getProjectStatus(project) {
        return project.link ? 'En ligne' : 'En cours';
    }

    $: filteredProjects = projects.filter(p => {
        const matchType = filterType === 'All'
            ? true
            : filterType === 'Freelance'
                ? (p.type === 'Freelance' || p.type === 'Freelance project')
                : (p.type === 'Projet personnel' || p.type === 'Personal project');

        const matchStatus = filterStatus === 'All'
            ? true
            : getProjectStatus(p) === filterStatus;

        return matchType && matchStatus;
    });

    $: featuredProjects = projects.filter(p => p.featured);

    let currentFeaturedIdx = 0;
    let selectedProject = null;
    let showModal = false;

    function openModal(project) {
        selectedProject = project;
        showModal = true;
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        showModal = false;
        document.body.style.overflow = 'auto';
    }

    function portal(node, target = 'body') {
        const targetNode = document.querySelector(target);
        if (targetNode) targetNode.appendChild(node);
        return {
            destroy() {
                if (node.parentNode) node.parentNode.removeChild(node);
            }
        };
    }

    function getTypeBadge(type) {
        const isPersonal = type === 'Projet personnel' || type === 'Personal project';
        return isPersonal ? pT.typeBadges.personal : pT.typeBadges.freelance;
    }

    function getBadgeClasses(type) {
        const isFreelance = type === 'Freelance' || type === 'Freelance project';
        return isFreelance
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
            : 'bg-violet-100 text-violet-800 border-violet-200';
    }

    function getStatusClasses(status) {
        return status === 'En ligne'
            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-300'
            : 'bg-amber-500/10 text-amber-300 border-amber-300';
    }
</script>

<section class="min-h-screen py-24 px-6 overflow-hidden transition-colors duration-500">
    <div class="max-w-7xl mx-auto">
        
        <!-- HEADER -->
        <div class="mb-24 flex justify-between items-end">
            <div>
                <h2 class="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-2">{pT.eyebrow}</h2>
                <h3 class="text-6xl md:text-8xl font-black text-black dark:text-white tracking-tighter uppercase leading-[0.8]">
                    {pT.titleLine1} <br/> <span class="text-zinc-200 dark:text-zinc-800" style="-webkit-text-stroke: 1px;">{pT.titleLine2}</span>
                </h3>
            </div>
        </div>
        
        <div>
            <!-- Barre de filtres -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between mb-12 border-b border-zinc-100 dark:border-zinc-900 pb-6 gap-6">
                <h4 class="text-xl font-black uppercase tracking-tighter dark:text-white">{pT.allProjectsTitle}</h4>
                
                <div class="flex flex-col sm:flex-row gap-4">
                    <!-- Filtres Statut -->
                    <div class="flex flex-col gap-2">
                        <span class="text-[9px] font-black uppercase tracking-widest text-zinc-400">{pT.filterStatusLabel}</span>
                        <div class="flex flex-wrap gap-2">
                            {#each statusFilterOptions as option}
                                <button
                                    on:click={() => filterStatus = option.key}
                                    class="px-4 py-2 text-[10px] font-black uppercase tracking-widest border transition-all
                                        {filterStatus === option.key 
                                            ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white' 
                                            : 'bg-transparent text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white'}"
                                >
                                    {option.label}
                                </button>
                            {/each}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Grid des projets filtrés -->
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {#each filteredProjects as project, index (project.key)}
                    {@const status = getProjectStatus(project)}
                    <article 
                        class="group relative flex flex-col justify-between cursor-pointer rounded-2xl p-3 -m-3 transition-all duration-500 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40"
                        on:click={() => openModal(project)}
                        on:keydown={(e) => e.key === 'Enter' && openModal(project)}
                        tabindex="0"
                        role="button"
                        aria-label="Voir les détails du projet {project.title}"
                    >
                        <div>
                            <div class="aspect-4/3 bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-5 relative rounded-xl border border-black/5 dark:border-white/10">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    class="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" 
                                />
                                
                                <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <!-- Badge statut -->
                                <div class="absolute top-3.5 left-3.5">
                                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest backdrop-blur-md bg-black/70 text-white border border-white/15 shadow-sm">
                                        <span class="relative flex h-1.5 w-1.5">
                                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 {status === 'En ligne' ? 'bg-emerald-400' : 'bg-amber-400'}"></span>
                                            <span class="relative inline-flex rounded-full h-1.5 w-1.5 {status === 'En ligne' ? 'bg-emerald-400' : 'bg-amber-400'}"></span>
                                        </span>
                                        {project.link ? pT.status.online : pT.status.inProgress}
                                    </span>
                                </div>

                                <!-- Badge Type -->
                                <div class="absolute top-3.5 right-3.5">
                                    <span class="px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest backdrop-blur-md bg-white/85 dark:bg-black/70 text-black dark:text-zinc-200 border border-black/5 dark:border-white/10">
                                        {getTypeBadge(project.type)}
                                    </span>
                                </div>

                                <!-- Bouton Live -->
                                {#if project.link}
                                    <a 
                                        href={project.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        on:click|stopPropagation
                                        title="Ouvrir le site en direct"
                                        class="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 px-3 py-2 rounded-full bg-white text-black text-[9px] font-black uppercase tracking-widest shadow-lg translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:text-white"
                                    >
                                        <span>{pT.liveCta}</span>
                                        <Icon icon="ph:arrow-up-right-bold" class="w-3.5 h-3.5" />
                                    </a>
                                {/if}
                            </div>

                            <div class="flex items-baseline justify-between gap-4 mb-2">
                                <h5 class="text-xl font-black uppercase tracking-tight text-black dark:text-white group-hover:translate-x-1 transition-transform duration-300">
                                    {project.title}
                                </h5>
                                <span class="font-mono text-[10px] font-bold text-zinc-400 dark:text-zinc-600">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </div>

                            <p class="text-zinc-600 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-5">
                                {project.description}
                            </p>
                        </div>

                        <div class="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-1.5">
                                {#each project.tech.slice(0, 3) as t}
                                    <span class="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800 rounded-md">
                                        {t}
                                    </span>
                                {/each}
                                {#if project.tech.length > 3}
                                    <span class="text-[9px] font-bold px-1.5 py-0.5 text-zinc-400 dark:text-zinc-500">
                                        +{project.tech.length - 3}
                                    </span>
                                {/if}
                            </div>

                            <div class="inline-flex items-center gap-1.5 text-black dark:text-white font-black uppercase text-[9px] tracking-widest shrink-0">
                                <span class="relative">
                                    {pT.detailsCta}
                                    <span class="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
                                </span>
                                <Icon icon="ph:arrow-right-bold" class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </div>
                        </div>
                    </article>
                {/each}
            </div>
            
            <!-- Message si aucun résultat -->
            {#if filteredProjects.length === 0}
                <div class="text-center py-20">
                    <p class="text-zinc-400 text-lg">{pT.emptyFilters}</p>
                    <button 
                        on:click={() => { filterType = 'All'; filterStatus = 'All'; }} 
                        class="mt-4 text-sm font-bold underline hover:text-black dark:hover:text-white transition-colors"
                    >
                        {pT.resetFilters}
                    </button>
                </div>
            {/if}
        </div>
    </div>

    <!-- 🪟 MODAL -->
    {#if showModal && selectedProject}
        <div 
            use:portal
            class="font-[Montserrat] fixed inset-0 z-[100] flex items-center justify-center p-6 bg-white/95 dark:bg-black/95 backdrop-blur-sm"
            transition:fade={{ duration: 200 }}
            on:click={closeModal}
        >
            <div 
                class="w-full max-w-7xl h-full flex flex-col md:flex-row gap-12 overflow-y-auto pt-24 md:pt-0 max-h-[90vh]"
                on:click|stopPropagation
            >
                <button 
                    on:click={closeModal}
                    class="absolute top-6 right-6 md:top-12 md:right-12 z-[110] text-black dark:text-white hover:rotate-90 transition-transform p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full"
                    aria-label={pT.modal.close}
                >
                    <Icon icon="ph:x-thin" class="w-8 h-8 md:w-12 md:h-12" />
                </button>

                <div class="flex-1 space-y-6">
                    <img src={selectedProject.image} alt="" class="w-full border border-black/10 dark:border-white/10 rounded-lg" />
                    {#if selectedProject.gallery}
                        {#each selectedProject.gallery as g}
                            <img src={g} alt="" class="w-full grayscale hover:grayscale-0 transition-all rounded-lg cursor-zoom-in" />
                        {/each}
                    {/if}
                </div>

                <div class="flex-1 md:sticky md:top-6 h-fit py-6 md:py-12">
                    <div class="mb-6">
                        <span class="px-4 py-2 text-[10px] font-black uppercase tracking-widest border {getBadgeClasses(selectedProject.type)}">
                            {getTypeBadge(selectedProject.type)}
                        </span>
                    </div>
                    
                    <h2 class="text-5xl md:text-6xl font-black text-black dark:text-white uppercase tracking-tighter mb-8">
                        {selectedProject.title}
                    </h2>
                    
                    <div class="space-y-10">
                        <section>
                            <h5 class="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">{pT.modal.overview}</h5>
                            <p class="text-xs text-black dark:text-white font-light leading-relaxed">
                                {selectedProject.details}
                            </p>
                        </section>

                        <div class="flex flex-wrap gap-3">
                            {#each selectedProject.tech as tech}
                                <span class="px-4 py-2 border border-zinc-200 dark:border-zinc-700 text-[9px] font-semibold text-black dark:text-white uppercase tracking-tighter rounded-sm">
                                    {tech}
                                </span>
                            {/each}
                        </div>

                        {#if selectedProject.functionalities}
                            <section>
                                <h5 class="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">{pT.modal.features}</h5>
                                <ul class="space-y-2">
                                    {#each selectedProject.functionalities as f}
                                        <li class="flex items-center gap-2 text-black dark:text-white text-xs">
                                            <Icon icon="ph:check-bold" class="w-4 h-4 text-emerald-500 flex-shrink-0" /> {f}
                                        </li>
                                    {/each}
                                </ul>
                            </section>
                        {/if}

                        <div class="flex flex-wrap gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                            {#if selectedProject.link}
                                <a href={selectedProject.link} target="_blank" class="px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-black uppercase text-[10px] tracking-widest hover:invert transition-all">
                                    {pT.modal.visitSite}
                                </a>
                            {/if}
                            {#if selectedProject.github}
                                <a href={selectedProject.github} target="_blank" class="px-6 py-3 border border-black dark:border-white text-black dark:text-white font-black uppercase text-[10px] tracking-widest hover:bg-black hover:text-white transition-all">
                                    {pT.modal.github}
                                </a>
                            {/if}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    {/if}
</section>

<style>
    .absolute { will-change: transform, opacity; }
    :global(.modal-scroll) { scrollbar-width: thin; scrollbar-color: #71717a transparent; }
    :global(.modal-scroll::-webkit-scrollbar) { width: 6px; }
    :global(.modal-scroll::-webkit-scrollbar-track) { background: transparent; }
    :global(.modal-scroll::-webkit-scrollbar-thumb) { background-color: #71717a; border-radius: 3px; }
</style>