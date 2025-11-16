import { Routes, Route } from 'react-router-dom';
import OnboardingPage from '../pages/OnboardingPage';
import EditorPage from '../pages/EditorPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<OnboardingPage />} />
      <Route path="/editor" element={<EditorPage />} />
    </Routes>
  );
}
