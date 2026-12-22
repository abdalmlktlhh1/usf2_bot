import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const admin = fs.readFileSync(new URL('../app/admin.html', import.meta.url), 'utf8');
const botMenu = fs.readFileSync(new URL('../tgcloud/lib/bot-menu.js', import.meta.url), 'utf8');
const directory = fs.readFileSync(new URL('../tgcloud/endpoints/studentDirectory.js', import.meta.url), 'utf8');
const contentAdmin = fs.readFileSync(new URL('../supabase/functions/content-admin/index.ts', import.meta.url), 'utf8');

test('student directory filters by exam history, not account approval state', () => {
  assert.doesNotMatch(admin, /studentStatusFilter/);
  assert.match(admin, /id="studentExamFilter"/);
  assert.match(admin, /تصفية حسب سجل الاختبارات/);
  assert.match(admin, /\['all','كل حالات الاختبار/);
  assert.match(admin, /\['has_attempts','لديهم محاولات/);
  assert.match(admin, /\['completed','أنهوا اختبارًا/);
  assert.match(admin, /\['in_progress','لديهم اختبار جارٍ/);
  assert.match(admin, /\['none','لم يختبروا/);
});

test('exam-history filter is wired and student directory loads every page', () => {
  assert.match(admin, /target\?\.id === 'studentExamFilter'/);
  assert.match(admin, /while \(hasMore && page <= 100\)/);
  assert.match(admin, /unique\.size !== total/);
  assert.match(admin, /state\.studentsLoading/);
  assert.match(contentAdmin, /return \{students,page,pageSize,total,hasMore:students\.length===pageSize\}/);
});

test('admin bot button uses a fresh URL and directory endpoint is owner-only', () => {
  assert.match(botMenu, /admin\?v=20261222-student-exam-filter-v2/);
  assert.match(directory, /telegramId !== OWNER_ID/);
});
