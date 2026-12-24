export interface UseCaseItem {
  id: string
  title: string
  example: string
  moment: string
  previewLabel: string
  previewTitle: string
  previewDetail: string
}

export const USE_CASES: readonly UseCaseItem[] = [
  {
    id: 'admissions',
    title: 'Admissions counselling',
    example:
      'Let a prospective learner try one branded interview question during an enquiry.',
    moment: 'During enquiry',
    previewLabel: 'Sample prompt',
    previewTitle: '“Tell me about yourself.”',
    previewDetail: 'The counsellor shares a single question under your academy’s name.',
  },
  {
    id: 'after-class',
    title: 'After-class practice',
    example:
      'End a restaurant-English lesson by asking the batch to practise ordering a meal.',
    moment: '8 pm at home',
    previewLabel: 'Evening practice',
    previewTitle: '“Could you recommend a vegetarian dish?”',
    previewDetail: 'Short polite-request practice reinforces what was taught in class.',
  },
  {
    id: 'teacher-prep',
    title: 'Teacher preparation',
    example:
      'Start with a familiar topic, generate a question set in the beta and review it before class.',
    moment: 'Before class',
    previewLabel: 'Topic starter',
    previewTitle: 'Airport & travel questions',
    previewDetail: 'Trainers review questions in the beta before sharing them with learners.',
  },
  {
    id: 'weekly-competition',
    title: 'Weekly competition',
    example:
      'Run a shared Friday challenge and discuss which answers sounded most natural.',
    moment: 'Friday revision',
    previewLabel: 'Class room',
    previewTitle: 'Default or Hacker theme',
    previewDetail: 'Host observes accuracy and brings common mistakes back to class.',
  },
  {
    id: 'personalised-homework',
    title: 'Personalised homework',
    example:
      'One learner practises airport directions, another practises speaking to a client.',
    moment: 'Between sessions',
    previewLabel: 'Learner choice',
    previewTitle: 'Two paths, one batch',
    previewDetail: 'Learners pick topics that fit their own goals without extra paperwork.',
  },
  {
    id: 'course-differentiation',
    title: 'Course differentiation',
    example:
      'Demonstrate how between-class practice could complement a premium spoken-English course.',
    moment: 'Course showcase',
    previewLabel: 'Program positioning',
    previewTitle: 'Live classes + daily practice',
    previewDetail: 'Show parents and working professionals what learners do outside class hours.',
  },
  {
    id: 'academy-identity',
    title: 'Academy identity',
    example:
      'Reuse the institute’s logo and colours when learners return to practise.',
    moment: 'Every return visit',
    previewLabel: 'Branded home',
    previewTitle: 'Your name, every screen',
    previewDetail: 'Learners keep seeing your academy identity whenever they open the app.',
  },
] as const

export const AFTER_CLASS_MOMENTS = [
  {
    id: 'in-class',
    time: '6 pm',
    label: 'In class',
    title: 'The teacher covers a professional introduction.',
    copy: 'Most adult batches have only an hour together. Once the call ends, learners have very few chances to try the phrasing on their own.',
    cardTag: 'Today’s lesson',
    cardTitle: 'Introduce yourself in an interview',
    cardBody: '“Hi, I’m Mira. I train new sales teams. What do you do?”',
  },
  {
    id: 'at-home',
    time: '8 pm',
    label: 'At home',
    title: 'Mira tries a short scenario and learns why one answer fits.',
    copy: 'Instead of rereading a PDF, she taps through one realistic situation and gets immediate feedback under your academy’s name.',
    cardTag: 'Evening scenario · +10 XP',
    cardTitle: 'Why B fits better',
    cardBody: '“How have you been?” asks naturally about the time since you last met.',
  },
  {
    id: 'next-class',
    time: 'Next class',
    label: 'Together',
    title: 'A trainer opens a Friends room and discusses a common mistake.',
    copy: 'Revision takes less prep when everyone plays the same short round and the trainer can observe accuracy live.',
    cardTag: 'Live challenge · Simulated',
    cardTitle: 'Sample standings & accuracy',
    cardBody: 'Mira 10 pts · Kabir 8 pts · Riya 6 pts — “Which wording sounded more polite?”',
  },
] as const
