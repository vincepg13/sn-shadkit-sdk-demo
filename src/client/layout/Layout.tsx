/* eslint-disable no-restricted-globals */
import { ThemeSwitch } from '@/layout/ThemeSwitch';
import { WidthSwitch } from '@/layout/WidthSwitch';
import { Link, Outlet, useLocation } from 'react-router';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTheme } from '@/context/theme-context';

export default function Layout() {
  const { width } = useTheme();
  const location = useLocation();
  const pageName = location.pathname.split('/')[1] || '/';

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <main className="flex flex-col flex-1 p-4 gap-4">
        <div className="flex justify-between items-center w-full gap-1">
          <WidthSwitch />
          <Tabs value={pageName} className="w-full max-w-3xl">
            <TabsList className="w-full">
              <TabsTrigger value="/" asChild>
                <Link to="/">Home</Link>
              </TabsTrigger>
              <TabsTrigger value="table" asChild>
                <Link to="/table">Table Demo</Link>
              </TabsTrigger>
              <TabsTrigger value="form" asChild>
                <Link to="/form/table/x_659318_react_demo/id/-1?view=quick_load">Form Demo</Link>
              </TabsTrigger>
              <TabsTrigger value="user" asChild>
                <Link to="/user">User Demo</Link>
              </TabsTrigger>
              {/* <TabsTrigger value="script" asChild>
                <Link to="/script">Script Demo</Link>
              </TabsTrigger> */}
              <TabsTrigger value="watcher" asChild>
                <Link to="/watcher">Watcher Demo</Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <ThemeSwitch />
        </div>
        <div className={width === 'fixed' ? 'max-w-7xl w-full mx-auto' : 'w-full'}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
