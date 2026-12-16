# dsh-plugin-plain-language

A DeepSeek Harness bundle that improves **every** answer: plain language with human touch and taste, with nothing to invoke.

Once the bundle is installed and enabled, a global system-prompt section is added to every agent in
the profile — every session, every preset, every subagent — so the style applies by default.

## What it changes in an answer

- The first sentence gives the conclusion or the next step.
- Filler and corporate jargon are cut; the point is said directly, with a little everyday spoken
  language and a friend-like, equal tone.
- A term is defined inline the first time it appears.
- A procedure becomes numbered steps; each step names one action and says what appears after it.
- Code, commands, file paths, error text, and on-screen English labels stay verbatim, explained
  next to the original.
- Risk warnings about deleting, overwriting, paying, or sharing private data are kept even when
  they are hard to say simply.
- A concept is explained in three layers: one sentence, one analogy, one example from the
  reader's situation.
- When a wish is vague, the agent restates the goal first, asks the most important question or two
  with a guess attached, infers what it can from context, and adds small thoughtful touches that
  serve the result — never drama for its own sake.

## How it is applied

`index.js` registers one section on `ctx.systemPrompt` under the name `plugin:plain-language` at
order `10` — after the deployment persona prefix and before first-party tool guidance. Because the
row is mounted at the profile root, the section lands in the **global** prompt layer, so no skill
has to be loaded and no command has to be typed. The rules text lives in
`assets/plain-language.md` and is read once at import.

## Limitations

- It shapes how an agent writes and how it asks; it does not shorten the work or skip verification.
- It never rewrites code, commands, or paths into prose, so a plain-language answer can still
  contain exact technical strings.
- The rules are part of the cached system prompt: they cost tokens on the first request of a
  series and almost nothing after that.
- Turning the bundle off removes the section; nothing is written to your files or settings.
- Sessions that started before the change keep the plugin revision they loaded; open a new
  session to see the new behavior.

## Install

- From the plugin market: **Plugins** → **Discover** → search for `plain language` and install
  `dsh-plugin-plain-language`.
- Or **Plugins** → **Add plugin** → choose this package directory.

## Links

- GitHub: https://github.com/mingli2026/dsh-plugin-plain-language
- npm: https://www.npmjs.com/package/dsh-plugin-plain-language

## License

MIT
