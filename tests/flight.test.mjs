import test from 'node:test';
import assert from 'node:assert/strict';
import { courses, newFlight, parcelTargets } from '../game/courses.js';
import { flightAxes } from '../game/input.js';
import { updateFlight, dropParcel } from '../game/flight.js';

const audio = { chime() {} };
const input = (...keys) => ({ keys: new Set(keys), mouse: false, mx: 0, my: 0 });
const flying = (course = 0) => Object.assign(newFlight(course), { mode: 'flying' });
const tick = (s, controls = input(), dt = .016) => updateFlight(s, controls, dt, audio);

test('three distinct courses have five ordered rings and a landing strip', () => {
  assert.equal(courses.length, 3);
  for (const c of courses) {
    assert.equal(c.rings.length, 5);
    assert.ok(c.rings.every((r, i) => r[2] < (c.rings[i + 1]?.[2] ?? c.runway)));
    assert.equal(parcelTargets(c).length, 3);
  }
});

test('both throttle key pairs and all flight axes respond', () => {
  for (const side of ['Left', 'Right']) {
    assert.equal(flightAxes(input(`Shift${side}`)).power, 1);
    assert.equal(flightAxes(input(`Control${side}`)).power, -1);
  }
  const s = flying();
  for (let i = 0; i < 30; i++) tick(s, input('KeyD', 'KeyS', 'KeyE', 'ShiftRight'));
  assert.ok(s.bank > 0 && s.pitch > 0 && s.heading > 0 && s.throttle > .65);
  assert.ok(s.z > 110 && s.time > 0 && s.fuel < 100);
});

test('only the next ring counts, once, in every course', () => {
  for (let course = 0; course < courses.length; course++) {
    const s = flying(course);
    const visit = ring => { [s.x, s.y, s.z] = ring; tick(s); };
    visit(courses[course].rings[1]);
    assert.equal(s.ring, 0);
    for (const ring of courses[course].rings) visit(ring);
    assert.equal(s.ring, 5);
    assert.equal(s.score, 2500);
    tick(s);
    assert.equal(s.score, 2500);
  }
});

test('parcel physics award a meadow delivery without double counting', () => {
  const s = flying();
  const target = parcelTargets(courses[0])[0];
  Object.assign(s, { x: target.x, y: 5, z: target.z, speed: 0 });
  dropParcel(s, audio);
  assert.equal(s.parcels, 5);
  // Follow the parcel high above the ground so the aircraft does not crash.
  s.y = 150;
  for (let i = 0; i < 25; i++) tick(s);
  assert.equal(s.delivered, 1);
  assert.equal(s.score, 800);
  assert.equal(s.drops[0].landed, true);
  dropParcel(s, audio);
  assert.equal(s.parcels, 4);
});

test('landing requires a completed route and a slow, level strip approach', () => {
  for (const [ring, speed, bank, expected] of [[5, 35, 0, 'won'], [4, 35, 0, 'crashed'], [5, 50, 0, 'crashed'], [5, 35, .5, 'crashed']]) {
    const s = Object.assign(flying(), { x: 0, y: 7.9, z: courses[0].runway, ring, speed, bank, throttle: 0 });
    tick(s);
    assert.equal(s.mode, expected);
  }
});

test('pause freezes physics; exhausted fuel cuts power; timeout ends flight', () => {
  const s = flying();
  s.mode = 'paused';
  const before = structuredClone(s);
  tick(s, input('KeyD'));
  assert.deepEqual(s, before);
  s.mode = 'flying';
  s.fuel = 0;
  tick(s);
  assert.equal(s.throttle, 0);
  s.time = courses[0].limit;
  tick(s);
  assert.equal(s.mode, 'crashed');
});
