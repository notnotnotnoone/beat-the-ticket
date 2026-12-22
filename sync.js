import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export const enabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let client;
async function db() {
  if (client) return client;
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  const c = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const { data } = await c.auth.getSession();
  if (!data.session) {
    const { error } = await c.auth.signInAnonymously();
    if (error) throw error;
  }
  return (client = c);
}

async function call(fn, args) {
  const { data, error } = await (await db()).rpc(fn, args);
  if (error) throw error;
  return data;
}

export const createGroup = (name) => call('create_group', { p_name: name });
export const joinGroup = (code, name) => call('join_group', { p_code: code, p_name: name });
export const leaveGroup = () => call('leave_group');
export const board = () => call('board');
export const push = (s) => call('sync_stats', { p_days: s.count, p_runs: s.runs, p_cost: s.cost });
