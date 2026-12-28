const SITE_CONTENT_STORAGE_KEY = 'digitalearn-site-content';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function matchesTemplate(value: unknown, template: unknown): boolean {
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return false;
    if (template.length === 0) return true;
    return value.every((item) =>
      template.some((templateItem) => matchesTemplate(item, templateItem)),
    );
  }

  if (isRecord(template)) {
    if (!isRecord(value)) return false;
    const expectedKeys = Object.keys(template).sort();
    const actualKeys = Object.keys(value).sort();
    return (
      expectedKeys.length === actualKeys.length &&
      expectedKeys.every(
        (key, index) =>
          key === actualKeys[index] && matchesTemplate(value[key], template[key]),
      )
    );
  }

  if (typeof template === 'number') {
    return typeof value === 'number' && Number.isFinite(value);
  }
  return typeof value === typeof template;
}

export function loadStoredSiteContent<T>(defaults: T): T {
  const storedValue = window.localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
  if (storedValue === null) return defaults;

  let parsed: unknown;
  try {
    parsed = JSON.parse(storedValue);
  } catch {
    throw new Error('Saved site content is not valid JSON.');
  }

  if (!matchesTemplate(parsed, defaults)) {
    throw new Error('Saved site content does not match the expected structure.');
  }

  return parsed as T;
}

export function saveSiteContent(content: unknown, defaults: unknown): void {
  if (!matchesTemplate(content, defaults)) {
    throw new Error('Content does not match the expected structure.');
  }

  window.localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(content));
}

export function resetStoredSiteContent(): void {
  window.localStorage.removeItem(SITE_CONTENT_STORAGE_KEY);
}
