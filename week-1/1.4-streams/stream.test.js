'use strict';

const { test } = require('node:test');

test.todo('LineSplitter joins a row split across two chunks');
test.todo('LineSplitter emits the last line when there is no trailing newline');
test.todo('totals for fixtures/sample.csv match the hand-checked values');
test.todo('a corrupt row rejects the pipeline');
