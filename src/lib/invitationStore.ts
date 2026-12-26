import { promises as fs } from "fs";
import path from "path";
import type { GuestWish, InvitationConfig } from "@/types/invitation";
import { invitationConfig as defaultSeedConfig } from "@/data/invitation";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export type InvitationStatus = "draft" | "published" | "archived";

export interface StoredInvitation {
  id: string;
  slug: string;
  status: InvitationStatus;
  tier: "madya" | "utama" | "kraton";
  config: InvitationConfig;
  createdAt: string;
  updatedAt: string;
}

export interface StoredRsvp extends GuestWish {
  slug: string;
  isVisible: boolean;
}

interface InvitationRow {
  id: string;
  slug: string;
  status: InvitationStatus;
  tier: "madya" | "utama" | "kraton";
  config: InvitationConfig;
  created_at: string;
  updated_at: string;
}

interface RsvpRow {
  id: string;
  slug: string;
  guest_name: string;
  attendance: GuestWish["attendance"];
  pax: number;
  session_choice: string | null;
  message: string;
  is_visible: boolean;
  created_at: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const INVITATIONS_FILE = path.join(DATA_DIR, "invitations.json");
const RSVPS_FILE = path.join(DATA_DIR, "rsvps.json");

function mapInvitationRow(row: InvitationRow): StoredInvitation {
  return {
    id: row.id,
    slug: row.slug,
    status: row.status,
    tier: row.tier,
    config: row.config,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapRsvpRow(row: RsvpRow): StoredRsvp {
  return {
    id: row.id,
    slug: row.slug,
    guestName: row.guest_name,
    attendance: row.attendance,
    pax: row.pax,
    sessionChoice: row.session_choice ?? undefined,
    message: row.message,
    isVisible: row.is_visible,
    createdAt: row.created_at,
  };
}

function slugify(raw: string): string {
  return (
    raw
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || `undangan-${Date.now().toString(36)}`
  );
}

async function ensureSupabaseSeeded(): Promise<StoredInvitation[]> {
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("invitations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  if (data && data.length > 0) {
    return (data as InvitationRow[]).map(mapInvitationRow);
  }

  const now = new Date().toISOString();
  const seedRow: InvitationRow = {
    id: "inv-sekar-bagas",
    slug: defaultSeedConfig.slug,
    status: "published",
    tier: "kraton",
    config: defaultSeedConfig,
    created_at: now,
    updated_at: now,
  };

  const { data: inserted, error: insertError } = await sb
    .from("invitations")
    .upsert(seedRow, { onConflict: "id" })
    .select("*");

  if (insertError) throw new Error(insertError.message);
  return ((inserted as InvitationRow[]) ?? [seedRow]).map(mapInvitationRow);
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readInvitationsFile(): Promise<StoredInvitation[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(INVITATIONS_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoredInvitation[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Seed default local file on first run
  }

  const now = new Date().toISOString();
  const seeded: StoredInvitation[] = [
    {
      id: "inv-sekar-bagas",
      slug: defaultSeedConfig.slug,
      status: "published",
      tier: "kraton",
      config: defaultSeedConfig,
      createdAt: now,
      updatedAt: now,
    },
  ];
  await fs.writeFile(INVITATIONS_FILE, JSON.stringify(seeded, null, 2), "utf8");
  return seeded;
}

async function writeInvitationsFile(items: StoredInvitation[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(INVITATIONS_FILE, JSON.stringify(items, null, 2), "utf8");
}

async function readRsvpsFile(): Promise<StoredRsvp[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(RSVPS_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoredRsvp[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeRsvpsFile(items: StoredRsvp[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(RSVPS_FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function listInvitations(): Promise<
  (StoredInvitation & { rsvpCount: number; hadirCount: number })[]
> {
  if (isSupabaseConfigured()) {
    const invitations = await ensureSupabaseSeeded();
    const sb = getSupabaseAdmin();
    const { data: rsvpRows } = await sb
      .from("rsvps_wishes")
      .select("slug, attendance");

    const rows = (rsvpRows ?? []) as { slug: string; attendance: string }[];
    return invitations.map((inv) => {
      const matching = rows.filter((r) => r.slug === inv.slug);
      const hadir = matching.filter((r) => r.attendance === "hadir").length;
      return { ...inv, rsvpCount: matching.length, hadirCount: hadir };
    });
  }

  const [invitations, rsvps] = await Promise.all([
    readInvitationsFile(),
    readRsvpsFile(),
  ]);

  return invitations.map((inv) => {
    const matching = rsvps.filter((r) => r.slug === inv.slug);
    const hadir = matching.filter((r) => r.attendance === "hadir").length;
    return { ...inv, rsvpCount: matching.length, hadirCount: hadir };
  });
}

export async function getInvitationById(
  id: string
): Promise<StoredInvitation | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("invitations")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return null;
    return mapInvitationRow(data as InvitationRow);
  }

  const items = await readInvitationsFile();
  return items.find((item) => item.id === id) ?? null;
}

export async function getInvitationBySlug(
  slug: string
): Promise<StoredInvitation | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("invitations")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) return null;
    return mapInvitationRow(data as InvitationRow);
  }

  const items = await readInvitationsFile();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getPrimaryInvitation(): Promise<StoredInvitation> {
  if (isSupabaseConfigured()) {
    const items = await ensureSupabaseSeeded();
    return items.find((i) => i.status === "published") ?? items[0];
  }

  const items = await readInvitationsFile();
  return items.find((i) => i.status === "published") ?? items[0];
}

export async function createInvitation(input: {
  brideNickname?: string;
  groomNickname?: string;
  slug?: string;
  cloneFromId?: string;
  tier?: "madya" | "utama" | "kraton";
}): Promise<StoredInvitation> {
  const existingItems = isSupabaseConfigured()
    ? await ensureSupabaseSeeded()
    : await readInvitationsFile();

  const baseSource = input.cloneFromId
    ? existingItems.find((i) => i.id === input.cloneFromId)?.config ??
      defaultSeedConfig
    : defaultSeedConfig;

  const clonedConfig: InvitationConfig = JSON.parse(JSON.stringify(baseSource));

  if (input.brideNickname?.trim()) {
    clonedConfig.couple.bride.nickname = input.brideNickname.trim();
    clonedConfig.couple.bride.fullName = input.brideNickname.trim();
  }
  if (input.groomNickname?.trim()) {
    clonedConfig.couple.groom.nickname = input.groomNickname.trim();
    clonedConfig.couple.groom.fullName = input.groomNickname.trim();
  }

  const desiredSlug = slugify(
    input.slug ||
      `${clonedConfig.couple.bride.nickname}-${clonedConfig.couple.groom.nickname}`
  );

  let finalSlug = desiredSlug;
  let counter = 2;
  while (existingItems.some((i) => i.slug === finalSlug)) {
    finalSlug = `${desiredSlug}-${counter}`;
    counter += 1;
  }

  clonedConfig.slug = finalSlug;
  clonedConfig.isDemo = false;
  clonedConfig.seo.title = `Pawiwahan ${clonedConfig.couple.bride.nickname} & ${clonedConfig.couple.groom.nickname} | Undangan Adat Jawa`;

  const now = new Date().toISOString();
  const created: StoredInvitation = {
    id: `inv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    slug: finalSlug,
    status: "draft",
    tier: input.tier ?? "kraton",
    config: clonedConfig,
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("invitations")
      .insert({
        id: created.id,
        slug: created.slug,
        status: created.status,
        tier: created.tier,
        config: created.config,
        created_at: created.createdAt,
        updated_at: created.updatedAt,
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapInvitationRow(data as InvitationRow);
  }

  await writeInvitationsFile([created, ...existingItems]);
  return created;
}

export async function updateInvitation(
  id: string,
  patch: {
    slug?: string;
    status?: InvitationStatus;
    tier?: "madya" | "utama" | "kraton";
    config?: InvitationConfig;
  }
): Promise<StoredInvitation | null> {
  if (isSupabaseConfigured()) {
    const existing = await getInvitationById(id);
    if (!existing) return null;

    let nextSlug = existing.slug;
    if (patch.slug && patch.slug.trim()) {
      const cleaned = slugify(patch.slug);
      const sb = getSupabaseAdmin();
      const { data: clash } = await sb
        .from("invitations")
        .select("id")
        .eq("slug", cleaned)
        .neq("id", id)
        .maybeSingle();
      if (clash) {
        throw new Error(`Slug "${cleaned}" sudah digunakan oleh undangan lain.`);
      }
      nextSlug = cleaned;
    }

    const nextConfig: InvitationConfig = patch.config
      ? { ...patch.config, slug: nextSlug }
      : { ...existing.config, slug: nextSlug };

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("invitations")
      .update({
        slug: nextSlug,
        status: patch.status ?? existing.status,
        tier: patch.tier ?? existing.tier,
        config: nextConfig,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return mapInvitationRow(data as InvitationRow);
  }

  const items = await readInvitationsFile();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;

  const existing = items[idx];
  let nextSlug = existing.slug;

  if (patch.slug && patch.slug.trim()) {
    const cleaned = slugify(patch.slug);
    const conflict = items.some((i) => i.id !== id && i.slug === cleaned);
    if (conflict) {
      throw new Error(`Slug "${cleaned}" sudah digunakan oleh undangan lain.`);
    }
    nextSlug = cleaned;
  }

  const nextConfig: InvitationConfig = patch.config
    ? { ...patch.config, slug: nextSlug }
    : { ...existing.config, slug: nextSlug };

  const updated: StoredInvitation = {
    ...existing,
    slug: nextSlug,
    status: patch.status ?? existing.status,
    tier: patch.tier ?? existing.tier,
    config: nextConfig,
    updatedAt: new Date().toISOString(),
  };

  items[idx] = updated;
  await writeInvitationsFile(items);

  if (nextSlug !== existing.slug) {
    const rsvps = await readRsvpsFile();
    const migrated = rsvps.map((r) =>
      r.slug === existing.slug ? { ...r, slug: nextSlug } : r
    );
    await writeRsvpsFile(migrated);
  }

  return updated;
}

export async function deleteInvitation(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const all = await ensureSupabaseSeeded();
    if (all.length <= 1) {
      throw new Error("Minimal harus ada 1 proyek undangan yang tersimpan.");
    }
    const sb = getSupabaseAdmin();
    const { error } = await sb.from("invitations").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }

  const items = await readInvitationsFile();
  if (items.length <= 1) {
    throw new Error("Minimal harus ada 1 proyek undangan yang tersimpan.");
  }
  const next = items.filter((i) => i.id !== id);
  if (next.length === items.length) return false;
  await writeInvitationsFile(next);
  return true;
}

export async function listRsvpsBySlug(
  slug: string,
  includeHidden = false
): Promise<StoredRsvp[]> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdmin();
    let query = sb
      .from("rsvps_wishes")
      .select("*")
      .eq("slug", slug)
      .order("id", { ascending: false });
    if (!includeHidden) {
      query = query.eq("is_visible", true);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return ((data ?? []) as RsvpRow[]).map(mapRsvpRow);
  }

  const all = await readRsvpsFile();
  return all.filter(
    (item) => item.slug === slug && (includeHidden || item.isVisible)
  );
}

export async function createRsvp(input: {
  slug: string;
  guestName: string;
  attendance: GuestWish["attendance"];
  pax: number;
  sessionChoice?: string;
  message: string;
}): Promise<StoredRsvp> {
  const entry: StoredRsvp = {
    id: `rsvp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    slug: input.slug,
    guestName: input.guestName.trim().slice(0, 80),
    attendance: input.attendance,
    pax:
      input.attendance === "tidak_hadir"
        ? 0
        : Math.max(1, Math.min(10, input.pax)),
    sessionChoice:
      input.attendance === "tidak_hadir" ? undefined : input.sessionChoice,
    message: input.message.trim().slice(0, 500),
    isVisible: true,
    createdAt: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("rsvps_wishes")
      .insert({
        id: entry.id,
        slug: entry.slug,
        guest_name: entry.guestName,
        attendance: entry.attendance,
        pax: entry.pax,
        session_choice: entry.sessionChoice ?? null,
        message: entry.message,
        is_visible: entry.isVisible,
        created_at: entry.createdAt,
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapRsvpRow(data as RsvpRow);
  }

  const all = await readRsvpsFile();
  await writeRsvpsFile([entry, ...all]);
  return entry;
}

export async function toggleRsvpVisibility(
  id: string,
  isVisible: boolean
): Promise<StoredRsvp | null> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("rsvps_wishes")
      .update({ is_visible: isVisible })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error || !data) return null;
    return mapRsvpRow(data as RsvpRow);
  }

  const all = await readRsvpsFile();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], isVisible };
  await writeRsvpsFile(all);
  return all[idx];
}

export async function deleteRsvp(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdmin();
    const { error } = await sb.from("rsvps_wishes").delete().eq("id", id);
    if (error) return false;
    return true;
  }

  const all = await readRsvpsFile();
  const next = all.filter((r) => r.id !== id);
  if (next.length === all.length) return false;
  await writeRsvpsFile(next);
  return true;
}
