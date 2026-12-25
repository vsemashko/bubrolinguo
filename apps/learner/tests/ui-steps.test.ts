import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stepsFor } from '../src/ui/steps.ts';

/** The history of a browser. It goes back a moment later, and then it tells the app. */
function browser(state: number | null = null) {
  const list = [state];
  let at = 0;
  let later: number[] = [];
  return {
    get state() {
      return list[at];
    },
    get length() {
      return list.length;
    },
    go: (by: number) => void later.push(by),
    pushState(next: number) {
      list.splice(++at, Infinity, next);
    },
    arrive(tell: () => void) {
      for (const by of later) {
        at += by;
        tell();
      }
      later = [];
    },
  };
}

function app(state?: number) {
  const history = browser(state);
  const steps = stepsFor(history as unknown as History);
  const closed: string[] = [];
  const page = (name: string) => ({
    current() {
      closed.push(name);
      steps.pages.pop();
      steps.settle();
    },
  });
  return {
    history,
    steps,
    closed,
    open(name: string) {
      steps.pages.push(page(name));
      steps.settle();
    },
    /** The learner uses the way back of the browser. */
    back() {
      history.go(-1);
      history.arrive(steps.back);
    },
  };
}

test('the way back of the browser closes the page and stays in the app', () => {
  const { history, closed, open, back } = app();
  open('page');
  assert.equal(history.state, 1);
  back();
  assert.deepEqual(closed, ['page']);
  assert.equal(history.state, null);
});

test('a page that closes with its own key takes its step along', () => {
  const { history, steps, closed, open } = app();
  open('page');
  steps.pages.pop();
  steps.settle();
  history.arrive(steps.back);
  assert.equal(history.state, null);
  assert.deepEqual(closed, []);
});

test('only the page on top closes', () => {
  const { history, closed, open, back } = app();
  open('lesson');
  open('card');
  back();
  assert.deepEqual(closed, ['card']);
  assert.equal(history.state, 1);
  back();
  assert.deepEqual(closed, ['card', 'lesson']);
});

test('a page that gives way to the next one leaves its step to it', () => {
  const { history, steps, closed, open, back } = app();
  open('page');
  steps.pages.pop();
  open('lesson');
  history.arrive(steps.back);
  assert.deepEqual(closed, []);
  assert.equal(history.length, 2);
  back();
  assert.deepEqual(closed, ['lesson']);
});

test('a page that opens a little after the last one has gone stays open', () => {
  const { history, steps, closed, open, back } = app();
  open('guide');
  steps.pages.pop();
  steps.settle();
  // The browser is still on its way back when the lesson comes in with its movement.
  open('lesson');
  history.arrive(steps.back);
  assert.deepEqual(closed, []);
  assert.equal(history.state, 1);
  back();
  assert.deepEqual(closed, ['lesson']);
  assert.equal(history.state, null);
});

test('a step that is left from before a reload is used again', () => {
  const { history, open } = app(1);
  open('page');
  assert.equal(history.length, 1);
});

test('two pages that give way to one leave no step too many behind', () => {
  const { history, steps, closed, open, back } = app();
  open('theme');
  open('word');
  // Both go at once, and each of the three asks for order.
  steps.pages.length = 0;
  open('lesson');
  steps.settle();
  steps.settle();
  history.arrive(steps.back);
  assert.deepEqual(closed, []);
  assert.equal(history.state, 1);
  back();
  assert.deepEqual(closed, ['lesson']);
  assert.equal(history.state, null);
});

test('a page that opens while the browser is still going back gets its own step', () => {
  const { history, steps, closed, open, back } = app();
  open('theme');
  open('word');
  steps.pages.length = 0;
  steps.settle();
  open('lesson');
  history.arrive(steps.back);
  assert.deepEqual(closed, []);
  assert.equal(history.state, 1);
  back();
  assert.deepEqual(closed, ['lesson']);
});
