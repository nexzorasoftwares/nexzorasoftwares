import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getSupabaseServerClient } from '@/lib/supabase';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { getLocalDataDir } from '@/lib/local-json-store';

export type LeadStatus = 'New' | 'In Review' | 'Contacted' | 'Converted';

export interface LeadRecord {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  status: LeadStatus;
  source: string;
  notes?: string;
  createdAt: string;
}

const LEADS_FILE = path.join(getLocalDataDir(), 'leads.json');

const SEED_LEADS: LeadRecord[] = [
  {
    id: 'lead-1001',
    referenceId: 'MD-2026-8412',
    name: 'Aarav Mehta',
    email: 'aarav@urbanthreads.in',
    phone: '+91 98204 11234',
    status: 'New',
    source: 'Contact Form',
    notes: 'Interested in custom e-commerce storefront + iOS mobile app.',
    createdAt: '2026-12-23T08:45:00.000Z',
  },
  {
    id: 'lead-1002',
    referenceId: 'MD-2026-7905',
    name: 'Elena Conti',
    email: 'elena@vanguardfin.eu',
    phone: '+39 02 9475 2100',
    status: 'In Review',
    source: 'Contact Form',
    notes: 'Needs architecture review for multi-region SaaS dashboard.',
    createdAt: '2026-12-22T15:20:00.000Z',
  },
  {
    id: 'lead-1003',
    referenceId: 'MD-2026-6631',
    name: 'Rohan Kapoor',
    email: 'rohan@farmlyfarms.com',
    phone: '+91 99102 78450',
    status: 'Contacted',
    source: 'WhatsApp Desk',
    notes: 'Scheduled discovery call for subscription delivery portal.',
    createdAt: '2026-12-21T11:10:00.000Z',
  },
  {
    id: 'lead-1004',
    referenceId: 'MD-2026-5120',
    name: 'Sophia Al-Mansoor',
    email: 'sophia@sidraperfumes.ae',
    phone: '+971 50 482 9103',
    status: 'Converted',
    source: 'Contact Form',
    notes: 'Signed MVP build & mobile storefront kickoff.',
    createdAt: '2026-12-19T09:30:00.000Z',
  },
];

function mapLeadRow(row: {
  id: string;
  reference_id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  source: string;
  notes?: string | null;
  created_at: string;
}): LeadRecord {
  return {
    id: row.id,
    referenceId: row.reference_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    status: (row.status as LeadStatus) || 'New',
    source: row.source || 'Contact Form',
    notes: row.notes ?? '',
    createdAt: row.created_at,
  };
}

async function readLocalLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await fs.readFile(LEADS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    await fs.mkdir(getLocalDataDir(), { recursive: true });
    await fs.writeFile(LEADS_FILE, JSON.stringify(SEED_LEADS, null, 2), 'utf8');
    return SEED_LEADS;
  }
  return SEED_LEADS;
}

async function writeLocalLeads(leads: LeadRecord[]): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
}

export async function GET(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      return NextResponse.json({
        leads: data.map(mapLeadRow),
        storage: 'supabase',
      });
    }
  }

  const leads = await readLocalLeads();
  return NextResponse.json({ leads, storage: 'local-fallback' });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const phone = String(body?.phone ?? '').trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required.' },
        { status: 400 }
      );
    }

    const referenceId =
      String(body?.referenceId ?? '').trim() ||
      `MD-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const newLead: LeadRecord = {
      id: `lead-${Date.now()}`,
      referenceId,
      name,
      email,
      phone,
      status: 'New',
      source: String(body?.source ?? 'Contact Form'),
      notes: String(body?.notes ?? '').trim(),
      createdAt: new Date().toISOString(),
    };

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error: insertError } = await supabase.from('leads').insert({
        id: newLead.id,
        reference_id: newLead.referenceId,
        name: newLead.name,
        email: newLead.email,
        phone: newLead.phone,
        status: newLead.status,
        source: newLead.source,
        notes: newLead.notes ?? '',
        created_at: newLead.createdAt,
      });

      if (!insertError) {
        return NextResponse.json(
          {
            lead: newLead,
            storage: 'supabase',
          },
          { status: 201 }
        );
      }
    }

    const leads = await readLocalLeads();
    const updated = [newLead, ...leads];
    await writeLocalLeads(updated);
    return NextResponse.json(
      { lead: newLead, storage: 'local-fallback' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body?.id ?? '');
    if (!id) {
      return NextResponse.json({ error: 'Lead id is required.' }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const patch: Record<string, string> = {};
      if (body?.status) patch.status = String(body.status);
      if (typeof body?.notes === 'string') patch.notes = body.notes;

      const { error } = await supabase.from('leads').update(patch).eq('id', id);
      if (!error) {
        const { data } = await supabase
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false });
        return NextResponse.json({
          leads: Array.isArray(data) ? data.map(mapLeadRow) : [],
          storage: 'supabase',
        });
      }
    }

    const leads = await readLocalLeads();
    const updated = leads.map((lead) => {
      if (lead.id !== id) return lead;
      return {
        ...lead,
        status: (body?.status as LeadStatus) ?? lead.status,
        notes: typeof body?.notes === 'string' ? body.notes : lead.notes,
      };
    });

    await writeLocalLeads(updated);
    return NextResponse.json({ leads: updated, storage: 'local-fallback' });
  } catch {
    return NextResponse.json({ error: 'Failed to update lead.' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Lead id is required.' }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from('leads').delete().eq('id', id);
    if (!error) {
      const { data } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      return NextResponse.json({
        leads: Array.isArray(data) ? data.map(mapLeadRow) : [],
        storage: 'supabase',
      });
    }
  }

  const leads = await readLocalLeads();
  const updated = leads.filter((lead) => lead.id !== id);
  await writeLocalLeads(updated);
  return NextResponse.json({ leads: updated, storage: 'local-fallback' });
}
