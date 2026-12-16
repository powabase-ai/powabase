import { describe, expect, it } from 'vitest'

import { FALLBACK_DEFAULTS } from './useKBDefaults'

// OpenAI shut gpt-5-mini down on 2026-12-11. The fallback shown while the
// config endpoint has not answered mirrors the backend's defaults, which moved
// to gpt-5.4-mini.
describe('FALLBACK_DEFAULTS', () => {
  it('names no model OpenAI has shut down', () => {
    expect(JSON.stringify(FALLBACK_DEFAULTS)).not.toContain('"gpt-5-mini"')
  })

  it('defaults the indexing and enrichment models to gpt-5.4-mini', () => {
    const s = FALLBACK_DEFAULTS.strategies
    expect(s.page_index.default_indexing_config.model).toBe('gpt-5.4-mini')
    expect(s.page_index.default_retrieval_config.retrieval_model).toBe('gpt-5.4-mini')
    expect(s.full_document.default_indexing_config.summary_model).toBe('gpt-5.4-mini')
    expect(s.graph_index.default_indexing_config.model).toBe('gpt-5.4-mini')
    expect(s.graph_index.default_indexing_config.enrichment_model).toBe('gpt-5.4-mini')
  })
})
