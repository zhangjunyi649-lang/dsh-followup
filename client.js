window.__ModuleLoader__.load({
  id: "@zhangjunyi649-lang/dsh-followup",
  factory(require) {
    const React = require("react");
var __dshFollowupClientFactory = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/client.jsx
  var client_exports = {};
  __export(client_exports, {
    createPlugin: () => createPlugin
  });
  var NS = "followup";
  var HIGHLIGHT_NAME = "dsh-followup-link";
  var HOVER_CLASS = "dsh-followup-is-hovering";
  var PLACEMENT_STORAGE_KEY = "dsh-followup.placements.v1";
  var DEFAULT_WIDTH = 330;
  var DEFAULT_HEIGHT = 230;
  var MIN_WIDTH = 248;
  var MIN_HEIGHT = 150;
  var CONTEXT_CHARS = 80;
  var ZH = {
    ask: "\u8FFD\u95EE",
    windowLabel: "\u8FFD\u95EE\u5C0F\u7A97",
    close: "\u5173\u95ED\u5C0F\u7A97",
    modelSettings: "\u6A21\u578B\u8BBE\u7F6E",
    modelShort: "\u6A21\u578B",
    send: "\u53D1\u9001",
    stop: "\u505C\u6B62",
    continuePlaceholder: "\u7EE7\u7EED\u95EE\u8FD9\u4E2A\u2026",
    composerLabel: "\u7EE7\u7EED\u8FFD\u95EE",
    thinking: "\u6B63\u5728\u60F3\u2026",
    requestFailed: "\u8BF7\u6C42\u5931\u8D25\uFF1A{message}",
    openFailed: "\u6CA1\u80FD\u6253\u5F00\u8FFD\u95EE\uFF1A{message}",
    serviceUnavailable: "\u8FFD\u95EE\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF08{message}\uFF09\uFF0C\u6B63\u5728\u91CD\u8BD5\u2026",
    settingsTitle: "\u56DE\u7B54\u7528\u54EA\u4E2A\u6A21\u578B",
    settingsNote: "\u9ED8\u8BA4 DeepSeek-V4.1-Flash \xB7 Low\u3002\u4FDD\u5B58\u540E\uFF0C\u6240\u6709\u4E4B\u540E\u7684\u95EE\u9898\u90FD\u4F7F\u7528\u8FD9\u4E2A\u6A21\u578B\uFF08\u5305\u62EC\u5176\u4ED6\u8FFD\u95EE\u7A97\uFF09\u3002",
    provider: "\u63D0\u4F9B\u65B9",
    model: "\u6A21\u578B",
    reasoning: "\u63A8\u7406\u5F3A\u5EA6",
    noReasoning: "\u8BE5\u6A21\u578B\u4E0D\u63D0\u4F9B\u63A8\u7406\u5F3A\u5EA6\u9009\u9879",
    loadingModels: "\u6B63\u5728\u8BFB\u53D6\u6A21\u578B\u5217\u8868\u2026",
    catalogFailed: "\u8BFB\u4E0D\u5230\u6A21\u578B\u5217\u8868\uFF1A{message}",
    save: "\u4FDD\u5B58",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF1A{message}",
    saved: "\u6A21\u578B\u5DF2\u4FDD\u5B58\u3002",
    mainConversation: "\u4E3B\u5BF9\u8BDD",
    fromAnswer: "\u6765\u81EA\u539F\u56DE\u7B54",
    createdHint: "\u5DF2\u53E6\u5F00\u8FFD\u95EE\u5C0F\u7A97\u3002\u4EE5\u540E\u70B9\u539F\u6587\u91CC\u8FD9\u4E2A\u8BCD\uFF0C\u53EF\u4EE5\u518D\u6253\u5F00\u5B83\u3002",
    reopenedHint: "\u5DF2\u6253\u5F00\u8FD9\u4E2A\u8BCD\u7684\u8FFD\u95EE\u8BB0\u5F55\u3002",
    collapse: "\u6536\u8D77",
    expand: "\u5C55\u5F00",
    errorCancelled: "\u5DF2\u505C\u6B62\u3002",
    retry: "\u518D\u8BD5\u4E00\u6B21",
    noAnswer: "\u6CA1\u6709\u8BFB\u5230\u56DE\u7B54\u3002",
    sourceAnswer: "\u539F\u56DE\u7B54",
    resizeLabel: "\u62D6\u52A8\u53F3\u4E0B\u89D2\u8C03\u6574\u5C0F\u7A97",
    moveLabel: "\u62D6\u52A8\u6807\u9898\u680F\u79FB\u52A8\u5C0F\u7A97",
    breadcrumbLabel: "\u8FFD\u95EE\u6765\u6E90",
    pageTitle: "\u8FFD\u95EE",
    settingsSavedShort: "\u5DF2\u4FDD\u5B58"
  };
  var EN = {
    ask: "Ask",
    windowLabel: "Follow-up window",
    close: "Close window",
    modelSettings: "Model settings",
    modelShort: "Model",
    send: "Send",
    stop: "Stop",
    continuePlaceholder: "Ask another question\u2026",
    composerLabel: "Ask a follow-up",
    thinking: "Thinking\u2026",
    requestFailed: "Request failed: {message}",
    openFailed: "Could not open follow-up: {message}",
    serviceUnavailable: "The follow-up service is unavailable ({message}); retrying\u2026",
    settingsTitle: "Model for explanations",
    settingsNote: "Defaults to DeepSeek-V4.1-Flash \xB7 Low. After saving, every later question uses this model, including in other follow-up windows.",
    provider: "Provider",
    model: "Model",
    reasoning: "Reasoning effort",
    noReasoning: "This model has no reasoning-effort options",
    loadingModels: "Loading models\u2026",
    catalogFailed: "Could not load models: {message}",
    save: "Save",
    saving: "Saving\u2026",
    saveFailed: "Could not save: {message}",
    saved: "Model saved.",
    mainConversation: "Main conversation",
    fromAnswer: "From the answer",
    createdHint: "Opened a follow-up window. Click the linked word in the answer to reopen it later.",
    reopenedHint: "Reopened this term\u2019s follow-up history.",
    collapse: "Collapse",
    expand: "Expand",
    errorCancelled: "Stopped.",
    retry: "Try again",
    noAnswer: "No answer was returned.",
    sourceAnswer: "Source answer",
    resizeLabel: "Drag the bottom-right corner to resize",
    moveLabel: "Drag the title bar to move",
    breadcrumbLabel: "Follow-up origin",
    pageTitle: "Follow-up",
    settingsSavedShort: "Saved"
  };
  var STYLE = `
.dsh-followup-action {
  padding: 5px 10px;
  border: 0;
  border-left: 1px solid var(--dsw-alias-border-l1);
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13);
  white-space: nowrap;
  cursor: pointer;
}
.dsh-followup-action:focus-visible,
.dsh-followup-action:hover {
  background: var(--dsw-alias-button-floating-hover);
}
html.${HOVER_CLASS},
html.${HOVER_CLASS} * {
  cursor: pointer !important;
}
::highlight(${HIGHLIGHT_NAME}) {
  color: var(--dsw-alias-brand-primary);
  background-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
  text-decoration-line: underline;
  text-decoration-color: var(--dsw-alias-brand-primary);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.dsh-followup-window {
  position: fixed;
  display: flex;
  flex-direction: column;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  text-align: left;
  pointer-events: auto;
}
.dsh-followup-frame {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 12px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
}
.dsh-followup-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4px;
  padding: 7px 6px 4px 10px;
  cursor: grab;
  user-select: none;
}
.dsh-followup-head:active { cursor: grabbing; }
.dsh-followup-heading { min-width: 0; flex: 1; padding-top: 1px; }
.dsh-followup-title {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary);
}
.dsh-followup-breadcrumb {
  margin-top: 1px;
  display: flex;
  align-items: center;
  gap: 3px;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  line-height: 1.35;
  white-space: nowrap;
}
.dsh-followup-crumb {
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0;
  cursor: pointer;
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-followup-crumb:hover { color: var(--dsw-alias-label-primary); text-decoration: underline; }
.dsh-followup-crumb:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; border-radius: 2px; }
.dsh-followup-crumb-sep { flex: none; }
.dsh-followup-head-actions { flex: none; display: flex; align-items: center; gap: 1px; }
.dsh-followup-mini {
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  min-height: 24px;
  padding: 4px 6px;
  font: inherit;
  font-size: 11px;
  line-height: 1.35;
  cursor: pointer;
  white-space: nowrap;
}
.dsh-followup-mini:hover,
.dsh-followup-mini:focus-visible { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dsh-followup-mini:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsh-followup-close { font-size: 15px; line-height: 1; padding: 4px 6px; }
.dsh-followup-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1px 10px 8px;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.dsh-followup-message {
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  user-select: text;
}
.dsh-followup-message + .dsh-followup-message { margin-top: 7px; }
.dsh-followup-message[data-role="user"] {
  margin-left: auto;
  width: fit-content;
  max-width: 90%;
  padding: 4px 8px;
  border-radius: 8px 8px 2px 8px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  white-space: pre-wrap;
}
.dsh-followup-message[data-role="assistant"] { color: var(--dsw-alias-label-primary); }
.dsh-followup-message p { margin: 0 0 5px; }
.dsh-followup-message p:last-child { margin-bottom: 0; }
.dsh-followup-message h1,
.dsh-followup-message h2,
.dsh-followup-message h3,
.dsh-followup-message h4 { margin: 7px 0 3px; font-size: 13px; line-height: 1.4; }
.dsh-followup-message ul,
.dsh-followup-message ol { margin: 3px 0 5px; padding-left: 19px; }
.dsh-followup-message li { margin: 1px 0; }
.dsh-followup-message code {
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2);
  font-size: 11.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.dsh-followup-message pre {
  margin: 5px 0;
  padding: 6px 7px;
  border-radius: 6px;
  overflow-x: auto;
  background: var(--dsw-alias-bg-layer-2);
  font-size: 11px;
  line-height: 1.45;
  white-space: pre;
}
.dsh-followup-message pre code { padding: 0; background: transparent; font-size: inherit; }
.dsh-followup-message blockquote {
  margin: 4px 0;
  padding-left: 7px;
  border-left: 2px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
}
.dsh-followup-message a { color: var(--dsw-alias-brand-primary); }
.dsh-followup-message strong { font-weight: 650; }
.dsh-followup-thinking { color: var(--dsw-alias-label-secondary); animation: dsh-followup-pulse 1.4s ease-in-out infinite; }
.dsh-followup-error { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.5; white-space: pre-wrap; }
.dsh-followup-status { color: var(--dsw-alias-label-secondary); font-size: 11px; }
.dsh-followup-compose {
  flex: none;
  display: flex;
  align-items: flex-end;
  gap: 4px;
  padding: 6px 8px 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.dsh-followup-input {
  flex: 1;
  min-width: 0;
  min-height: 28px;
  max-height: 68px;
  resize: none;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  outline: none;
  padding: 4px 7px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 1.45;
}
.dsh-followup-input::placeholder { color: var(--dsw-alias-label-secondary); }
.dsh-followup-input:focus { border-color: var(--dsw-alias-brand-primary); }
.dsh-followup-send {
  flex: none;
  min-width: 44px;
  height: 28px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-bg-base);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  padding: 0 7px;
}
.dsh-followup-send:disabled { opacity: .45; cursor: default; }
.dsh-followup-send:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsh-followup-resize {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 22px;
  height: 22px;
  cursor: nwse-resize;
  color: var(--dsw-alias-label-secondary);
  z-index: 1;
}
.dsh-followup-resize::after {
  content: '';
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
}
.dsh-followup-ask-pill {
  position: fixed;
  z-index: 2147483000;
  pointer-events: auto;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  padding: 4px 11px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 4px 16px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
  font: inherit;
  font-size: 12px;
  line-height: 1.4;
  cursor: pointer;
}
.dsh-followup-ask-pill:hover { background: var(--dsw-alias-bg-layer-2); }
.dsh-followup-ask-pill:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsh-followup-settings { flex: 1; min-height: 0; overflow-y: auto; padding: 0 10px 6px; font-size: 11px; }
.dsh-followup-settings h3 { margin: 0 0 2px; font-size: 12px; }
.dsh-followup-settings p { margin: 0 0 5px; color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 1.35; }
.dsh-followup-field { display: grid; grid-template-columns: 44px minmax(0, 1fr); align-items: center; gap: 4px; margin: 0 0 4px; color: var(--dsw-alias-label-secondary); }
.dsh-followup-field > span { margin: 0; }
.dsh-followup-field select {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  padding: 3px 5px;
  font: inherit;
  font-size: 12px;
}
.dsh-followup-field select:focus { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 0; }
.dsh-followup-settings-actions { display: flex; align-items: center; gap: 5px; margin-top: 7px; }
.dsh-followup-settings-actions .dsh-followup-button { min-height: 24px; }
.dsh-followup-window:focus { outline: none; }
.dsh-followup-button {
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  padding: 4px 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  cursor: pointer;
}
.dsh-followup-button:hover { background: var(--dsw-alias-bg-layer-2); }
.dsh-followup-button[data-primary] { background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); border-color: transparent; }
.dsh-followup-button:disabled { opacity: .5; cursor: default; }
.dsh-followup-notice { color: var(--dsw-alias-state-error-primary); line-height: 1.45; margin: 4px 0; }
.dsh-followup-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 2147483001;
  max-width: min(460px, calc(100vw - 30px));
  padding: 7px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 4px 18px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
  font-size: 12px;
  line-height: 1.4;
  pointer-events: none;
}
@keyframes dsh-followup-pulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .dsh-followup-thinking { animation: none; } }
`;
  function createStore(initial) {
    let state = initial;
    const listeners = /* @__PURE__ */ new Set();
    return {
      get: () => state,
      set(next) {
        const value = typeof next === "function" ? next(state) : next;
        if (value === state) return;
        state = value;
        for (const listener of [...listeners]) listener();
      },
      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      }
    };
  }
  function useStore(store2) {
    return React.useSyncExternalStore(store2.subscribe, store2.get, store2.get);
  }
  function errorText(error) {
    return error instanceof Error ? error.message : String(error);
  }
  function readPlacements() {
    try {
      const raw = localStorage.getItem(PLACEMENT_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      return parsed;
    } catch {
      return {};
    }
  }
  function savePlacements(placements) {
    try {
      localStorage.setItem(PLACEMENT_STORAGE_KEY, JSON.stringify(placements));
    } catch {
    }
  }
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), Math.max(min, max));
  }
  function newPlacement(index) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(DEFAULT_WIDTH, Math.max(MIN_WIDTH, vw - 24));
    const height = Math.min(DEFAULT_HEIGHT, Math.max(MIN_HEIGHT, vh - 24));
    const gap = 12;
    const columns = Math.max(1, Math.floor((vw - 16 + gap) / (width + gap)));
    const column = index % columns;
    const row = Math.floor(index / columns);
    const maxY = Math.max(66, vh - height - 12);
    return {
      x: Math.max(8, vw - width - 24 - column * (width + gap)),
      y: clamp(92 + row * (height + gap), 66, maxY),
      width,
      height
    };
  }
  function validPlacement(value) {
    return value !== null && typeof value === "object" && Number.isFinite(value.x) && Number.isFinite(value.y) && Number.isFinite(value.width) && Number.isFinite(value.height) && value.width >= MIN_WIDTH && value.height >= MIN_HEIGHT;
  }
  function clampedPlacement(value) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = clamp(value.width, Math.min(MIN_WIDTH, vw - 16), Math.max(1, vw - 16));
    const height = clamp(value.height, Math.min(MIN_HEIGHT, vh - 16), Math.max(1, vh - 16));
    return {
      width,
      height,
      x: clamp(value.x, 6, vw - width - 6),
      y: clamp(value.y, 6, vh - height - 6)
    };
  }
  function elementOf(node) {
    return node.nodeType === 1 ? node : node.parentElement;
  }
  function collectText(root) {
    const nodes = [];
    let text = "";
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.nodeValue ?? "";
      if (value.length === 0) continue;
      nodes.push({ node, start: text.length, end: text.length + value.length });
      text += value;
    }
    return { text, nodes };
  }
  function pointAt(nodes, offset, isEnd) {
    for (const part of nodes) {
      if (offset < part.end || isEnd && offset <= part.end) {
        return { node: part.node, offset: clamp(offset - part.start, 0, part.end - part.start) };
      }
    }
    const last = nodes[nodes.length - 1];
    return last === void 0 ? null : { node: last.node, offset: last.end - last.start };
  }
  function rangeFromOffsets(info, start, end) {
    const from = pointAt(info.nodes, start, false);
    const to = pointAt(info.nodes, end, true);
    if (from === null || to === null) return null;
    const range = document.createRange();
    range.setStart(from.node, from.offset);
    range.setEnd(to.node, to.offset);
    return range;
  }
  function offsetAtPoint(root, node, offset) {
    const range = document.createRange();
    range.selectNodeContents(root);
    range.setEnd(node, offset);
    return range.toString().length;
  }
  function anchorFromRange(root, range) {
    let start = offsetAtPoint(root, range.startContainer, range.startOffset);
    let end = offsetAtPoint(root, range.endContainer, range.endOffset);
    if (end < start) [start, end] = [end, start];
    const info = collectText(root);
    while (start < end && /\s/u.test(info.text[start] ?? "")) start += 1;
    while (end > start && /\s/u.test(info.text[end - 1] ?? "")) end -= 1;
    if (end <= start) return null;
    return {
      quote: info.text.slice(start, end),
      prefix: info.text.slice(Math.max(0, start - CONTEXT_CHARS), start),
      suffix: info.text.slice(end, end + CONTEXT_CHARS),
      start
    };
  }
  function commonPrefix(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
    return i;
  }
  function commonSuffix(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i += 1;
    return i;
  }
  function locateBestRange(container, anchor) {
    const info = collectText(container);
    const hay = info.text;
    const quote = anchor.quote;
    if (!quote) return null;
    let cursor = 0;
    let bestScore = -Infinity;
    let bestAt = -1;
    while (cursor <= hay.length) {
      const at = hay.indexOf(quote, cursor);
      if (at < 0) break;
      const before = hay.slice(Math.max(0, at - anchor.prefix.length), at);
      const after = hay.slice(at + quote.length, at + quote.length + anchor.suffix.length);
      let score = commonSuffix(before, anchor.prefix) + commonPrefix(after, anchor.suffix);
      if (at === anchor.start) score += 50;
      else score -= Math.min(20, Math.abs(at - anchor.start) / 30);
      if (score > bestScore) {
        bestScore = score;
        bestAt = at;
      }
      cursor = at + Math.max(1, quote.length);
    }
    return bestAt < 0 ? null : rangeFromOffsets(info, bestAt, bestAt + quote.length);
  }
  function rootSelectionCandidate(snapshot) {
    if (typeof window === "undefined") return null;
    const selection = window.getSelection();
    if (selection === null || selection.rangeCount === 0 || selection.isCollapsed) return null;
    const range = selection.getRangeAt(0);
    const startElement = elementOf(range.startContainer);
    const sourceRoot = startElement?.closest?.("[data-text-interaction-source]") ?? null;
    if (sourceRoot === null || !sourceRoot.contains(range.endContainer)) return null;
    const seat = sourceRoot.closest("[data-chat-node-key]");
    if (seat === null) return null;
    const nodeKey = seat.getAttribute("data-chat-node-key");
    if (!nodeKey) return null;
    const node = snapshot?.nodes?.get?.(nodeKey);
    if (node === void 0 || node === null || node.kind !== "assistant-step") return null;
    if (node.data?.status !== "settled") return null;
    const blocks = Array.isArray(node.data?.blocks) ? node.data.blocks : [];
    const contextText = blocks.filter((block) => block?.kind === "text").map((block) => block.text).join("\n\n").trim();
    if (contextText.length === 0) return null;
    const anchor = anchorFromRange(sourceRoot, range);
    if (anchor === null) return null;
    return { anchor: { kind: "chat", nodeKey, ...anchor }, contextText };
  }
  function buildResolvedLinks(state, sessionId) {
    if (!sessionId || typeof document === "undefined") return [];
    const resolved = [];
    for (const thread of Object.values(state.threads)) {
      if (thread.sessionId !== sessionId) continue;
      const anchor = thread.anchor;
      if (anchor.kind === "chat") {
        const seats = [...document.querySelectorAll("[data-chat-node-key]")].filter((element) => element.getAttribute("data-chat-node-key") === anchor.nodeKey);
        for (const seat of seats) {
          for (const root of seat.querySelectorAll("[data-text-interaction-source]")) {
            const range = locateBestRange(root, anchor);
            if (range !== null) resolved.push({ threadId: thread.id, range });
          }
        }
      } else if (anchor.kind === "followup") {
        const messages = [...document.querySelectorAll("[data-followup-message-id]")];
        for (const message of messages) {
          if (message.getAttribute("data-followup-message-id") !== anchor.messageId) continue;
          if (message.getAttribute("data-followup-thread-id") !== anchor.parentThreadId) continue;
          const range = locateBestRange(message, anchor);
          if (range !== null) resolved.push({ threadId: thread.id, range });
        }
      }
    }
    return resolved;
  }
  function hitLink(links, clientX, clientY) {
    for (const link of links) {
      for (const rect of link.range.getClientRects()) {
        if (clientX >= rect.left - 1 && clientX <= rect.right + 1 && clientY >= rect.top - 1 && clientY <= rect.bottom + 1) return link;
      }
    }
    return null;
  }
  function renderInline(text, keyPrefix = "inline") {
    const out = [];
    let last = 0;
    let index = 0;
    const pattern = /\*\*([^*\n]+)\*\*|`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|~~([^~\n]+)~~/g;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) out.push(text.slice(last, match.index));
      if (match[1] !== void 0) out.push(React.createElement("strong", { key: `${keyPrefix}-${index++}` }, match[1]));
      else if (match[2] !== void 0) out.push(React.createElement("code", { key: `${keyPrefix}-${index++}` }, match[2]));
      else if (match[3] !== void 0) {
        out.push(React.createElement("a", {
          key: `${keyPrefix}-${index++}`,
          href: match[4],
          target: "_blank",
          rel: "noopener noreferrer"
        }, match[3]));
      } else if (match[5] !== void 0) out.push(React.createElement("del", { key: `${keyPrefix}-${index++}` }, match[5]));
      last = pattern.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function renderMarkdown(text, keyPrefix = "md") {
    const lines = text.replace(/\r\n?/g, "\n").split("\n");
    const blocks = [];
    let i = 0;
    let blockIndex = 0;
    const nextKey = () => `${keyPrefix}-${blockIndex++}`;
    const flushParagraph = (paragraph2) => {
      if (paragraph2.length === 0) return;
      blocks.push(React.createElement("p", { key: nextKey() }, renderInline(paragraph2.join(" "), nextKey())));
    };
    let paragraph = [];
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*```/.test(line)) {
        flushParagraph(paragraph);
        paragraph = [];
        const code = [];
        i += 1;
        while (i < lines.length && !/^\s*```/.test(lines[i])) {
          code.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        blocks.push(React.createElement(
          "pre",
          { key: nextKey() },
          React.createElement("code", null, code.join("\n"))
        ));
        continue;
      }
      const heading = /^(#{1,6})\s+(.*)$/.exec(line);
      if (heading !== null) {
        flushParagraph(paragraph);
        paragraph = [];
        const level = Math.min(4, Math.max(3, heading[1].length + 2));
        blocks.push(React.createElement(`h${level}`, { key: nextKey() }, renderInline(heading[2], nextKey())));
        i += 1;
        continue;
      }
      const unordered = /^\s*[-*+]\s+(.*)$/.exec(line);
      const ordered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
      if (unordered !== null || ordered !== null) {
        flushParagraph(paragraph);
        paragraph = [];
        const list = [];
        const tag = unordered !== null ? "ul" : "ol";
        const itemPattern = unordered !== null ? /^\s*[-*+]\s+(.*)$/ : /^\s*\d+[.)]\s+(.*)$/;
        while (i < lines.length) {
          const item = itemPattern.exec(lines[i]);
          if (item === null) break;
          list.push(React.createElement("li", { key: nextKey() }, renderInline(item[1], nextKey())));
          i += 1;
        }
        blocks.push(React.createElement(tag, { key: nextKey() }, list));
        continue;
      }
      const quoted = /^\s*>\s?(.*)$/.exec(line);
      if (quoted !== null) {
        flushParagraph(paragraph);
        paragraph = [];
        const quoteLines = [];
        while (i < lines.length) {
          const hit = /^\s*>\s?(.*)$/.exec(lines[i]);
          if (hit === null) break;
          quoteLines.push(hit[1]);
          i += 1;
        }
        blocks.push(React.createElement("blockquote", { key: nextKey() }, renderInline(quoteLines.join(" "), nextKey())));
        continue;
      }
      if (line.trim() === "") {
        flushParagraph(paragraph);
        paragraph = [];
        i += 1;
        continue;
      }
      paragraph.push(line.trim());
      i += 1;
    }
    flushParagraph(paragraph);
    return blocks;
  }
  function MessageView({ message, t }) {
    if (message.role === "user") {
      return React.createElement("div", {
        className: "dsh-followup-message",
        "data-role": "user"
      }, message.content);
    }
    const streaming = message.status === "streaming";
    return React.createElement(
      "div",
      {
        className: "dsh-followup-message",
        "data-role": "assistant",
        "data-followup-role": "assistant",
        "data-followup-message-id": message.id,
        "data-followup-thread-id": message.threadId,
        "data-followup-status": message.status
      },
      message.content.length > 0 ? renderMarkdown(message.content, `assistant-${message.id}`) : null,
      streaming && message.content.length === 0 ? React.createElement("span", { className: "dsh-followup-thinking" }, t("thinking")) : null,
      streaming && message.content.length > 0 ? React.createElement("span", { className: "dsh-followup-thinking" }, " \u258D") : null,
      message.status === "error" ? React.createElement("div", { className: "dsh-followup-error" }, message.error || t("noAnswer")) : null,
      message.status === "cancelled" ? React.createElement("div", { className: "dsh-followup-status" }, message.error || t("errorCancelled")) : null
    );
  }
  function SettingsPanel({ threadId, t, onClose }) {
    const settings = useStore(store).settings ?? {};
    const [catalog, setCatalog] = React.useState(null);
    const [catalogError, setCatalogError] = React.useState("");
    const [error, setError] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [provider, setProvider] = React.useState(settings.provider ?? "");
    const [model, setModel] = React.useState(settings.model ?? "");
    const [effort, setEffort] = React.useState(settings.reasoningEffort ?? "");
    React.useEffect(() => {
      let cancelled = false;
      void (async () => {
        try {
          const value = await rpc("getModelCatalog", {});
          if (cancelled) return;
          setCatalog(value);
          const group2 = value.groups?.find((item) => item.id === settings.provider) ?? value.groups?.[0];
          if (group2 !== void 0) {
            setProvider(group2.id);
            const chosen2 = group2.models?.find((item) => item.id === settings.model) ?? group2.models?.[0];
            if (chosen2 !== void 0) {
              setModel(chosen2.id);
              const efforts2 = chosen2.reasoning?.efforts ?? [];
              setEffort(efforts2.some((item) => item.id === settings.reasoningEffort) ? settings.reasoningEffort : chosen2.reasoning?.defaultEffort ?? efforts2[0]?.id ?? "");
            }
          }
        } catch (cause) {
          if (!cancelled) setCatalogError(t("catalogFailed", { message: errorText(cause) }));
        }
      })();
      return () => {
        cancelled = true;
      };
    }, []);
    const groups = catalog?.groups ?? [];
    const group = groups.find((item) => item.id === provider) ?? groups[0];
    const chosen = group?.models?.find((item) => item.id === model) ?? group?.models?.[0];
    const efforts = chosen?.reasoning?.efforts ?? [];
    const changeProvider = (value) => {
      const nextGroup = groups.find((item) => item.id === value) ?? groups[0];
      const nextModel = nextGroup?.models?.[0];
      setProvider(nextGroup?.id ?? value);
      setModel(nextModel?.id ?? "");
      const nextEfforts = nextModel?.reasoning?.efforts ?? [];
      setEffort(nextModel?.reasoning?.defaultEffort ?? nextEfforts[0]?.id ?? "");
    };
    const changeModel = (value) => {
      setModel(value);
      const nextModel = group?.models?.find((item) => item.id === value);
      const nextEfforts = nextModel?.reasoning?.efforts ?? [];
      setEffort(nextModel?.reasoning?.defaultEffort ?? nextEfforts[0]?.id ?? "");
    };
    const submit = async () => {
      if (busy || !provider || !model) return;
      setBusy(true);
      setError("");
      try {
        const value = await rpc("setSettings", { provider, model, reasoningEffort: effort || null });
        store.set((previous) => ({ ...previous, settings: value }));
        showToast(t("saved"));
        onClose();
      } catch (cause) {
        setError(t("saveFailed", { message: errorText(cause) }));
      } finally {
        setBusy(false);
      }
    };
    return React.createElement(
      "div",
      { className: "dsh-followup-settings" },
      React.createElement("h3", null, t("settingsTitle")),
      React.createElement("p", null, t("settingsNote")),
      catalog === null && catalogError === "" ? React.createElement("div", { className: "dsh-followup-status" }, t("loadingModels")) : null,
      catalogError !== "" ? React.createElement("div", { className: "dsh-followup-notice" }, catalogError) : null,
      catalog !== null ? React.createElement(
        React.Fragment,
        null,
        React.createElement(
          "label",
          { className: "dsh-followup-field" },
          React.createElement("span", null, t("provider")),
          React.createElement("select", {
            value: provider,
            onChange: (event) => changeProvider(event.target.value)
          }, groups.map((item) => React.createElement(
            "option",
            { key: item.id, value: item.id },
            item.name || item.id
          )))
        ),
        React.createElement(
          "label",
          { className: "dsh-followup-field" },
          React.createElement("span", null, t("model")),
          React.createElement("select", {
            value: model,
            onChange: (event) => changeModel(event.target.value)
          }, (group?.models ?? []).map((item) => React.createElement(
            "option",
            { key: item.id, value: item.id },
            item.name || item.id
          )))
        ),
        efforts.length > 0 ? React.createElement(
          "label",
          { className: "dsh-followup-field" },
          React.createElement("span", null, t("reasoning")),
          React.createElement("select", {
            value: effort,
            onChange: (event) => setEffort(event.target.value)
          }, efforts.map((item) => React.createElement(
            "option",
            { key: item.id, value: item.id },
            item.name || item.id
          )))
        ) : React.createElement("div", { className: "dsh-followup-status" }, t("noReasoning"))
      ) : null,
      error !== "" ? React.createElement("div", { className: "dsh-followup-notice" }, error) : null,
      React.createElement(
        "div",
        { className: "dsh-followup-settings-actions" },
        React.createElement("button", {
          type: "button",
          className: "dsh-followup-button",
          "data-primary": "",
          disabled: busy || catalog === null,
          onClick: () => {
            void submit();
          }
        }, busy ? t("saving") : t("save")),
        React.createElement("button", {
          type: "button",
          className: "dsh-followup-button",
          onClick: onClose
        }, t("cancel"))
      )
    );
  }
  function ThreadWindow({ thread, rect, zIndex, state, t }) {
    const scrollRef = React.useRef(null);
    const [settingsOpen, setSettingsOpen] = React.useState(false);
    const [selectionMenu, setSelectionMenu] = React.useState(null);
    const [draft, setDraft] = React.useState("");
    const [actionError, setActionError] = React.useState("");
    const [sending, setSending] = React.useState(false);
    const title = thread.title || thread.quote;
    const messages = thread.messages;
    const lastContentLength = messages.length === 0 ? 0 : messages[messages.length - 1].content?.length ?? 0;
    React.useEffect(() => {
      const element = scrollRef.current;
      if (element === null) return;
      element.scrollTop = element.scrollHeight;
    }, [messages.length, lastContentLength, settingsOpen]);
    React.useEffect(() => {
      const updateSelection = () => {
        if (settingsOpen) {
          setSelectionMenu(null);
          return;
        }
        const selection = window.getSelection();
        if (selection === null || selection.rangeCount === 0 || selection.isCollapsed || scrollRef.current === null) {
          setSelectionMenu(null);
          return;
        }
        const range = selection.getRangeAt(0);
        if (!scrollRef.current.contains(range.startContainer) || !scrollRef.current.contains(range.endContainer)) {
          setSelectionMenu(null);
          return;
        }
        const messageElement = elementOf(range.startContainer)?.closest?.("[data-followup-message-id]");
        if (!messageElement || !elementOf(range.endContainer) || elementOf(range.endContainer).closest("[data-followup-message-id]") !== messageElement) {
          setSelectionMenu(null);
          return;
        }
        if (messageElement.getAttribute("data-followup-role") !== "assistant" || messageElement.getAttribute("data-followup-status") !== "done") {
          setSelectionMenu(null);
          return;
        }
        const anchor = anchorFromRange(messageElement, range);
        if (anchor === null) {
          setSelectionMenu(null);
          return;
        }
        const messageId = messageElement.getAttribute("data-followup-message-id");
        const bounds = range.getBoundingClientRect();
        setSelectionMenu({
          anchor: {
            kind: "followup",
            parentThreadId: thread.id,
            messageId,
            ...anchor
          },
          x: clamp((bounds.left + bounds.right) / 2 - 22, 8, window.innerWidth - 64),
          y: bounds.top > 44 ? bounds.top - 36 : bounds.bottom + 8
        });
      };
      document.addEventListener("selectionchange", updateSelection);
      window.addEventListener("resize", updateSelection);
      return () => {
        document.removeEventListener("selectionchange", updateSelection);
        window.removeEventListener("resize", updateSelection);
      };
    }, [thread.id, settingsOpen]);
    const rootRef = React.useRef(null);
    React.useEffect(() => {
      rootRef.current?.focus({ preventScroll: true });
    }, []);
    const startDrag = (event) => {
      if (event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest("button, a, input, textarea, select")) return;
      event.preventDefault();
      const startX = event.clientX;
      const startY = event.clientY;
      const base = rect;
      const move = (moveEvent) => {
        const next = clampedPlacement({
          ...base,
          x: base.x + moveEvent.clientX - startX,
          y: base.y + moveEvent.clientY - startY
        });
        setPlacement(thread.id, next);
      };
      const stop = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
        savePlacements(store.get().placements);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop, { once: true });
      window.addEventListener("pointercancel", stop, { once: true });
    };
    const startResize = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      const startX = event.clientX;
      const startY = event.clientY;
      const base = rect;
      const move = (moveEvent) => {
        const next = clampedPlacement({
          ...base,
          width: Math.max(MIN_WIDTH, base.width + moveEvent.clientX - startX),
          height: Math.max(MIN_HEIGHT, base.height + moveEvent.clientY - startY)
        });
        setPlacement(thread.id, next);
      };
      const stop = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
        savePlacements(store.get().placements);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop, { once: true });
      window.addEventListener("pointercancel", stop, { once: true });
    };
    const submitFollowup = async (text) => {
      const question = text.trim();
      if (!question || thread.generating || sending) return;
      setSending(true);
      setActionError("");
      try {
        setDraft("");
        const value = await rpc("ask", { threadId: thread.id, text: question });
        upsertThread(value);
      } catch (cause) {
        setActionError(t("requestFailed", { message: errorText(cause) }));
      } finally {
        setSending(false);
      }
    };
    const openChildFromSelection = async () => {
      const menu = selectionMenu;
      if (menu === null) return;
      const message = thread.messages.find((item) => item.id === menu.anchor.messageId);
      if (message === void 0) {
        setSelectionMenu(null);
        return;
      }
      setSelectionMenu(null);
      window.getSelection()?.removeAllRanges();
      try {
        const result = await rpc("createThread", {
          sessionId: thread.sessionId,
          anchor: menu.anchor,
          contextText: message.content
        });
        const child = result.thread;
        store.set((previous) => ({ ...previous, threads: { ...previous.threads, [child.id]: child } }));
        bringToFront(child.id);
        if (result.created) showToast(t("createdHint"));
      } catch (cause) {
        showToast(t("openFailed", { message: errorText(cause) }));
      }
    };
    const ancestors = [];
    let cursor = thread.parentThreadId;
    const seen = /* @__PURE__ */ new Set();
    while (cursor && !seen.has(cursor)) {
      seen.add(cursor);
      const parent = state.threads[cursor];
      if (parent === void 0) break;
      ancestors.unshift(parent);
      cursor = parent.parentThreadId;
    }
    const messageCount = messages.length;
    const renderedMessages = messages.map((message, index) => React.createElement(MessageView, {
      key: message.id,
      message: { ...message, threadId: thread.id },
      t
    }));
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(
        "section",
        {
          ref: rootRef,
          className: "dsh-followup-window",
          role: "dialog",
          "aria-label": `${t("windowLabel")}: ${title}`,
          style: { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.width}px`, height: `${rect.height}px`, zIndex },
          "data-dsh-followup-window": thread.id,
          tabIndex: -1,
          onPointerDown: () => bringToFront(thread.id),
          onKeyDown: (event) => {
            if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
            event.stopPropagation();
            if (settingsOpen) setSettingsOpen(false);
            else closeThread(thread.id);
          }
        },
        React.createElement(
          "div",
          { className: "dsh-followup-frame" },
          React.createElement(
            "header",
            {
              className: "dsh-followup-head",
              onPointerDown: startDrag,
              title: t("moveLabel")
            },
            React.createElement(
              "div",
              { className: "dsh-followup-heading" },
              React.createElement("h2", { className: "dsh-followup-title", title: thread.quote }, title),
              React.createElement(
                "nav",
                { className: "dsh-followup-breadcrumb", "aria-label": t("breadcrumbLabel") },
                React.createElement("span", null, t("mainConversation")),
                ancestors.map((item) => React.createElement(
                  React.Fragment,
                  { key: item.id },
                  React.createElement("span", { className: "dsh-followup-crumb-sep", "aria-hidden": true }, "\u203A"),
                  React.createElement("button", {
                    type: "button",
                    className: "dsh-followup-crumb",
                    title: item.quote,
                    onClick: (event) => {
                      event.stopPropagation();
                      openThread(item.id);
                    }
                  }, item.title || item.quote)
                )),
                React.createElement("span", { className: "dsh-followup-crumb-sep", "aria-hidden": true }, "\u203A"),
                React.createElement("span", { title: thread.quote }, title)
              )
            ),
            React.createElement(
              "div",
              { className: "dsh-followup-head-actions" },
              React.createElement("button", {
                type: "button",
                className: "dsh-followup-mini",
                title: t("modelSettings"),
                "aria-label": t("modelSettings"),
                onClick: () => setSettingsOpen((value) => {
                  if (!value) setSelectionMenu(null);
                  return !value;
                })
              }, t("modelShort")),
              React.createElement("button", {
                type: "button",
                className: "dsh-followup-mini dsh-followup-close",
                title: t("close"),
                "aria-label": t("close"),
                onClick: () => closeThread(thread.id)
              }, "\xD7")
            )
          ),
          settingsOpen ? React.createElement(SettingsPanel, { threadId: thread.id, t, onClose: () => setSettingsOpen(false) }) : React.createElement(
            React.Fragment,
            null,
            React.createElement("div", {
              ref: scrollRef,
              className: "dsh-followup-scroll",
              role: "log",
              "aria-live": "polite",
              "aria-label": t("windowLabel"),
              onMouseUp: () => {
                window.setTimeout(() => {
                  document.dispatchEvent(new Event("selectionchange"));
                }, 0);
              }
            }, renderedMessages),
            actionError !== "" ? React.createElement("div", {
              className: "dsh-followup-notice",
              style: { padding: "0 10px 4px", fontSize: "11px" }
            }, actionError) : null,
            React.createElement(
              "div",
              { className: "dsh-followup-compose" },
              React.createElement("textarea", {
                className: "dsh-followup-input",
                rows: 1,
                placeholder: thread.generating ? t("thinking") : t("continuePlaceholder"),
                "aria-label": t("composerLabel"),
                value: draft,
                disabled: sending,
                onChange: (event) => setDraft(event.target.value),
                onInput: (event) => {
                  const element = event.currentTarget;
                  element.style.height = "auto";
                  element.style.height = `${Math.min(68, Math.max(28, element.scrollHeight))}px`;
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    if (!thread.generating) void submitFollowup(draft);
                  }
                }
              }),
              thread.generating ? React.createElement("button", {
                type: "button",
                className: "dsh-followup-send",
                onClick: () => {
                  void rpc("cancelThread", { threadId: thread.id }).catch(() => {
                  });
                }
              }, t("stop")) : React.createElement("button", {
                type: "button",
                className: "dsh-followup-send",
                disabled: draft.trim() === "" || sending,
                onClick: () => {
                  void submitFollowup(draft);
                }
              }, t("send"))
            )
          ),
          React.createElement("div", {
            className: "dsh-followup-resize",
            title: t("resizeLabel"),
            "aria-hidden": true,
            onPointerDown: startResize
          })
        )
      ),
      selectionMenu === null || settingsOpen ? null : React.createElement("button", {
        type: "button",
        className: "dsh-followup-ask-pill",
        style: { left: `${selectionMenu.x}px`, top: `${selectionMenu.y}px` },
        "data-followup-no-link": "",
        onPointerDown: (event) => event.preventDefault(),
        onClick: () => {
          void openChildFromSelection();
        }
      }, t("ask"))
    );
  }
  var React;
  var ctx;
  var store;
  var resolvedLinks = [];
  var toastTimer = null;
  var booting = false;
  var bootTimer = null;
  async function rpc(method, args, signal) {
    const result = await ctx.connection.rpc.call("/api", `followup/${method}`, { args }, signal);
    if (result.ok) return result.value;
    const error = new Error(result.error?.message || result.error?.code || "unknown error");
    error.code = result.error?.code;
    throw error;
  }
  function showToast(text) {
    store.set((previous) => ({ ...previous, toast: text }));
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastTimer = null;
      store.set((previous) => ({ ...previous, toast: null }));
    }, 4200);
  }
  function upsertThread(thread) {
    store.set((previous) => ({ ...previous, threads: { ...previous.threads, [thread.id]: thread } }));
  }
  function bringToFront(threadId) {
    store.set((previous) => {
      if (previous.threads[threadId] === void 0) return previous;
      if (previous.openOrder.at(-1) === threadId && validPlacement(previous.placements[threadId])) return previous;
      const openOrder = previous.openOrder.filter((id) => id !== threadId);
      openOrder.push(threadId);
      const placements = previous.placements;
      const placement = validPlacement(placements[threadId]) ? placements[threadId] : newPlacement(Object.keys(placements).length);
      return {
        ...previous,
        openOrder,
        placements: placements[threadId] === placement ? placements : { ...placements, [threadId]: placement }
      };
    });
  }
  function closeThread(threadId) {
    store.set((previous) => ({ ...previous, openOrder: previous.openOrder.filter((id) => id !== threadId) }));
  }
  function setPlacement(threadId, placement) {
    store.set((previous) => ({
      ...previous,
      placements: { ...previous.placements, [threadId]: placement }
    }));
  }
  async function openThread(threadId) {
    const thread = store.get().threads[threadId];
    if (thread === void 0) return;
    bringToFront(threadId);
    try {
      const fresh = await rpc("getThread", { threadId });
      upsertThread(fresh);
    } catch {
    }
  }
  async function refreshAfterCreate(sessionId, anchor, contextText) {
    const result = await rpc("createThread", { sessionId, anchor, contextText });
    const thread = result.thread;
    store.set((previous) => ({ ...previous, threads: { ...previous.threads, [thread.id]: thread } }));
    bringToFront(thread.id);
    if (result.created) showToast(ctx.locale.bind(NS)("createdHint"));
    return result;
  }
  function RootSelectionAction(props) {
    const { sessionId, useChat, clearSelection, dismiss } = props;
    const t = props.t ?? ctx.locale.bind(NS);
    const snapshot = useChat((value) => value);
    const candidate = rootSelectionCandidate(snapshot);
    const latest = React.useRef(null);
    latest.current = candidate;
    if (candidate === null) return null;
    return React.createElement("button", {
      type: "button",
      className: "dsh-followup-action",
      "data-dsh-followup-ask": "",
      onPointerDown: (event) => event.preventDefault(),
      onClick: (event) => {
        event.preventDefault();
        const value = latest.current;
        if (value === null) return;
        clearSelection();
        dismiss();
        void refreshAfterCreate(sessionId, value.anchor, value.contextText).catch((cause) => showToast(t("openFailed", { message: errorText(cause) })));
      }
    }, t("ask"));
  }
  function Overlay({ t }) {
    const translate = t ?? ctx.locale.bind(NS);
    const state = useStore(store);
    const sessionId = React.useSyncExternalStore(
      React.useCallback((listener) => ctx.sidebarRight.mounted.subscribe(listener), []),
      () => ctx.sidebarRight.mounted.getSnapshot(),
      () => ctx.sidebarRight.mounted.getSnapshot()
    );
    const linksRef = React.useRef([]);
    const syncRef = React.useRef(() => {
    });
    syncRef.current = () => {
      const links = buildResolvedLinks(store.get(), ctx.sidebarRight.mounted.getSnapshot());
      linksRef.current = links;
      if (typeof CSS === "undefined" || CSS.highlights === void 0 || typeof window.Highlight === "undefined") {
        return;
      }
      if (links.length === 0) {
        CSS.highlights.delete(HIGHLIGHT_NAME);
        return;
      }
      try {
        const highlight = new window.Highlight();
        for (const link of links) highlight.add(link.range);
        CSS.highlights.set(HIGHLIGHT_NAME, highlight);
      } catch {
      }
    };
    React.useEffect(() => {
      syncRef.current();
    }, [state.threads, sessionId]);
    React.useEffect(() => {
      let frame = 0;
      const schedule = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          syncRef.current();
        });
      };
      const observer = new MutationObserver(schedule);
      observer.observe(document.body, { subtree: true, childList: true, characterData: true });
      window.addEventListener("resize", schedule);
      return () => {
        observer.disconnect();
        window.removeEventListener("resize", schedule);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }, []);
    React.useEffect(() => {
      const click = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('button, a, input, textarea, select, [contenteditable="true"], [data-followup-no-link]')) return;
        const selection = window.getSelection();
        if (selection !== null && !selection.isCollapsed) return;
        const link = hitLink(linksRef.current, event.clientX, event.clientY);
        if (link === null) return;
        event.preventDefault();
        event.stopPropagation();
        void openThread(link.threadId);
      };
      const move = (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const hit = target?.closest('button, a, input, textarea, select, [contenteditable="true"], [data-followup-no-link]') ? null : hitLink(linksRef.current, event.clientX, event.clientY);
        document.documentElement.classList.toggle(HOVER_CLASS, hit !== null);
      };
      document.addEventListener("click", click, true);
      window.addEventListener("mousemove", move, { passive: true });
      return () => {
        document.removeEventListener("click", click, true);
        window.removeEventListener("mousemove", move);
        document.documentElement.classList.remove(HOVER_CLASS);
      };
    }, []);
    React.useEffect(() => () => {
      if (typeof CSS !== "undefined" && CSS.highlights !== void 0) CSS.highlights.delete(HIGHLIGHT_NAME);
      document.documentElement.classList.remove(HOVER_CLASS);
    }, []);
    const generatingIds = Object.values(state.threads).filter((thread) => thread.generating).map((thread) => thread.id).join(",");
    React.useEffect(() => {
      if (generatingIds === "") return;
      let cancelled = false;
      let timer = 0;
      const ids = generatingIds.split(",");
      const poll = async () => {
        for (const id of ids) {
          if (cancelled) return;
          try {
            const thread = await rpc("getThread", { threadId: id });
            if (!cancelled) upsertThread(thread);
          } catch {
          }
        }
        if (!cancelled) timer = window.setTimeout(poll, 140);
      };
      timer = window.setTimeout(poll, 140);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }, [generatingIds]);
    const windows = [];
    for (const id of state.openOrder) {
      const thread = state.threads[id];
      if (thread === void 0 || thread.sessionId !== sessionId) continue;
      const placement = state.placements[id];
      if (!validPlacement(placement)) continue;
      windows.push(thread);
    }
    return React.createElement(
      React.Fragment,
      null,
      React.createElement("style", null, STYLE),
      React.createElement(
        "div",
        { style: { pointerEvents: "none" } },
        windows.map((thread, index) => React.createElement(ThreadWindow, {
          key: thread.id,
          thread,
          rect: clampedPlacement(state.placements[thread.id]),
          zIndex: 1e3 + index,
          state,
          t: translate
        })),
        state.toast === null || state.toast === void 0 ? null : React.createElement(
          "div",
          { className: "dsh-followup-toast", role: "status", "aria-live": "polite" },
          state.toast
        )
      )
    );
  }
  function createPlugin(ReactInstance) {
    React = ReactInstance;
    return {
      inject: ["slots", "sidebarRight", "connection", "locale"],
      apply(context) {
        ctx = context;
        store = createStore({
          settings: null,
          threads: {},
          openOrder: [],
          placements: readPlacements(),
          toast: null,
          loaded: false
        });
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, {
          zh: ZH,
          en: EN,
          ja: EN,
          es: EN,
          fr: EN,
          de: EN,
          ru: EN,
          pt: EN
        }), "followup: dictionaries");
        ctx.slots.inject("conversation.chat.selection-actions", () => ctx.slots.register({
          name: "conversation.chat.selection-actions",
          id: "followup",
          order: 100,
          locale: NS
        }, RootSelectionAction));
        ctx.slots.inject("shell.overlay", () => ctx.slots.register({
          name: "shell.overlay",
          id: "followup-windows",
          locale: NS
        }, Overlay));
        ctx.effect(() => {
          let cancelled = false;
          const boot = async () => {
            if (booting) return;
            booting = true;
            try {
              const value = await rpc("getState", {});
              if (cancelled) return;
              store.set((previous) => ({
                ...previous,
                settings: value.settings ?? null,
                threads: value.threads ?? {},
                loaded: true,
                toast: previous.loaded ? previous.toast : null
              }));
            } catch (error) {
              if (!cancelled) {
                store.set((previous) => ({ ...previous, toast: t("serviceUnavailable", { message: errorText(error) }) }));
                bootTimer = window.setTimeout(() => {
                  bootTimer = null;
                  void boot();
                }, 1600);
              }
            } finally {
              booting = false;
            }
          };
          void boot();
          return () => {
            cancelled = true;
            if (bootTimer !== null) window.clearTimeout(bootTimer);
            if (toastTimer !== null) window.clearTimeout(toastTimer);
          };
        }, "followup: load state");
        return () => {
          resolvedLinks = [];
        };
      }
    };
  }
  return __toCommonJS(client_exports);
})();
    return __dshFollowupClientFactory.createPlugin(React);
  },
});
