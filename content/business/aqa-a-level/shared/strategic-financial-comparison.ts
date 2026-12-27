import { dataDrillSchema } from '../../../schema'
import { learnPageSchema } from '../../../learn-schema'

// AQA 7132 v2.0 §3.7.2 (p25), REFERENCE_ONLY.
// Original illustrative businesses, data, tasks and model explanations.
export const financialComparisonPage = learnPageSchema.parse({
  id: 'strategic-financial-statement-comparison',
  topicId: 'strategic-position',
  sourceSectionIds: ['financial-ratios', 'aqa-7132-3-7-2'],
  title: 'Assess financial performance using statements and comparisons',
  orientation: 'Extract the relevant figures, compare like with like and weigh conflicting financial evidence before making a strategic judgement.',
  blocks: [
    {
      type: 'explanation',
      heading: 'Read the statements before choosing a ratio',
      paragraphs: [
        'An income statement describes trading performance over a period: revenue less cost of sales gives gross profit; deduct operating expenses to obtain operating profit. A balance sheet (statement of financial position) is a snapshot at a date. Total assets equal equity plus liabilities. Capital employed can be obtained from equity plus non-current liabilities or total assets less current liabilities.',
        'Current assets may include inventory, trade receivables and cash. The total is not all cash that can be spent immediately. Use the operating profit from the income statement and the compatible capital-employed figure from the balance sheet for ROCE. Use the correct time period, currency units and stated ratio convention.',
      ],
    },
    {
      type: 'worked-example',
      title: 'Sales growth does not necessarily mean a stronger financial position',
      setup: 'A fictional equipment supplier has expanded. Figures for Year 1 / Year 2, all £000: income statement — revenue 1,500 / 1,800; cost of sales 900 / 1,080; operating expenses 450 / 540. Year-end balance sheet — non-current assets 900 / 1,140; inventory 120 / 240; trade receivables 100 / 90; cash 80 / 30; current liabilities 200 / 300; non-current liabilities 400 / 500; equity 600 / 700.',
      task: 'Calculate operating profit, capital employed, ROCE and the current ratio for both years. Assess whether the expansion has strengthened performance.',
      steps: [
        { label: 'Read the income statement', value: 'Operating profit = revenue − cost of sales − operating expenses. Year 1: 150; Year 2: 180 (£000). Profit rises by 20%, as does revenue.' },
        { label: 'Extract the capital base', value: 'Capital employed = equity + non-current liabilities = 1,000 / 1,200 (£000). Cross-check: total assets 1,200 / 1,500 minus current liabilities 200 / 300 gives the same results.' },
        { label: 'Compare profitability', value: 'ROCE = 150 ÷ 1,000 × 100 = 15% and 180 ÷ 1,200 × 100 = 15%. Absolute operating profit increased, but return relative to capital employed did not.' },
        { label: 'Compare liquidity', value: 'Current assets = 300 / 360 (£000). Current ratio = 300 ÷ 200 = 1.5:1 and 360 ÷ 300 = 1.2:1. Cash fell from £80,000 to £30,000 while inventory doubled. The business may be more exposed to a short-term cash squeeze.' },
        { label: 'Reach a conditional judgement', value: 'Expansion has increased sales and profit but has not improved ROCE; liquidity appears weaker. If demand and inventory sales are reliable, this may be temporary. Check cash-flow forecasts, debt repayments, inventory age and comparable firms before deciding whether to expand again.' },
      ],
      conclusion: 'Use several measures and explain why they matter in this business. Neither higher profit nor a current ratio above 1 proves financial strength.',
    },
    {
      type: 'explanation',
      heading: 'Compare working-capital efficiency with care',
      paragraphs: [
        'Longer receivables days can tie up cash, while longer payables days can postpone cash outflows. Both need comparison with agreed credit terms: a longer supplier payment period might be negotiated rather than overdue. Higher inventory turnover can release working capital but may increase stockout risk.',
        'Use comparable businesses and reporting periods. Seasonal stock, asset age, accounting policies and unusual one-off profits can distort comparisons. A year-end inventory figure is not necessarily the average inventory required by a turnover calculation; do not invent missing figures.',
        'For an evaluation, make a supported judgement against the decision being made, identify conflicting evidence, explain the strongest risk or benefit, and state what missing evidence could change the decision.',
      ],
    },
    {
      type: 'misconception',
      title: 'A higher current ratio is not always the safer choice',
      paragraphs: ['A firm with a higher ratio may hold slow-moving stock rather than cash. Another firm may collect customers’ payments quickly and operate with a lower ratio. Compare the composition of assets, payment timing and cash forecasts rather than ranking firms using one number.'],
    },
    {
      type: 'recap',
      items: [
        'Separate period performance from year-end financial position.',
        'Extract figures and use consistent formulas, units and time periods.',
        'Compare profitability, liquidity, debt exposure and efficiency, not just the most favourable ratio.',
        'Link the evidence to a decision and explain which missing facts could change it.',
      ],
    },
  ],
})

export const financialComparisonDrills = [
  {
    id: 'rev7132-372-financial-trend-01',
    topic: 'strategic-position',
    title: 'Assess financial performance over two years',
    prompt: 'A fictional packaging producer is considering a second factory. Year 1 / Year 2 figures in £000: income statement — revenue 2,190 / 2,555; cost of sales 1,460 / 1,825; operating expenses 511 / 511. Year-end balance sheet — non-current assets 800 / 1,350; inventory 180 / 225; trade receivables 120 / 140; cash 100 / 85; current liabilities 200 / 300 (of which trade payables 160 / 225); non-current liabilities 400 / 750; equity 600 / 750. Average inventory at cost 146 / 182.5. Assume 365 days. On paper, calculate operating profit, ROCE, current ratio, gearing, payables days, receivables days and inventory turnover for both years. Use the lesson conventions and round percentages to one decimal place if necessary. Assess whether the data supports a second factory. Attempt all parts before revealing the model.',
    answer: 'Operating profit: 219 / 219 (£000). Capital employed: 1,000 / 1,500 (£000). ROCE: 21.9% / 14.6%. Current ratio: 400 ÷ 200 = 2:1 / 450 ÷ 300 = 1.5:1. Gearing: 40% / 50%. Payables days: 160 ÷ 1,460 × 365 = 40 / 225 ÷ 1,825 × 365 = 45. Receivables days: 120 ÷ 2,190 × 365 = 20 / 140 ÷ 2,555 × 365 = 20. Inventory turnover: 1,460 ÷ 146 = 10 / 1,825 ÷ 182.5 = 10 times per year.\n\nA strong answer notices that revenue rose but cost of sales absorbed the entire increase; operating profit is unchanged despite greater capital employed, so ROCE fell. Liquidity weakened and debt exposure rose. The longer supplier payment period may ease cash pressure but requires checking payment terms. Customer collection and inventory turnover measures were unchanged. A second factory may worsen financial pressure unless demand, cash flows and returns justify it; recent expansion may not yet be fully productive. Check utilisation, investment forecasts, borrowing costs and covenants. A conditional recommendation for or against expansion can be justified. This is an unscored self-check: Revision does not independently mark your calculations, analysis or judgement.',
  },
  {
    id: 'rev7132-372-financial-peer-01',
    topic: 'strategic-position',
    title: 'Compare two businesses before choosing an acquisition',
    prompt: 'A fictional investor is considering two retailers, Cedar and Ash. All figures are £000, for the same financial year and stated year-end. Cedar / Ash income statement: revenue 3,650 / 2,920; cost of sales 2,190 / 1,825; operating expenses 1,160 / 855. Balance sheet: non-current assets 1,300 / 1,140; inventory 300 / 60; trade receivables 200 / 80; cash 100 / 220; current liabilities 400 / 300 (including trade payables 240 / 150); non-current liabilities 600 / 240; equity 900 / 960. Average inventory at cost 365 / 182.5. Assume 365 days. On paper, calculate ROCE, current ratio, gearing, receivables days, payables days and inventory turnover for both. Explain why the higher current ratio is not conclusive. Recommend which business deserves further investigation, with a limitation of your analysis.',
    answer: 'Operating profit: 300 / 240 (£000); capital employed: 1,500 / 1,200 (£000). ROCE: 20% / 20%. Current ratio: 600 ÷ 400 = 1.5:1 / 360 ÷ 300 = 1.2:1. Gearing: 40% / 20%. Receivables days: 200 ÷ 3,650 × 365 = 20 / 80 ÷ 2,920 × 365 = 10. Payables days: 240 ÷ 2,190 × 365 = 40 / 150 ÷ 1,825 × 365 = 30. Inventory turnover: 2,190 ÷ 365 = 6 / 1,825 ÷ 182.5 = 10 times per year.\n\nCedar has greater absolute operating profit and a higher current ratio, but both earn the same ROCE. Cedar holds more inventory and has less cash; Ash has fewer receivables days and higher inventory turnover. Ash also has lower gearing, although debt affordability depends on cash flows and interest. Cedar pays suppliers later on the ratio estimate, which may help cash flow if terms permit. Ash may deserve investigation if liquidity and financing resilience are priorities, but check stockouts, credit terms, seasonality, accounting policies, acquisition price and future cash flows. A different conditional conclusion may be valid if justified with the evidence. This is an unscored self-check: Revision does not independently mark your calculations, analysis or judgement.',
  },
].map(drill => dataDrillSchema.parse(drill))
