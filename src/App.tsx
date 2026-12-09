import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AchievementToast } from './components/feedback/AchievementToast';
import { MasteryLevelUpToast } from './components/mastery/MasteryLevelUpToast';
import { MissionCompleteToast } from './components/missions/MissionCompleteToast';
import { Spinner } from './components/common/Spinner';
import { HomePage } from './pages/HomePage';
import { useSeoSync } from './i18n/useSeoSync';
import { AuthProvider } from './providers/AuthProvider';
import { SyncProvider } from './providers/SyncProvider';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { MergeDialog } from './components/auth/MergeDialog';

const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const CapitalQuizPage = lazy(() =>
  import('./pages/CapitalQuizPage').then((m) => ({ default: m.CapitalQuizPage })),
);
const ResultsPage = lazy(() => import('./pages/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const StatsPage = lazy(() => import('./pages/StatsPage').then((m) => ({ default: m.StatsPage })));
const LearnPage = lazy(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const LearnCountryPage = lazy(() =>
  import('./pages/LearnCountryPage').then((m) => ({ default: m.LearnCountryPage })),
);
const MissionsPage = lazy(() => import('./pages/MissionsPage').then((m) => ({ default: m.MissionsPage })));
const WorldPage = lazy(() => import('./pages/WorldPage').then((m) => ({ default: m.WorldPage })));
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage })),
);
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const LocaleHomeRoute = lazy(() =>
  import('./pages/seo/LocaleHomePage').then((m) => ({ default: m.LocaleHomeRoute })),
);
const CountrySlugPage = lazy(() =>
  import('./pages/seo/CountryPage').then((m) => ({ default: m.CountrySlugPage })),
);
const LoginPage = lazy(() => import('./pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import('./pages/auth/SignupPage').then((m) => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() =>
  import('./pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })),
);
const ResetPasswordPage = lazy(() =>
  import('./pages/auth/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })),
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const PrivacyPage = lazy(() => import('./pages/legal/LegalPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/legal/LegalPage').then((m) => ({ default: m.TermsPage })));
const AccountPage = lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })));
const OnlinePage = lazy(() => import('./pages/OnlinePage').then((m) => ({ default: m.OnlinePage })));
const DuelMatchPage = lazy(() =>
  import('./pages/duel/DuelMatchPage').then((m) => ({ default: m.DuelMatchPage })),
);
const DuelBotSetupPage = lazy(() =>
  import('./pages/duel/DuelBotSetupPage').then((m) => ({ default: m.DuelBotSetupPage })),
);
const DuelBotMatchPage = lazy(() =>
  import('./pages/duel/DuelBotMatchPage').then((m) => ({ default: m.DuelBotMatchPage })),
);

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner />
    </div>
  );
}

function AppShell() {
  useSeoSync();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <AchievementToast />
      <MasteryLevelUpToast />
      <MissionCompleteToast />
      <MergeDialog />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/capitals" element={<CapitalQuizPage />} />
            <Route path="/online" element={<OnlinePage />} />
            <Route path="/1vs1" element={<Navigate to="/online" replace />} />
            <Route path="/1vs1/computer" element={<DuelBotSetupPage />} />
            <Route path="/1vs1/computer/:difficulty" element={<DuelBotMatchPage />} />
            <Route
              path="/1vs1/:code"
              element={
                <ProtectedRoute>
                  <DuelMatchPage />
                </ProtectedRoute>
              }
            />
            <Route path="/missions" element={<MissionsPage />} />
            <Route path="/world" element={<WorldPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/:code" element={<LearnCountryPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/:locale" element={<LocaleHomeRoute />} />
            <Route path="/it/bandiere/:slug" element={<CountrySlugPage locale="it" />} />
            <Route path="/en/flags/:slug" element={<CountrySlugPage locale="en" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SyncProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </SyncProvider>
    </AuthProvider>
  );
}
