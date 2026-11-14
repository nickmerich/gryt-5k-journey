import { z } from 'zod'

export const RUN2_SCHEDULE = {
  target: 'Spring 2027',
  schemaStartDate: '2027-04',
  confirmed: false,
  permitsPending: true,
  signupType: 'interest-list',
  price: 0,
} as const

export const RUN2_WEEKENDS = [
  { v: 'apr-10-2027', l: 'Apr 10–11', start: '2027-04-10', end: '2027-04-11' },
  { v: 'apr-17-2027', l: 'Apr 17–18', start: '2027-04-17', end: '2027-04-18' },
  { v: 'apr-24-2027', l: 'Apr 24–25', start: '2027-04-24', end: '2027-04-25' },
  { v: 'any', l: 'Any weekend works', start: null, end: null },
] as const

export const run2WeekendSchema = z.enum(['apr-10-2027', 'apr-17-2027', 'apr-24-2027', 'any'])

export function run2WeekendLabel(value?: string) {
  const choice = RUN2_WEEKENDS.find((weekend) => weekend.v === value)
  if (choice) return choice.l
  return value ? 'Previous preference; spring vote pending' : 'Not set'
}