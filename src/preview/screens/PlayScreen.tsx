import { Eye, Gamepad2, PackageOpen, RotateCcw, Shield, Users } from 'lucide-react'
import { CLASS_GAME_QUESTION, HACKER_REWARD_CREDITS, SAMPLE_CLASSMATES } from '../../data/scenarios'
import { deriveRoomCode, displayInstituteName } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

export function PlayScreen() {
  const { state, dispatch } = useStudio()
  const { game } = state
  const roomCode = deriveRoomCode(state.brand.institute)
  const isHacker = game.theme === 'hacker'
  const isFriends = game.mode === 'friends'
  const isHost = isFriends && game.role === 'host'

  const standings = [
    { name: SAMPLE_CLASSMATES.primary, pts: game.miraMatchPoints, acc: game.pointsAwarded ? '100%' : '—' },
    { name: SAMPLE_CLASSMATES.second, pts: 8, acc: '80%' },
    { name: SAMPLE_CLASSMATES.third, pts: 6, acc: '60%' },
  ].sort((a, b) => b.pts - a.pts)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className={styles.heroBanner}>
        <div>
          <span className={styles.eyebrowSmall}>Game Arena · Simulated classroom</span>
          <h3 className={styles.screenHeading} style={{ fontSize: '1.1rem', marginTop: 2 }}>
            Play & learn together
          </h3>
          <p className={styles.screenSub} style={{ marginTop: 2 }}>
            {displayInstituteName(state.brand.institute)} · Friends &amp; Hacker: Professional and above
          </p>
        </div>
        <Gamepad2 size={32} color="var(--pv-primary-text)" aria-hidden="true" />
      </div>

      {/* Mode & Theme controls */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className={styles.chipRow}>
          <button
            type="button"
            className={`${styles.chip} ${game.mode === 'solo' ? styles.chipActive : ''}`}
            aria-pressed={game.mode === 'solo'}
            onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'solo' })}
          >
            Solo
          </button>
          <button
            type="button"
            className={`${styles.chip} ${game.mode === 'friends' ? styles.chipActive : ''}`}
            aria-pressed={game.mode === 'friends'}
            onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'friends' })}
          >
            <Users size={11} style={{ display: 'inline', marginRight: 3 }} aria-hidden="true" />
            Friends
          </button>
          <button
            type="button"
            className={`${styles.chip} ${game.theme === 'default' ? styles.chipActive : ''}`}
            aria-pressed={game.theme === 'default'}
            onClick={() => dispatch({ type: 'SET_GAME_THEME', theme: 'default' })}
          >
            Default
          </button>
          <button
            type="button"
            className={`${styles.chip} ${game.theme === 'hacker' ? styles.chipActive : ''}`}
            aria-pressed={game.theme === 'hacker'}
            onClick={() => dispatch({ type: 'SET_GAME_THEME', theme: 'hacker' })}
          >
            <Shield size={11} style={{ display: 'inline', marginRight: 3 }} aria-hidden="true" />
            Hacker
          </button>
        </div>

        {isFriends && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--pv-muted)' }}>
              Room code:{' '}
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--pv-ink)' }}>
                {roomCode}
              </strong>
            </span>
            <button
              type="button"
              className={`${styles.chip} ${isHost ? styles.chipActive : ''}`}
              aria-pressed={isHost}
              onClick={() =>
                dispatch({ type: 'SET_GAME_ROLE', role: isHost ? 'learner' : 'host' })
              }
            >
              <Eye size={11} style={{ display: 'inline', marginRight: 3 }} aria-hidden="true" />
              {isHost ? 'Host observing' : 'Switch to Host view'}
            </button>
          </div>
        )}
      </div>

      <div className={isHacker ? styles.hackerCard : styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: isHacker ? '#66f2c2' : 'var(--pv-primary-text)' }}>
            {isHacker ? '> HACKER ROUND // FICTIONAL CREDITS' : 'Shared class round'}
          </span>
          {isHacker && (
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#66f2c2' }}>
              {game.creditsTotal} cr
            </span>
          )}
        </div>

        {isHost ? (
          <>
            <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>
              Prompt for discussion: “{CLASS_GAME_QUESTION.spectatorPrompt}”
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {standings.map((row, idx) => (
                <div
                  key={row.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '6px 9px',
                    borderRadius: 8,
                    background: isHacker ? '#122124' : 'var(--pv-surface-soft)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  <span>
                    {idx + 1}. {row.name}
                  </span>
                  <span>
                    {row.pts + game.spectatorStage * 2} pts · {row.acc}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className={styles.actionBtn}
              style={{ minHeight: 38, fontSize: '0.78rem' }}
              onClick={() => dispatch({ type: 'ADVANCE_SPECTATOR' })}
            >
              Watch sample round ({game.spectatorStage + 1}/3)
            </button>
          </>
        ) : (
          <>
            <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>
              {CLASS_GAME_QUESTION.prompt}
            </div>
            <div className={styles.optionList}>
              {CLASS_GAME_QUESTION.options.map((opt) => {
                const selected = game.selectedOption === opt.key
                const cls =
                  selected && game.status === 'correct'
                    ? styles.optionSelectedCorrect
                    : selected && game.status === 'wrong'
                      ? styles.optionSelectedWrong
                      : ''
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={game.status === 'correct'}
                    className={`${styles.optionBtn} ${cls}`}
                    onClick={() => dispatch({ type: 'ANSWER_GAME', option: opt.key })}
                  >
                    <span className={styles.optionKey}>{opt.key}</span>
                    <span>{opt.text}</span>
                  </button>
                )
              })}
            </div>

            {game.status === 'wrong' && (
              <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
                {CLASS_GAME_QUESTION.hint}{' '}
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'RETRY_GAME' })}
                  style={{ background: 'none', border: 0, padding: 0, fontWeight: 800, color: 'inherit', textDecoration: 'underline' }}
                >
                  Try again
                </button>
              </div>
            )}

            {game.status === 'correct' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className={`${styles.feedbackBox} ${styles.feedbackOk}`}>
                  {CLASS_GAME_QUESTION.feedback} (+10 match pts)
                </div>

                {isHacker && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontSize: '0.72rem', color: '#66f2c2', fontWeight: 700 }}>
                      {game.chosenBoxIndex === null
                        ? 'Pick one mystery box:'
                        : `Opened box #${game.chosenBoxIndex + 1} (+${HACKER_REWARD_CREDITS[game.chosenBoxIndex]} fictional credits)`}
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                      {HACKER_REWARD_CREDITS.map((credit, idx) => {
                        const chosen = game.chosenBoxIndex === idx
                        const locked = game.chosenBoxIndex !== null
                        return (
                          <button
                            key={credit}
                            type="button"
                            disabled={locked}
                            onClick={() => dispatch({ type: 'OPEN_MYSTERY_BOX', boxIndex: idx })}
                            style={{
                              minHeight: 46,
                              borderRadius: 10,
                              border: chosen ? '1.5px solid #66f2c2' : '1px solid #2b6e58',
                              background: chosen ? '#173832' : '#101b1e',
                              color: '#dcfff2',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 2,
                              opacity: locked && !chosen ? 0.5 : 1,
                            }}
                          >
                            <PackageOpen size={14} aria-hidden="true" />
                            <span>{chosen ? `+${credit} cr` : `Box ${idx + 1}`}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {isFriends && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {standings.map((row, idx) => (
                      <div
                        key={row.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          padding: '5px 8px',
                          borderRadius: 8,
                          background: isHacker ? '#122124' : 'var(--pv-surface-soft)',
                        }}
                      >
                        <span>
                          {idx + 1}. {row.name}
                        </span>
                        <span>{row.pts} pts</span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                  style={{ minHeight: 38, fontSize: '0.78rem' }}
                  onClick={() => dispatch({ type: 'REPLAY_GAME' })}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Play again</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
