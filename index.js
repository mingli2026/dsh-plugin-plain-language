import { readFileSync } from 'node:fs'

/** Cordis plugin name. */
export const name = 'plain-language'
/** Service whose registry this plugin contributes to. */
export const inject = ['systemPrompt']

/** Unique section name inside the global prompt layer. */
const SECTION_NAME = 'plugin:plain-language'
/**
 * Sits right after the deployment persona prefix (order 0) and before every
 * first-party guidance section, so the style rule frames the instructions
 * that follow it instead of arriving at the end.
 */
const SECTION_ORDER = 10
const BODY_URL = new URL('./assets/plain-language.md', import.meta.url)

/** Read once at import: the rules are static, and a section text is synchronous. */
const RULES = readFileSync(BODY_URL, 'utf8')

/**
 * Register the always-on "懂人味有品位说人话" section.
 *
 * The row is mounted in the profile root, so the registry files it in the
 * global layer and every agent — every session, preset, and subagent — receives
 * it on each request without loading a skill.
 * @param ctx - owning Cordis context.
 * @returns the section's Cordis effect disposer.
 */
export function apply(ctx) {
  return ctx.systemPrompt.section({
    name: SECTION_NAME,
    order: SECTION_ORDER,
    text: RULES,
    // The rules are literal prose: never let a `{{…}}` look like a prompt variable.
    interpolate: false,
  })
}
