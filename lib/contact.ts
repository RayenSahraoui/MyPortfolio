export type FieldName = 'name' | 'email' | 'message'
export type Problem = 'name_missing' | 'email_invalid' | 'message_short' | 'message_long'
export type Problems = Partial<Record<FieldName, Problem>>

/** Used by the form in the browser and again by the server. */
export function checkMessage(m: Record<FieldName, string>): Problems {
  const problems: Problems = {}
  if (!m.name.trim() || m.name.length > 120) problems.name = 'name_missing'
  if (m.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email.trim())) problems.email = 'email_invalid'
  if (m.message.trim().length < 20) problems.message = 'message_short'
  else if (m.message.length > 5000) problems.message = 'message_long'
  return problems
}
