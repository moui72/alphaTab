import { describe, expect, it } from 'vitest';
import { Settings } from '@coderline/alphatab/Settings';
import { Color } from '@coderline/alphatab/model/Color';
import { MusicFontSymbol } from '@coderline/alphatab/model/MusicFontSymbol';
import { CssFontSvgCanvas } from '@coderline/alphatab/platform/svg/CssFontSvgCanvas';

describe('CssFontSvgCanvasResourceRoleTests', () => {
    function createCanvas(): CssFontSvgCanvas {
        const canvas = new CssFontSvgCanvas();
        canvas.settings = new Settings();
        canvas.beginRender(100, 100);
        return canvas;
    }

    it('fillRect tags the at-role-mainGlyph class when using the mainGlyphColor resource', () => {
        const canvas = createCanvas();
        canvas.color = canvas.settings.display.resources.mainGlyphColor;
        canvas.fillRect(0, 0, 10, 10);

        expect(canvas.endRender() as string).toContain('class="at-role-mainGlyph"');
    });

    it('fillRect tags the at-role-staffLine class when using the staffLineColor resource', () => {
        const canvas = createCanvas();
        canvas.color = canvas.settings.display.resources.staffLineColor;
        canvas.fillRect(0, 0, 10, 10);

        expect(canvas.endRender() as string).toContain('class="at-role-staffLine"');
    });

    it('fillText tags the at-role-barNumber class when using the barNumberColor resource', () => {
        const canvas = createCanvas();
        canvas.color = canvas.settings.display.resources.barNumberColor;
        canvas.fillText('1', 0, 0);

        expect(canvas.endRender() as string).toContain('class="at-role-barNumber"');
    });

    it('fillMusicFontSymbol combines the "at" class with the matching resource role class', () => {
        const canvas = createCanvas();
        canvas.color = canvas.settings.display.resources.secondaryGlyphColor;
        canvas.fillMusicFontSymbol(0, 0, 1, MusicFontSymbol.GClef);

        expect(canvas.endRender() as string).toContain('class="at at-role-secondaryGlyph"');
    });

    it('does not add a role class for custom colors not matching any resource', () => {
        const canvas = createCanvas();
        canvas.color = new Color(1, 2, 3, 0xff);
        canvas.fillRect(0, 0, 10, 10);

        const svg = canvas.endRender() as string;
        expect(svg).not.toContain('at-role-');
    });
});
