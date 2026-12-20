import test from 'node:test';
import assert from 'node:assert/strict';
import {portTime} from '../src/lib/port-time.mjs';

test('port clock follows European daylight rules and rolls over at port midnight',()=>{
  const jan=new Date('2026-01-31T23:15:00Z');
  const jul=new Date('2026-07-31T23:15:00Z');
  assert.deepEqual(portTime(jan,'Europe/Madrid','en-GB'),{
    digital:'00:15',offset:'UTC+01:00',date:'Sun 1 February',hour:7.5,minute:90
  });
  assert.equal(portTime(jul,'Europe/Madrid','ru').digital,'01:15');
  assert.equal(portTime(jul,'Europe/Istanbul','ru').digital,'02:15');
  assert.equal(portTime(jan,'Europe/Istanbul','ru').digital,'02:15');
  assert.equal(portTime(jan,'Asia/Kathmandu','uk').offset,'UTC+05:45');
});
