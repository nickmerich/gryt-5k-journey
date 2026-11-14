import { describe, test } from 'node:test'
import { deepStrictEqual, strictEqual } from 'node:assert'
import { RUN2_SCHEDULE, RUN2_WEEKENDS, run2WeekendSchema } from './run2-schedule'

describe('Run #02 Spring 2027 scheduling', () => {
  test('uses April 10–11, April 17–18 and April 24–25 in 2027 for voting', () => {
    deepStrictEqual(RUN2_WEEKENDS.slice(0, 3).map(({ start, end }) => [start, end]), [
      ['2027-04-10', '2027-04-11'], ['2027-04-17', '2027-04-18'], ['2027-04-24', '2027-04-25'],
    ])
    for (const weekend of RUN2_WEEKENDS) strictEqual(run2WeekendSchema.safeParse(weekend.v).success, true)
  })
  test('allows any weekend', () => strictEqual(run2WeekendSchema.parse('any'), 'any'))
  test('rejects former December votes instead of reinterpreting saved preferences', () => {
    for (const value of ['dec-1', 'dec-2', 'dec-3']) strictEqual(run2WeekendSchema.safeParse(value).success, false)
  })
  test('keeps the target tentative pending permits', () => {
    strictEqual(RUN2_SCHEDULE.target, 'Spring 2027')
    strictEqual(RUN2_SCHEDULE.schemaStartDate, '2027-04')
    strictEqual(RUN2_SCHEDULE.confirmed, false)
    strictEqual(RUN2_SCHEDULE.permitsPending, true)
  })
  test('keeps signup a free interest list', () => {
    strictEqual(RUN2_SCHEDULE.signupType, 'interest-list')
    strictEqual(RUN2_SCHEDULE.price, 0)
  })
})