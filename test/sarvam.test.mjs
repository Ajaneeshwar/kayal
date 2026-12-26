import test from 'node:test';
import assert from 'node:assert/strict';
import { chat, speechToText, SPEECH_LANGUAGES, textToSpeech, translate } from '../lib/sarvam.mjs';

const V3_SHORT_SPEAKERS = new Set(['pooja', 'priya', 'rehan', 'ratan', 'mani', 'shubh']);

function withMockFetch(t, handler) {
  const prevKey = process.env.SARVAM_API_KEY;
  const prevFetch = globalThis.fetch;
  process.env.SARVAM_API_KEY = 'test-sarvam-key';
  globalThis.fetch = handler;
  t.after(() => {
    globalThis.fetch = prevFetch;
    if (prevKey === undefined) delete process.env.SARVAM_API_KEY;
    else process.env.SARVAM_API_KEY = prevKey;
  });
}

test('textToSpeech uses bulbul:v4-flash with v4 persona IDs including Odia', async (t) => {
  const calls = [];
  withMockFetch(t, async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return Response.json({ audios: [Buffer.from('ok').toString('base64')] });
  });

  for (const lang of SPEECH_LANGUAGES) {
    await textToSpeech('Test reply', lang);
  }

  assert.equal(calls.length, SPEECH_LANGUAGES.size);
  for (const call of calls) {
    assert.equal(call.url, 'https://api.sarvam.ai/text-to-speech');
    assert.equal(call.body.model, 'bulbul:v4-flash');
    assert.equal(call.body.output_audio_codec, 'mp3');
    assert.equal(typeof call.body.speaker, 'string');
    assert.equal(V3_SHORT_SPEAKERS.has(call.body.speaker), false, `v3 speaker leaked for ${call.body.language_code}`);
    assert.match(call.body.speaker, /^[a-z]+_[a-z]{2}_[a-z]+$/);
    if (call.body.language_code === 'od-IN') {
      assert.equal(call.body.speaker, 'niranjan_or_companion');
    }
  }
});

test('speechToText keeps saaras:v4, translate keeps sarvam-translate:v1, chat keeps gemma4', async (t) => {
  const seen = [];
  withMockFetch(t, async (url, init) => {
    if (url.endsWith('/speech-to-text')) {
      seen.push({ url, model: init.body.get('model'), mode: init.body.get('mode') });
      return Response.json({ transcript: 'hello', language_code: 'ml-IN' });
    }
    const body = JSON.parse(init.body);
    seen.push({ url, model: body.model });
    if (url.endsWith('/translate')) return Response.json({ translated_text: 'നമസ്കാരം' });
    if (url.endsWith('/v2/chat/completions')) return Response.json({ choices: [{ message: { content: '{}' } }] });
    throw new Error(`unexpected ${url}`);
  });

  await speechToText(Buffer.from('audio'), 'audio/webm', 'transcribe');
  await translate('hello', 'ml-IN', 'en-IN');
  await chat([{ role: 'user', content: 'hi' }]);

  assert.deepEqual(seen, [
    { url: 'https://api.sarvam.ai/speech-to-text', model: 'saaras:v4', mode: 'transcribe' },
    { url: 'https://api.sarvam.ai/translate', model: 'sarvam-translate:v1' },
    { url: 'https://api.sarvam.ai/v2/chat/completions', model: 'gemma4' },
  ]);
});
