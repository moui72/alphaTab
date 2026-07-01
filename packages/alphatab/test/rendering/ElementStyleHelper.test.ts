import { Beat, BeatSubElement } from '@coderline/alphatab/model/Beat';
import { Color } from '@coderline/alphatab/model/Color';
import { ElementStyle } from '@coderline/alphatab/model/ElementStyle';
import { Note, NoteSubElement } from '@coderline/alphatab/model/Note';
import { Voice } from '@coderline/alphatab/model/Voice';
import { ElementStyleHelper } from '@coderline/alphatab/rendering/utils/ElementStyleHelper';
import { RenderingResources } from '@coderline/alphatab/RenderingResources';
import { describe, expect, it } from 'vitest';

/**
 * Builds a minimal {@link Beat} with the given voice index, without needing a full score.
 * @internal
 */
function makeBeat(voiceIndex: number = 0): Beat {
    const voice = new Voice();
    voice.index = voiceIndex;
    const beat = new Beat();
    beat.voice = voice;
    return beat;
}

/**
 * Builds a minimal {@link Note} attached to a beat with the given voice index.
 * @internal
 */
function makeNote(voiceIndex: number = 0): Note {
    const note = new Note();
    note.beat = makeBeat(voiceIndex);
    return note;
}

describe('ElementStyleHelper.beatColor', () => {
    it('returns undefined when the beat has no style', () => {
        const res = new RenderingResources();
        const beat = makeBeat();
        expect(ElementStyleHelper.beatColor(res, BeatSubElement.Effects, beat)).toBeUndefined();
    });

    it('falls back to mainGlyphColor for the primary voice when no override is configured', () => {
        const res = new RenderingResources();
        const beat = makeBeat(0);
        beat.style = new ElementStyle<BeatSubElement>();
        beat.style.colors.set(BeatSubElement.Effects, null);

        expect(ElementStyleHelper.beatColor(res, BeatSubElement.Effects, beat)).toBe(res.mainGlyphColor);
    });

    it('falls back to secondaryGlyphColor for secondary voices when no override is configured', () => {
        const res = new RenderingResources();
        const beat = makeBeat(1);
        beat.style = new ElementStyle<BeatSubElement>();
        beat.style.colors.set(BeatSubElement.Effects, null);

        expect(ElementStyleHelper.beatColor(res, BeatSubElement.Effects, beat)).toBe(res.secondaryGlyphColor);
    });

    it('prefers a configured beatSubElementColors override over the voice-based default', () => {
        const res = new RenderingResources();
        const override = new Color(1, 2, 3, 255);
        res.beatSubElementColors.set(BeatSubElement.Effects, override);

        const beat = makeBeat(0);
        beat.style = new ElementStyle<BeatSubElement>();
        beat.style.colors.set(BeatSubElement.Effects, null);

        expect(ElementStyleHelper.beatColor(res, BeatSubElement.Effects, beat)).toBe(override);
    });

    it('per-beat style colors still win over beatSubElementColors overrides', () => {
        const res = new RenderingResources();
        res.beatSubElementColors.set(BeatSubElement.Effects, new Color(1, 2, 3, 255));

        const beat = makeBeat(0);
        const explicitColor = new Color(9, 9, 9, 255);
        beat.style = new ElementStyle<BeatSubElement>();
        beat.style.colors.set(BeatSubElement.Effects, explicitColor);

        expect(ElementStyleHelper.beatColor(res, BeatSubElement.Effects, beat)).toBe(explicitColor);
    });
});

describe('ElementStyleHelper.noteColor', () => {
    it('returns undefined when the note has no style', () => {
        const res = new RenderingResources();
        const note = makeNote();
        expect(ElementStyleHelper.noteColor(res, NoteSubElement.StandardNotationNoteHead, note)).toBeUndefined();
    });

    it('falls back to mainGlyphColor for the primary voice when no override is configured', () => {
        const res = new RenderingResources();
        const note = makeNote(0);
        note.style = new ElementStyle<NoteSubElement>();
        note.style.colors.set(NoteSubElement.StandardNotationNoteHead, null);

        expect(ElementStyleHelper.noteColor(res, NoteSubElement.StandardNotationNoteHead, note)).toBe(
            res.mainGlyphColor
        );
    });

    it('falls back to secondaryGlyphColor for secondary voices when no override is configured', () => {
        const res = new RenderingResources();
        const note = makeNote(1);
        note.style = new ElementStyle<NoteSubElement>();
        note.style.colors.set(NoteSubElement.StandardNotationNoteHead, null);

        expect(ElementStyleHelper.noteColor(res, NoteSubElement.StandardNotationNoteHead, note)).toBe(
            res.secondaryGlyphColor
        );
    });

    it('prefers a configured noteSubElementColors override over the voice-based default', () => {
        const res = new RenderingResources();
        const override = new Color(4, 5, 6, 255);
        res.noteSubElementColors.set(NoteSubElement.StandardNotationNoteHead, override);

        const note = makeNote(0);
        note.style = new ElementStyle<NoteSubElement>();
        note.style.colors.set(NoteSubElement.StandardNotationNoteHead, null);

        expect(ElementStyleHelper.noteColor(res, NoteSubElement.StandardNotationNoteHead, note)).toBe(override);
    });

    it('per-note style colors still win over noteSubElementColors overrides', () => {
        const res = new RenderingResources();
        res.noteSubElementColors.set(NoteSubElement.StandardNotationNoteHead, new Color(4, 5, 6, 255));

        const note = makeNote(0);
        const explicitColor = new Color(7, 7, 7, 255);
        note.style = new ElementStyle<NoteSubElement>();
        note.style.colors.set(NoteSubElement.StandardNotationNoteHead, explicitColor);

        expect(ElementStyleHelper.noteColor(res, NoteSubElement.StandardNotationNoteHead, note)).toBe(explicitColor);
    });
});
