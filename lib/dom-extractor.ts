/**
 * Utility to safely extract visible text from a DOM element.
 * 
 * Requirements handled:
 * 1. Verify existence of element.
 * 2. Extract full text including nested content.
 * 3. Remove unnecessary whitespace (trim start/end, normalize internal spaces).
 * 4. Handle cases with no text.
 * 5. Return clean formatted text.
 */

export interface TextExtractionResult {
  text: string;
  exists: boolean;
  isVisible: boolean;
  raw: string | null;
}

/**
 * Extracts text from a DOM element with robust handling.
 * 
 * @param element - The DOM element to extract text from (or selector string if running in browser context)
 * @returns The cleaned text string
 */
export function getSafeText(element: Element | null | undefined): string {
  if (!element) {
    console.warn('getSafeText: Element is null or undefined');
    return '';
  }

  // Strategy: Use innerText if available (respects CSS visibility), fallback to textContent
  // In JSDOM/Testing environments, innerText might be missing or behave like textContent
  const rawText = (element as HTMLElement).innerText ?? element.textContent ?? '';

  // Clean up:
  // 1. Replace multiple whitespace chars (newlines, tabs, spaces) with a single space
  // 2. Trim start and end
  return rawText.replace(/\s+/g, ' ').trim();
}

/**
 * Extended version that returns metadata about the extraction
 */
export function extractTextDetails(element: Element | null | undefined): TextExtractionResult {
  if (!element) {
    return {
      text: '',
      exists: false,
      isVisible: false,
      raw: null
    };
  }

  const htmlElement = element as HTMLElement;
  
  // Basic visibility check (naive, as proper check requires window.getComputedStyle)
  // In a real browser, offsetParent === null often means hidden (unless fixed)
  const isVisible = htmlElement.offsetParent !== null || 
                    (htmlElement.style && htmlElement.style.display !== 'none' && htmlElement.style.visibility !== 'hidden');

  const rawText = htmlElement.innerText ?? element.textContent ?? '';
  const cleanText = rawText.replace(/\s+/g, ' ').trim();

  return {
    text: cleanText,
    exists: true,
    isVisible,
    raw: rawText
  };
}
