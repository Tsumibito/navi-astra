import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('site worker leaves HTML and search assets on the static delivery path',()=>{
  const config=JSON.parse(readFileSync('wrangler.site.jsonc','utf8'));
  assert.deepEqual(config.assets.run_worker_first,['/api/*']);
  assert.equal(config.assets.not_found_handling,'404-page');
  assert.equal(config.assets.binding,'ASSETS');
  assert.equal(config.r2_buckets[0].binding,'GEOGRAPHY_MEDIA');
  const release=JSON.parse(readFileSync('package.json','utf8')).scripts['release:production'];
  assert.doesNotMatch(release,/pack-pagefind|NAVI_CATALOGUE_R2/);
});
