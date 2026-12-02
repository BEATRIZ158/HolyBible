import { useCallback, useEffect, useRef, useState } from 'react';

type SidebarViewport = 'desktop' | 'medium' | 'mobile';

const desktopQuery = '(min-width: 1024px)';
const mediumQuery = '(min-width: 768px)';

function getSidebarViewport(): SidebarViewport {
    if (typeof window === 'undefined') {
        return 'desktop';
    }

    if (window.matchMedia(desktopQuery).matches) {
        return 'desktop';
    }

    if (window.matchMedia(mediumQuery).matches) {
        return 'medium';
    }

    return 'mobile';
}

function shouldCollapse(viewport: SidebarViewport) {
    return viewport !== 'desktop';
}

export function useResponsiveSidebar() {
    const [initialViewport] = useState<SidebarViewport>(getSidebarViewport);
    const viewportRef = useRef<SidebarViewport>(initialViewport);
    const [collapsed, setCollapsed] = useState(() => shouldCollapse(initialViewport));

    useEffect(() => {
        const desktopMediaQuery = window.matchMedia(desktopQuery);
        const mediumMediaQuery = window.matchMedia(mediumQuery);

        function syncSidebarViewport() {
            const nextViewport = getSidebarViewport();

            if (nextViewport === viewportRef.current) {
                return;
            }

            viewportRef.current = nextViewport;
            setCollapsed(shouldCollapse(nextViewport));
        }

        desktopMediaQuery.addEventListener('change', syncSidebarViewport);
        mediumMediaQuery.addEventListener('change', syncSidebarViewport);

        syncSidebarViewport();

        return () => {
            desktopMediaQuery.removeEventListener('change', syncSidebarViewport);
            mediumMediaQuery.removeEventListener('change', syncSidebarViewport);
        };
    }, []);

    const toggleCollapsed = useCallback(() => {
        setCollapsed((previous) => !previous);
    }, []);

    return {
        collapsed,
        toggleCollapsed,
    };
}
