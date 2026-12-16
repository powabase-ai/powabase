/**
 * Default LLM for KB indexing, retrieval and enrichment when the defaults
 * payload names none. The one place the Studio hardcodes this model id.
 *
 * Kept out of hooks/useKBDefaults so tests that mock that hook still get it.
 */
export const DEFAULT_KB_LLM_MODEL = "gpt-5.4-mini";
