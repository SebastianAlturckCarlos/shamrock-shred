import Phaser from 'phaser';
import {
  CHASE_LINES,
  EVENT_LINES,
  ROBERT_CAUGHT_REPLIES,
  ROBERT_REPLIES,
} from '../../config/banter';
import { CAUGHT_LINES, CHARACTERS } from '../../config/characters';
import { ACTION_ITEMS } from '../../config/incident';
import { createLinePicker, pickOne } from '../../core/banter';
import { createChaser, stepChaser, type Chaser } from '../../core/chaser';
import { buildIncident, createRunStats, type RunStats } from '../../core/incident';
import { mulberry32, seedFromString } from '../../core/rng';
import {
  createScore,
  recordDistance,
  totalScore,
  trickName,
  trickPoints,
  type Score,
} from '../../core/scoring';
import {
  airHeight,
  createSkier,
  resolveContacts,
  stepSkier,
  type Skier,
  type SkierInput,
} from '../../core/skier';
import {
  clearStatus,
  createStatus,
  currentStatus,
  setStatus,
  type Status,
  type StatusKind,
} from '../../core/status';
import { TUNING } from '../../core/tuning';
import { chunkKey, chunksInRect, generateChunk, type Obstacle } from '../../core/world';
import { Sfx } from '../audio';
import { InputMapper } from '../input';
import { LeaderboardPanel } from '../leaderboardPanel';
import { createLeaderboardStore } from '../leaderboardStore';
import { SpeechBubble } from '../speechBubble';
import { TEX } from '../textures';

type State = 'title' | 'running' | 'paused' | 'over';

const STEP = 1 / 60; // fixed simulation step: deterministic runs, ghost-ready later
const BEST_KEY = 'shamrock-shred:best';
const HUD_DEPTH = 1e9;
const TRAIL_POINTS = 160;

const FONT = { fontFamily: 'Trebuchet MS, Verdana, sans-serif' };

function readSeedParam(): string | null {
  return new URLSearchParams(window.location.search).get('seed');
}

function randomSeedText(): string {
  return Math.random().toString(36).slice(2, 8);
}

export class RunScene extends Phaser.Scene {
  private state: State = 'title';
  private seedText = '';
  private seed = 0;
  private skier!: Skier;
  private chaser!: Chaser;
  private score!: Score;
  private best = 0;
  private accumulator = 0;
  private lookAhead = 0;

  private chunks = new Map<string, Obstacle[]>();
  private removed = new Set<string>();
  private sprites = new Map<string, Phaser.GameObjects.Image>();

  private input2!: InputMapper;
  private board!: LeaderboardPanel;
  private sfx = new Sfx();

  // Speech bubbles. Cosmetic only, so they use their own rng, not the course seed.
  private banterRng = mulberry32(Date.now() >>> 0);
  private nextChaseLine = createLinePicker(CHASE_LINES, this.banterRng);
  private hunterBubble!: SpeechBubble;
  private robertBubble!: SpeechBubble;
  private nextLineAt = 0;
  /** A reply Robert will say once scene time passes `at` (ms). */
  private pendingReply: { text: string; at: number } | null = null;

  // Robert's chat status and the numbers for the incident ticket.
  private status: Status = createStatus();
  private stats: RunStats = createRunStats();
  private statusCard!: Phaser.GameObjects.Container;
  private statusBg!: Phaser.GameObjects.Graphics;
  private statusDot!: Phaser.GameObjects.Graphics;
  private statusLabel!: Phaser.GameObjects.Text;
  private statusReason!: Phaser.GameObjects.Text;
  private shownStatus: StatusKind | null = null;

  private runner!: Phaser.GameObjects.Image;
  private skis!: Phaser.GameObjects.Image;
  private runnerShadow!: Phaser.GameObjects.Image;
  private ball!: Phaser.GameObjects.Image;
  private rider!: Phaser.GameObjects.Image;
  private ballShadow!: Phaser.GameObjects.Image;
  private trail!: Phaser.GameObjects.Graphics;
  private trailPoints: { x: number; y: number; gap: boolean }[] = [];

  private hudScore!: Phaser.GameObjects.Text;
  private hudRight!: Phaser.GameObjects.Text;
  private hudHint!: Phaser.GameObjects.Text;
  private hudBar!: Phaser.GameObjects.Graphics;
  private hudBarLabel!: Phaser.GameObjects.Text;
  private arrow!: Phaser.GameObjects.Graphics;
  private arrowText!: Phaser.GameObjects.Text;
  private overlay!: Phaser.GameObjects.Container;

  constructor() {
    super('run');
  }

  create(): void {
    this.best = Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
    this.input2 = new InputMapper(this);

    this.trail = this.add.graphics().setDepth(-1e9);
    this.runnerShadow = this.add.image(0, 0, TEX.shadow);
    this.skis = this.add.image(0, 0, TEX.skis);
    this.runner = this.add.image(0, 0, TEX.runner).setOrigin(0.5, 0.92);
    this.ballShadow = this.add.image(0, 0, TEX.shadow).setVisible(false);
    this.ball = this.add.image(0, 0, TEX.snowball).setVisible(false);
    this.rider = this.add.image(0, 0, TEX.chaserRider).setOrigin(0.5, 0.95).setVisible(false);

    const hud = (x: number, y: number, size: number, color = '#17324d') =>
      this.add
        .text(x, y, '', { ...FONT, fontSize: `${size}px`, color, fontStyle: 'bold' })
        .setScrollFactor(0)
        .setDepth(HUD_DEPTH);
    this.hudScore = hud(16, 12, 22);
    this.hudRight = hud(0, 12, 16).setOrigin(1, 0);
    this.hudHint = hud(16, 0, 14, '#4b6a85').setOrigin(0, 1);
    this.hudBar = this.add.graphics().setScrollFactor(0).setDepth(HUD_DEPTH);
    this.hudBarLabel = hud(16, 0, 12, '#1f8a4c').setOrigin(0, 1);
    this.arrow = this.add.graphics().setScrollFactor(0).setDepth(HUD_DEPTH);
    this.arrowText = hud(0, 0, 14, '#b3261e').setOrigin(0.5, 0);
    this.overlay = this.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(HUD_DEPTH + 1);

    this.hunterBubble = new SpeechBubble(this, CHARACTERS.chaser.sweater, HUD_DEPTH - 2);
    this.robertBubble = new SpeechBubble(this, CHARACTERS.runner.jacket, HUD_DEPTH - 3);
    this.createStatusCard();

    const kb = this.input.keyboard!;
    kb.on('keydown', (e: KeyboardEvent) => this.onKey(e));
    this.input.on('pointerdown', () => {
      this.sfx.unlock();
      if (this.state === 'title') this.startRun();
    });

    this.board = new LeaderboardPanel(createLeaderboardStore(), {
      // While a name is being typed, let the keys reach the text box instead of the game.
      onTypingChange: (typing) => (typing ? kb.disableGlobalCapture() : kb.enableGlobalCapture()),
      onRideAgain: () => {
        if (this.state === 'over') this.startRun();
      },
      onMainMenu: () => {
        if (this.state === 'over') this.goToTitle();
      },
    });

    this.resetRun(readSeedParam() ?? randomSeedText());
    const params = new URLSearchParams(window.location.search);
    // ?debug exposes the scene for console poking and automated smoke tests.
    if (params.has('debug')) (window as unknown as { shred: RunScene }).shred = this;
    if (params.has('autostart')) this.startRun();
    else this.showTitle();
  }

  // ---------------------------------------------------------------- flow

  private onKey(e: KeyboardEvent): void {
    if (this.board.isTyping) return;
    this.sfx.unlock();
    const key = e.key.toLowerCase();
    if (key === 'l') return this.board.toggle();
    if (key === 'm') {
      const muted = this.sfx.toggleMute();
      this.toast(muted ? 'Muted' : 'Sound on', this.skier.x, this.skier.y - 60, '#4b6a85');
      return;
    }
    if (this.state === 'title' && (key === ' ' || key === 'enter')) return this.startRun();
    if (this.state === 'over') {
      if (key === 'r' || key === 'enter' || key === ' ') return this.startRun();
      if (key === 'escape' || key === 't') return this.goToTitle();
      return;
    }
    if (
      (key === 'p' || key === 'escape') &&
      (this.state === 'running' || this.state === 'paused')
    ) {
      this.state = this.state === 'running' ? 'paused' : 'running';
      if (this.state === 'paused') {
        setStatus(this.status, 'paused', this.stats.seconds);
        this.showMessage(
          'In a meeting',
          `${CHARACTERS.runner.displayName} will be right back.\n\nP or Esc to resume`,
        );
      } else {
        clearStatus(this.status, this.stats.seconds);
        this.overlay.removeAll(true);
      }
    }
  }

  private resetRun(seedText: string): void {
    this.seedText = seedText;
    this.seed = seedFromString(seedText);
    this.skier = createSkier();
    this.chaser = createChaser();
    this.score = createScore();
    this.accumulator = 0;
    this.lookAhead = 0;
    this.removed.clear();
    this.chunks.clear();
    for (const img of this.sprites.values()) img.destroy();
    this.sprites.clear();
    this.trailPoints = [];
    this.hunterBubble.hide();
    this.robertBubble.hide();
    this.nextLineAt = 0;
    this.pendingReply = null;
    this.status = createStatus();
    this.stats = createRunStats();
    this.ball.setVisible(false);
    this.rider.setVisible(false);
    this.ballShadow.setVisible(false);
    this.cameras.main.setScroll(-this.scale.width / 2, -this.scale.height * 0.3);
  }

  private startRun(): void {
    if (this.state === 'over') this.resetRun(readSeedParam() ?? randomSeedText());
    this.overlay.removeAll(true);
    this.board.showActions(false);
    this.state = 'running';
  }

  private endRun(): void {
    this.state = 'over';
    const total = totalScore(this.score);
    const isBest = total > this.best;
    if (isBest) {
      this.best = total;
      localStorage.setItem(BEST_KEY, String(total));
    }
    setStatus(this.status, 'caught', this.stats.seconds);
    this.stats.distance = this.score.distance;
    const r = CHARACTERS.runner.displayName;
    const h = CHARACTERS.chaser.displayName;
    const ticket = buildIncident(this.stats, this.seed, ACTION_ITEMS, this.banterRng);
    const quote = pickOne(EVENT_LINES.caught, this.banterRng);
    const reply = pickOne(ROBERT_CAUGHT_REPLIES, this.banterRng);
    const st = this.stats;
    this.showMessage(
      `${ticket.id} · ${ticket.severity}`,
      [
        `Production outage: ${r}'s merge`,
        '',
        `Status:          Resolved (${r} caught at ${Math.floor(this.score.distance)} m)`,
        `Duration:        ${ticket.duration}`,
        `Root cause:      ${r}`,
        `Detected by:     ${h}`,
        `Bugs deployed:   ${String(st.bugsDeployed).padEnd(5)} Support tickets: ${st.supportTickets}`,
        `Tea breaks:      ${String(st.teaBreaks).padEnd(5)} Tricks landed:   ${st.tricks}`,
        '',
        `${h}: "${quote}"`,
        `${r}: "${reply}"`,
        '',
        'Action items:',
        ...ticket.actionItems.map((a) => `  [ ] ${a}`),
        '',
        `Score ${total}${isBest ? '  (new best!)' : `   Best ${this.best}`}   ·   ${pickOne(CAUGHT_LINES, this.banterRng)}`,
        '',
        this.board.name
          ? `Score posted for ${this.board.name}. Your rank is in the leaderboard.`
          : 'Type your name in the leaderboard to get ranked next time.',
        'Enter: ride again   ·   Esc: main menu',
      ].join('\n'),
      { align: 'left', titleColor: '#b3261e', mono: true },
    );
    this.board.showActions(true);
    void this.board.submitRun({
      score: total,
      distance: Math.floor(this.score.distance),
      seed: this.seedText,
    });
  }

  /** Back to the title screen on a fresh mountain. */
  private goToTitle(): void {
    this.board.showActions(false);
    this.resetRun(readSeedParam() ?? randomSeedText());
    this.state = 'title';
    this.showTitle();
  }

  // ---------------------------------------------------------------- update

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);

    if (this.state === 'running') {
      const screen = this.worldToScreen(this.skier.x, this.skier.y);
      let input: SkierInput = this.input2.read(screen);
      this.accumulator += dt;
      while (this.accumulator >= STEP && this.state === 'running') {
        this.simulate(input);
        input = { ...input, jumpPressed: false }; // edges fire once per frame
        this.accumulator -= STEP;
      }
      this.updateBanter();
    } else if (this.state === 'title') {
      // Idle drift so the title screen isn't static.
      this.skier.x = Math.sin(this.time.now / 1500) * 40;
    }

    this.updateCamera(dt);
    this.streamChunks();
    this.render(dt);
    this.layoutHud();
  }

  private simulate(input: SkierInput): void {
    this.stats.seconds += STEP;
    const s = this.skier;
    const wasBoosting = s.boosting;
    for (const e of stepSkier(s, input, STEP)) this.onSkierEvent(e);
    if (s.boosting && !wasBoosting) this.sfx.boost();

    const near = this.obstaclesNear(s.x, s.y, 64);
    for (const e of resolveContacts(s, near)) this.onSkierEvent(e);
    recordDistance(this.score, s.y);

    const c = this.chaser;
    const chaserNear = c.phase === 'chasing' ? this.obstaclesNear(c.x, c.y, c.radius + 24) : [];
    const events = stepChaser(
      c,
      { x: s.x, y: s.y, height: airHeight(s) },
      this.score.distance,
      chaserNear,
      STEP,
    );
    for (const e of events) {
      switch (e.type) {
        case 'warning':
          this.sfx.warning();
          this.toast(`${CHARACTERS.chaser.displayName} is coming...`, s.x, s.y - 80, '#b3261e');
          break;
        case 'spawn':
          this.ball.setVisible(true);
          this.rider.setVisible(true);
          this.ballShadow.setVisible(true);
          this.say(pickOne(EVENT_LINES.spawn, this.banterRng), true);
          break;
        case 'absorbed':
          this.removeObstacle(e.obstacle);
          break;
        case 'chipped':
          this.removeObstacle(e.obstacle);
          this.sfx.chip();
          this.cameras.main.shake(150, 0.004);
          this.toast('CHIPPED!', c.x, c.y - c.radius - 20, '#17324d');
          this.say(pickOne(EVENT_LINES.hunterChipped, this.banterRng));
          break;
        case 'tea':
          this.removeObstacle(e.obstacle);
          this.stats.teaBreaks++;
          this.toast('TEA BREAK', c.x, c.y - c.radius - 20, '#1f8a4c');
          this.say(pickOne(EVENT_LINES.tea, this.banterRng));
          break;
        case 'caught':
          this.sfx.caught();
          this.sfx.setRumble(0);
          this.cameras.main.shake(400, 0.01);
          this.endRun();
          break;
      }
    }
  }

  /** Hunter's running commentary every few seconds of chase time, and Robert's replies. */
  private updateBanter(): void {
    if (this.pendingReply && this.time.now >= this.pendingReply.at) {
      this.robertBubble.show(this.pendingReply.text, 2200);
      this.pendingReply = null;
    }
    const c = this.chaser;
    if (c.phase !== 'chasing' || c.chaseTime < this.nextLineAt) return;
    this.say(this.nextChaseLine(), true);
  }

  private sayIfChasing(lines: readonly string[]): void {
    if (this.chaser.phase === 'chasing') this.say(pickOne(lines, this.banterRng));
  }

  /**
   * Hunter says `text` (with a chat ping). Robert always answers lines he has a reply for:
   * Robert never talks unprompted. `asks` marks Hunter asking Robert to do something, which
   * sets Robert's status to Away.
   */
  private say(text: string, asks = false): void {
    this.hunterBubble.show(text);
    this.sfx.notify();
    if (asks) setStatus(this.status, 'hunterAsks', this.stats.seconds);
    const replies = ROBERT_REPLIES[text];
    this.pendingReply = replies
      ? { text: pickOne(replies, this.banterRng), at: this.time.now + 1100 }
      : null;
    this.nextLineAt = this.chaser.chaseTime + 3.2 + this.banterRng() * 1.8;
  }

  /** Keeps each bubble over its speaker. Hunter's pins under the arrow while he's off screen. */
  private placeBubbles(): void {
    const cam = this.cameras.main;
    const s = this.skier;
    this.robertBubble.update(s.x, Math.max(s.y - airHeight(s) - 56, cam.scrollY + 110));

    const c = this.chaser;
    if (c.phase !== 'chasing') {
      this.hunterBubble.hide();
      return;
    }
    const riderTop = c.y - c.radius * 0.8 - 48 * Math.max(1, c.radius / 40);
    const x = Phaser.Math.Clamp(c.x, cam.scrollX + 130, cam.scrollX + cam.width - 130);
    this.hunterBubble.update(x, Math.max(riderTop - 6, cam.scrollY + 110));
  }

  private onSkierEvent(e: ReturnType<typeof stepSkier>[number]): void {
    const s = this.skier;
    switch (e.type) {
      case 'jump':
        this.sfx.jump();
        break;
      case 'land':
        this.sfx.land(e.rotations);
        if (e.rotations > 0) {
          const pts = trickPoints(e.rotations);
          this.score.style += pts;
          this.toast(`${trickName(e.rotations)}!  +${pts}`, s.x, s.y - 50, '#1f8a4c');
          this.stats.tricks++;
          if (this.chaser.phase === 'chasing' && !this.pendingReply && this.banterRng() < 0.5) {
            // Hunter reacts a beat later so the two bubbles don't land at once.
            const reaction = pickOne(EVENT_LINES.robertTrick, this.banterRng);
            this.time.delayedCall(700, () => {
              if (this.state === 'running') this.say(reaction);
            });
          }
        }
        break;
      case 'bad-landing':
        this.sfx.crash();
        this.toast('Wiped out!', s.x, s.y - 50, '#b3261e');
        this.bugDeployed();
        break;
      case 'crash':
        this.sfx.crash();
        this.cameras.main.shake(120, 0.005);
        this.bugDeployed();
        break;
      case 'slowed':
        this.stats.supportTickets++;
        setStatus(this.status, 'supportIssue', this.stats.seconds);
        break;
      case 'air-clear':
        this.score.style += TUNING.score.airClear;
        this.sfx.airClear();
        this.toast(`+${TUNING.score.airClear}`, e.obstacle.x, e.obstacle.y - 30, '#2f5d93');
        break;
    }
  }

  private bugDeployed(): void {
    this.stats.bugsDeployed++;
    setStatus(this.status, 'bugDeployed', this.stats.seconds);
    this.sayIfChasing(EVENT_LINES.robertCrash);
  }

  // ---------------------------------------------------------------- world

  private obstaclesNear(x: number, y: number, range: number): Obstacle[] {
    const out: Obstacle[] = [];
    for (const [cx, cy] of chunksInRect(x - range, y - range, x + range, y + range)) {
      for (const o of this.chunks.get(chunkKey(cx, cy)) ?? []) {
        if (!this.removed.has(o.id) && Math.abs(o.x - x) <= range && Math.abs(o.y - y) <= range)
          out.push(o);
      }
    }
    return out;
  }

  private removeObstacle(o: Obstacle): void {
    this.removed.add(o.id);
    const img = this.sprites.get(o.id);
    if (img) {
      this.tweens.add({
        targets: img,
        scale: 0,
        alpha: 0,
        duration: 200,
        onComplete: () => img.destroy(),
      });
      this.sprites.delete(o.id);
    }
  }

  /** Loads chunks around the camera and unloads the ones far away (simple streaming). */
  private streamChunks(): void {
    const cam = this.cameras.main;
    const m = TUNING.world.chunkSize / 2;
    const wanted = new Set<string>();
    for (const [cx, cy] of chunksInRect(
      cam.scrollX - m,
      cam.scrollY - m,
      cam.scrollX + cam.width + m,
      cam.scrollY + cam.height + m,
    )) {
      const key = chunkKey(cx, cy);
      wanted.add(key);
      if (this.chunks.has(key)) continue;
      const obstacles = generateChunk(this.seed, cx, cy);
      this.chunks.set(key, obstacles);
      for (const o of obstacles) {
        if (this.removed.has(o.id)) continue;
        const img = this.add.image(o.x, o.y, TEX[o.kind]).setOrigin(0.5, 0.75).setDepth(o.y);
        this.sprites.set(o.id, img);
      }
    }
    for (const [key, obstacles] of this.chunks) {
      if (wanted.has(key)) continue;
      for (const o of obstacles) {
        this.sprites.get(o.id)?.destroy();
        this.sprites.delete(o.id);
      }
      this.chunks.delete(key);
    }
  }

  // ---------------------------------------------------------------- view

  private worldToScreen(x: number, y: number): { x: number; y: number } {
    const cam = this.cameras.main;
    return { x: x - cam.scrollX, y: y - cam.scrollY };
  }

  /** Follows the skier and looks further downhill the faster they go. */
  private updateCamera(dt: number): void {
    const cam = this.cameras.main;
    const s = this.skier;
    const targetLook = Math.min(cam.height * 0.22, s.speed * 0.3);
    this.lookAhead += (targetLook - this.lookAhead) * (1 - Math.exp(-3 * dt));
    const targetX = s.x - cam.width / 2;
    const scrollX = cam.scrollX + (targetX - cam.scrollX) * (1 - Math.exp(-5 * dt));
    cam.setScroll(scrollX, s.y - cam.height * 0.3 - this.lookAhead);
  }

  private render(dt: number): void {
    const s = this.skier;
    const h = airHeight(s);

    this.runnerShadow
      .setPosition(s.x, s.y + 4)
      .setScale(1 - Math.min(0.5, h / 120))
      .setDepth(s.y - 1);
    const spin = s.mode === 'air' ? s.spin : 0;
    this.skis
      .setPosition(s.x, s.y - h)
      .setRotation(-s.heading + spin)
      .setDepth(s.y);
    const lean = s.mode === 'crashed' ? Math.PI / 2 : -s.heading * 0.25 + spin;
    this.runner
      .setPosition(s.x, s.y - h + 6)
      .setRotation(lean)
      .setDepth(s.y + 0.5)
      .setAlpha(s.mode === 'crashed' && Math.floor(this.time.now / 100) % 2 ? 0.6 : 1)
      .setTint(s.boosting ? 0xd9ffe6 : 0xffffff);

    // Ski tracks: only on the ground.
    const last = this.trailPoints[this.trailPoints.length - 1];
    if (this.state === 'running' && (!last || Math.hypot(last.x - s.x, last.y - s.y) > 6)) {
      this.trailPoints.push({ x: s.x, y: s.y, gap: s.mode !== 'ground' });
      if (this.trailPoints.length > TRAIL_POINTS) this.trailPoints.shift();
    }
    this.trail.clear().lineStyle(2, 0xc8d9e8, 1);
    for (let i = 1; i < this.trailPoints.length; i++) {
      const a = this.trailPoints[i - 1]!;
      const b = this.trailPoints[i]!;
      if (a.gap || b.gap) continue;
      this.trail.lineBetween(a.x - 4, a.y, b.x - 4, b.y).lineBetween(a.x + 4, a.y, b.x + 4, b.y);
    }

    const c = this.chaser;
    if (c.phase === 'chasing' || c.phase === 'caught') {
      const scale = (c.radius * 2) / 128;
      if (c.stun <= 0 && this.state === 'running') this.ball.rotation += (dt * 260) / c.radius;
      this.ball
        .setPosition(c.x, c.y)
        .setScale(scale)
        .setDepth(c.y + c.radius * 0.5);
      this.ballShadow
        .setPosition(c.x, c.y + c.radius * 0.85)
        .setScale(scale * 3, scale * 2.5)
        .setDepth(c.y - c.radius);
      const bob = Math.sin(this.time.now / 90) * 2;
      this.rider
        .setPosition(c.x, c.y - c.radius * 0.8 + bob)
        .setScale(Math.max(1, c.radius / 40))
        .setDepth(c.y + c.radius * 0.5 + 1)
        .setTint(c.stun > 0 ? 0xffb3b3 : 0xffffff);
    }

    this.updateThreatIndicator();
    this.placeBubbles();
  }

  /** Off-screen arrow plus rumble, so the chaser never arrives unannounced. */
  private updateThreatIndicator(): void {
    const cam = this.cameras.main;
    const c = this.chaser;
    const s = this.skier;
    this.arrow.clear();
    this.arrowText.setText('');

    if (this.state !== 'running') {
      if (this.state !== 'paused') this.sfx.setRumble(0);
      return;
    }

    if (c.phase === 'warning') {
      this.sfx.setRumble(0.25);
      this.drawArrow(cam.width / 2, 'RUMBLE...');
      return;
    }
    if (c.phase !== 'chasing') return;

    const dist = Math.hypot(c.x - s.x, c.y - s.y);
    this.sfx.setRumble(1 - dist / TUNING.chaser.leash);
    const onScreen = c.y + c.radius > cam.scrollY;
    if (!onScreen) {
      const x = Phaser.Math.Clamp(c.x - cam.scrollX, 30, cam.width - 30);
      this.drawArrow(x, `${Math.round(dist / TUNING.pxPerMeter)} m`);
    }
  }

  private drawArrow(x: number, label: string): void {
    const pulse = 0.6 + 0.4 * Math.sin(this.time.now / 120);
    this.arrow.fillStyle(0xb3261e, pulse).fillTriangle(x - 14, 10, x + 14, 10, x, 30);
    this.arrowText.setText(label).setPosition(x, 34);
  }

  private layoutHud(): void {
    const { width, height } = this.scale;
    const total = totalScore(this.score);
    this.hudScore.setText(`${total}\n${Math.floor(this.score.distance)} m`);
    this.hudRight.setText(`Best ${this.best}\nSeed ${this.seedText}`).setX(width - 16);
    this.hudHint
      .setText(
        'Steer ←/→ or mouse · ↓ tuck · ↑ brake · Space jump (hold to spin) · Shift boost · P pause · M mute · L leaderboard',
      )
      .setY(height - 10);

    const barW = Math.min(240, width * 0.4);
    const x = 16;
    const y = height - 52;
    const fill = this.skier.tailwind / TUNING.tailwind.max;
    this.hudBar.clear();
    this.hudBar.fillStyle(0x17324d, 0.15).fillRoundedRect(x, y, barW, 14, 7);
    if (fill > 0)
      this.hudBar
        .fillStyle(this.skier.boosting ? 0x7be0a4 : 0x1f8a4c)
        .fillRoundedRect(x, y, Math.max(14, barW * fill), 14, 7);
    this.hudBarLabel
      .setPosition(x, y - 4)
      .setText(
        this.skier.tailwind > 0 ? 'TAILWIND · Shift to boost' : 'TAILWIND · land spins to fill',
      );

    this.updateStatusCard();
    if (this.overlay.length > 0) this.overlay.setPosition(width / 2, height / 2);
  }

  // ---------------------------------------------------------------- status card

  private createStatusCard(): void {
    this.statusBg = this.add.graphics();
    const avatar = this.add.image(10, 10, TEX.statusAvatar).setOrigin(0);
    this.statusDot = this.add.graphics();
    const name = this.add.text(46, 8, CHARACTERS.runner.displayName, {
      ...FONT,
      fontSize: '14px',
      color: '#17324d',
      fontStyle: 'bold',
    });
    this.statusLabel = this.add.text(60, 25, '', { ...FONT, fontSize: '13px', color: '#4b6a85' });
    this.statusReason = this.add.text(10, 46, '', {
      ...FONT,
      fontSize: '12px',
      color: '#b3261e',
      fontStyle: 'bold',
    });
    this.statusCard = this.add
      .container(16, 72, [
        this.statusBg,
        avatar,
        this.statusDot,
        name,
        this.statusLabel,
        this.statusReason,
      ])
      .setScrollFactor(0)
      .setDepth(HUD_DEPTH);
  }

  /** Redraws Robert's status card, with a little pop whenever the status changes. */
  private updateStatusCard(): void {
    const info = currentStatus(this.status, this.stats.seconds);
    const colors: Record<StatusKind, number> = {
      active: 0x2bac76,
      away: 0x9aa7b4,
      inactive: 0x9aa7b4,
      lunch: 0xe8a23a,
      meeting: 0xc0392b,
      offline: 0x9aa7b4,
    };
    const hollow = info.kind === 'away' || info.kind === 'inactive' || info.kind === 'offline';
    this.statusLabel.setText(info.label);
    this.statusReason.setText(info.reason);
    const w = Math.max(170, 72 + this.statusLabel.width, 20 + this.statusReason.width);
    const h = info.reason ? 66 : 48;
    this.statusBg
      .clear()
      .fillStyle(0xffffff, 0.92)
      .fillRoundedRect(0, 0, w, h, 8)
      .lineStyle(1, 0xc8d9e8)
      .strokeRoundedRect(0, 0, w, h, 8);
    this.statusDot.clear();
    if (hollow) this.statusDot.lineStyle(2, colors[info.kind]).strokeCircle(51, 33, 4);
    else this.statusDot.fillStyle(colors[info.kind]).fillCircle(51, 33, 5);

    if (this.shownStatus !== info.kind) {
      if (this.shownStatus !== null) {
        this.statusCard.setScale(1.08);
        this.tweens.add({
          targets: this.statusCard,
          scale: 1,
          duration: 180,
          ease: 'Back.easeOut',
        });
      }
      this.shownStatus = info.kind;
    }
  }

  // ---------------------------------------------------------------- UI

  private showTitle(): void {
    const r = CHARACTERS.runner.displayName;
    const c = CHARACTERS.chaser.displayName;
    this.showMessage(
      'SHAMROCK SHRED',
      `${r} merged some code that broke production.\n${c} saw the alerts, and now he's coming down the mountain on a snowball.\n\n` +
        'Jump the hazards you would otherwise hit. Land spins to fill TAILWIND,\n' +
        'then boost to escape. Steer the snowball into rocks to chip it down.\n\n' +
        'Type your name in the leaderboard (top right) to get ranked. L hides it.\n\n' +
        'Press Space or click to drop in',
      { clover: true },
    );
  }

  private showMessage(
    title: string,
    body: string,
    opts: { clover?: boolean; align?: 'center' | 'left'; titleColor?: string; mono?: boolean } = {},
  ): void {
    this.overlay.removeAll(true);
    const w = Math.min(660, this.scale.width - 32);
    const left = opts.align === 'left';
    const bodyText = this.add
      .text(left ? -w / 2 + 32 : 0, 0, body, {
        ...(opts.mono ? { fontFamily: 'Menlo, Consolas, "Courier New", monospace' } : FONT),
        fontSize: opts.mono ? '14px' : '16px',
        color: '#17324d',
        align: left ? 'left' : 'center',
        wordWrap: { width: w - 56 },
        lineSpacing: 2,
      })
      .setOrigin(left ? 0 : 0.5, 0);
    const titleText = this.add
      .text(0, 0, title, {
        ...FONT,
        fontSize: '34px',
        color: opts.titleColor ?? '#1f8a4c',
        fontStyle: 'bold',
      })
      .setOrigin(0.5, 0);
    const cloverH = opts.clover ? 50 : 0;
    const h = 22 + cloverH + titleText.height + 14 + bodyText.height + 24;
    let top = -h / 2 + 22;
    const panel = this.add.graphics();
    panel.fillStyle(0xffffff, 0.95).fillRoundedRect(-w / 2, -h / 2, w, h, 18);
    panel.lineStyle(4, 0x1f8a4c).strokeRoundedRect(-w / 2, -h / 2, w, h, 18);
    const items: Phaser.GameObjects.GameObject[] = [panel];
    if (opts.clover) {
      items.push(this.add.image(0, top + 20, TEX.clover));
      top += cloverH;
    }
    titleText.setY(top);
    bodyText.setY(top + titleText.height + 14);
    items.push(titleText, bodyText);
    this.overlay.add(items);
    this.overlay.setPosition(this.scale.width / 2, this.scale.height / 2);
  }

  private toast(text: string, x: number, y: number, color: string): void {
    const t = this.add
      .text(x, y, text, {
        ...FONT,
        fontSize: '18px',
        color,
        fontStyle: 'bold',
        stroke: '#ffffff',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(HUD_DEPTH - 1);
    this.tweens.add({
      targets: t,
      y: y - 40,
      alpha: 0,
      duration: 900,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }
}
