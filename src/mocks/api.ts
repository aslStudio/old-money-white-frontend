// Имитация бэкенда для демо: те же сигнатуры потом заменятся на реальные запросы.

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export interface ConsultRequest {
  name: string
  email: string
  phone?: string
  question: string
}

export async function sendConsultRequest(_req: ConsultRequest): Promise<{ ok: true }> {
  await wait(1100)
  return { ok: true }
}

export async function subscribe(_email: string): Promise<{ ok: true }> {
  await wait(900)
  return { ok: true }
}

export async function placeOrder(_items: unknown[]): Promise<{ ok: true; number: string }> {
  await wait(1200)
  return { ok: true, number: String(Math.floor(10000 + Math.random() * 89999)) }
}
