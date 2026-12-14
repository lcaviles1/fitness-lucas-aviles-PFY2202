export const planKey = 'vuelta.plan.v1'

export function readPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem(planKey))
    if (!Array.isArray(saved)) return []
    return saved.filter(item => item && typeof item.id === 'string' &&
      typeof item.title === 'string' && typeof item.done === 'boolean')
  } catch {
    return []
  }
}
