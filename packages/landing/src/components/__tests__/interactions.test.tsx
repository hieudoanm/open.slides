// @vitest-environment jsdom

import { act } from 'react';
import type { ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import OpenSlidesApp from '@/components/OpenSlidesApp';
import TemplateDetail from '@/components/TemplateDetail';
import ThemeToggle, {
  DARK_THEME,
  LIGHT_THEME,
  THEME_STORAGE_KEY,
} from '@/components/molecules/ThemeToggle';
import { templates } from '@/data/templates';

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

interface Rendered {
  container: HTMLElement;
  root: Root;
}

const rendered: Rendered[] = [];

const renderClient = async (ui: ReactElement): Promise<Rendered> => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(ui);
  });
  const result = { container, root };
  rendered.push(result);
  return result;
};

const flush = async () => {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

const click = async (element: Element) => {
  await act(async () => {
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await flush();
};

const mouseDown = async (element: Element) => {
  await act(async () => {
    element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  });
  await flush();
};

const keyDown = async (key: string) => {
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key }));
  });
  await flush();
};

const setNativeValue = (
  element: HTMLInputElement | HTMLSelectElement,
  value: string
) => {
  const prototype = element.constructor.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
  setter?.call(element, value);
  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
};

const changeValue = async (
  element: HTMLInputElement | HTMLSelectElement,
  value: string
) => {
  await act(async () => {
    setNativeValue(element, value);
  });
  await flush();
};

const buttonByText = (
  container: HTMLElement,
  text: string
): HTMLButtonElement => {
  const button = [...container.querySelectorAll('button')].find((item) =>
    item.textContent?.includes(text)
  );
  if (!button) throw new Error(`button not found: ${text}`);
  return button;
};

const openCardCount = (container: HTMLElement) =>
  container.querySelectorAll('button[aria-label^="Open "]').length;

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, '', '/');
});

afterEach(async () => {
  while (rendered.length) {
    const item = rendered.pop();
    if (item) {
      await act(async () => {
        item.root.unmount();
      });
      item.container.remove();
    }
  }
  document.documentElement.removeAttribute('data-theme');
  localStorage.clear();
  window.history.replaceState(null, '', '/');
  vi.restoreAllMocks();
});

describe('OpenSlidesApp interactions', () => {
  it('searches, resets, filters, sorts, and toggles favorites', async () => {
    const { container } = await renderClient(<OpenSlidesApp />);
    await flush();
    expect(openCardCount(container)).toBe(templates.length);

    const search = container.querySelector<HTMLInputElement>(
      'input[placeholder^="Try pitch"]'
    );
    expect(search).not.toBeNull();
    await changeValue(search!, 'zzzz-no-results');
    expect(openCardCount(container)).toBe(0);
    expect(container.textContent).toContain('No templates found');

    await click(buttonByText(container, 'Reset filters'));
    expect(openCardCount(container)).toBe(templates.length);

    await click(buttonByText(container, 'Vertical 9:16'));
    expect(openCardCount(container)).toBe(32);
    expect(container.textContent).toContain('Hook Studio');
    expect(container.textContent).not.toContain('Spectrum Core');
    await click(buttonByText(container, 'Wide 16:9'));
    expect(openCardCount(container)).toBe(32);
    expect(container.textContent).toContain('Spectrum Core');
    await click(buttonByText(container, 'All formats'));
    expect(openCardCount(container)).toBe(templates.length);

    await changeValue(search!, 'webinar');
    expect(openCardCount(container)).toBe(2);
    expect(container.textContent).toContain('Spectrum Core');
    expect(container.textContent).toContain('Webinar Promo');
    await changeValue(search!, '');
    expect(openCardCount(container)).toBe(templates.length);

    const favoriteButton = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Save "]'
    );
    expect(favoriteButton).not.toBeNull();
    const favoriteLabel = favoriteButton!.getAttribute('aria-label') ?? '';
    await click(favoriteButton!);
    expect(
      container.querySelector(`button[aria-label^="Remove "]`)
    ).not.toBeNull();
    expect(
      JSON.parse(localStorage.getItem('open-slides-favorites') ?? '[]')
    ).toHaveLength(1);

    await click(buttonByText(container, 'Favorites'));
    expect(openCardCount(container)).toBe(1);
    await click(buttonByText(container, 'Favorites'));
    expect(openCardCount(container)).toBe(templates.length);

    await click(buttonByText(container, 'Pitch'));
    expect(openCardCount(container)).toBeLessThan(templates.length);
    const categoryAll = [
      ...container.querySelectorAll<HTMLButtonElement>(
        '[aria-label="Template categories"] button'
      ),
    ].find((button) => button.textContent?.trim() === 'All');
    expect(categoryAll).toBeTruthy();
    await click(categoryAll!);
    expect(openCardCount(container)).toBe(templates.length);

    const sort = container.querySelector<HTMLSelectElement>('select');
    expect(sort).not.toBeNull();
    await changeValue(sort!, 'name');
    await changeValue(sort!, 'slides');
    await changeValue(sort!, 'popular');
    expect(openCardCount(container)).toBe(templates.length);
    expect(favoriteLabel).toContain('Save');
  });

  it('opens and closes a template through card and featured actions', async () => {
    const { container } = await renderClient(<OpenSlidesApp />);
    await flush();

    await click(buttonByText(container, 'Preview featured deck'));
    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
    expect(window.location.search).toContain('template=');
    await click(
      container.querySelector('button[aria-label="Close template preview"]')!
    );
    expect(container.querySelector('[role="dialog"]')).toBeNull();

    await click(buttonByText(container, 'Preview'));
    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
    expect(container.textContent).toContain('Download PowerPoint');
  });

  it('restores a shareable template link and tolerates malformed favorites', async () => {
    localStorage.setItem('open-slides-favorites', '{broken json');
    window.history.replaceState(null, '', '/?template=spectrum-core');
    const { container } = await renderClient(<OpenSlidesApp />);
    await flush();
    await flush();

    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
    expect(container.textContent).toContain('Spectrum Core');
  });
});

describe('TemplateDetail interactions', () => {
  const renderDetail = async () => {
    const onClose = vi.fn();
    const onToggleFavorite = vi.fn();
    const onDownload = vi.fn().mockResolvedValue(undefined);
    const renderedDetail = await renderClient(
      <TemplateDetail
        template={templates[0]}
        favorite={false}
        onClose={onClose}
        onToggleFavorite={onToggleFavorite}
        onDownload={onDownload}
      />
    );
    await flush();
    return { ...renderedDetail, onClose, onToggleFavorite, onDownload };
  };

  it('navigates slides with buttons, thumbnails, included slide buttons, and keyboard shortcuts', async () => {
    const { container, onClose } = await renderDetail();
    expect(container.textContent).toContain('1 / 32');

    await click(buttonByText(container, 'Next'));
    expect(container.textContent).toContain('2 / 32');
    await click(buttonByText(container, 'Previous'));
    expect(container.textContent).toContain('1 / 32');

    const thumbnail = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Show slide 4"]'
    );
    expect(thumbnail).not.toBeNull();
    await click(thumbnail!);
    expect(container.textContent).toContain('4 / 32');

    await click(buttonByText(container, '07'));
    expect(container.textContent).toContain('7 / 32');

    await keyDown('ArrowRight');
    expect(container.textContent).toContain('8 / 32');
    await keyDown('ArrowLeft');
    expect(container.textContent).toContain('7 / 32');
    await keyDown('Escape');
    expect(onClose).toHaveBeenCalled();
  });

  it('customizes visual identity and copy, then exports through both download modes', async () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    const { container, onDownload } = await renderDetail();

    const swatch = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Use accent color"]'
    );
    expect(swatch).not.toBeNull();
    await click(swatch!);

    const variant = container.querySelector<HTMLButtonElement>(
      'button[aria-label="Use Meridian Business theme"]'
    );
    expect(variant).not.toBeNull();
    await click(variant!);

    const font = container.querySelector<HTMLSelectElement>('#font-choice');
    expect(font).not.toBeNull();
    await changeValue(font!, font!.options[1].value);

    const company = container.querySelector<HTMLInputElement>(
      'input[placeholder="Northstar Studio"]'
    );
    expect(company).not.toBeNull();
    await changeValue(company!, 'Interaction Co');
    expect(container.textContent).toContain('Interaction Co');

    await click(buttonByText(container, 'Download PowerPoint'));
    expect(onDownload).toHaveBeenCalledWith(
      templates[0],
      expect.objectContaining({
        company: 'Interaction Co',
        themeId: 'meridian-business',
      })
    );

    await click(buttonByText(container, 'Download + open Google Slides'));
    expect(open).toHaveBeenCalledWith(
      'https://slides.google.com',
      '_blank',
      'noopener,noreferrer'
    );
    expect(container.textContent).toContain('Google Slides import');
    expect(onDownload).toHaveBeenCalledTimes(2);
  });

  it('copies share links and handles modal chrome actions', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    const { container, onClose, onToggleFavorite } = await renderDetail();

    await click(buttonByText(container, 'Share'));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('?template=spectrum-core')
    );
    expect(container.textContent).toContain('Copied');

    await click(
      container.querySelector('button[aria-label="Toggle favorite"]')!
    );
    expect(onToggleFavorite).toHaveBeenCalledWith('spectrum-core');

    await click(
      container.querySelector('button[aria-label="Close template preview"]')!
    );
    expect(onClose).toHaveBeenCalled();
  });

  it('uses the prompt fallback when clipboard access fails and closes from the backdrop', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    const prompt = vi.spyOn(window, 'prompt').mockImplementation(() => null);
    const { container, onClose } = await renderDetail();

    await click(buttonByText(container, 'Share'));
    await flush();
    expect(prompt).toHaveBeenCalledWith(
      'Copy template link',
      expect.stringContaining('?template=spectrum-core')
    );

    const backdrop = container.querySelector('[role="presentation"]');
    expect(backdrop).not.toBeNull();
    await mouseDown(backdrop!);
    expect(onClose).toHaveBeenCalled();
  });
});

describe('ThemeToggle interaction', () => {
  it('toggles and persists light and dark themes', async () => {
    const { container } = await renderClient(<ThemeToggle />);
    const button = container.querySelector('button')!;

    await click(button);
    expect(document.documentElement.dataset.theme).toBe(DARK_THEME);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(DARK_THEME);

    await click(button);
    expect(document.documentElement.dataset.theme).toBe(LIGHT_THEME);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(LIGHT_THEME);
  });

  it('still toggles when local storage is unavailable', async () => {
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('storage unavailable');
      });
    const { container } = await renderClient(<ThemeToggle />);
    await click(container.querySelector('button')!);
    expect(document.documentElement.dataset.theme).toBe(DARK_THEME);
    expect(setItem).toHaveBeenCalled();
  });
});
