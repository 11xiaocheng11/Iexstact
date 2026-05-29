type AuthAction = "login" | "register" | "reset";

interface AttemptState {
  failures: number;
  windowStart: number;
  windowCount: number;
  blockedUntil: number;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS_PER_WINDOW = 6;

function now() {
  return Date.now();
}

function key(action: AuthAction, email: string) {
  return `auth_attempts:${action}:${email.toLowerCase()}`;
}

function readState(action: AuthAction, email: string): AttemptState {
  const raw = localStorage.getItem(key(action, email));
  if (!raw) {
    return { failures: 0, windowStart: now(), windowCount: 0, blockedUntil: 0 };
  }

  try {
    const parsed = JSON.parse(raw) as AttemptState;
    if (typeof parsed.failures !== "number") {
      throw new Error("bad");
    }
    return parsed;
  } catch {
    return { failures: 0, windowStart: now(), windowCount: 0, blockedUntil: 0 };
  }
}

function writeState(action: AuthAction, email: string, state: AttemptState) {
  localStorage.setItem(key(action, email), JSON.stringify(state));
}

function computeCooldownMs(failures: number) {
  if (failures <= 2) {
    return 0;
  }
  if (failures <= 4) {
    return 30 * 1000;
  }
  if (failures <= 6) {
    return 5 * 60 * 1000;
  }
  return 30 * 60 * 1000;
}

export function getAuthBlockInfo(action: AuthAction, email: string) {
  if (!email) {
    return { blocked: false, blockedUntil: 0, remainingMs: 0, attemptsLeft: MAX_ATTEMPTS_PER_WINDOW };
  }

  const state = readState(action, email);
  const t = now();
  if (t - state.windowStart > WINDOW_MS) {
    const reset: AttemptState = { failures: state.failures, windowStart: t, windowCount: 0, blockedUntil: state.blockedUntil };
    writeState(action, email, reset);
    return getAuthBlockInfo(action, email);
  }

  const blocked = state.blockedUntil > t;
  return {
    blocked,
    blockedUntil: state.blockedUntil,
    remainingMs: blocked ? state.blockedUntil - t : 0,
    attemptsLeft: Math.max(0, MAX_ATTEMPTS_PER_WINDOW - state.windowCount),
  };
}

export function recordAuthFailure(action: AuthAction, email: string) {
  if (!email) {
    return;
  }

  const state = readState(action, email);
  const t = now();
  const withinWindow = t - state.windowStart <= WINDOW_MS;
  const next: AttemptState = withinWindow
    ? { ...state, windowCount: state.windowCount + 1 }
    : { ...state, windowStart: t, windowCount: 1 };

  next.failures += 1;
  const shouldHardBlock = next.windowCount >= MAX_ATTEMPTS_PER_WINDOW;
  const cooldown = shouldHardBlock ? WINDOW_MS : computeCooldownMs(next.failures);
  if (cooldown > 0) {
    next.blockedUntil = Math.max(next.blockedUntil, t + cooldown);
  }

  writeState(action, email, next);
}

export function clearAuthFailures(action: AuthAction, email: string) {
  if (!email) {
    return;
  }
  localStorage.removeItem(key(action, email));
}

export function validatePasswordStrength(password: string) {
  const issues: string[] = [];
  if (password.length < 8) {
    issues.push("至少 8 位");
  }
  if (!/[A-Z]/.test(password)) {
    issues.push("包含大写字母");
  }
  if (!/[a-z]/.test(password)) {
    issues.push("包含小写字母");
  }
  if (!/\d/.test(password)) {
    issues.push("包含数字");
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    issues.push("包含特殊字符");
  }
  return { ok: issues.length === 0, issues };
}

