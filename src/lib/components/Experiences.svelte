<script>
    import Icon from "@iconify/svelte";
    import { t, lang } from "$lib/i18n/store.js";

    $: expT = $t.experiences;

    // Structure : clé i18n + données non traduisibles (img, technologies)
    const experiencesMeta = [
        {
            key: "kleonix",
            technologies: ["SvelteKit", "Vue.js", "Nuxt", "Laravel", "Symfony", "Django", "WordPress", "Docker", "Git"]
        },
        {
            key: "atoutDev",
            img: "atout.png",
            technologies: ["PHP", "Magento 2", "MySQL", "Elasticsearch", "Alpine.js", "Tailwind CSS", "Docker", "Git", "GitLab", "SSH"]
        },
        {
            key: "atoutIntern",
            img: "atout.png",
            technologies: ["PHP", "CodeIgniter", "Magento 2", "MySQL", "WordPress", "HTML", "CSS", "Git"]
        },
        {
            key: "freelance",
            technologies: ["SvelteKit", "Vue.js", "Nuxt", "Laravel", "Django", "WordPress"]
        }
    ];

    // Fusion données structurelles + traductions, réactive au changement de langue
    $: experiences = experiencesMeta.map((meta) => ({
        ...meta,
        ...expT.items[meta.key]
    }));

    // Dictionnaire de mois par langue
    const monthsByLang = {
        fr: {
            "Jan.": 0, "Janv.": 0,
            "Fév.": 1, "Fev.": 1, "Févr.": 1, "Feb.": 1,
            "Mars": 2, "Mar.": 2,
            "Avr.": 3, "Avril": 3, "Apr.": 3,
            "Mai": 4, "May": 4,
            "Juin": 5, "Jun.": 5,
            "Juil.": 6, "Juillet": 6, "Jul.": 6,
            "Août": 7, "Aout": 7, "Aug.": 7,
            "Sept.": 8, "Sep.": 8,
            "Oct.": 9,
            "Nov.": 10,
            "Déc.": 11, "Dec.": 11
        },
        en: {
            "Jan.": 0, "January": 0,
            "Feb.": 1, "February": 1,
            "Mar.": 2, "March": 2,
            "Apr.": 3, "April": 3,
            "May": 4,
            "Jun.": 5, "June": 5,
            "Jul.": 6, "July": 6,
            "Aug.": 7, "August": 7,
            "Sep.": 8, "Sept.": 8, "September": 8,
            "Oct.": 9, "October": 9,
            "Nov.": 10, "November": 10,
            "Dec.": 11, "December": 11
        }
    };

    // Marqueur de "présent" par langue
    const presentMarkers = { fr: "Présent", en: "Present" };

    function calculateDuration(period) {
        const presentWord = presentMarkers[$lang] ?? "Present";
        const monthsMap = monthsByLang[$lang] ?? monthsByLang.en;

        if (period.includes(presentWord)) {
            const startDateStr = period.split(" - ")[0];
            const startDate = parseDate(startDateStr, monthsMap);
            if (!startDate) return expT.duration.notSpecified;
            return formatDuration(startDate, new Date());
        } else if (period.includes(" - ")) {
            const [startStr, endStr] = period.split(" - ");
            const startDate = parseDate(startStr, monthsMap);
            const endDate = parseDate(endStr, monthsMap);
            if (!startDate || !endDate) return expT.duration.notSpecified;
            return formatDuration(startDate, endDate);
        }
        return expT.duration.notSpecified;
    }

    function parseDate(dateStr, monthsMap) {
        if (!dateStr) return null;
        if (/^\d{4}$/.test(dateStr.trim())) {
            return new Date(parseInt(dateStr), 0, 1);
        }

        const parts = dateStr.trim().split(" ");
        if (parts.length === 2 && monthsMap[parts[0]] !== undefined) {
            return new Date(parseInt(parts[1]), monthsMap[parts[0]], 1);
        }

        console.warn(`Format de date non reconnu : "${dateStr}"`);
        return null;
    }

    function formatDuration(startDate, endDate) {
        const diffInMonths =
            (endDate.getFullYear() - startDate.getFullYear()) * 12 +
            (endDate.getMonth() - startDate.getMonth());

        const d = expT.duration;

        if (diffInMonths < 12) {
            return d.months.replace("{n}", diffInMonths);
        }

        const years = Math.floor(diffInMonths / 12);
        const remainingMonths = diffInMonths % 12;

        if (remainingMonths === 0) {
            return years > 1
                ? d.years.replace("{n}", years)
                : d.oneYear.replace("{n}", years);
        }

        return years > 1
            ? d.yearsMonths.replace("{y}", years).replace("{m}", remainingMonths)
            : d.yearMonths.replace("{y}", years).replace("{m}", remainingMonths);
    }
</script>

<section class="py-32 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
        
        <!-- Header Brutaliste -->
        <div class="mb-24 border-b border-black dark:border-white pb-12 flex flex-col md:flex-row justify-between items-end gap-6">
            <div class="max-w-2xl">
                <h2 class="text-xs font-black uppercase tracking-[0.5em] text-gray-900 dark:text-gray-400 mb-6">{expT.eyebrow}</h2>
                <h3 class="text-4xl md:text-8xl sm:text-6xl font-black text-black dark:text-white tracking-tighter leading-none uppercase">
                    {expT.title}
                </h3>
            </div>
            <div class="text-right">
                <p class="text-[10px] font-mono text-gray-800 dark:text-white uppercase tracking-widest leading-relaxed">
                    {expT.headerNote} <br/>
                    {expT.headerTimeline}
                </p>
            </div>
        </div>

        <!-- Experience List -->
        <div class="space-y-0">
            {#each experiences as exp, i (exp.key)}
                <div class="group relative grid md:grid-cols-12 border-b border-black/50 dark:border-white/50 hover:bg-black dark:hover:bg-white transition-colors duration-500 ease-expo">
                    
                    <!-- Time Column -->
                    <div class="md:col-span-3 py-2 md:p-10 md:border-r border-black/50 dark:border-white/50 flex flex-col justify-between">
                        <div>
                            <span class="text-xs font-semibold uppercase tracking-widest text-gray-900 dark:text-gray-200 group-hover:text-gray-200 dark:group-hover:text-gray-700 transition-colors">
                                {exp.period}
                            </span>
                            <div class="mt-2 text-[10px] font-mono text-gray-800 dark:text-gray-300 group-hover:text-white/70 dark:group-hover:text-black/70">
                                // {calculateDuration(exp.period)}
                            </div>
                        </div>
                        <div class="hidden md:block">
                            <span class="text-4xl font-thin text-gray-900 dark:text-gray-200 group-hover:text-white/70 dark:group-hover:text-black/70 italic">0{i+1}</span>
                        </div>
                    </div>

                    <!-- Content Column -->
                    <div class="md:col-span-6 md:p-10">
                        <div class="flex items-center gap-4 mb-6">
                            <h4 class="text-3xl font-bold text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors tracking-tighter">
                                {exp.position}
                            </h4>
                            <span class="px-2 py-0.5 border border-black dark:border-white text-[10px] font-bold uppercase tracking-tighter text-black dark:text-white group-hover:bg-white group-hover:text-black dark:group-hover:bg-black dark:group-hover:text-white transition-all">
                                {exp.type}
                            </span>
                        </div>

                        <div class="mb-8">
                            <div class="py-2 border-t border-b border-black/20 dark:border-white/20 mb-6">
                                <p class="text-[10px] font-bold uppercase tracking-widest text-gray-800 dark:text-gray-300 group-hover:text-gray-300 dark:group-hover:text-gray-800 mb-4 flex items-center gap-2">
                                    <Icon icon="ph:buildings-bold" /> {exp.company} — {exp.localisation}
                                </p>
                                <p class="text-[10px] font-bold uppercase tracking-widest text-gray-800 dark:text-gray-300 group-hover:text-gray-300 dark:group-hover:text-gray-800 mb-4 flex items-center gap-2">
                                    <Icon icon="ph:clock-bold" /> {exp.workSchedule} — {exp.typeWork}
                                </p>
                            </div>
                            <ul class="space-y-2">
                                {#each exp.description as desc}
                                    <li class="text-xs text-black dark:text-white group-hover:text-white dark:group-hover:text-black leading-relaxed flex gap-4">
                                        <span class="text-black dark:text-white group-hover:text-white dark:group-hover:text-black">—</span>
                                        {desc}
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    </div>

                    <!-- Tech Column -->
                    <div class="md:col-span-3 py-2 md:p-10 flex flex-col justify-end">
                        <div class="flex flex-wrap gap-2 justify-end">
                            {#each exp.technologies as tech}
                                <span class="text-xs px-3 py-1 rounded-full border border-black/10 dark:border-white/50 text-black dark:text-white group-hover:text-white dark:group-hover:text-black group-hover:border-white/20 dark:group-hover:border-black/50">
                                    {tech}
                                </span>
                            {/each}
                        </div>
                    </div>

                    <!-- Absolute Arrow (Mobile hide) -->
                    <div class="absolute top-10 right-10 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                        <Icon icon="ph:arrow-up-right-thin" class="w-12 h-12 text-white dark:text-black" />
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<style>
    .ease-expo {
        transition-timing-function: cubic-bezier(0.87, 0, 0.13, 1);
    }

    /* Suppression des barres de défilement pour la grille */
    :global(body) {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
    :global(body::-webkit-scrollbar) {
        display: none;
    }
</style>