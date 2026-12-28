// Wires the page: the record on the left, the chat with its tools, and the scorecard beside it.

import { RECORD } from './record.js';
import { SYSTEM, tools } from './fit.js';
import { SITE_KEY } from './config.js';

const LABELS = { met: 'Shown', partly: 'Partly shown', not_shown: 'Not shown' };

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function drawRecord() {
  const list = document.querySelector('#record');
  let company = '';
  for (const entry of RECORD) {
    if (entry.company !== company) {
      company = entry.company;
      const head = make('li', 'employer');
      head.append(make('h3', '', company), make('p', '', `${entry.role}, ${entry.period}`));
      list.append(head);
    }
    const item = make('li', 'entry');
    item.id = entry.id;
    item.append(make('h4', '', entry.title), make('p', '', entry.detail));
    list.append(item);
  }
}

// Draws the scorecard the tool returned, above the record it cites.
function scorecard(scored) {
  const card = document.querySelector('#scorecard');
  card.replaceChildren();
  const { met, partly, not_shown: missing } = scored.summary;
  card.append(make('h2', '', `${met} shown, ${partly} partly, ${missing} not shown`));
  const list = make('ul');
  for (const row of scored.rows) {
    const item = make('li', row.verdict);
    const top = make('div', 'top');
    top.append(make('strong', '', row.requirement), make('span', 'verdict', LABELS[row.verdict]));
    item.append(top, make('p', '', row.note));
    for (const { id, title, company } of row.evidence) {
      const link = make('a', '', `${title} (${company})`);
      link.href = `#${id}`;
      item.append(link);
    }
    list.append(item);
  }
  card.append(list);
  card.hidden = false;
}

drawRecord();
const chat = document.querySelector('aiconnect-chat');
chat.setAttribute('system', SYSTEM);
if (SITE_KEY) {
  chat.setAttribute('site-key', SITE_KEY);
}
chat.tools = {
  ...tools,
  async callTool(name, args) {
    const result = await tools.callTool(name, args);
    if (name === 'score_fit') {
      scorecard(JSON.parse(result));
    }
    return result;
  },
};
