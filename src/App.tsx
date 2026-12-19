import { AppProvider, useApp } from './context/AppContext';
import { AiSymptomCheckerScreen } from './screens/AiSymptomCheckerScreen';
import { DiagnosticBookingScreen } from './screens/DiagnosticBookingScreen';
import { HealthInsuranceScreen } from './screens/HealthInsuranceScreen';
import { HealthRecordsScreen } from './screens/HealthRecordsScreen';
import { HomeHubScreen } from './screens/HomeHubScreen';
import { HomeNursingScreen } from './screens/HomeNursingScreen';
import { MedicalEquipmentScreen } from './screens/MedicalEquipmentScreen';
import { PharmacyCartScreen } from './screens/PharmacyCartScreen';
import { ProfileScreen } from './screens/ProfileScreen';

function ScreenRouter() {
  const { screen } = useApp();

  switch (screen) {
    case 'home':
      return <HomeHubScreen />;
    case 'pharmacy':
      return <PharmacyCartScreen />;
    case 'diagnostics':
      return <DiagnosticBookingScreen />;
    case 'nursing':
      return <HomeNursingScreen />;
    case 'equipment':
      return <MedicalEquipmentScreen />;
    case 'symptom-checker':
      return <AiSymptomCheckerScreen />;
    case 'records':
      return <HealthRecordsScreen />;
    case 'insurance':
      return <HealthInsuranceScreen />;
    case 'profile':
      return <ProfileScreen />;
    default:
      return <HomeHubScreen />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
