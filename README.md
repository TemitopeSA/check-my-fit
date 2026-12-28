# Check my fit

Paste a product role. Your own AI compares it with my track record, cites the evidence, and says plainly what isn't there.

I built this with [AI Connect](https://github.com/tensorpass/aiconnect), TensorPass's open source SDK, while applying for their Product Manager role.

## Why this, and not a chatbot about me

A hiring manager doesn't need another assistant that praises the candidate. They need to know two things quickly: what is proven, and what to ask about. So the page is built to show gaps.

- **The AI judges. The code checks.** A requirement can only be marked "Shown" if it cites an entry that exists in the record. If the AI marks something without evidence, or invents a source, the page refuses it and the AI has to correct itself.
- **Everything the AI can use is on the page.** The record sits beside the chat, and each piece of evidence links to its entry.
- **The visitor's own AI answers.** That is the point of AI Connect, and it suits this case: a verdict from your own AI is worth more than one from mine.

## How it works

| File | What it holds |
| --- | --- |
| `record.js` | My track record, one entry per claim |
| `fit.js` | The two tools (`search_record`, `score_fit`), the evidence rules and the AI's instructions |
| `page.js` | Draws the record and the scorecard, and gives the chat its tools |
| `config.js` | The TensorPass site key |

There is no server and no build step. The tools run in the page through the chat element's `tools` property.

## Run it

```bash
npm start   # http://localhost:8080
npm test
```

To get an answer you need AI Wallet or an OpenRouter account. With a site key in `config.js`, visitors also get TensorPass's free answers.

## What I would measure

1. The share of visitors who paste a role and reach a scorecard.
2. The share who open at least one piece of evidence.
3. Conversations where the first question I'm asked is about a gap the page showed.

The third one matters most. It means the page saved both sides a call.

## What I learned building it

The chat refuses questions over 2,000 characters by default, and many job descriptions are longer. The refusal doesn't say what the limit is or how far over you are. I raised the limit here with `guards`, and proposed a clearer message to the project.

## Limits

- The record is my own account of my work. Company figures are given as growth, not raw numbers.
- The checks prove that evidence was cited, not that the AI judged it well. That is why the evidence is one click away.

Built with help from Claude Opus 5.6. MIT licence.
