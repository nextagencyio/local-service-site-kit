// Deletes the HubSpot contacts the demo created (ids from data/crm.jsonl). usage: node scripts/hubspot-cleanup.mjs
import { readFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
const token = (process.env.HUBSPOT_TOKEN || readFileSync(process.env.HUBSPOT_TOKEN_FILE || `${homedir()}/.hubspot/demo-token`, 'utf8')).trim()
const ids = existsSync('data/crm.jsonl') ? [...new Set(readFileSync('data/crm.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((r) => r.contactId && r.mode === 'created').map((r) => r.contactId))] : []
for (const id of ids) {
  const r = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
  console.log('delete', id, r.status)
}
if (!ids.length) console.log('nothing to delete')
