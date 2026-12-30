import { describe, expect, it } from 'vitest'
import paper1 from './paper-1'
import paper2 from './paper-2'
import paper3 from './paper-3'
import { createLearningContentAdapter } from '../../../src/engine/content/content-adapter'
import { financialComparisonPage, financialComparisonDrills } from './shared/strategic-financial-comparison'

describe('P0-01 #698 §3.7.2 statement interpretation and comparison', () => {
  it('reconciles the original illustrative statements and independently recomputes the model figures', () => {
    // revenue, cost of sales, expenses, non-current assets, stock, receivables, cash,
    // current liabilities, long-term liabilities, equity, payables, average stock
    const data = [
      [1500,900,450,900,120,100,80,200,400,600,0,0],
      [1800,1080,540,1140,240,90,30,300,500,700,0,0],
      [2190,1460,511,800,180,120,100,200,400,600,160,146],
      [2555,1825,511,1350,225,140,85,300,750,750,225,182.5],
      [3650,2190,1160,1300,300,200,100,400,600,900,240,365],
      [2920,1825,855,1140,60,80,220,300,240,960,150,182.5],
    ]
    const results = data.map(([sales,cost,expenses,fixed,stock,receivables,cash,cl,debt,equity,payables,avgStock]) => {
      const ca = stock + receivables + cash
      expect(fixed + ca).toBe(cl + debt + equity)
      const op = sales - cost - expenses
      const capital = debt + equity
      return [op,capital,op/capital*100,ca/cl,debt/capital*100,receivables/sales*365,
        payables/cost*365, avgStock ? cost/avgStock : 0].map(x => Math.round(x*100)/100)
    })
    expect(results.map(r=>r.slice(0,4))).toEqual([
      [150,1000,15,1.5],[180,1200,15,1.2],
      [219,1000,21.9,2],[219,1500,14.6,1.5],
      [300,1500,20,1.5],[240,1200,20,1.2],
    ])
    expect(results.slice(2).map(r=>r.slice(4))).toEqual([
      [40,20,40,10],[50,20,45,10],[40,20,40,6],[20,10,30,10],
    ])
    expect(financialComparisonDrills[0].answer).toContain('21.9% / 14.6%')
    expect(financialComparisonDrills[1].answer).toContain('20% / 20%')
  })
  it('exposes the page and both original independent-stimulus self-checks in every existing pack', () => {
    for (const pack of [paper1,paper2,paper3]) {
      const pages = pack.learn!.chapters.flatMap(chapter=>chapter.groups.flatMap(group=>group.pages))
      expect(pages.filter(page=>page.id===financialComparisonPage.id)).toEqual([financialComparisonPage])
      const adapter = createLearningContentAdapter(pack)
      const drills = adapter.listDataDrills('strategic-position').filter(drill => financialComparisonDrills.some(finance => finance.id === drill.id))
      expect(drills.map(drill=>drill.id)).toEqual(financialComparisonDrills.map(drill=>drill.id))
      for (const drill of drills) {
        expect(drill.answer).toContain('unscored self-check')
        expect(drill.prompt).toContain('On paper')
        expect(drill).not.toHaveProperty('marks')
        expect(drill).not.toHaveProperty('score')
      }
      expect(pack.exams[0].totalMarks).toBe(100)
    }
    expect(new Set(financialComparisonDrills.map(drill=>drill.prompt)).size).toBe(2)
  })
})
