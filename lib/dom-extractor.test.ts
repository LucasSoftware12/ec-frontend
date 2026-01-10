import { getSafeText, extractTextDetails } from './dom-extractor';

describe('DOM Text Extractor Utility', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
    container.innerHTML = '';
  });

  test('should return empty string for null element', () => {
    expect(getSafeText(null)).toBe('');
    expect(getSafeText(undefined)).toBe('');
  });

  test('should extract simple text', () => {
    container.innerHTML = '<span>Hello World</span>';
    const span = container.querySelector('span');
    expect(getSafeText(span)).toBe('Hello World');
  });

  test('should trim whitespace around text', () => {
    container.innerHTML = '<span>  Extra  Spaces  </span>';
    const span = container.querySelector('span');
    expect(getSafeText(span)).toBe('Extra Spaces');
  });

  test('should normalize internal newlines and tabs', () => {
    container.innerHTML = `
      <span>
        Line 1
        Line 2
      </span>
    `;
    const span = container.querySelector('span');
    // JSDOM textContent preserves whitespace, our function should clean it
    expect(getSafeText(span)).toBe('Line 1 Line 2');
  });

  test('should extract text from nested elements', () => {
    container.innerHTML = `
      <div id="target">
        Start
        <span>Middle</span>
        End
      </div>
    `;
    const div = container.querySelector('#target');
    expect(getSafeText(div)).toBe('Start Middle End');
  });

  test('extractTextDetails should return correct metadata', () => {
    container.innerHTML = '<span id="test">Test</span>';
    const span = container.querySelector('#test');
    
    const result = extractTextDetails(span);
    expect(result.exists).toBe(true);
    expect(result.text).toBe('Test');
  });

  test('extractTextDetails should handle non-existent element', () => {
    const result = extractTextDetails(null);
    expect(result.exists).toBe(false);
    expect(result.text).toBe('');
  });
});
