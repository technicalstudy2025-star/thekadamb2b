export interface BotAssessment {
  suspicious: boolean;
  reasons: string[];
}

const BURST_WINDOW_MS = 10_000;
const MAX_BURST_ACTIONS = 8;
const actionTimestamps: number[] = [];

export function detectAutomatedClient(): BotAssessment {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { suspicious: false, reasons: [] };
  }

  const reasons: string[] = [];
  const nav = navigator as Navigator & {
    webdriver?: boolean;
  };
  const win = window as Window & {
    __nightmare?: unknown;
    _phantom?: unknown;
    callPhantom?: unknown;
    Cypress?: unknown;
  };

  if (nav.webdriver === true) {
    reasons.push('webdriver_flag');
  }
  if (win.__nightmare || win._phantom || win.callPhantom || win.Cypress) {
    reasons.push('automation_runtime');
  }

  const ua = (navigator.userAgent || '').toLowerCase();
  if (/headlesschrome|phantomjs|slimerjs|playwright|puppeteer|selenium/.test(ua)) {
    reasons.push('headless_user_agent');
  }

  if (window.outerWidth === 0 && window.outerHeight === 0) {
    reasons.push('zero_viewport');
  }

  return {
    suspicious: reasons.length > 0,
    reasons,
  };
}

export function recordAndCheckBurstLimit(): boolean {
  const now = Date.now();
  actionTimestamps.push(now);
  while (actionTimestamps.length > 0 && now - actionTimestamps[0] > BURST_WINDOW_MS) {
    actionTimestamps.shift();
  }
  return actionTimestamps.length > MAX_BURST_ACTIONS;
}
