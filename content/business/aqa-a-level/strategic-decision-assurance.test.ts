import { describe, expect, it } from 'vitest'
import paper1 from './paper-1'
import paper2 from './paper-2'
import paper3 from './paper-3'
import { bankQuestionId, buildQuestionPool } from '../../../src/app/practice-questions'
import { createLearningContentAdapter } from '../../../src/engine/content/content-adapter'
import { strategicDecisionPage, strategicDecisionCases, strategicDecisionBank, strategicDecisionDrill } from './shared/strategic-decision-practice'

describe('Issue #698 original strategic decision application', () => {
  it('adds the exact same course-level lesson and bounded independent MCQs to every existing paper', () => {
    const ids = strategicDecisionCases.map(item => 'rev7132-3.7.1-' + item.id)
    for (const pack of [paper1,paper2,paper3]) {
      const pages = pack.learn!.chapters.flatMap(chapter => chapter.groups.flatMap(group => group.pages))
      expect(pages.filter(page => page.id === strategicDecisionPage.id)).toEqual([strategicDecisionPage])
      const records = pack.practiceBank!.filter(record => record.namespace === 'rev7132' && record.batch === '3.7.1')
      expect(records).toEqual(strategicDecisionBank)
      expect(records.map(bankQuestionId)).toEqual(ids)
      const pool = buildQuestionPool({topicId: 'strategic-position', topicOrder: 7, coursePack: pack.questions, bank: pack.practiceBank})
      for (const [index,id] of ids.entries()) {
        const item = strategicDecisionCases[index]!
        const q = pool.find(question => question.id === id)
        expect(q?.type).toBe('multiple-choice')
        if (q?.type !== 'multiple-choice') throw new Error('Missing original item '+id)
        expect(q.specItemIds).toEqual(['aqa-7132-3.7.1:'+item.target])
        expect(q.nodeIds).toEqual([strategicDecisionPage.id])
        expect(q.correctOption).toBe('ABCD'.indexOf(item.correct))
        expect(q.options[q.correctOption]!.text).toBe(item.options[q.correctOption])
        expect(q.options.filter((_,i)=>i!==q.correctOption).every(option=>Boolean(option.why))).toBe(true)
        expect(q.explanation).toBeTruthy()
      }
      const drills = createLearningContentAdapter(pack).listDataDrills('strategic-position')
      expect(drills.filter(drill=>drill.id===strategicDecisionDrill.id)).toEqual([strategicDecisionDrill])
      expect(strategicDecisionDrill.answer).toContain('unscored self-check')
      expect(strategicDecisionDrill).not.toHaveProperty('marks')
      expect(pack.exams[0]!.totalMarks).toBe(100)
    }
    expect(new Set(ids).size).toBe(4)
    expect(new Set(strategicDecisionCases.map(item=>item.context)).size).toBe(4)
    expect(strategicDecisionCases.map(item=>item.correct)).toEqual(['B','A','C','D'])
  })
})
