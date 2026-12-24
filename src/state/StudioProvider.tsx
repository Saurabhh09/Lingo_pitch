import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react'
import {
  ACADEMY_STYLE_MAP,
  DEFAULT_BRAND,
  type StyleId,
} from '../data/academyStyles'
import type { PlanId } from '../data/plans'
import {
  CLASS_GAME_QUESTION,
  HACKER_REWARD_CREDITS,
  INITIAL_LEARNER,
  PRACTICE_SCENARIOS,
  VOCAB_LESSON,
  type OptionKey,
} from '../data/scenarios'
import { clampText, deriveAppName } from '../lib/formatting'
import type { EnquiryIntent } from '../lib/enquiry'

export type ScreenId =
  | 'splash'
  | 'login'
  | 'home'
  | 'learn'
  | 'practice'
  | 'play'
  | 'progress'
  | 'profile'

export type DeviceMode = 'mobile' | 'desktop'
export type GameMode = 'solo' | 'friends'
export type GameTheme = 'default' | 'hacker'
export type GameRole = 'learner' | 'host'

export interface BrandState {
  institute: string
  appName: string
  tagline: string
  primary: string
  secondary: string
  style: StyleId
  appearance: 'light' | 'dark'
  logoObjectUrl?: string
  logoFileName?: string
  instituteEdited: boolean
  appNameEdited: boolean
  styleEdited: boolean
  colorsEdited: boolean
}

export interface ActivityQuizState {
  selectedOption: OptionKey | null
  status: 'idle' | 'wrong' | 'correct'
}

export interface VocabState {
  cardFlipped: boolean
  selectedOption: OptionKey | null
  status: 'idle' | 'wrong' | 'correct'
  completed: boolean
}

export interface GameState {
  mode: GameMode
  theme: GameTheme
  role: GameRole
  stage: 'setup' | 'question' | 'result'
  selectedOption: OptionKey | null
  status: 'idle' | 'wrong' | 'correct'
  pointsAwarded: boolean
  miraMatchPoints: number
  creditsTotal: number
  chosenBoxIndex: number | null
  spectatorStage: number
}

export interface ProfileState {
  dailyGoalMinutes: number
  reminderEnabled: boolean
}

export interface StudioState {
  brand: BrandState
  device: DeviceMode
  screen: ScreenId
  scenarioId: string
  sampleLearnerName: string
  samplePartnerName: string
  quizByScenario: Record<string, ActivityQuizState>
  awardedScenarioIds: string[]
  vocab: VocabState
  game: GameState
  profile: ProfileState
  selectedPlan: PlanId | null
  selectedAddOns: string[]
  enquiryOpen: boolean
  enquiryIntent: EnquiryIntent
  lastUndoSnapshot: Omit<StudioState, 'lastUndoSnapshot' | 'enquiryOpen' | 'enquiryIntent'> | null
  hasCompletedAnyActivity: boolean
}

export const INITIAL_BRAND_STATE: BrandState = {
  ...DEFAULT_BRAND,
  instituteEdited: false,
  appNameEdited: false,
  styleEdited: false,
  colorsEdited: false,
}

export const INITIAL_GAME_STATE: GameState = {
  mode: 'friends',
  theme: 'default',
  role: 'learner',
  stage: 'setup',
  selectedOption: null,
  status: 'idle',
  pointsAwarded: false,
  miraMatchPoints: 0,
  creditsTotal: 0,
  chosenBoxIndex: null,
  spectatorStage: 0,
}

export function createInitialStudioState(): StudioState {
  return {
    brand: { ...INITIAL_BRAND_STATE },
    device: 'mobile',
    screen: 'home',
    scenarioId: PRACTICE_SCENARIOS[0]!.id,
    sampleLearnerName: 'Mira',
    samplePartnerName: 'Kabir',
    quizByScenario: {},
    awardedScenarioIds: [],
    vocab: {
      cardFlipped: false,
      selectedOption: null,
      status: 'idle',
      completed: false,
    },
    game: { ...INITIAL_GAME_STATE },
    profile: {
      dailyGoalMinutes: INITIAL_LEARNER.dailyGoalMinutes,
      reminderEnabled: true,
    },
    selectedPlan: null,
    selectedAddOns: [],
    enquiryOpen: false,
    enquiryIntent: 'general',
    lastUndoSnapshot: null,
    hasCompletedAnyActivity: false,
  }
}

export type StudioAction =
  | { type: 'SET_INSTITUTE'; value: string }
  | { type: 'SET_APP_NAME'; value: string }
  | { type: 'USE_SUGGESTED_APP_NAME' }
  | { type: 'SET_TAGLINE'; value: string }
  | { type: 'SET_STYLE'; style: StyleId }
  | { type: 'SET_PRIMARY'; hex: string }
  | { type: 'SET_SECONDARY'; hex: string }
  | { type: 'SET_APPEARANCE'; appearance: 'light' | 'dark' }
  | { type: 'SET_LOGO'; objectUrl: string; fileName: string }
  | { type: 'REMOVE_LOGO' }
  | { type: 'SET_DEVICE'; device: DeviceMode }
  | { type: 'SET_SCREEN'; screen: ScreenId }
  | { type: 'SELECT_SCENARIO'; scenarioId: string }
  | { type: 'SET_SAMPLE_NAMES'; learner?: string; partner?: string }
  | { type: 'ANSWER_SCENARIO'; scenarioId: string; option: OptionKey }
  | { type: 'RETRY_SCENARIO'; scenarioId: string }
  | { type: 'TOGGLE_VOCAB_CARD' }
  | { type: 'ANSWER_VOCAB'; option: OptionKey }
  | { type: 'RETRY_VOCAB' }
  | { type: 'SET_GAME_MODE'; mode: GameMode }
  | { type: 'SET_GAME_THEME'; theme: GameTheme }
  | { type: 'SET_GAME_ROLE'; role: GameRole }
  | { type: 'START_GAME_ROUND' }
  | { type: 'ANSWER_GAME'; option: OptionKey }
  | { type: 'RETRY_GAME' }
  | { type: 'OPEN_MYSTERY_BOX'; boxIndex: number }
  | { type: 'ADVANCE_SPECTATOR' }
  | { type: 'REPLAY_GAME' }
  | { type: 'EXIT_GAME_TO_SETUP' }
  | { type: 'SET_DAILY_GOAL'; minutes: number }
  | { type: 'TOGGLE_REMINDER' }
  | { type: 'SELECT_PLAN'; plan: PlanId | null }
  | { type: 'TOGGLE_ADD_ON'; addOn: string }
  | { type: 'CLEAR_ADD_ONS' }
  | { type: 'OPEN_ENQUIRY'; intent: EnquiryIntent; plan?: PlanId | null }
  | { type: 'CLOSE_ENQUIRY' }
  | { type: 'RESET_PREVIEW' }
  | { type: 'UNDO_RESET' }
  | { type: 'DISMISS_UNDO' }

export function studioReducer(state: StudioState, action: StudioAction): StudioState {
  switch (action.type) {
    case 'SET_INSTITUTE': {
      const institute = clampText(action.value, 64)
      const appName = state.brand.appNameEdited
        ? state.brand.appName
        : deriveAppName(institute)
      return {
        ...state,
        brand: {
          ...state.brand,
          institute,
          appName,
          instituteEdited: true,
        },
        lastUndoSnapshot: null,
      }
    }

    case 'SET_APP_NAME': {
      const appName = clampText(action.value, 32)
      return {
        ...state,
        brand: {
          ...state.brand,
          appName,
          appNameEdited: true,
        },
        lastUndoSnapshot: null,
      }
    }

    case 'USE_SUGGESTED_APP_NAME':
      return {
        ...state,
        brand: {
          ...state.brand,
          appName: deriveAppName(state.brand.institute),
          appNameEdited: false,
        },
      }

    case 'SET_TAGLINE':
      return {
        ...state,
        brand: {
          ...state.brand,
          tagline: clampText(action.value, 80),
        },
        lastUndoSnapshot: null,
      }

    case 'SET_STYLE': {
      const preset = ACADEMY_STYLE_MAP[action.style]
      return {
        ...state,
        brand: {
          ...state.brand,
          style: action.style,
          primary: preset.primary,
          secondary: preset.secondary,
          appearance: preset.defaultAppearance,
          styleEdited: true,
        },
        lastUndoSnapshot: null,
      }
    }

    case 'SET_PRIMARY':
      return {
        ...state,
        brand: {
          ...state.brand,
          primary: action.hex,
          colorsEdited: true,
        },
        lastUndoSnapshot: null,
      }

    case 'SET_SECONDARY':
      return {
        ...state,
        brand: {
          ...state.brand,
          secondary: action.hex,
          colorsEdited: true,
        },
        lastUndoSnapshot: null,
      }

    case 'SET_APPEARANCE':
      return {
        ...state,
        brand: {
          ...state.brand,
          appearance: action.appearance,
          styleEdited: true,
        },
      }

    case 'SET_LOGO':
      return {
        ...state,
        brand: {
          ...state.brand,
          logoObjectUrl: action.objectUrl,
          logoFileName: action.fileName,
        },
        lastUndoSnapshot: null,
      }

    case 'REMOVE_LOGO':
      return {
        ...state,
        brand: {
          ...state.brand,
          logoObjectUrl: undefined,
          logoFileName: undefined,
        },
      }

    case 'SET_DEVICE':
      return { ...state, device: action.device }

    case 'SET_SCREEN':
      return { ...state, screen: action.screen }

    case 'SELECT_SCENARIO':
      return { ...state, scenarioId: action.scenarioId }

    case 'SET_SAMPLE_NAMES':
      return {
        ...state,
        sampleLearnerName:
          action.learner !== undefined
            ? clampText(action.learner, 24)
            : state.sampleLearnerName,
        samplePartnerName:
          action.partner !== undefined
            ? clampText(action.partner, 24)
            : state.samplePartnerName,
      }

    case 'ANSWER_SCENARIO': {
      const scenario = PRACTICE_SCENARIOS.find((s) => s.id === action.scenarioId)
      if (!scenario) return state
      const existing = state.quizByScenario[action.scenarioId]
      // Lock correct scenarios against repeat awards / re-clicks
      if (existing?.status === 'correct') return state
      const isCorrect = action.option === scenario.correctOption
      const alreadyAwarded = state.awardedScenarioIds.includes(action.scenarioId)
      return {
        ...state,
        quizByScenario: {
          ...state.quizByScenario,
          [action.scenarioId]: {
            selectedOption: action.option,
            status: isCorrect ? 'correct' : 'wrong',
          },
        },
        awardedScenarioIds:
          isCorrect && !alreadyAwarded
            ? [...state.awardedScenarioIds, action.scenarioId]
            : state.awardedScenarioIds,
        hasCompletedAnyActivity: state.hasCompletedAnyActivity || isCorrect,
      }
    }

    case 'RETRY_SCENARIO': {
      const existing = state.quizByScenario[action.scenarioId]
      if (existing?.status === 'correct') return state
      return {
        ...state,
        quizByScenario: {
          ...state.quizByScenario,
          [action.scenarioId]: {
            selectedOption: null,
            status: 'idle',
          },
        },
      }
    }

    case 'TOGGLE_VOCAB_CARD':
      return {
        ...state,
        vocab: { ...state.vocab, cardFlipped: !state.vocab.cardFlipped },
      }

    case 'ANSWER_VOCAB': {
      if (state.vocab.completed) return state
      const isCorrect = action.option === VOCAB_LESSON.correctOption
      return {
        ...state,
        vocab: {
          ...state.vocab,
          selectedOption: action.option,
          status: isCorrect ? 'correct' : 'wrong',
          completed: isCorrect,
        },
        hasCompletedAnyActivity: state.hasCompletedAnyActivity || isCorrect,
      }
    }

    case 'RETRY_VOCAB':
      if (state.vocab.completed) return state
      return {
        ...state,
        vocab: { ...state.vocab, selectedOption: null, status: 'idle' },
      }

    case 'SET_GAME_MODE':
      return {
        ...state,
        game: {
          ...state.game,
          mode: action.mode,
          role: action.mode === 'solo' ? 'learner' : state.game.role,
          spectatorStage: 0,
        },
      }

    case 'SET_GAME_THEME':
      return {
        ...state,
        game: {
          ...state.game,
          theme: action.theme,
        },
      }

    case 'SET_GAME_ROLE':
      return {
        ...state,
        game: {
          ...state.game,
          role: state.game.mode === 'solo' ? 'learner' : action.role,
          spectatorStage: 0,
          stage: action.role === 'host' && state.game.stage === 'result' ? 'question' : state.game.stage,
        },
      }

    case 'START_GAME_ROUND':
      return {
        ...state,
        game: {
          ...state.game,
          stage: 'question',
          selectedOption: null,
          status: 'idle',
          spectatorStage: 0,
        },
      }

    case 'ANSWER_GAME': {
      if (state.game.status === 'correct') return state
      const isCorrect = action.option === CLASS_GAME_QUESTION.correctOption
      const grantPoints = isCorrect && !state.game.pointsAwarded
      return {
        ...state,
        game: {
          ...state.game,
          selectedOption: action.option,
          status: isCorrect ? 'correct' : 'wrong',
          stage: isCorrect ? 'result' : 'question',
          pointsAwarded: state.game.pointsAwarded || isCorrect,
          miraMatchPoints: grantPoints
            ? state.game.miraMatchPoints + 10
            : state.game.miraMatchPoints,
        },
      }
    }

    case 'RETRY_GAME':
      if (state.game.status === 'correct') return state
      return {
        ...state,
        game: { ...state.game, selectedOption: null, status: 'idle' },
      }

    case 'OPEN_MYSTERY_BOX': {
      if (
        state.game.theme !== 'hacker' ||
        state.game.status !== 'correct' ||
        state.game.chosenBoxIndex !== null
      ) {
        return state
      }
      const reward = HACKER_REWARD_CREDITS[action.boxIndex]
      if (reward === undefined) return state
      return {
        ...state,
        game: {
          ...state.game,
          chosenBoxIndex: action.boxIndex,
          creditsTotal: state.game.creditsTotal + reward,
        },
      }
    }

    case 'ADVANCE_SPECTATOR': {
      const next = Math.min(state.game.spectatorStage + 1, 2)
      return {
        ...state,
        game: {
          ...state.game,
          stage: 'question',
          spectatorStage: next,
        },
      }
    }

    case 'REPLAY_GAME':
      return {
        ...state,
        game: {
          ...state.game,
          stage: 'question',
          selectedOption: null,
          status: 'idle',
          pointsAwarded: false,
          miraMatchPoints: 0,
          chosenBoxIndex: null,
          spectatorStage: 0,
        },
      }

    case 'EXIT_GAME_TO_SETUP':
      return {
        ...state,
        game: {
          ...state.game,
          stage: 'setup',
          selectedOption: null,
          status: 'idle',
          spectatorStage: 0,
        },
      }

    case 'SET_DAILY_GOAL':
      return {
        ...state,
        profile: { ...state.profile, dailyGoalMinutes: action.minutes },
      }

    case 'TOGGLE_REMINDER':
      return {
        ...state,
        profile: { ...state.profile, reminderEnabled: !state.profile.reminderEnabled },
      }

    case 'SELECT_PLAN':
      return { ...state, selectedPlan: action.plan }

    case 'TOGGLE_ADD_ON': {
      const exists = state.selectedAddOns.includes(action.addOn)
      return {
        ...state,
        selectedAddOns: exists
          ? state.selectedAddOns.filter((item) => item !== action.addOn)
          : [...state.selectedAddOns, action.addOn],
      }
    }

    case 'CLEAR_ADD_ONS':
      return { ...state, selectedAddOns: [] }

    case 'OPEN_ENQUIRY':
      return {
        ...state,
        enquiryOpen: true,
        enquiryIntent: action.intent,
        selectedPlan: action.plan !== undefined ? action.plan : state.selectedPlan,
      }

    case 'CLOSE_ENQUIRY':
      return { ...state, enquiryOpen: false }

    case 'RESET_PREVIEW': {
      const snapshot: Omit<StudioState, 'lastUndoSnapshot' | 'enquiryOpen' | 'enquiryIntent'> = {
        brand: {
          ...state.brand,
          logoObjectUrl: undefined,
          logoFileName: undefined,
        },
        device: state.device,
        screen: state.screen,
        scenarioId: state.scenarioId,
        sampleLearnerName: state.sampleLearnerName,
        samplePartnerName: state.samplePartnerName,
        quizByScenario: state.quizByScenario,
        awardedScenarioIds: state.awardedScenarioIds,
        vocab: state.vocab,
        game: state.game,
        profile: state.profile,
        selectedPlan: state.selectedPlan,
        selectedAddOns: state.selectedAddOns,
        hasCompletedAnyActivity: state.hasCompletedAnyActivity,
      }
      return {
        ...createInitialStudioState(),
        lastUndoSnapshot: snapshot,
      }
    }

    case 'UNDO_RESET': {
      if (!state.lastUndoSnapshot) return state
      return {
        ...state.lastUndoSnapshot,
        enquiryOpen: false,
        enquiryIntent: state.enquiryIntent,
        lastUndoSnapshot: null,
      }
    }

    case 'DISMISS_UNDO':
      return { ...state, lastUndoSnapshot: null }

    default:
      return state
  }
}

export interface DerivedLearnerStats {
  totalXp: number
  xpGained: number
  wordsLearned: number
  wordsGained: number
  completedLessons: number
  lessonsGained: number
  streakDays: number
  gamesWon: number
  scenariosCompleted: number
  totalScenarios: number
}

export function deriveLearnerStats(state: StudioState): DerivedLearnerStats {
  const scenarioXp = state.awardedScenarioIds.length * 10
  const vocabXp = state.vocab.completed ? 10 : 0
  const xpGained = scenarioXp + vocabXp
  const wordsGained = state.vocab.completed ? 1 : 0
  const lessonsGained = state.vocab.completed ? 1 : 0
  const gamesWon =
    INITIAL_LEARNER.gamesWon + (state.game.pointsAwarded ? 1 : 0)

  return {
    totalXp: INITIAL_LEARNER.xp + xpGained,
    xpGained,
    wordsLearned: INITIAL_LEARNER.wordsLearned + wordsGained,
    wordsGained,
    completedLessons: INITIAL_LEARNER.completedLessons + lessonsGained,
    lessonsGained,
    streakDays: INITIAL_LEARNER.streakDays,
    gamesWon,
    scenariosCompleted: state.awardedScenarioIds.length,
    totalScenarios: PRACTICE_SCENARIOS.length,
  }
}

interface StudioContextValue {
  state: StudioState
  stats: DerivedLearnerStats
  dispatch: React.Dispatch<StudioAction>
  setLogoFile: (objectUrl: string, fileName: string) => void
  removeLogoFile: () => void
  resetPreview: () => void
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(studioReducer, undefined, createInitialStudioState)
  const logoUrlRef = useRef<string | undefined>(undefined)

  useEffect(() => {
    logoUrlRef.current = state.brand.logoObjectUrl
  }, [state.brand.logoObjectUrl])

  // Revoke any active object URL on unmount
  useEffect(() => {
    return () => {
      if (logoUrlRef.current) {
        URL.revokeObjectURL(logoUrlRef.current)
      }
    }
  }, [])

  const stats = useMemo(() => deriveLearnerStats(state), [state])

  const value = useMemo<StudioContextValue>(
    () => ({
      state,
      stats,
      dispatch,
      setLogoFile: (objectUrl: string, fileName: string) => {
        if (logoUrlRef.current && logoUrlRef.current !== objectUrl) {
          URL.revokeObjectURL(logoUrlRef.current)
        }
        logoUrlRef.current = objectUrl
        dispatch({ type: 'SET_LOGO', objectUrl, fileName })
      },
      removeLogoFile: () => {
        if (logoUrlRef.current) {
          URL.revokeObjectURL(logoUrlRef.current)
          logoUrlRef.current = undefined
        }
        dispatch({ type: 'REMOVE_LOGO' })
      },
      resetPreview: () => {
        if (logoUrlRef.current) {
          URL.revokeObjectURL(logoUrlRef.current)
          logoUrlRef.current = undefined
        }
        dispatch({ type: 'RESET_PREVIEW' })
      },
    }),
    [state, stats],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext)
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider')
  }
  return ctx
}
