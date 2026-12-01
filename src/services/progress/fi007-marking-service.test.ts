import { describe, expect, it } from 'vitest'
import { parseFi007Result } from './fi007-marking-service'

describe('FI-007 minimal synthetic learner response', () => {
  const result = {status:'marked',mark:14,maxMark:16,feedback:'Fixture feedback',
    improvement:'Fixture improvement',synthetic:true}
  it('shows only a valid exact-tariff synthetic result, including a genuine zero',()=>{
    expect(parseFi007Result(result,16)).toEqual(result)
    expect(parseFi007Result({...result,mark:0},16)).toMatchObject({status:'marked',mark:0})
  })
  it('rejects mismatched tariffs, malformed or inflated marks, nonfixture and extra internal data',()=>{
    for(const value of [{...result,mark:17},{...result,mark:1.5},{...result,mark:-1},
      {...result,maxMark:25},{...result,synthetic:false},{...result,requestIds:['internal']},
      {...result,improvement:''},{status:'marked',mark:16}])
      expect(parseFi007Result(value,16)).toEqual({status:'unavailable'})
  })
  it('does not turn withheld or processing outcomes into a mark',()=>{
    for(const status of ['unavailable','ready','processing','review_required'])
      expect(parseFi007Result({status},16)).toEqual({status})
  })
})
