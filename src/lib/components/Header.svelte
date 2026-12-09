<script>
    import { onMount } from "svelte";
    import { fade } from "svelte/transition";
    import ThemeToggle from "../ThemeToggle.svelte";
    import Icon from "@iconify/svelte";
    import { lang, t, toggleLang } from "$lib/i18n/store.js";

    let isMenuOpen = false;
    let activeSection = "hero";
    let isScrolled = false;

    const sections = ["hero", "about", "services", "skills", "experiences", "projects", "contact"];

    $: sectionLabels = $t.nav;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
    }

    onMount(() => {
        const handleScroll = () => {
            isScrolled = window.scrollY > 20;
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        activeSection = entry.target.id;
                    }
                });
            },
            { threshold: 0.3 }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    });
</script>

<header class="fixed top-0 left-0 right-0 z-[100] transition-all duration-700 bg-white dark:bg-zinc-950 border-b border-gray-200 dark:border-gray-800">
    <!-- Conteneur centré avec largeur maximale -->
    <div class="max-w-7xl mx-auto px-6">
        <div class="relative flex items-center justify-between w-full py-3 transition-all duration-500">
            <!-- Logo -->
            <a href="/#hero" class="flex items-center gap-3 group">
                <div class="w-8 h-8 bg-black rounded-full flex items-center justify-center transition-transform group-hover:rotate-[360deg] duration-700">
                    <img src="logo.png" alt="Logo" />
                </div>
            </a>

            <!-- Desktop Nav -->
            <nav class="hidden md:flex items-center gap-2">
                {#each Object.entries(sectionLabels) as [id, label]}
                    <a 
                        href={`/#${id}`}
                        class="px-4 py-2 text-xs font-semibold transition-all duration-300 relative group {activeSection === id ? 'text-black dark:text-white' : 'text-gray-400 hover:text-black dark:hover:text-white'}"
                    >
                        {label}
                    </a>
                {/each}
                
                <div class="w-px h-4 bg-black/10 dark:bg-white/10 mx-2"></div>
                <ThemeToggle />

                <!-- Switch FR / EN -->
                <button
                    on:click={toggleLang}
                    class="ml-2 flex items-center gap-1 px-2 py-1 rounded-full border border-gray-200 dark:border-gray-700 text-[11px] font-semibold tracking-wider transition-colors hover:border-black dark:hover:border-white"
                    aria-label="Changer de langue"
                >
                    <span class={$lang === "fr" ? "text-black dark:text-white" : "text-gray-400"}>FR</span>
                    <span class="text-gray-300 dark:text-gray-600">/</span>
                    <span class={$lang === "en" ? "text-black dark:text-white" : "text-gray-400"}>EN</span>
                </button>
            </nav>

            <!-- Mobile Actions -->
            <div class="flex md:hidden items-center gap-3">
                <button
                    on:click={toggleLang}
                    class="px-2 py-1 rounded-full border border-gray-200 dark:border-gray-700 text-[11px] font-semibold"
                    aria-label="Changer de langue"
                >
                    <span class={$lang === "fr" ? "text-black dark:text-white" : "text-gray-400"}>FR</span>
                    <span class="text-gray-300 dark:text-gray-600">/</span>
                    <span class={$lang === "en" ? "text-black dark:text-white" : "text-gray-400"}>EN</span>
                </button>
                <ThemeToggle />
                <button 
                    on:click={toggleMenu}
                    class="p-2 text-black dark:text-white"
                >
                    <Icon icon={isMenuOpen ? "ph:x-thin" : "ph:list-thin"} class="w-8 h-8" />
                </button>
            </div>
        </div>
    </div>

    <!-- Mobile Menu Overlay -->
    {#if isMenuOpen}
        <div 
            class="fixed inset-0 bg-white dark:bg-gray-950 z-[-1] flex flex-col items-center justify-center gap-8"
            transition:fade={{ duration: 300 }}
        >
            {#each Object.entries(sectionLabels) as [id, label]}
                <a 
                    href="/#{id}" 
                    on:click={toggleMenu}
                    class="text-4xl font-black uppercase tracking-tighter text-black dark:text-white hover:text-transparent transition-all"
                    style="-webkit-text-stroke: 1px currentColor;"
                >
                    {label}
                </a>
            {/each}
        </div>
    {/if}
</header>

<style>
    :global(html) {
        scroll-behavior: smooth;
    }
</style>