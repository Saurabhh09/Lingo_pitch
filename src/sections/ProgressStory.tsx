import { useState } from 'react'
import { Bell, BookOpen, ChevronRight, Flame, Zap } from 'lucide-react'
import { INITIAL_LEARNER } from '../data/scenarios'
import { USE_CASES } from '../data/useCases'
import { displayInstituteName, formatNumber } from '../lib/formatting'
import { MascotAvatar, SectionHeading } from '../components/BrandAtoms'
import { ButtonLink } from '../components/Button'
import { useStudio } from '../state/StudioProvider'
import styles from './ProgressStory.module.css'

export function ProgressStory() {
  const { state, stats, dispatch } = useStudio()
  const [selectedId, setSelectedId] = useState<string>(USE_CASES[0]!.id)
  const activeUseCase =
    USE_CASES.find((item) => item.id === selectedId) ?? USE_CASES[0]!

  return (
    <section id="progress" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Progress and practical value"
          title="Give learners a reason to come back tomorrow."
          lead={
            state.hasCompletedAnyActivity
              ? `Mira gained +${stats.xpGained} XP from your answers in this visit.`
              : 'Answer a question to see Mira’s sample progress change.'
          }
        />

        <div className={styles.metricsRow}>
          <div className={styles.metricCard}>
            <Zap size={18} color="#287643" aria-hidden="true" />
            <span className={styles.metricVal}>{formatNumber(stats.totalXp)}</span>
            <span className={styles.metricLabel}>Total XP</span>
            <span className={styles.delta}>
              {stats.xpGained > 0
                ? `Up +${stats.xpGained} XP this visit`
                : 'Starts at 1,240 XP'}
            </span>
          </div>

          <div className={styles.metricCard}>
            <BookOpen size={18} color="#5137D5" aria-hidden="true" />
            <span className={styles.metricVal}>
              {stats.completedLessons} / {INITIAL_LEARNER.totalLessons}
            </span>
            <span className={styles.metricLabel}>Completed lessons</span>
            <span className={styles.delta}>
              {stats.lessonsGained > 0
                ? `Up +${stats.lessonsGained} lesson this visit`
                : 'Sample course progress'}
            </span>
          </div>

          <div className={styles.metricCard}>
            <BookOpen size={18} color="#1B6FB8" aria-hidden="true" />
            <span className={styles.metricVal}>{stats.wordsLearned}</span>
            <span className={styles.metricLabel}>Words learned</span>
            <span className={styles.delta}>
              {stats.wordsGained > 0
                ? `Up +${stats.wordsGained} word this visit`
                : 'Sample vocabulary count'}
            </span>
          </div>

          <div className={styles.metricCard}>
            <Flame size={18} color="#D97B0E" aria-hidden="true" />
            <span className={styles.metricVal}>{stats.streakDays} days</span>
            <span className={styles.metricLabel}>Learning streak</span>
            <span className={styles.delta}>Sample daily rhythm</span>
          </div>
        </div>

        <div className={styles.reminderBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Bell size={20} color="#5137D5" aria-hidden="true" />
            <div>
              <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                {state.hasCompletedAnyActivity
                  ? `Nice work — Mira gained +${stats.xpGained} XP during your visit.`
                  : 'Try your first sample question to see Mira’s progress update.'}
              </strong>
              <span style={{ fontSize: '0.86rem', color: 'var(--color-muted)' }}>
                Daily reminder example: {state.profile.dailyGoalMinutes} min/day (simulated, no browser notifications sent).
              </span>
            </div>
          </div>
          <ButtonLink variant="secondary" compact href="#practice">
            {state.hasCompletedAnyActivity ? 'Try another topic' : 'Try the first question'}
          </ButtonLink>
        </div>

        <div className={styles.useCaseLayout}>
          <div className={styles.useCaseList} role="tablist" aria-label="Academy use cases">
            {USE_CASES.map((item) => {
              const active = item.id === activeUseCase.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.useCaseBtn} ${active ? styles.useCaseBtnActive : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div>
                    <div className={styles.useCaseTitle}>{item.title}</div>
                    <p className={styles.useCaseExample}>{item.example}</p>
                  </div>
                  <ChevronRight
                    size={18}
                    color={active ? '#5137D5' : '#85849a'}
                    style={{ flexShrink: 0, marginTop: 4 }}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <div className={styles.illustrationCard} role="tabpanel">
            <span className={styles.momentTag}>{activeUseCase.moment}</span>
            <h3>{activeUseCase.title}</h3>
            <p className="lead" style={{ fontSize: '1rem' }}>
              {activeUseCase.example}
            </p>
            <div className={styles.previewBox}>
              <MascotAvatar size={64} />
              <div>
                <span className="eyebrow" style={{ fontSize: '0.72rem' }}>
                  {activeUseCase.previewLabel} · {displayInstituteName(state.brand.institute)}
                </span>
                <div style={{ fontWeight: 800, fontSize: '1.08rem', marginTop: 4 }}>
                  {activeUseCase.previewTitle}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-muted)', marginTop: 4 }}>
                  {activeUseCase.previewDetail}
                </p>
              </div>
            </div>
            <ButtonLink
              variant="secondary"
              compact
              href="#studio"
              onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'home' })}
              style={{ alignSelf: 'flex-start' }}
            >
              See it in your branded app
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
