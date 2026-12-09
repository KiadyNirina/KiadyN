<script>
    import Icon from "@iconify/svelte";
    import { fade } from 'svelte/transition';
    import { t } from "$lib/i18n/store.js";

    $: fT = $t.footer;

    const currentYear = new Date().getFullYear();

    const navLinks = [
        { href: '/#about',       key: 'about' },
        { href: '/#services',    key: 'services' },
        { href: '/#projects',    key: 'projects' },
        { href: '/#skills',      key: 'skills' },
        { href: '/#experiences', key: 'experiences' }
    ];
</script>

<footer class="bg-gray-100 dark:bg-zinc-950 p-12 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">

        <!-- Grille d'informations -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-12 mb-10">
            <!-- Navigation -->
            <div class="space-y-6">
                <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-400">{fT.indexTitle}</h4>
                <ul class="space-y-4">
                    {#each navLinks as link}
                        <li>
                            <a href={link.href} class="text-xs font-bold uppercase tracking-widest text-black dark:text-white hover:opacity-50 transition-opacity">
                                {fT.navLinks[link.key]}
                            </a>
                        </li>
                    {/each}
                </ul>
            </div>

            <!-- Socials -->
            <div class="space-y-6">
                <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-400">{fT.socialTitle}</h4>
                <ul class="space-y-4">
                    {#each [
                        { n: 'Github', h: 'https://github.com/KiadyNirina' },
                        { n: 'LinkedIn', h: 'https://www.linkedin.com/in/kiady-nirina-rambeloson-5216592a9/' },
                        { n: 'Facebook', h: 'https://www.facebook.com/kiady.rambeloson' },
                        { n: 'Whatsapp', h: 'https://wa.me/+261335777152' }
                    ] as social}
                        <li>
                            <a href={social.h} target="_blank" class="text-xs font-bold uppercase tracking-widest text-black dark:text-white hover:opacity-50 transition-opacity">
                                {social.n}
                            </a>
                        </li>
                    {/each}
                </ul>
            </div>

            <!-- Contact Rapide -->
            <div class="col-span-2 space-y-6 md:text-right">
                <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-400">{fT.sayHelloTitle}</h4>
                <div class="space-y-2">
                    <p class="text-xl font-bold text-black dark:text-white tracking-tight">kiady142ram@gmail.com</p>
                    <p class="text-sm text-gray-400 font-mono tracking-tighter">+261 33 57 771 52</p>
                </div>
            </div>
        </div>

        <!-- Barre de copyright minimale -->
        <div class="pt-12 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-center items-center">
            <div class="flex items-center justify-center gap-4">
                <span class="text-[10px] font-mono text-gray-500 dark:text-gray-400 uppercase">{fT.rights.replace('{year}', currentYear)}</span>
            </div>
        </div>
    </div>
</footer>

<style>
    a {
        text-underline-offset: 8px;
    }
</style>