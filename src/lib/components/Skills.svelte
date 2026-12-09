<script>
  import Icon from '@iconify/svelte';
  import { t } from "$lib/i18n/store.js";

  $: stackT = $t.stack;

  const skillIcons = {
    'HTML': 'simple-icons:html5',
    'CSS': 'simple-icons:css3',
    'Javascript': 'simple-icons:javascript',
    'TypeScript': 'simple-icons:typescript',
    'Tailwind': 'simple-icons:tailwindcss',
    'Alpine.js': 'simple-icons:alpinedotjs',
    'Vue': 'simple-icons:vuedotjs',
    'Nuxt': 'simple-icons:nuxtdotjs',
    'Svelte': 'simple-icons:svelte',
    'Sveltekit': 'simple-icons:svelte',
    'PHP': 'simple-icons:php',
    'Laravel': 'simple-icons:laravel',
    'Python': 'simple-icons:python',
    'Django': 'simple-icons:django',
    'Django REST': 'simple-icons:django',
    'Flask': 'simple-icons:flask',
    'API REST': 'material-symbols:api',
    'WordPress': 'simple-icons:wordpress',
    'Magento': 'simple-icons:magento',
    'WooCommerce': 'simple-icons:woocommerce',
    'Odoo': 'simple-icons:odoo',
    'SQLite': 'simple-icons:sqlite',
    'MySQL': 'simple-icons:mysql',
    'PostgreSQL': 'simple-icons:postgresql',
    'Supabase': 'simple-icons:supabase',
    'Git': 'simple-icons:git',
    'GitHub': 'simple-icons:github',
    'GitLab': 'simple-icons:gitlab',
    'Docker': 'simple-icons:docker',
    'Linux': 'simple-icons:linux',
    'Windows': 'simple-icons:windows',
    'Apache': 'simple-icons:apache',
    'Nginx': 'simple-icons:nginx',
    'Netlify': 'simple-icons:netlify',
    'Render': 'simple-icons:render',
    'Vercel': 'simple-icons:vercel',
    'Trello': 'simple-icons:trello',
    'Postman': 'simple-icons:postman',
    'VS Code': 'mdi:microsoft-visual-studio-code',
    'Figma': 'simple-icons:figma',
    'Photoshop': 'simple-icons:adobephotoshop',
    'PostHog': 'simple-icons:posthog',
    'Plotly': 'simple-icons:plotly',
    'Technical SEO': 'material-symbols:manage-search',
    'Google Analytics': 'simple-icons:googleanalytics',
    'Google Tag Manager': 'simple-icons:googletagmanager',
    'Google Search Console': 'simple-icons:googlesearchconsole',
    'Core Web Vitals': 'material-symbols:speed',
    'Elasticsearch': 'simple-icons:elasticsearch',
    'Agile': 'mdi:sync-circle',
    'Scrum': 'mdi:account-group',
    'Git Flow': 'mdi:source-branch'
  };

  // Structure des catégories (clés i18n + noms de skills bruts)
  const categoriesData = [
    {
      key: 'frontend',
      subsections: [
        { subtitleKey: 'subLangs', items: ['HTML', 'CSS', 'Javascript', 'TypeScript'] },
        { subtitleKey: 'subFrameworks', items: ['Alpine.js', 'Vue', 'Nuxt', 'Svelte', 'Sveltekit', 'Tailwind'] }
      ]
    },
    {
      key: 'backend',
      subsections: [
        { subtitleKey: 'subLangs', items: ['PHP', 'Python'] },
        { subtitleKey: 'subFrameworks', items: ['Laravel', 'Django', 'Django REST', 'Flask', 'Plotly', 'API REST'] }
      ]
    },
    {
      key: 'cms',
      subsections: [
        { subtitleKey: 'subPlatforms', items: ['WordPress', 'Magento', 'WooCommerce', 'Odoo'] }
      ]
    },
    {
      key: 'databases',
      subsections: [
        { subtitleKey: 'subDbms', items: ['SQLite', 'MySQL', 'PostgreSQL', 'Supabase'] },
        { subtitleKey: 'subSearch', items: ['Elasticsearch'] }
      ]
    },
    {
      key: 'devops',
      subsections: [
        { subtitleKey: 'subDeploy', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Windows', 'Apache', 'Nginx', 'Netlify', 'Render'] }
      ]
    },
    {
      key: 'tools',
      subsections: [
        { subtitleKey: 'subDev', items: ['VS Code', 'Postman', 'Trello'] },
        { subtitleKey: 'subDesign', items: ['Photoshop', 'Figma'] }
      ]
    },
    {
      key: 'analytics',
      subsections: [
        { subtitleKey: 'subAnalytics', items: ['PostHog', 'Google Analytics', 'Google Tag Manager'] },
        { subtitleKey: 'subSeo', items: ['Google Search Console', 'Technical SEO', 'Core Web Vitals'] }
      ]
    },
    {
      key: 'methodologies',
      subsections: [
        { subtitleKey: 'subMethods', items: ['Agile', 'Scrum', 'Git Flow'] }
      ]
    }
  ];

  function resolveSkillName(name) {
    if (name === 'Technical SEO') return stackT.skills.technicalSeo;
    return name;
  }

  export function fadeInOnScroll(node) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.style.opacity = "1";
            node.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return { destroy() { observer.unobserve(node); } };
  }
</script>

<section class="py-32 overflow-hidden">
  <div class="max-w-7xl mx-auto px-6">
    
    <!-- Header Minimaliste -->
    <div class="mb-24 flex flex-col md:flex-row items-baseline gap-6 border-b border-black/50 dark:border-white/50 pb-12">
      <h2 class="text-7xl md:text-9xl font-black text-black dark:text-white tracking-tighter uppercase">
        {stackT.title}
      </h2>
      <p class="text-xl font-light text-gray-900 dark:text-gray-400 uppercase tracking-[0.3em]">
        {stackT.subtitle}
      </p>
    </div>

    <!-- Bento Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-black/50 dark:border-white/50">
      {#each categoriesData as category, i (category.key)}
        <div 
          class="group relative p-10 border-r border-b border-black/50 dark:border-white/50 transition-all duration-500 hover:bg-gray-50 dark:hover:bg-gray-900/40"
          use:fadeInOnScroll
          style="transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); opacity: 0; transform: translateY(40px); transition-delay: {i * 0.1}s"
        >
          <!-- Category Index -->
          <div class="mb-6 flex justify-between items-center">
            <h3 class="text-xs font-bold uppercase tracking-[0.4em] text-black dark:text-white">
                {stackT.categories[category.key].title}
            </h3>
            <span class="text-xs font-mono text-gray-300 dark:text-gray-700">0{i+1}</span>
          </div>

          {#each category.subsections as sub}
            <div class="mb-6 last:mb-0">
              <p class="text-[9px] uppercase font-bold text-gray-900 dark:text-gray-400 tracking-widest mb-6 flex items-center gap-2">
                <span class="w-2 h-2 bg-black dark:bg-white rounded-full"></span>
                {stackT.categories[category.key][sub.subtitleKey]}
              </p>
              
              <div class="flex flex-wrap gap-3">
                {#each sub.items as skillName}
                  <div class="group/item flex items-center gap-3 px-2 py-1 border border-black/10 dark:border-white/5 bg-white dark:bg-gray-900 rounded-full hover:border-black dark:hover:border-white hover:invert transition-all duration-300">
                    <Icon 
                      icon={skillIcons[skillName]} 
                      class="text-sm text-black dark:text-gray-200 group-hover/item:text-white dark:group-hover/item:text-black" 
                    />
                    <span class="text-xs tracking-tighter text-black dark:text-gray-200">
                      {resolveSkillName(skillName)}
                    </span>
                  </div>
                {/each}
              </div>
            </div>
          {/each}

          <!-- Hover Decoration -->
          <div class="absolute bottom-0 left-0 w-0 h-1 bg-black dark:bg-white group-hover:w-full transition-all duration-700"></div>
        </div>
      {/each}
    </div>

    <!-- Background Decoration (Brutalist Lines) -->
    <div class="mt-24 grid grid-cols-4 h-px bg-black/5 dark:bg-white/5">
        <div class="border-r border-black/5 dark:border-white/5"></div>
        <div class="border-r border-black/5 dark:border-white/5"></div>
        <div class="border-r border-black/5 dark:border-white/5"></div>
    </div>
  </div>
</section>

<style>
    :global(.group\/item:hover svg) {
        filter: invert(1);
    }
</style>