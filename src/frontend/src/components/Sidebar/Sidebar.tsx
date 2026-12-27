import './sidebar.css';
import Logo from '../../assets/images/icons/holybible-icon.svg';
import SidebarItem from './SidebarItem';
import { useResponsiveSidebar } from '../../hooks/useResponsiveSidebar';
import { Home, BookOpen, Compass, Sun, CalendarDays, Bookmark, SlidersHorizontal, ChevronsLeft, ChevronsRight, type LucideIcon } from 'lucide-react';
import { useRef, type KeyboardEvent } from 'react';

type SidebarItemId =
    | 'home'
    | 'bible'
    | 'explore'
    | 'devotionals'
    | 'reading-plans'
    | 'favorites'
    | 'settings';

interface MenuItem {
    id: SidebarItemId;
    label: string;
    icon: LucideIcon;
    to: string;
    end?: boolean;
}

const menuItems: MenuItem[] = [
    { id: 'home', label: 'Início', icon: Home, to: '/', end: true },
    { id: 'bible', label: 'Bíblia', icon: BookOpen, to: '/biblia' },
    { id: 'explore', label: 'Explore', icon: Compass, to: '/explore' },
    { id: 'devotionals', label: 'Devocionais', icon: Sun, to: '/devocionais' },
    { id: 'reading-plans', label: 'Planos de Leitura', icon: CalendarDays, to: '/planos-de-leitura' },
    { id: 'favorites', label: 'Favoritos', icon: Bookmark, to: '/favoritos' },
];

const settingsItem: MenuItem = { id: 'settings', label: 'Configurações', icon: SlidersHorizontal, to: '/configuracoes' };

function Sidebar() {
    const { collapsed, toggleCollapsed } = useResponsiveSidebar();
    const sidebarItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
    const sidebarItemCount = menuItems.length + 1;

    function handleSidebarItemKeyDown(event: KeyboardEvent<HTMLAnchorElement>, currentIndex: number) {
        const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;

        if (direction === 0) {
            return;
        }

        const nextIndex = (currentIndex + direction + sidebarItemCount) % sidebarItemCount;
        const nextItem = sidebarItemRefs.current[nextIndex];

        if (!nextItem) {
            return;
        }

        event.preventDefault();
        nextItem.focus();
    }

    return (
        <aside 
            id="sidebar" 
            className={`sidebar${collapsed ? ' collapsed' : ''}`}>

            {/* Sidebar Header */}
            <header className="sidebar-header">
                <div className="sidebar-brand">

                    <img className="sidebar-logo" src={Logo} alt="Logo HolyBible" />

                    <div className="sidebar-brand-info">
                        <h1 className="sidebar-title">
                            HolyBible
                        </h1>

                        <span className="sidebar-subtitle">
                            LEITURA & ESTUDO
                        </span>
                    </div>

                </div>
            </header>

            {/* Sidebar Content */}
            <div className="sidebar-content">

                <nav id="sidebar-navigation"
                     className="sidebar-navigation"
                     aria-label='Navegação principal'>
                        {menuItems.map((item, index) => (
                            <SidebarItem
                                key={item.id}
                                {...item}
                                ref={(element) => {
                                    sidebarItemRefs.current[index] = element;
                                }}
                                onKeyDown={(event) => handleSidebarItemKeyDown(event, index)}
                            />
                        ))}
                </nav>

                <div className="sidebar-settings">
                    <nav aria-label="Configurações">
                        <SidebarItem
                            {...settingsItem}
                            ref={(element) => {
                                sidebarItemRefs.current[menuItems.length] = element;
                            }}
                            onKeyDown={(event) => handleSidebarItemKeyDown(event, menuItems.length)}
                        />
                    </nav>

                    <hr className="sidebar-divider" />
                </div>

            </div>

            {/* Sidebar Footer */}
            <footer className="sidebar-footer">
                <div className="sidebar-footer-content" aria-hidden={collapsed}>
                    <span className="sidebar-footer-label">VERSÍCULO DO DIA</span>
                    <p>“Lâmpada para os meus pés é tua palavra e luz para o meu caminho.”</p>
                    <span>SALMOS 119:105</span>
                </div>

                <div className="sidebar-footer-mini" aria-hidden={!collapsed}>
                    <span className="sidebar-footer-quote">“</span>
                    <span className="sidebar-footer-label">DO DIA</span>
                </div>

                <button
                    type="button"
                    className="sidebar-toggle"
                    onClick={toggleCollapsed}
                    aria-controls="sidebar"
                    aria-expanded={!collapsed}
                    aria-label={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
                    title={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}>
                    {collapsed
                        ? <ChevronsRight size={24} strokeWidth={1.5} />
                        : <ChevronsLeft size={24} strokeWidth={1.5} />}
                </button>
            </footer>

        </aside>
    );
}

export default Sidebar;
