import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadReleaseHighlights } from './load-release-highlights';

const archive = 'https://github.com/equinor/fusion-framework/discussions/categories/releases';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Engage release highlights', () => {
  it('orders vetted discussions by publication, not edits, and extracts plain text from GitHub HTML', async () => {
    const xml = `<feed>${['Old', 'Telemetry stable', 'Router `next` pre-release', 'Off-site']
      // Reverse publication and edit order to detect accidental sorting by activity.
      .map(
        (title, i) => `
      <entry>
        <title>Fusion Framework — ${title}</title>
        <published>2026-01-0${i + 1}T00:00:00Z</published>
        <updated>2026-01-0${5 - i}T00:00:00Z</updated>
        <link rel="alternate" href="https://${i === 3 ? 'example.org' : 'github.com'}/equinor/fusion-framework/discussions/${i + 1}"/>
        <content type="html">&lt;p&gt;🤖 Drafted with Copilot&lt;/p&gt;
          &lt;p&gt;&lt;strong&gt;TL;DR:&lt;/strong&gt; Use &lt;code&gt;routes.json&lt;/code&gt; &amp;amp; guards.&lt;/p&gt;
        </content>
      </entry>`,
      )
      .join('')}</feed>`;
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(xml)));
    expect(await loadReleaseHighlights(archive)).toMatchObject([
      {
        channel: 'Preview',
        title: 'Router next pre-release',
        summary: 'Use routes.json & guards.',
      },
      { channel: 'Stable', title: 'Telemetry stable' },
    ]);
  });

  it.each([new Response('unavailable', { status: 503 }), new Response('<feed/>')])(
    'keeps the archive fallback usable when the feed fails or has no announcements',
    async (response) => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));
      expect(await loadReleaseHighlights(archive)).toEqual([]);
      expect(warn).toHaveBeenCalledOnce();
    },
  );
});
