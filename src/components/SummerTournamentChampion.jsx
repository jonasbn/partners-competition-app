import React from 'react';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { processTournamentData, getTournamentTeamStatistics } from '../utils/tournamentUtils';
import SimpleAvatarWithHover from './SimpleAvatarWithHover';
import { getRankBasedAvatar } from '../utils/simpleAvatarUtils';

const SummerTournamentChampion = ({ gameData }) => {
  const { t } = useTranslation();

  const { champion, bestTeam, totalGames, dateRange, dataError } = React.useMemo(() => {
    try {
      const leaderboardData = processTournamentData(gameData);
      const players = leaderboardData.players || [];
      const games = leaderboardData.games;
      const teamStats = getTournamentTeamStatistics(gameData);

      let computedDateRange = null;

      if (games.length > 0) {
        const dates = games.map(g => g.gameDate).sort();
        computedDateRange = { start: dates[0], end: dates[dates.length - 1] };
      }

      return {
        champion: players.length > 0 ? players[0] : null,
        bestTeam: teamStats.length > 0 ? teamStats[0] : null,
        totalGames: games.length,
        dateRange: computedDateRange,
        dataError: null
      };
    } catch (error) {
      console.error('Error loading tournament data:', error);

      return {
        champion: null,
        bestTeam: null,
        totalGames: 0,
        dateRange: null,
        dataError: error.message
      };
    }
  }, [gameData]);

  if (dataError) {
    return (
      <div className="alert alert-danger mb-4">
        <strong>{t('tournament.champion.noData')}:</strong> {dataError}
      </div>
    );
  }

  if (!champion || !bestTeam) {
    return null;
  }

  return (
    <div className="card border-warning mb-4" style={{ background: 'var(--bs-warning-bg-subtle, #fff9e6)' }}>
      <div className="card-header bg-warning text-dark text-center py-3">
        <h2 className="mb-1 fw-bold">{t('tournament.champion.title')}</h2>
        <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap">
          <span className="badge bg-dark fs-6">{t('tournament.champion.concluded')}</span>
          {dateRange && (
            <span className="text-dark">
              {t('tournament.champion.dateRange', { start: dateRange.start, end: dateRange.end })}
            </span>
          )}
          <span className="text-dark fw-semibold">
            {t('tournament.champion.totalGames', { count: totalGames })}
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="row g-4 justify-content-center">

          {/* Champion */}
          <div className="col-md-5">
            <div className="card h-100 border-success text-center shadow-sm">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">🏆 {t('tournament.champion.champion')}</h4>
              </div>
              <div className="card-body d-flex flex-column align-items-center justify-content-center py-4">
                <div className="mb-3">
                  <SimpleAvatarWithHover
                    playerName={champion.name}
                    avatarSrc={getRankBasedAvatar(champion.name, 1, champion.gamesPlayed)}
                    size={90}
                  />
                </div>
                <h3 className="text-success fw-bold mb-2">{champion.name}</h3>
                <div className="display-5 text-success fw-bold mb-1">
                  {champion.cumulativeScore}
                </div>
                <div className="text-muted mb-3">{t('tournament.champion.points')}</div>
                <div className="d-flex gap-4 text-center">
                  <div>
                    <div className="h5 text-success mb-0">{champion.wins}</div>
                    <small className="text-muted">{t('tournament.champion.wins')}</small>
                  </div>
                  <div>
                    <div className="h5 text-success mb-0">{(champion.winRate || 0).toFixed(1)}%</div>
                    <small className="text-muted">{t('tournament.champion.winRate')}</small>
                  </div>
                  <div>
                    <div className="h5 text-success mb-0">{champion.gamesPlayed}</div>
                    <small className="text-muted">{t('tournament.champion.gamesPlayed')}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Best Team */}
          <div className="col-md-5">
            <div className="card h-100 border-warning text-center shadow-sm">
              <div className="card-header bg-warning text-dark">
                <h4 className="mb-0">🥇 {t('tournament.champion.bestTeam')}</h4>
              </div>
              <div className="card-body d-flex flex-column align-items-center justify-content-center py-4">
                <div className="mb-3 d-flex gap-3 justify-content-center">
                  {bestTeam.players.map((player) => (
                    <SimpleAvatarWithHover
                      key={player}
                      playerName={player}
                      avatarSrc={getRankBasedAvatar(player, 1)}
                      size={90}
                    />
                  ))}
                </div>
                <h3 className="text-warning fw-bold mb-2">{bestTeam.players.join(' & ')}</h3>
                <div className="display-5 text-warning fw-bold mb-1">
                  {bestTeam.wins}
                </div>
                <div className="text-muted mb-3">{t('tournament.champion.wins')}</div>
                <div className="d-flex gap-4 text-center">
                  <div>
                    <div className="h5 text-warning mb-0">{bestTeam.totalPoints}</div>
                    <small className="text-muted">{t('tournament.champion.points')}</small>
                  </div>
                  <div>
                    <div className="h5 text-warning mb-0">{(bestTeam.winRate || 0).toFixed(1)}%</div>
                    <small className="text-muted">{t('tournament.champion.winRate')}</small>
                  </div>
                  <div>
                    <div className="h5 text-warning mb-0">{bestTeam.gamesPlayed}</div>
                    <small className="text-muted">{t('tournament.champion.gamesPlayed')}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

SummerTournamentChampion.propTypes = {
  gameData: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default SummerTournamentChampion;
