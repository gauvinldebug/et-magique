// Un clic sur une vignette de vidéo lance la vidéo ici même, dans le lecteur YouTube (youtube-nocookie.com).
// Rien n'est chargé depuis YouTube avant ce clic. Ctrl/Cmd-clic ou clic du milieu : la vidéo s'ouvre sur youtube.com.
// Les vues dans le lecteur intégré comptent pour la chaîne.
export function brancherLecteurs() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a.thumb[href*="youtube.com/watch?v="]');
    if (!a) return;
    const id = new URL(a.href).searchParams.get('v');
    if (!id || !/^[\w-]{11}$/.test(id)) return;
    e.preventDefault();
    const cadre = document.createElement('div');
    cadre.className = a.className + ' joue';
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    f.title = a.getAttribute('aria-label') || 'Vidéo YouTube';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    cadre.append(f);
    a.replaceWith(cadre);
    (window as any).umami?.track('video-lue-sur-site', { id });
  });
}
