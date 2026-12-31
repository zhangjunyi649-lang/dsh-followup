# Follow-up window for DeepSeek Harness

Select a word or phrase in an assistant reply, click **追问 / Ask**, and get a
short explanation in a small floating window. The original conversation is not
edited, and the explanation is not added to its context. Selecting another word
inside that window opens the next window.

An explained phrase becomes a link-like highlight in the original reply. Click
it to reopen that exact window with its chat history.

## Install

Requires DeepSeek Harness `^0.4.0-rc.2` (Desktop or Web).

In DSH, open **Plugins → Add plugin**, enter:

```
https://github.com/zhangjunyi649-lang/dsh-followup
```

Install and enable the bundle. You can also install a downloaded checkout from
its absolute local directory, or use **Install a third-party plugin** from the
Plugins page.

After installation, open a conversation with an assistant reply and select some
text in that reply. The existing **引用文本 / Quote** selection bar now also has
**追问 / Ask**.

## Use

- Click **追问 / Ask** on a selection. A small floating window opens and starts
  explaining immediately. The source reply stays untouched.
- Drag the title bar to move the window. Drag the bottom-right corner to resize
  it (initial size: 330 × 230 CSS pixels).
- Type in the window's input to ask more about the same term, or select another
  word in an answer inside the window and click **追问 / Ask** to open a child
  window. The breadcrumb shows the path back through parent terms.
- After a term has been explained, it is highlighted in the answer like a link.
  Click the highlighted text to reopen the existing window and its history.
  The same occurrence reuses its existing thread instead of creating another.
- The **模型 / Model** button in a window opens the model picker. The default is
  the DSH default model with **Low** reasoning effort (DeepSeek-V4.1-Flash ·
  Low on the default DeepSeek configuration). Saving a new choice applies to
  later questions and the next turn in existing windows.
- **Stop** ends the current generation. Closing a window only hides it; its
  history stays and can be reopened from the highlight.

## Scope and data

- Only settled assistant prose can start a follow-up. Reasoning rows, user
  messages, and tool output are not selection sources.
- A root explanation is given the selected text and the whole assistant reply
  it came from. A child explanation is given the selected text and the whole
  explanation reply it came from. The rest of the main conversation is **not**
  included. Each thread's own follow-up messages are added to that thread only.
- Threads are stored by the Host in
  `~/.dsh/plugin-data/dsh-followup/default.json` (or the equivalent under
  `DSH_HOME`; the file uses the name from `DSH_PROFILE` when set). Window
  positions are remembered in the browser's `localStorage`. No data is sent
  anywhere except the model provider already configured in DSH when an
  explanation is generated.
- Explanations call DSH's LLM service directly with no tools. They do not create
  ordinary Sessions and do not appear in the Session list.
- The clickable highlight uses the browser CSS Custom Highlight API (available
  in the Chromium/Electron versions used by DSH Desktop and current Chrome/Edge).
- This plugin uses the DSH plugin slots and services available at
  `0.4.0-rc.2`. A future DSH upgrade may require an adjustment.

## Development

```sh
npm install
npm run build   # compiles src/client.jsx into client.js
npm run check   # syntax and manifest checks
```

`index.js` is the Host service (threads, persistence, model calls); `client.js`
is the generated browser bundle; `src/client.jsx` is its editable source.

## License

MIT
