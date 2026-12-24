import { motion, useReducedMotion } from 'motion/react'
import { Eye, Gamepad2, PackageOpen, RotateCcw, Shield, Trophy, Users } from 'lucide-react'
import {
  CLASS_GAME_QUESTION,
  HACKER_REWARD_CREDITS,
  SAMPLE_CLASSMATES,
} from '../data/scenarios'
import { deriveRoomCode, displayInstituteName } from '../lib/formatting'
import { SectionHeading } from '../components/BrandAtoms'
import { Button, ButtonLink } from '../components/Button'
import { useStudio } from '../state/StudioProvider'
import styles from './ClassGame.module.css'

export function ClassGame() {
  const { state, dispatch } = useStudio()
  const reduceMotion = useReducedMotion()
  const { game } = state
  const instituteName = displayInstituteName(state.brand.institute)
  const roomCode = deriveRoomCode(state.brand.institute)
  const isFriends = game.mode === 'friends'
  const isHacker = game.theme === 'hacker'
  const isHost = isFriends && game.role === 'host'

  const baseStandings = [
    {
      name: SAMPLE_CLASSMATES.primary,
      pts: game.miraMatchPoints,
      accuracy: game.pointsAwarded ? '100%' : game.status === 'wrong' ? '0%' : '—',
    },
    { name: SAMPLE_CLASSMATES.second, pts: 8, accuracy: '80%' },
    { name: SAMPLE_CLASSMATES.third, pts: 6, accuracy: '60%' },
  ].sort((a, b) => b.pts - a.pts)

  return (
    <section id="game" className={`section ${styles.darkSection}`}>
      <div className="container">
        <SectionHeading
          dark
          eyebrow="Class challenge · Simulated classroom"
          title="What if Friday revision felt like a game?"
          lead="Explore Solo (all plans) or preview Friends and Hacker mode (Professional and above). Match points stay separate from learning XP, and no real invitations are sent."
        />

        <div className={styles.layout}>
          <div className={styles.controlCard}>
            <div>
              <span className={styles.groupLabel}>Mode</span>
              <div className={styles.seg} role="group" aria-label="Game mode">
                <button
                  type="button"
                  className={`${styles.segBtn} ${game.mode === 'solo' ? styles.segBtnActive : ''}`}
                  aria-pressed={game.mode === 'solo'}
                  onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'solo' })}
                >
                  <Gamepad2 size={16} aria-hidden="true" />
                  <span>Solo</span>
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${game.mode === 'friends' ? styles.segBtnActive : ''}`}
                  aria-pressed={game.mode === 'friends'}
                  onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'friends' })}
                >
                  <Users size={16} aria-hidden="true" />
                  <span>Friends</span>
                </button>
              </div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: '#b7bad9', marginTop: 6 }}>
                Friends, private rooms &amp; spectating: Professional and above.
              </span>
            </div>

            <div>
              <span className={styles.groupLabel}>In-room theme</span>
              <div className={styles.seg} role="group" aria-label="Game theme">
                <button
                  type="button"
                  className={`${styles.segBtn} ${game.theme === 'default' ? styles.segBtnActive : ''}`}
                  aria-pressed={game.theme === 'default'}
                  onClick={() => dispatch({ type: 'SET_GAME_THEME', theme: 'default' })}
                >
                  Default
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${game.theme === 'hacker' ? styles.segBtnActive : ''}`}
                  aria-pressed={game.theme === 'hacker'}
                  onClick={() => dispatch({ type: 'SET_GAME_THEME', theme: 'hacker' })}
                >
                  <Shield size={15} aria-hidden="true" />
                  <span>Hacker</span>
                </button>
              </div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: '#b7bad9', marginTop: 6 }}>
                Hacker mode: Professional and above. Academy colour styles stay independent and apply to every plan.
              </span>
            </div>

            {isFriends && (
              <div>
                <span className={styles.groupLabel}>Your role (Friends only)</span>
                <div className={styles.seg} role="group" aria-label="Participant role">
                  <button
                    type="button"
                    className={`${styles.segBtn} ${game.role === 'learner' ? styles.segBtnActive : ''}`}
                    aria-pressed={game.role === 'learner'}
                    onClick={() => dispatch({ type: 'SET_GAME_ROLE', role: 'learner' })}
                  >
                    Learner
                  </button>
                  <button
                    type="button"
                    className={`${styles.segBtn} ${game.role === 'host' ? styles.segBtnActive : ''}`}
                    aria-pressed={game.role === 'host'}
                    onClick={() => dispatch({ type: 'SET_GAME_ROLE', role: 'host' })}
                  >
                    <Eye size={15} aria-hidden="true" />
                    <span>Host observing</span>
                  </button>
                </div>
              </div>
            )}

            {isFriends && (
              <div className={styles.roomBadge}>
                <span style={{ fontSize: '0.75rem', color: '#b7bad9', fontWeight: 700 }}>
                  {instituteName} Friday room
                </span>
                <span className={styles.roomCode}>{roomCode}</span>
                <span style={{ fontSize: '0.76rem', color: '#b7bad9' }}>
                  Simulated code — no real players invited.
                </span>
              </div>
            )}

            {/* Static, non-clickable simulated friend example */}
            <div
              className={styles.roomBadge}
              aria-label="Simulated friend challenge example"
            >
              <span style={{ fontSize: '0.74rem', color: '#7bf0c8', fontWeight: 800 }}>
                Simulated friend flow · Professional and above
              </span>
              <span style={{ fontSize: '0.84rem', color: '#e6e7f7', fontWeight: 600 }}>
                Find Kabir by username → Add friend → Challenge Kabir
              </span>
              <span style={{ fontSize: '0.74rem', color: '#b7bad9' }}>
                Illustrative example only — no real search or invitations.
              </span>
            </div>

            {isHacker && (
              <div className={styles.roomBadge} style={{ borderColor: 'rgba(102, 242, 194, 0.35)' }}>
                <span style={{ fontSize: '0.75rem', color: '#66f2c2', fontWeight: 700 }}>
                  Fictional credits earned
                </span>
                <span className={styles.roomCode}>{game.creditsTotal} cr</span>
                <span style={{ fontSize: '0.75rem', color: '#b7bad9' }}>
                  Playful visual theme only — no real hacking or money.
                </span>
              </div>
            )}
          </div>

          {/* Isolated Game Stage */}
          <div className={`${styles.gamePanel} ${isHacker ? styles.hackerPanel : ''}`}>
            <div className={styles.panelTop}>
              <div>
                <h3
                  className={isHacker ? styles.hackerHeading : undefined}
                  style={{ fontSize: '1.2rem', color: isHacker ? '#66f2c2' : '#19182C' }}
                >
                  {isHacker
                    ? '> HACKER_ROUND // POLITE_CLARIFICATION'
                    : `${instituteName} · ${isFriends ? 'Friends round' : 'Solo round'}`}
                </h3>
              </div>
              <span className={styles.simLabel}>Simulated classroom</span>
            </div>

            {game.stage === 'setup' && !isHost && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <p style={{ fontSize: '1rem', opacity: 0.9 }}>
                  {isFriends
                    ? 'Three fictional classmates (Mira, Kabir and Riya) share one short question so you can preview standings.'
                    : 'Play a single solo question in your selected theme without opponents or standings.'}
                </p>
                <div className={styles.actionRow}>
                  <Button
                    variant="primary"
                    onClick={() => dispatch({ type: 'START_GAME_ROUND' })}
                  >
                    Start sample round
                  </Button>
                </div>
              </div>
            )}

            {isHost && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: '0.96rem', opacity: 0.9 }}>
                  Trainer spectator view (fixture data). Watch how accuracy changes and
                  discuss: <strong>&ldquo;{CLASS_GAME_QUESTION.spectatorPrompt}&rdquo;</strong>
                </p>

                <div className={styles.standings}>
                  {baseStandings.map((row, idx) => (
                    <div key={row.name} className={styles.standingRow}>
                      <span>
                        {idx + 1}. {row.name}
                      </span>
                      <span className="tabular">
                        {row.pts + game.spectatorStage * 2} match pts ·{' '}
                        {idx === 0 && game.spectatorStage > 0
                          ? '100%'
                          : row.accuracy}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={styles.actionRow}>
                  <Button
                    variant="primary"
                    onClick={() => dispatch({ type: 'ADVANCE_SPECTATOR' })}
                  >
                    Watch sample round ({game.spectatorStage + 1} / 3)
                  </Button>
                  <Button
                    variant={isHacker ? 'darkOutline' : 'secondary'}
                    onClick={() => dispatch({ type: 'SET_GAME_ROLE', role: 'learner' })}
                  >
                    Join as learner
                  </Button>
                  <Button
                    variant={isHacker ? 'darkOutline' : 'secondary'}
                    onClick={() => dispatch({ type: 'EXIT_GAME_TO_SETUP' })}
                  >
                    Exit to classroom
                  </Button>
                </div>
              </div>
            )}

            {!isHost && (game.stage === 'question' || game.stage === 'result') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <p style={{ fontSize: '0.92rem', opacity: 0.85, marginBottom: 6 }}>
                    {CLASS_GAME_QUESTION.situation}
                  </p>
                  <h3 style={{ color: isHacker ? '#e0fff4' : '#19182C' }}>
                    {CLASS_GAME_QUESTION.prompt}
                  </h3>
                </div>

                <div className={styles.optionList}>
                  {CLASS_GAME_QUESTION.options.map((opt) => {
                    const selected = game.selectedOption === opt.key
                    const cls =
                      selected && game.status === 'correct'
                        ? styles.optCorrect
                        : selected && game.status === 'wrong'
                          ? styles.optWrong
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

                <div aria-live="polite">
                  {game.status === 'wrong' && (
                    <div
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: '#fdeeee',
                        color: '#9b2231',
                        border: '1px solid #f2b7bf',
                        fontWeight: 600,
                      }}
                    >
                      <p>{CLASS_GAME_QUESTION.hint}</p>
                      <Button
                        variant="secondary"
                        compact
                        style={{ marginTop: 10 }}
                        onClick={() => dispatch({ type: 'RETRY_GAME' })}
                      >
                        Try again
                      </Button>
                    </div>
                  )}

                  {game.status === 'correct' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div
                        style={{
                          padding: 14,
                          borderRadius: 14,
                          background: isHacker ? '#122f27' : '#e9f8e2',
                          color: isHacker ? '#baffea' : '#1f6337',
                          border: isHacker ? '1px solid #66f2c2' : '1px solid #9bd87a',
                          fontWeight: 600,
                        }}
                      >
                        {CLASS_GAME_QUESTION.feedback} <strong>+10 sample match points</strong>{' '}
                        (separate from learning XP).
                      </div>

                      {isHacker && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <span
                            className={styles.hackerHeading}
                            style={{ fontSize: '0.88rem', fontWeight: 700 }}
                          >
                            {game.chosenBoxIndex === null
                              ? '> Choose exactly one mystery box to reveal fictional credits:'
                              : `> Box #${game.chosenBoxIndex + 1} opened: +${HACKER_REWARD_CREDITS[game.chosenBoxIndex]} fictional credits`}
                          </span>
                          <div className={styles.boxGrid}>
                            {HACKER_REWARD_CREDITS.map((credit, idx) => {
                              const chosen = game.chosenBoxIndex === idx
                              const locked = game.chosenBoxIndex !== null
                              return (
                                <motion.button
                                  key={credit}
                                  type="button"
                                  disabled={locked}
                                  animate={
                                    chosen && !reduceMotion
                                      ? { y: -4, rotate: 2 }
                                      : { y: 0, rotate: 0 }
                                  }
                                  transition={{ duration: 0.22 }}
                                  className={`${styles.mysteryBox} ${chosen ? styles.mysteryBoxChosen : ''}`}
                                  onClick={() =>
                                    dispatch({ type: 'OPEN_MYSTERY_BOX', boxIndex: idx })
                                  }
                                >
                                  <PackageOpen size={24} aria-hidden="true" />
                                  <span>
                                    {chosen ? `+${credit} cr` : `Box ${idx + 1}`}
                                  </span>
                                </motion.button>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      {isFriends && (
                        <div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              fontWeight: 800,
                              fontSize: '0.88rem',
                              marginBottom: 8,
                            }}
                          >
                            <Trophy size={16} aria-hidden="true" />
                            <span>Simulated room standings</span>
                          </div>
                          <div className={styles.standings}>
                            {baseStandings.map((row, idx) => (
                              <div key={row.name} className={styles.standingRow}>
                                <span>
                                  {idx + 1}. {row.name}
                                </span>
                                <span className="tabular">{row.pts} pts</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className={styles.actionRow}>
                        <Button
                          variant="primary"
                          onClick={() => dispatch({ type: 'REPLAY_GAME' })}
                        >
                          <RotateCcw size={16} aria-hidden="true" />
                          <span>Play again</span>
                        </Button>
                        <Button
                          variant={isHacker ? 'darkOutline' : 'secondary'}
                          onClick={() =>
                            dispatch({
                              type: 'SET_GAME_THEME',
                              theme: isHacker ? 'default' : 'hacker',
                            })
                          }
                        >
                          Switch to {isHacker ? 'Default' : 'Hacker'}
                        </Button>
                        <ButtonLink
                          variant={isHacker ? 'darkOutline' : 'secondary'}
                          href="#progress"
                          onClick={() =>
                            dispatch({ type: 'SET_SCREEN', screen: 'progress' })
                          }
                        >
                          View progress
                        </ButtonLink>
                        <Button
                          variant={isHacker ? 'darkOutline' : 'ghost'}
                          onClick={() => dispatch({ type: 'EXIT_GAME_TO_SETUP' })}
                        >
                          Exit to classroom
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
