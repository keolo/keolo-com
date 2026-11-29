export interface HighlightColor {
  id: string;
  label: string;
  background: string;
  swatch: string;
}

export const DEFAULT_HIGHLIGHT_COLORS: HighlightColor[] = [
  {
    id: 'keolo-hl-yellow',
    label: 'Yellow',
    background: '#f9e2af',
    swatch: '#f9e2af',
  },
  {
    id: 'keolo-hl-green',
    label: 'Green',
    background: '#a6e3a1',
    swatch: '#a6e3a1',
  },
  {
    id: 'keolo-hl-sapphire',
    label: 'Sapphire',
    background: '#74c7ec',
    swatch: '#74c7ec',
  },
  {
    id: 'keolo-hl-pink',
    label: 'Pink',
    background: '#f5c2e7',
    swatch: '#f5c2e7',
  },
  {
    id: 'keolo-hl-mauve',
    label: 'Mauve',
    background: '#cba6f7',
    swatch: '#cba6f7',
  },
];

export function isCustomHighlightSupported(): boolean {
  return (
    typeof window !== 'undefined' && 'CSS' in window && 'highlights' in CSS && 'Highlight' in window
  );
}

export function getValidSelectionRange(): Range | null {
  if (typeof window === 'undefined') return null;

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
    return null;
  }

  const range = selection.getRangeAt(0);
  const text = range.toString();

  // Reject whitespace-only or empty
  if (text.trim().length === 0) {
    return null;
  }

  // Reject out-of-root or cross-root
  const commonAncestor = range.commonAncestorContainer;
  const element =
    commonAncestor.nodeType === Node.ELEMENT_NODE
      ? (commonAncestor as Element)
      : commonAncestor.parentElement;

  if (!element) return null;

  const root = element.closest('[data-highlight-root]');
  if (!root) {
    return null;
  }

  // Reject editable-input selections
  const activeEl = document.activeElement;
  if (
    activeEl &&
    (activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      (activeEl as HTMLElement).isContentEditable)
  ) {
    return null;
  }

  return range;
}

export class TextHighlightController {
  private colors: HighlightColor[];
  private currentIndex: number = 0;
  private lastSelectionText: string = '';
  private isInitialized: boolean = false;

  constructor(colors: HighlightColor[] = DEFAULT_HIGHLIGHT_COLORS) {
    this.colors = colors;
  }

  private initHighlights(): void {
    if (this.isInitialized || !isCustomHighlightSupported()) return;

    this.colors.forEach((color) => {
      if (!CSS.highlights.has(color.id)) {
        const highlight = new Highlight();
        CSS.highlights.set(color.id, highlight);
      }
    });
    this.isInitialized = true;
  }

  advanceColor(): void {
    this.currentIndex = (this.currentIndex + 1) % this.colors.length;
  }

  advanceColorOnNewSelection(range: Range | null): void {
    if (!range) return;
    const text = range.toString().trim();

    // Ignore empty selections or duplicate selections
    if (!text || text === this.lastSelectionText) return;

    if (this.lastSelectionText !== '') {
      this.currentIndex = (this.currentIndex + 1) % this.colors.length;
    }

    this.lastSelectionText = text;
  }

  getActiveColor(): HighlightColor {
    return this.colors[this.currentIndex];
  }

  applyHighlight(range: Range): void {
    if (!isCustomHighlightSupported() || !range) return;
    this.initHighlights();

    const clonedRange = range.cloneRange();
    const activeColor = this.getActiveColor();

    const highlight = CSS.highlights.get(activeColor.id);
    if (highlight) {
      highlight.add(clonedRange);
    }
  }

  clearHighlights(): void {
    if (!isCustomHighlightSupported()) return;
    this.initHighlights();

    this.colors.forEach((color) => {
      const highlight = CSS.highlights.get(color.id);
      if (highlight) {
        highlight.clear();
      }
    });

    this.currentIndex = 0;
    this.lastSelectionText = '';
  }
}
