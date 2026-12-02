import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../utils/ThemeContext';
import i18n from '../../utils/i18n';
import SummerTournamentChampion from '../../components/SummerTournamentChampion';
import tournamentData2026 from '../../data/tournament_summer_2026.json';
import { processTournamentData, getTournamentTeamStatistics } from '../../utils/tournamentUtils';

const renderWithProviders = (component) =>
  render(<ThemeProvider>{component}</ThemeProvider>);

describe('SummerTournamentChampion', () => {
  beforeEach(() => {
    i18n.changeLanguage('da');
  });

  it('shows the concluded title and badge', () => {
    renderWithProviders(<SummerTournamentChampion gameData={tournamentData2026} />);
    expect(screen.getByText(/Sommerturnering 2026 — Slutresultater/)).toBeInTheDocument();
    expect(screen.getByText('Turnering Afsluttet')).toBeInTheDocument();
  });

  it('shows the English title when the language is English', () => {
    i18n.changeLanguage('en');
    renderWithProviders(<SummerTournamentChampion gameData={tournamentData2026} />);
    expect(screen.getByText(/Summer Tournament 2026 — Final Results/)).toBeInTheDocument();
  });

  it('shows the champion with the top cumulative score', () => {
    const champion = processTournamentData(tournamentData2026).players[0];
    renderWithProviders(<SummerTournamentChampion gameData={tournamentData2026} />);
    expect(screen.getByRole('heading', { name: champion.name })).toBeInTheDocument();
    expect(screen.getByText(String(champion.cumulativeScore))).toBeInTheDocument();
  });

  it('shows the best team', () => {
    const bestTeam = getTournamentTeamStatistics(tournamentData2026)[0];
    renderWithProviders(<SummerTournamentChampion gameData={tournamentData2026} />);
    expect(screen.getByText(bestTeam.players.join(' & '))).toBeInTheDocument();
  });

  it('shows the total game count and date range', () => {
    renderWithProviders(<SummerTournamentChampion gameData={tournamentData2026} />);
    expect(screen.getByText(/40 spil spillet/)).toBeInTheDocument();
    expect(screen.getByText(/2026-07-23/)).toBeInTheDocument();
    expect(screen.getByText(/2026-07-27/)).toBeInTheDocument();
  });

  it('renders nothing when there are no games', () => {
    const { container } = renderWithProviders(<SummerTournamentChampion gameData={[]} />);
    expect(container.querySelector('.card')).toBeNull();
  });
});
