import { NavLink, Outlet } from 'react-router-dom';
import { navigationItems } from '@/config/app.config';
import { useAppStore } from '@/store/useAppStore';
import { appEnv } from '@/config/env';

export function AppFrame() {
  const themeMode = useAppStore((state) => state.themeMode);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  return (
    <div className={`app-shell theme-${themeMode}`}>
      <aside className="shell-sidebar">
        <div>
          <p className="eyebrow">Workspace</p>
          <h1>Enterprise Console</h1>
          <p className="sidebar-copy">
            基于 Webpack 5 的显式构建配置，便于继续接入微前端、老项目兼容或更复杂的打包策略。
          </p>
        </div>

        <nav className="shell-nav">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `shell-nav-item ${isActive ? 'active' : ''}`}
            >
              <span>{item.name}</span>
              <small>{item.meta}</small>
            </NavLink>
          ))}
        </nav>

        <button className="theme-toggle" type="button" onClick={toggleTheme}>
          Toggle theme
        </button>
      </aside>

      <main className="shell-main">
        <Outlet />
      </main>
    </div>
  );
}
