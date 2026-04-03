import { FilterProvider } from './context/FilterContext';
import { AppShell } from './components/layout/AppShell';
import { GlobalFilterBar } from './components/filter/GlobalFilterBar';
import { HomepageCanvas } from './components/layout/HomepageCanvas';
import { AppHomepage } from './pages/AppHomepage';

export default function App() {
  return (
    <FilterProvider>
      <AppShell>
        <GlobalFilterBar />
        <HomepageCanvas>
          <AppHomepage />
        </HomepageCanvas>
      </AppShell>
    </FilterProvider>
  );
}
