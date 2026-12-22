import { EndpointError } from 'sdk';
import { supabaseContentRequest } from '../lib/supabase-content.js';

const OWNER_ID = 5187563344;

export default async function (input = {}, ctx) {
  const telegramId = Number(ctx?.initData?.user?.id);
  if (!Number.isSafeInteger(telegramId) || telegramId !== OWNER_ID) {
    throw new EndpointError('عرض سجل حسابات الطلاب مخصص للمدير الرئيسي.', { code: 'FORBIDDEN' });
  }
  const page = Math.max(1, Math.min(1000, Math.floor(Number(input?.page) || 1)));
  const pageSize = Math.max(25, Math.min(100, Math.floor(Number(input?.pageSize) || 80)));
  return await supabaseContentRequest('listStudents', { page, pageSize }, {
    telegramId, isOwner: true, permissions: ['*'], scopeCourseIds: ['*'],
  });
}
