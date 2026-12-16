import { describe, expect, it, vi } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'

import { render } from '@/tests/helpers'

import { CreateAgentModal } from './CreateAgentModal'

// OpenAI shut gpt-5-nano (the old default) down on 2026-12-11, and gpt-4
// (the old empty-model fallback) on 2026-10-23: an agent created on either
// fails on its first run. New agents default to gpt-5.4-mini, the model the
// platform defaults to everywhere else.

const create = vi.fn().mockResolvedValue({})

vi.mock('@/hooks/ai/useProjectSupabaseClient', () => ({
  useProjectSupabaseClient: () => ({ token: 'fake-token', ref: 'proj', isReady: true }),
}))

vi.mock('@/lib/ai-api', () => ({
  agentsApi: { create: (...args: unknown[]) => create(...args) },
  hasAiAuth: () => true,
}))

// The picker itself is covered by ModelSelector.test.tsx; here it only needs
// to show and change the modal's model.
vi.mock('@/components/interfaces/AI/Agents/ModelSelector', () => ({
  ModelSelector: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
    <input aria-label="model" value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}))

function submitWithName() {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Support' } })
  fireEvent.submit(screen.getByLabelText('Name').closest('form')!)
}

describe('CreateAgentModal', () => {
  it('creates the agent on gpt-5.4-mini unless another model is picked', async () => {
    create.mockClear()
    render(<CreateAgentModal open onOpenChange={() => {}} />)
    expect(screen.getByLabelText('model')).toHaveValue('gpt-5.4-mini')

    submitWithName()

    await waitFor(() => expect(create).toHaveBeenCalledTimes(1))
    expect(create.mock.calls[0][2].model).toBe('gpt-5.4-mini')
  })

  it('falls back to gpt-5.4-mini when the model field is cleared', async () => {
    create.mockClear()
    render(<CreateAgentModal open onOpenChange={() => {}} />)
    fireEvent.change(screen.getByLabelText('model'), { target: { value: '  ' } })

    submitWithName()

    await waitFor(() => expect(create).toHaveBeenCalledTimes(1))
    expect(create.mock.calls[0][2].model).toBe('gpt-5.4-mini')
  })
})
