import {
  NAME_MAX,
  nameKey,
  rankOf,
  sanitizeName,
  topEntries,
  type ScoreEntry,
} from '../core/leaderboard';
import type { LeaderboardStore } from './leaderboardStore';

const NAME_KEY = 'shamrock-shred:name';
const OPEN_KEY = 'shamrock-shred:board-open';
const REFRESH_MS = 30_000;

export interface PanelHandlers {
  /** True while the name box has focus, so the game can stop listening to keys. */
  onTypingChange(typing: boolean): void;
  onRideAgain(): void;
  onMainMenu(): void;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

/**
 * The always-visible leaderboard (top right) with the player's name box, plus the
 * game-over action buttons. Plain DOM over the canvas: easy to style and works on touch.
 */
export class LeaderboardPanel {
  private root = el('aside', 'lb');
  private body = el('div', 'lb-body');
  private list = el('ol', 'lb-list');
  private message = el('p', 'lb-msg');
  private input = el('input', 'lb-name');
  private toggleBtn = el('button', 'lb-toggle');
  private actions = el('div', 'go-actions');
  private entries: ScoreEntry[] = [];
  private typing = false;

  constructor(
    private store: LeaderboardStore,
    private handlers: PanelHandlers,
  ) {
    const header = el('div', 'lb-header');
    header.append(
      el('strong', 'lb-title', 'Leaderboard'),
      el('span', 'lb-scope', store.shared ? 'Global' : 'This browser'),
      this.toggleBtn,
    );
    this.toggleBtn.type = 'button';
    this.toggleBtn.title = 'Show or hide the leaderboard (L)';
    this.toggleBtn.addEventListener('click', () => this.toggle());

    const nameRow = el('label', 'lb-name-row');
    this.input.type = 'text';
    this.input.maxLength = NAME_MAX;
    this.input.placeholder = 'Type your name';
    this.input.setAttribute('autocomplete', 'nickname');
    this.input.spellcheck = false;
    this.input.value = localStorage.getItem(NAME_KEY) ?? '';
    nameRow.append(el('span', '', 'Your name'), this.input);

    this.input.addEventListener('input', () => {
      localStorage.setItem(NAME_KEY, sanitizeName(this.input.value));
      this.render();
    });
    this.input.addEventListener('focus', () => this.setTyping(true));
    this.input.addEventListener('blur', () => {
      this.input.value = sanitizeName(this.input.value);
      localStorage.setItem(NAME_KEY, this.input.value);
      this.setTyping(false);
    });
    this.input.addEventListener('keydown', (e) => {
      e.stopPropagation(); // keep typed letters away from the game
      if (e.key === 'Enter' || e.key === 'Escape') this.input.blur();
    });

    this.body.append(nameRow, this.list, this.message);
    this.root.append(header, this.body);

    const again = el('button', 'go-btn go-primary', 'Ride again');
    const menu = el('button', 'go-btn', 'Main menu');
    again.type = menu.type = 'button';
    again.addEventListener('click', () => handlers.onRideAgain());
    menu.addEventListener('click', () => handlers.onMainMenu());
    this.actions.append(again, menu);
    this.actions.hidden = true;

    document.body.append(this.root, this.actions);
    this.setOpen(localStorage.getItem(OPEN_KEY) !== 'closed');
    void this.refresh();
    window.setInterval(() => void this.refresh(), REFRESH_MS);
  }

  get name(): string {
    return sanitizeName(this.input.value);
  }

  get isTyping(): boolean {
    return this.typing;
  }

  toggle(): void {
    this.setOpen(this.root.classList.contains('lb-closed'));
  }

  showActions(show: boolean): void {
    this.actions.hidden = !show;
  }

  /** Pulls the latest scores and redraws. */
  async refresh(): Promise<void> {
    try {
      this.entries = await this.store.list();
      this.render();
    } catch {
      this.setMessage("Couldn't load scores. Retrying soon.");
    }
  }

  /**
   * Adds a finished run for the current name and returns the player's place,
   * or null if there's no name (or the submit failed).
   */
  async submitRun(run: Omit<ScoreEntry, 'name'>): Promise<number | null> {
    const name = this.name;
    if (!name) {
      this.setMessage('Type your name above to get on the board.');
      this.flashName();
      return null;
    }
    this.setMessage('Posting your score...');
    try {
      await this.store.submit({ ...run, name });
      await this.refresh();
      const rank = rankOf(this.entries, name);
      this.setMessage(
        rank ? `${name} is #${rank}${rank === 1 ? '. Top of the mountain!' : ''}` : '',
      );
      return rank;
    } catch {
      this.setMessage("Couldn't post your score. Check your connection.");
      return null;
    }
  }

  private setTyping(typing: boolean): void {
    this.typing = typing;
    this.handlers.onTypingChange(typing);
  }

  private setOpen(open: boolean): void {
    this.root.classList.toggle('lb-closed', !open);
    this.toggleBtn.textContent = open ? '–' : '+';
    this.toggleBtn.setAttribute('aria-expanded', String(open));
    localStorage.setItem(OPEN_KEY, open ? 'open' : 'closed');
  }

  private setMessage(text: string): void {
    this.message.textContent = text;
  }

  private flashName(): void {
    this.input.classList.remove('lb-flash');
    void this.input.offsetWidth; // restart the animation
    this.input.classList.add('lb-flash');
  }

  private render(): void {
    const me = nameKey(this.name);
    const top = topEntries(this.entries, 10);
    this.list.replaceChildren(
      ...top.map((entry, i) => {
        const li = el('li', nameKey(entry.name) === me && me ? 'lb-me' : '');
        li.append(
          el('span', 'lb-rank', `${i + 1}`),
          el('span', 'lb-player', entry.name), // textContent: names are never parsed as HTML
          el('span', 'lb-score', entry.score.toLocaleString()),
        );
        return li;
      }),
    );
    if (top.length === 0) this.list.append(el('li', 'lb-empty', 'No runs yet. Be the first!'));
  }
}
