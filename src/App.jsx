import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@layouts/AppLayout';
import { HomePage } from '@pages/HomePage';
import { ProvidersPage } from '@pages/ProvidersPage';
import { ProviderDetailsPage } from '@pages/ProviderDetailsPage';
import { ChatPage } from '@pages/ChatPage';
import { SettingsPage } from '@pages/SettingsPage';
import { AboutPage } from '@pages/AboutPage';

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="providers" element={<ProvidersPage />} />
        <Route path="providers/:id" element={<ProviderDetailsPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
}
