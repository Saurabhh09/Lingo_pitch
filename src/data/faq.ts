export interface FaqItem {
  id: string
  question: string
  answer: string
  dynamicBeta?: boolean
  addOnsLink?: boolean
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'logo-colours',
    question: 'Can I use my own logo and colours?',
    answer:
      'Yes. Every plan includes your academy’s name, logo, colours and choice of the four studio colour styles across the agreed screens. Choosing a colour or style never changes the plan price.',
  },
  {
    id: 'test-first',
    question: 'Can I test Lingo first?',
    dynamicBeta: true,
    answer:
      'You can try the local sample lessons and classroom game right here without signing up.',
  },
  {
    id: 'lesson-topics',
    question: 'Can we use our own lesson topics?',
    answer:
      'Custom-topic AI practice for eligible learners is included in Professional and Premium, while Basic uses ready-made topics for independent practice. On this preview page, six prepared examples run locally so nothing is transmitted.',
  },
  {
    id: 'trainer-join',
    question: 'How does a trainer join a class challenge?',
    answer:
      'On Professional and Premium, trainers can join a Friends room to play or choose Host observing to watch live standings and accuracy without answering. That live spectator view is separate from the scoped teacher dashboard included in Premium.',
  },
  {
    id: 'mobile-desktop',
    question: 'Does it work on mobile and desktop?',
    answer:
      'Yes, the web app works across mobile and desktop screens, and Professional and Premium also include a branded Android build (without promising app-store publication). Developer testing covers web and Android; iPhone testing is still pending.',
  },
  {
    id: 'source-code',
    question: 'Do I own the source code?',
    answer:
      'No. Each tier covers a licence to use your agreed branded edition of Lingo, while the underlying source code stays with Niksau Studio. That keeps maintenance clear and avoids bundling source transfer into one-time setup fees.',
  },
  {
    id: 'setup-time',
    question: 'How long does setup take?',
    answer:
      'Timeline depends on the plan you pick, whether an Android build or scoped teacher tools are included, and any selected add-ons. We confirm the expected schedule in writing before your 50% advance.',
  },
  {
    id: 'ongoing-costs',
    question: 'What will I pay after setup?',
    answer:
      'Ongoing costs depend on your usage and are confirmed in writing before your 50% advance. Domain renewal, hosting, database or billable AI usage and any optional maintenance are agreed clearly before you commit.',
  },
  {
    id: 'add-features',
    question: 'Can you add new features?',
    addOnsLink: true,
    answer:
      'Yes. Optional paid add-ons such as custom game themes, curriculum integration, advanced analytics, assignment management, attendance management and additional AI tools can be scoped and quoted separately for any plan.',
  },
] as const

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Explore',
    detail: 'Try your academy’s name, colours and sample rounds on this page.',
  },
  {
    step: '02',
    title: 'Discuss needs',
    detail: 'Share what you teach, which practice mode fits your batch and any optional extras.',
  },
  {
    step: '03',
    title: 'Approve written scope',
    detail: 'Review deliverables, revisions, bug-fix window, ongoing costs, licence and terms in writing.',
  },
  {
    step: '04',
    title: 'Confirm with 50% advance',
    detail: 'Kick off customisation only after the written scope and ongoing costs are agreed.',
  },
  {
    step: '05',
    title: 'Customise and test',
    detail: 'Niksau Studio applies your agreed branding and builds the scope for review.',
  },
  {
    step: '06',
    title: 'Review, settle balance and launch',
    detail: 'Balance is due after review and before launch, with domain configuration handled within scope.',
  },
] as const
