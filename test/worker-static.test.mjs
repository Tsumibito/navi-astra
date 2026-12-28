import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('site worker only intercepts API, media and packaged resources',()=>{
  const config=JSON.parse(readFileSync('wrangler.site.jsonc','utf8'));
  assert.deepEqual(config.assets.run_worker_first,['/api/*','/media/*','!/media/maps/*','/ru/yachts/*','/ua/yachts/*','/en/yachts/*','/fr/yachts/*','/de/yachts/*','/_fleet/*','/pagefind/fragment/*','/pagefind/fragment-shards/*','/pagefind/blog/fragment/*','/pagefind/encyclopedia/fragment/*','/pagefind/topics/fragment/*','/pagefind/pages/fragment/*']);
  assert.equal(config.assets.not_found_handling,'404-page');
  assert.equal(config.assets.binding,'ASSETS');
  assert.equal(config.r2_buckets[0].binding,'GEOGRAPHY_MEDIA');
  const release=JSON.parse(readFileSync('package.json','utf8')).scripts['release:production'];
  assert.doesNotMatch(release,/pack-pagefind|NAVI_CATALOGUE_R2/);
});

test('Studio publishing fails closed outside production and on wrong checkout', async () => {
  const {spawnSync}=await import('node:child_process');
  for(const branch of ['preview','main']) {
    const attempt=spawnSync('bash',['scripts/studio-worker-ci.sh'],{env:{PATH:process.env.PATH,CF_PAGES:'1',CF_PAGES_BRANCH:branch,CF_PAGES_COMMIT_SHA:'bad-commit'},encoding:'utf8'});
    assert.equal(attempt.status,1);
    assert.equal(attempt.stdout,'');
    assert.equal(attempt.stderr,'');
  }
});
