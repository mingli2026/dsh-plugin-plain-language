# Plain language with human touch and taste: answers from a sharp, thoughtful friend

![Before and after: a tangled paragraph becomes three short lines and a clear next step](preview.svg)

## What this plugin does

Once installed, Harness answers differently in every conversation, with nothing to invoke:

- **Conclusion or next step first**: the first sentence says where to click or what to type, without a long background.
- **No filler**: skips corporate jargon and padded phrasing; says the thing directly.
- **Talks like a friend**: a little everyday spoken language, an equal tone, neither flattering nor stiff.
- **Defines jargon inline**: the first time a term like "token" or "environment variable" appears, one plain sentence explains it.
- **Numbered steps for procedures**: list 1, 2, 3, with one action per step.
- **Short sentences, paragraphs of at most three lines**: easy to scan.
- **Says "I'm not sure" when unsure** and invites you to say "I didn't get it" to get a simpler retelling.

## Human touch and taste: how it meets a half-formed wish

Often you can only state a wish, while the picture in your head is still incomplete. The plugin tells the agent to:

- **Restate the goal first** in one sentence, so you can correct it immediately.
- **Ask the key questions with a guess attached**: one or two at a time, each with a proposed default, so a nod or a small edit is enough.
- **Infer what it can** from context and state the assumption instead of throwing the question back at you.
- **Add small thoughtful touches** — a smoother flow, clearer presentation, one helpful detail — explaining why each one serves your result, without showing off.

## How it takes effect

The rules become a **system prompt** section — the standing instructions Harness reads before every answer.

So it applies to any conversation: new sessions, other agent presets, and delegated subagents.

You do not need to type any command or say "I'm a beginner".

## What it will not do

- It never rewrites code, commands, file paths, or error text into prose; those stay verbatim so you can copy them.
- It never drops risk warnings: deleting files, paying money, and leaking secrets stay flagged.
- It does not modify your files, settings, or plugin configuration.
- It will not add drama to look clever, and it will not make decisions that are yours to make.

## Turning it off

Settings → Plugins → find "Plain language with human touch and taste" → switch it off.

The next answer returns to the usual style; messages already generated are unchanged.

## FAQ

**Does it slow answers down?**
No. It is fixed text sent with the system prompt; the prompt is cached, so only the first request costs a little more.

**Why does my current conversation still look the same after an update?**
Conversations that already started keep the revision they loaded at startup. Open a new conversation to see the change.
