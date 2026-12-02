import React, { useEffect, useContext, useState } from 'react';
import './App.css';
import SimpleLeaderboard from './components/SimpleLeaderboard';
import SimpleGamesList from './components/SimpleGamesList';
import SimpleThemeToggle from './components/SimpleThemeToggle';
import SimpleSummaryCards from './components/SimpleSummaryCards';
import SimpleTeamStatistics from './components/SimpleTeamStatistics';
import SimplePlayerPerformance from './components/SimplePlayerPerformance';
import SimpleGamesCalendar from './components/SimpleGamesCalendar';
import TournamentChampion from './components/TournamentChampion';
import SummerTournamentChampion from './components/SummerTournamentChampion';
import TournamentSummaryCards from './components/TournamentSummaryCards';
import TournamentLeaderboard from './components/TournamentLeaderboard';
import TournamentPlayerPerformance from './components/TournamentPlayerPerformance';
import TournamentGamesCalendar from './components/TournamentGamesCalendar';
import TournamentTeamStatistics from './components/TournamentTeamStatistics';
import TournamentGamesList from './components/TournamentGamesList';
import LanguageSelector from './components/LanguageSelector';
import YearSelector from './components/YearSelector';
import ViewSelector from './components/ViewSelector';
import ErrorBoundary from './components/ErrorBoundary';
import { useTranslation } from 'react-i18next';
import Logger from './utils/logger';
import { YearContext } from './utils/YearContext';
import { ViewContext, VIEWS } from './utils/ViewContext';
import { getGamesDataForYear } from './utils/dataUtils';
import tournamentData2026 from './data/tournament_summer_2026.json';

// Seasons that have concluded get a final-results champion banner.
// Add a year here when its tournament is closed.
const CONCLUDED_YEARS = [2025, 2026];

function App() {
  const { t } = useTranslation();
  const { selectedYear } = useContext(YearContext);
  const { activeView } = useContext(ViewContext);
  const currentYearData = getGamesDataForYear(selectedYear);
  const [navOpen, setNavOpen] = useState(false);

  // Log application startup and lifecycle events
  useEffect(() => {
    // Guard against SSR/server-side rendering
    const safeNavigatorAccess = () => {
      if (typeof navigator === 'undefined') {
        return { userAgent: 'Unknown', language: 'en' };
      }
      return {
        userAgent: navigator.userAgent || 'Unknown',
        language: navigator.language || 'en'
      };
    };

    const safeWindowAccess = () => {
      if (typeof window === 'undefined') {
        return { width: 0, height: 0 };
      }
      return {
        width: window.innerWidth || 0,
        height: window.innerHeight || 0
      };
    };

    const navInfo = safeNavigatorAccess();
    const viewportInfo = safeWindowAccess();

    Logger.info('Partners Competition App started', {
      timestamp: new Date().toISOString(),
      userAgent: navInfo.userAgent,
      language: navInfo.language,
      viewport: viewportInfo
    });

    // Log when app component mounts
    Logger.event('app_mounted, echo: ' + import.meta.env.VITE_ECHO);

    // Clean up function for when component unmounts
    return () => {
      Logger.event('app_unmounting');
      Logger.flush();
    };
  }, []);

  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand">{t('app.title')}</span>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="main-navbar"
            aria-expanded={navOpen}
            aria-label={t('nav.menu')}
            onClick={() => setNavOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            id="main-navbar"
            className={`collapse navbar-collapse justify-content-lg-end${navOpen ? ' show' : ''}`}
          >
            <div className="d-flex flex-wrap align-items-center gap-2 py-2 py-lg-0">
            <ErrorBoundary name="ViewSelector">
              <ViewSelector />
            </ErrorBoundary>
            {activeView === VIEWS.SEASON && (
              <ErrorBoundary name="YearSelector">
                <YearSelector />
              </ErrorBoundary>
            )}
            <ErrorBoundary name="LanguageSelector">
              <LanguageSelector />
            </ErrorBoundary>
            <ErrorBoundary name="ThemeToggle">
              <SimpleThemeToggle />
            </ErrorBoundary>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="container">
        {activeView === VIEWS.TOURNAMENT ? (
          <>
            {/* Final results banner — the summer tournament has concluded */}
            <ErrorBoundary name="SummerTournamentChampion">
              <SummerTournamentChampion gameData={tournamentData2026} />
            </ErrorBoundary>

            <ErrorBoundary name="TournamentSummaryCards">
              <TournamentSummaryCards gameData={tournamentData2026} />
            </ErrorBoundary>

            <div className="row">
              <div className="col-md-12">
                <ErrorBoundary name="TournamentLeaderboard">
                  <TournamentLeaderboard gameData={tournamentData2026} />
                </ErrorBoundary>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <ErrorBoundary name="TournamentPlayerPerformance">
                  <TournamentPlayerPerformance gameData={tournamentData2026} />
                </ErrorBoundary>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <ErrorBoundary name="TournamentGamesCalendar">
                  <TournamentGamesCalendar gameData={tournamentData2026} />
                </ErrorBoundary>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <ErrorBoundary name="TournamentTeamStatistics">
                  <TournamentTeamStatistics gameData={tournamentData2026} />
                </ErrorBoundary>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <ErrorBoundary name="TournamentGamesList">
                  <TournamentGamesList gameData={tournamentData2026} />
                </ErrorBoundary>
              </div>
            </div>
          </>
        ) : (
        <>
        {/* Final results banner — only shown for concluded years */}
        {CONCLUDED_YEARS.includes(selectedYear) && (
          <ErrorBoundary name="TournamentChampion">
            <TournamentChampion gameData={currentYearData} year={selectedYear} />
          </ErrorBoundary>
        )}

        {/* First row: Summary Cards (Current leader, Best team, Game statistics) */}
        <ErrorBoundary name="SummaryCards">
          <SimpleSummaryCards gameData={currentYearData} />
        </ErrorBoundary>

        {/* Second component: Leaderboard */}
        <div className="row">
          <div className="col-md-12">
            <ErrorBoundary name="Leaderboard">
              <SimpleLeaderboard gameData={currentYearData} />
            </ErrorBoundary>
          </div>
        </div>

        {/* Third component: Player Performance Analysis */}
        <div className="row">
          <div className="col-md-12">
            <ErrorBoundary name="PlayerPerformanceAnalysis">
              <SimplePlayerPerformance gameData={currentYearData} />
            </ErrorBoundary>
          </div>
        </div>

        {/* Fourth component: Game Calendar */}
        <div className="row">
          <div className="col-md-12">
            <ErrorBoundary name="GamesCalendar">
              <SimpleGamesCalendar gameData={currentYearData} />
            </ErrorBoundary>
          </div>
        </div>

        {/* Fifth component: Team Statistics */}
        <div className="row">
          <div className="col-md-12">
            <ErrorBoundary name="TeamStatistics">
              <SimpleTeamStatistics gameData={currentYearData} />
            </ErrorBoundary>
          </div>
        </div>

        {/* Sixth component: Recent Game Outcomes */}
        <div className="row">
          <div className="col-md-12">
            <ErrorBoundary name="GamesList">
              <SimpleGamesList gameData={currentYearData} />
            </ErrorBoundary>
          </div>
        </div>
        </>
        )}
      </div>
      
      <footer className="bg-light text-center text-muted py-3 mt-4">
        <div className="container">
          <small>{t('app.footer', { year: new Date().getFullYear() })}</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
