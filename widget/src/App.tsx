import { OwnerProvider } from './context/OwnerContext';
import { TravelGuideWidget } from './components/TravelGuideWidget';

export default function App() {
  return (
    <OwnerProvider>
      <TravelGuideWidget />
    </OwnerProvider>
  );
}
