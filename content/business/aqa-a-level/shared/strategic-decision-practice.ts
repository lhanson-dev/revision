import { learnPageSchema } from '../../../learn-schema'
import { dataDrillSchema } from '../../../schema'
import { structuredPracticeBankRecordSchema } from '../../../structured-practice-bank'

// Original Revision examples. AQA 7132 v2.0 p24 is REFERENCE_ONLY.
// Selected-option scores do not independently assess written analysis or evaluation.
export const strategicDecisionPage = learnPageSchema.parse({
  id: 'strategic-decision-alignment-method',
  topicId: 'strategic-position',
  sourceSectionIds: ['aqa-7132-3-7-1'],
  title: 'Align strategy and departmental decisions',
  orientation: 'Connect purpose, objectives and choices; distinguish internal constraints from external pressures; use SWOT evidence to justify a decision.',
  blocks: [
    { type: 'explanation', heading: 'Start with purpose, then choose the route', paragraphs: [
      'Mission describes why the organisation exists and what it seeks to stand for. Founder values, employee culture and available capabilities can shape mission internally; changing customer needs, social expectations and competition can influence it externally. A mission is not a specific annual profit target.',
      'Corporate objectives state desired whole-business outcomes. Ownership can influence priorities: an owner-managed firm may value independence, while some shareholders may demand quicker returns. Neither ownership form determines objectives automatically. Pressure for immediate dividends or profits can reduce investment in training and equipment, weakening future competitiveness. Conversely, protecting cash today may be essential for survival. Internal resources and external demand also constrain realistic targets.',
      'Strategy is the connected set of choices for reaching corporate objectives. Tactics are individual actions that implement those choices. A functional objective translates the direction into a departmental result; a functional decision selects what the department will do. Goals, choices and actions must be mutually consistent.',
    ] },
    { type: 'explanation', heading: 'Separate internal and external influences on each function', paragraphs: [
      'Internal factors originate inside the business: existing skills, available finance, capacity, culture and past performance. A shortage of skilled workers may lead HR to set a training target and operations to change how tasks are allocated. Limited funds may lead finance to phase investment and marketing to prioritise retention over expensive new-customer campaigns.',
      'External factors originate outside the business: customer expectations, rivals, supplier prices, technology, interest rates and regulation. If a rival reduces delivery time, operations may set a reliability or lead-time target; if interest rates rise, finance may revise its borrowing plan. A new skill requirement in the labour market may change HR recruitment decisions. Explain the mechanism from the particular factor to the objective and decision, rather than just naming a factor.',
      'An external pressure often interacts with an internal constraint. A fast-delivery competitor is outside the firm; an overstretched delivery team is inside it. The response depends on both, as well as the mission, corporate objective, budget and trade-offs. Distinguish the pressure from the business response.',
    ] },
    { type: 'worked-example', title: 'Keep four departments aligned under a repair-service strategy', setup: 'A fictional commercial appliance repair firm exists to reduce equipment waste. It aims to increase annual repeat-contract revenue by 20% within three years while maintaining positive cash flow. Hospitals increasingly require reliable callout times. The firm has experienced technicians but few spare vans and limited cash.',
      task: 'Recommend a strategy, related functional objectives and decisions; explain how internal and external factors alter them.',
      steps: [
        { label: 'Purpose, objective and strategy', value: 'Waste reduction is the mission; repeat-contract revenue growth and positive cash flow are corporate objectives. A coherent strategy is to specialise in preventive-maintenance contracts for existing institutional customers, supported by scheduled visits and reliable service.' },
        { label: 'Operations and HR', value: 'Hospitals’ external reliability requirement supports a callout reliability target. Limited vans and skilled staff time are internal constraints. Operations could group visits by location; HR could set a supervised training target to broaden technician coverage. This could improve reliability without immediately expanding the fleet.' },
        { label: 'Marketing and finance', value: 'Marketing could target renewals among institutions rather than promise a service the team cannot deliver. Finance could set a cash buffer and stage van investment only when contracts justify it. A targeted renewal email is a tactic, not the strategy.' },
        { label: 'Trade-off and judgement', value: 'Training and preventive visits cost time now but may strengthen long-term service and retention. Track renewals, response times, cash forecasts and staff workload; do not commit to more contracts if the evidence indicates service quality or cash would deteriorate.' },
      ], conclusion: 'An aligned recommendation explains how each functional choice supports the corporate objective, and why context changes what is feasible.' },
    { type: 'explanation', heading: 'Use SWOT to compare options, not just fill boxes', paragraphs: [
      'Strengths and weaknesses are relevant internal capabilities or limitations; opportunities and threats come from outside. A rising demand for repairs is a potential opportunity even if the firm lacks capacity to exploit it today. Exploitation depends on acquiring capability and finance. Do not confuse an external opportunity with a decision to act on it.',
      'For the appliance firm, experienced staff are a strength, limited vans and cash a weakness, rising demand for reliable service an opportunity, and any faster rival a threat. Compare renewal-focused expansion with buying vans to win new customers. Prioritise factors by likely impact, likelihood, timing and the objective; verify evidence rather than assume all four boxes deserve equal weight.',
      'SWOT helps synthesise evidence and identify strategic fit. It can be subjective, omit interactions, age quickly and does not itself quantify probabilities, returns or cash requirements. A justified conclusion weighs the most important factors, checks missing information and explains what would change the recommendation.',
    ] },
    { type: 'recap', items: [
      'Identify the business purpose, desired results, connected strategic choices and specific tactics separately.',
      'Trace a named internal or external factor to a functional objective, decision and likely consequence.',
      'Use case evidence to compare options and explain a conditional judgement; do not award yourself marks merely for naming SWOT categories.',
    ] },
  ],
})

export const strategicDecisionCases = [
  {
    "id": "internal-function-01",
    "target": "functional-objectives",
    "context": "Bramble Cycle Repairs aims to cut its average repair turnaround from six days to four. Its two experienced mechanics are fully booked, while the new apprentice cannot yet complete complex repairs alone. Customer bookings are steady.",
    "stem": "Which internal influence most directly supports a change to the HR objective and related operations decision?",
    "options": [
      "The steady bookings justify ending apprentice training and maintaining six-day turnaround indefinitely.",
      "The shortage of experienced staff justifies a training target and supervised allocation of simpler jobs to the apprentice.",
      "The four-day objective alone justifies accepting every additional repair without checking workshop capacity.",
      "The existing workload means marketing should offer faster service before operations changes."
    ],
    "correct": "B",
    "why": [
      "A is incorrect: ending training would leave the internal skills bottleneck unresolved.",
      "B is correct: developing internal skills and matching jobs to competence may release experienced staff time and support faster turnaround.",
      "C is incorrect: accepting more work without capacity could lengthen turnaround.",
      "D is incorrect: promising a faster service before increasing capacity risks disappointing customers."
    ]
  },
  {
    "id": "external-function-01",
    "target": "functional-objectives",
    "context": "A specialist bakery sells premium cakes to cafés. A new competitor offers next-day delivery; the bakery has sufficient oven capacity but its delivery routes are full. Management wants to retain café customers without reducing product quality.",
    "stem": "Which response best explains how an external influence should change a functional objective?",
    "options": [
      "Set an operations delivery-reliability target and compare the costs of extra transport with customer retention benefits.",
      "Increase oven output immediately because a competitor's faster delivery proves customers want more cakes.",
      "Reduce ingredient quality to pay for extra transport, regardless of the premium position.",
      "Set a marketing target for more new accounts while leaving the full delivery routes unchanged."
    ],
    "correct": "A",
    "why": [
      "A is correct: the rival's faster service threatens retention; improving delivery reliability addresses the specific bottleneck, subject to costs.",
      "B is incorrect: spare oven capacity does not solve the transport constraint or establish additional demand.",
      "C is incorrect: reducing quality may undermine differentiation and retention.",
      "D is incorrect: more accounts could intensify the delivery problem without addressing the competitive threat."
    ]
  },
  {
    "id": "objective-strategy-01",
    "target": "strategy-versus-tactics",
    "context": "A family-owned outdoor equipment repair firm has a mission to extend product life. It wants to increase annual operating profit by 15% within three years without selling new equipment. It is considering collection partnerships, repair subscriptions and a one-week discount.",
    "stem": "Which option most clearly distinguishes the corporate objective, a coherent strategy and a tactic?",
    "options": [
      "The mission is the 15% profit target; repair subscriptions are the objective; extending product life is the tactic.",
      "The collection partnerships are the corporate objective; the three-year profit target is the strategy; subscriptions are the tactic.",
      "The profit target is the corporate objective; building repeat subscription revenue through collection partnerships is the strategy; a one-week discount to test demand is a tactic.",
      "The one-week discount is the corporate objective; the profit target is the tactic; the mission alone specifies the strategy."
    ],
    "correct": "C",
    "why": [
      "A is incorrect: the mission describes purpose; the profit target describes a result.",
      "B is incorrect: partnerships are a possible strategic choice, not a whole-business result.",
      "C is correct: it separates a measured outcome, connected choices for achieving it and a specific implementation action.",
      "D is incorrect: a mission gives purpose but does not by itself specify the choices needed to achieve the target."
    ]
  },
  {
    "id": "swot-judgement-01",
    "target": "swot-analysis",
    "context": "A small school-uniform repair business has trained staff and loyal schools, but limited cash. Two new schools are asking for quotations. A rival has recently cut prices. The owner wants to expand without missing payroll.",
    "stem": "Which conclusion makes the most useful strategic use of the SWOT evidence?",
    "options": [
      "Treat the two school enquiries as guaranteed sales and lease a second workshop immediately.",
      "Treat limited cash as an external threat and assume a bank loan will eliminate the risk.",
      "Treat trained staff as proof that matching the rival's prices will maximise profit.",
      "Treat staff skills as a strength, enquiries as a possible opportunity, cash as a constraint and price cuts as a threat; test demand and cash forecasts before committing to expansion."
    ],
    "correct": "D",
    "why": [
      "A is incorrect: enquiries are uncertain and leasing adds fixed costs before demand is proven.",
      "B is incorrect: current cash availability is an internal weakness; debt also creates commitments.",
      "C is incorrect: skilled staff do not establish profitable prices or the demand response.",
      "D is correct: it links internal and external evidence to a staged decision and recognises uncertainty instead of treating the SWOT as an automatic answer."
    ]
  }
] as const

export const strategicDecisionBank = strategicDecisionCases.map(item => {
  // A single literal case ID supplies both stable bank and question identities.
  const identity = { id: item.id }
  return structuredPracticeBankRecordSchema.parse({
    ...identity,
    namespace: 'rev7132',
    batch: '3.7.1',
    label: 'Revision-original strategic decision application',
    confidence_label: 'Selected-option application only; qualified educational review pending',
    topic_id: 'strategic-position',
    target_item_ids: ['aqa-7132-3.7.1:' + item.target],
    target_node_ids: [strategicDecisionPage.id],
    question: {
      ...identity,
      family: 'MCQ',
      command_word: 'Identify',
      marks: 1,
      ao_tags: ['AO2'],
      context: item.context,
      stem: item.stem,
      table: null,
      options: item.options.map((text, index) => ({label: 'ABCD'[index], text})),
      calcs: [],
      mark_scheme: {
        type: 'single_option', correct_option: item.correct,
        option_rationale: [...item.why], points: [], levels: [], indicative_content: [],
        model_answer: item.why['ABCD'.indexOf(item.correct)],
      },
    },
  })
})

export const strategicDecisionDrill = dataDrillSchema.parse({
  id: 'rev7132-371-functional-swot-case-01',
  topic: 'strategic-position',
  title: 'Recommend and evaluate a strategy using business evidence',
  prompt: 'On paper, advise fictional ReLoop Furniture, a founder-owned repair and resale firm whose mission is to keep furniture in use. Its three-year corporate target is to grow operating profit by 20% while maintaining customer satisfaction. It has skilled repairers, limited cash and a full workshop. Local households increasingly want second-hand goods; a large rival has introduced free collection. The owner considers renting another workshop or first partnering with a local collection service and focusing on higher-value repairs. Explain the mission/objective/strategy relationship, distinguish one tactic, classify relevant SWOT factors, analyse one internal and one external influence on functional objectives and decisions in at least two departments, then justify which option to pursue and what evidence might change your judgement. Attempt your answer before revealing the model.',
  answer: 'Mission sets the purpose; the profit and satisfaction objectives set outcomes. A collection partnership with selective higher-value repairs is a coherent strategic option, and a one-month collection trial is a tactic. Skilled repairers are a strength, limited cash and full capacity weaknesses, increased second-hand demand an opportunity and the rival’s free collection a threat. Internally, full capacity could lead operations to prioritise repair contribution per workshop hour and HR to train staff in efficient repair methods. Externally, free rival collection may lead marketing to target customers who value reliable pickup and finance to compare partnership fees with expected contribution. Renting could increase capacity and revenue, but rent adds fixed commitments and demand is uncertain. A small partnership trial is preferable initially if it protects cash and service quality; it cannot solve a severe capacity constraint alone. Check workshop hours, contribution after collection charges, cash forecasts, satisfaction, rival performance and trial demand; stronger sustained profitable demand and sufficient cash might justify extra premises. Compare your own answer: named case facts, causal links, credible alternatives, trade-off and conditional conclusion. This is an unscored self-check, not independently marked AO3/AO4, an official mark scheme or proof of mastery.',
})
