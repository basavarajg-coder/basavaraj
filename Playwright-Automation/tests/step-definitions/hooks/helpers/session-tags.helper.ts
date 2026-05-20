export interface SessionTags {
  hasUseSameSession: boolean;
  hasKeepBrowser: boolean;
  tags: string[];
}

/** Cucumber scenario with pickle.tags (readonly array of { name: string }). */
type ScenarioWithTags = { pickle: { tags: ReadonlyArray<{ name: string }> } };

export function getSessionTags(scenario: ScenarioWithTags): SessionTags {
  const tags = [...scenario.pickle.tags].map((t) => t.name);
  const hasUseSameSession = tags.some((t: string) => t === '@use-same-session');
  const hasKeepBrowser = tags.some((t: string) => t === '@keep-browser');
  return { hasUseSameSession, hasKeepBrowser, tags };
}
