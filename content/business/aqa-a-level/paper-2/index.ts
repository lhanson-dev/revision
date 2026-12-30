import { contentPackSchema } from '../../../schema'
import { manifest } from './manifest'
import { topics } from '../shared/topics'
import { learn } from '../shared/learn'
import { formulas, topicLinks } from '../shared/learning'
import { publishedFlashcards } from '../shared/published-flashcards'
import { questions } from '../shared/questions'
import { aqaBusinessQuestionBank } from '../shared/fast-path-questions'
import { businessFinanceNumericPracticeBank } from '../shared/financial-numeric-practice'
import { businessPurposeProfitNumericBank } from '../shared/purpose-profit-numeric-practice'
import { businessExternalEnvironmentBank } from '../shared/external-environment-practice'
import { businessDecisionTreeNumericalBank } from '../shared/decision-tree-numeric-practice'
import { businessMarketingQuantitativeBank } from '../shared/marketing-quantitative-practice'
import { businessOperationsPerformanceBank } from '../shared/operations-performance-practice'
import { businessOperationsInventoryBank } from '../shared/operations-inventory-calculations'
import { businessStrategicRatioBank } from '../shared/strategic-ratio-practice'
import { dataDrills } from '../shared/quantitative'
import { networkPractice } from '../shared/network-practice'
import { businessFinancialConstructionDrills } from '../shared/financial-construction-practice'
import { businessPositioningMapDrills } from '../shared/marketing-positioning-practice'
import { businessMarketingMixDrills } from '../shared/marketing-mix-practice'
import { financialComparisonDrills } from '../shared/strategic-financial-comparison'
import { strategicDecisionBank, strategicDecisionDrill } from '../shared/strategic-decision-practice'
import { caseStudies } from '../shared/cases'
import { examTechnique } from '../shared/exam-technique'
import { exams } from './exam'

export const businessAqaALevel7132Paper2 = contentPackSchema.parse({
  manifest,
  topics,
  learn,
  formulas,
  topicLinks,
  flashcards: publishedFlashcards,
  questions,
  practiceBank: [...aqaBusinessQuestionBank, ...businessFinanceNumericPracticeBank, ...businessPurposeProfitNumericBank, ...businessExternalEnvironmentBank, ...businessDecisionTreeNumericalBank, ...businessMarketingQuantitativeBank, ...businessOperationsPerformanceBank, ...businessOperationsInventoryBank, ...businessStrategicRatioBank, ...strategicDecisionBank],
  caseStudies,
  dataDrills: [...dataDrills, ...networkPractice, ...businessFinancialConstructionDrills, ...businessPositioningMapDrills, ...businessMarketingMixDrills, ...financialComparisonDrills, strategicDecisionDrill],
  examTechnique,
  exams,
})

export default businessAqaALevel7132Paper2
