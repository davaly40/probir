export type ReactionResult = {
  trials: number;
  goTrials: number;
  nogoTrials: number;
  hits: number;
  omissions: number;
  commissions: number;
  correctRejects: number;
  meanRtMs: number | null;
  finishedAt: string;
};

export type Session = {
  version: 1;
  answers: Record<string, Record<string, string>>;
  reaction: ReactionResult | null;
};

const KEY = "probir.session.v1";

const empty = (): Session => ({
  version: 1,
  answers: {},
  reaction: null,
});

export function loadSession(): Session {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Session;
    if (parsed?.version !== 1 || typeof parsed.answers !== "object") return empty();
    return {
      version: 1,
      answers: parsed.answers ?? {},
      reaction: parsed.reaction ?? null,
    };
  } catch {
    return empty();
  }
}

export function saveSession(session: Session) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
