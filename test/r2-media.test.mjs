import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkIndex, checkLocal, registered, verifyBucket, photos, sizes, validName } from '../scripts/media-index.mjs';
import { photoObjectKey } from '../src/lib/media-storage.mjs';
import { previewMedia } from '../scripts/preview-media.mjs';

test('R2 manifest works offline with no local image tree and rejects unstaged images', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'navi-media-test-'));
  try {
    await mkdir(join(temp,'media'));
    assert.deepEqual(await checkLocal(temp), []);
    await writeFile(join(temp,'media/unregistered.webp'), 'bad');
    await assert.rejects(checkLocal(temp), /stage:media/);
  } finally { await rm(temp,{recursive:true}); }
  assert.ok(registered('/media/encyclopedia/anchor-alarm-640.webp'));
  assert.ok(!registered('/media/maps/les-minimes.geojson'));
  assert.ok(!validName('../outside.webp'));
  assert.throws(() => checkIndex(photos, {}), /Incomplete/);
});

test('release checks every key and size across R2 pages', async () => {
  const name = Object.keys(photos)[0];
  const index = {[name]: photos[name]};
  const lengths = {[name]: sizes[name]};
  const object = {key: photoObjectKey(name, photos[name]), size: sizes[name]};
  const bucket = {list: async ({cursor}) => cursor ? {objects:[object]} : {objects:[],truncated:true,cursor:'next'}};
  await verifyBucket(bucket,index,lengths);
  object.size++;
  await assert.rejects(verifyBucket(bucket,index,lengths), /incorrect R2/);
});

test('preview redirects registered images only and strips query strings', () => {
  const run = url => {
    let result = 'local';
    const returned = previewMedia({url,method:'GET'}, {writeHead(status, headers){result=[status,headers.Location];}, end(){}});
    assert.equal(returned, url);
    return result;
  };
  const path = '/media/encyclopedia/anchor-alarm-640.webp';
  if (!existsSync('public' + path)) assert.deepEqual(run(path + '?test=1'),[302,'https://navi.training' + path]);
  assert.equal(run('/media/maps/les-minimes.geojson'),'local');
  assert.equal(run('/media/absent.webp'),'local');
  assert.equal(run('/media/%ZZ.webp'),'local');
});
