import { describe, expect, it } from 'vitest';
import { TestPlatform } from 'test/TestPlatform';
import { Settings } from '@coderline/alphatab/Settings';
import { ScoreLoader } from '@coderline/alphatab/importer/ScoreLoader';
import type { RenderFinishedEventArgs } from '@coderline/alphatab/rendering/RenderFinishedEventArgs';
import { ScoreRenderer } from '@coderline/alphatab/rendering/ScoreRenderer';

describe('SvgResourceRoleClassesTests', () => {
    it('emits at-role-* classes for the default resource colors through the real render pipeline', async () => {
        // This is an end-to-end check (real ScoreRenderer + RenderingResources + SvgCanvas):
        // it verifies that renderers pick up canvas.color from the *same* RenderingResources
        // instance that the canvas itself compares against, so at-role-* classes actually show
        // up in real output and this isn't just an artifact of a unit test wiring up the same
        // object reference on both sides of the comparison.
        const settings = new Settings();
        settings.core.engine = 'svg';
        settings.core.enableLazyLoading = false;

        const inputFileData = await TestPlatform.loadFile('test-data/visual-tests/layout/page-layout.gp');
        const score = ScoreLoader.loadScoreFromBytes(inputFileData, settings);

        const api = new ScoreRenderer(settings);
        const results: RenderFinishedEventArgs[] = [];
        let error: Error | null = null;
        api.partialRenderFinished.on(e => {
            results.push(e);
        });
        api.renderFinished.on(e => {
            results.push(e);
        });
        api.error.on(e => {
            error = e;
        });

        api.width = 1300;
        api.renderScore(score, [0]);

        // https://github.com/microsoft/TypeScript/issues/61313
        error = error as Error | null;
        if (error != null) {
            throw error;
        }

        let svg = '';
        for (const r of results) {
            if (r.renderResult !== null) {
                svg += r.renderResult as string;
            }
        }

        expect(svg).toContain('at-role-mainGlyph');
        expect(svg).toContain('at-role-staffLine');
        expect(svg).toContain('at-role-barNumber');
        expect(svg).toContain('at-role-barSeparator');
    });
});
