import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { DEFAULT_KB_LLM_MODEL, FALLBACK_DEFAULTS } from './useKBDefaults'

// OpenAI shut gpt-5-mini down on 2026-12-11. The fallback shown while the
// config endpoint has not answered mirrors the backend's defaults, which move
// to gpt-5.4-mini once the platform release that changes them ships.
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
    expect(s.doc2json.default_indexing_config.extraction_model).toBe('gpt-5.4-mini')
    expect(FALLBACK_DEFAULTS.query_enrichment.model).toBe('gpt-5.4-mini')
    expect(FALLBACK_DEFAULTS.enrichment.model).toBe('gpt-5.4-mini')
  })
})

describe('DEFAULT_KB_LLM_MODEL', () => {
  it('is gpt-5.4-mini', () => {
    expect(DEFAULT_KB_LLM_MODEL).toBe('gpt-5.4-mini')
  })

  // The KB forms fall back to the default model when a defaults payload lacks
  // one. Hardcoding the id there is how a retired model outlived its shutdown,
  // so they must name the shared constant instead.
  it.each([
    'components/interfaces/AI/KnowledgeBases/CreateKBModal.tsx',
    'pages/project/[ref]/knowledge-bases/[kb_id].tsx',
  ])('%s has no hardcoded fallback model id', (file) => {
    const src = readFileSync(join(__dirname, '..', file), 'utf8')
    expect(src).not.toMatch(/\?\?\s*["']gpt-/)
    expect(src).toContain('DEFAULT_KB_LLM_MODEL')
  })
})
