import { getSupabaseClient } from '@/lib/supabase';
import { projects as FALLBACK_PROJECTS, ProjectItem } from '@/data/projects';
import { BLOG_POSTS as FALLBACK_BLOGS, BlogPost } from '@/data/blogs';
import { SERVICES_DATA as FALLBACK_SERVICES, ServiceDetailData } from '@/data/services';

export interface TeamMemberRecord {
  id: string;
  name: string;
  roleEn: string;
  roleIt: string;
  groupName: 'Co-Founder' | 'Team';
  image: string;
  sortOrder: number;
}

export const FALLBACK_TEAM: TeamMemberRecord[] = [
  {
    id: 'cofounder-md-irshad',
    name: 'MD IRSHAD',
    roleEn: 'Co-Founder',
    roleIt: 'Co-Fondatore',
    groupName: 'Co-Founder',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/cofounder-md-irshad.jpg',
    sortOrder: 1,
  },
  {
    id: 'cofounder-mochan-kaushik',
    name: 'Mochan Kaushik',
    roleEn: 'Senior Full Stack Developer',
    roleIt: 'Senior Full Stack Developer',
    groupName: 'Team',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/cofounder-mochan-kaushik.jpg',
    sortOrder: 9,
  },
  {
    id: 'team-mayank-verma',
    name: 'Mayank Verma',
    roleEn: 'Senior Full Stack Developer',
    roleIt: 'Senior Full Stack Developer',
    groupName: 'Team',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-mayank-verma.jpg',
    sortOrder: 3,
  },
  {
    id: 'team-nitin-rajput',
    name: 'Nitin Rajput',
    roleEn: 'Senior Fullstack Developer',
    roleIt: 'Senior Fullstack Developer',
    groupName: 'Team',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-nitin-rajput.jpg',
    sortOrder: 4,
  },
  {
    id: 'team-krishna',
    name: 'Krishna',
    roleEn: 'Senior AI Developer',
    roleIt: 'Senior AI Developer',
    groupName: 'Team',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-krishna.jpg',
    sortOrder: 5,
  },
  {
    id: 'team-om-prakash',
    name: 'Om Prakash',
    roleEn: 'Senior AI Developer',
    roleIt: 'Senior AI Developer',
    groupName: 'Team',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-om-prakash.jpg',
    sortOrder: 6,
  },
  {
    id: 'team-raghav',
    name: 'Raghav',
    roleEn: 'Senior Full Stack Developer',
    roleIt: 'Senior Full Stack Developer',
    groupName: 'Team',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-raghav.jpg',
    sortOrder: 7,
  },
  {
    id: 'team-karan-manaily',
    name: 'Karan Manaily',
    roleEn: 'Senior App Developer',
    roleIt: 'Senior App Developer',
    groupName: 'Team',
    image:
      'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-karan-manaily.jpg',
    sortOrder: 8,
  },
];

export async function fetchProjectsFromSupabase(): Promise<ProjectItem[]> {
  try {
    if (typeof window !== 'undefined') {
      try {
        const res = await fetch('/api/projects', { cache: 'no-store' });
        if (res.ok) {
          const payload = await res.json();
          if (Array.isArray(payload?.projects) && payload.projects.length > 0) {
            return payload.projects;
          }
        }
      } catch {
        // Fall through to direct Supabase query
      }
    }

    const supabase = getSupabaseClient();
    if (!supabase) return FALLBACK_PROJECTS;
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_PROJECTS;
    return data.map((row) => ({
      slug: row.slug,
      code: row.code,
      name: row.name,
      taglineEn: row.tagline_en,
      taglineIt: row.tagline_it,
      sector: row.sector,
      location: row.location,
      year: row.year,
      image: row.image,
      projectUrl: row.project_url ? String(row.project_url) : undefined,
      featuredHome: Boolean(row.featured_home),
      summaryEn: row.summary_en,
      summaryIt: row.summary_it,
      scopeEn: row.scope_en,
      scopeIt: row.scope_it,
      materials: Array.isArray(row.materials) ? row.materials : [],
      artisanRegions: Array.isArray(row.artisan_regions) ? row.artisan_regions : [],
    }));
  } catch {
    return FALLBACK_PROJECTS;
  }
}

export async function fetchBlogsFromSupabase(): Promise<BlogPost[]> {
  try {
    if (typeof window !== 'undefined') {
      try {
        const res = await fetch('/api/blogs', { cache: 'no-store' });
        if (res.ok) {
          const payload = await res.json();
          if (Array.isArray(payload?.blogs) && payload.blogs.length > 0) {
            return payload.blogs;
          }
        }
      } catch {
        // Fall through to direct Supabase query
      }
    }

    const supabase = getSupabaseClient();
    if (!supabase) return FALLBACK_BLOGS;
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_BLOGS;
    return data.map((row) => ({
      id: row.id,
      category: row.category,
      categoryIt: row.category_it,
      dateEn: row.date_en,
      dateIt: row.date_it,
      readTime: row.read_time,
      author: row.author,
      role: row.role,
      image: row.image,
      featured: Boolean(row.featured),
      titleEn: row.title_en,
      titleIt: row.title_it,
      excerptEn: row.excerpt_en,
      excerptIt: row.excerpt_it,
      bodyEn: Array.isArray(row.body_en) ? row.body_en : [],
      bodyIt: Array.isArray(row.body_it) ? row.body_it : [],
      pointsEn: Array.isArray(row.points_en) ? row.points_en : [],
      pointsIt: Array.isArray(row.points_it) ? row.points_it : [],
      listsEn: Array.isArray(row.lists_en) ? row.lists_en : [],
      listsIt: Array.isArray(row.lists_it) ? row.lists_it : [],
      conclusionEn: Array.isArray(row.conclusion_en) ? row.conclusion_en : [],
      conclusionIt: Array.isArray(row.conclusion_it) ? row.conclusion_it : [],
      tags: Array.isArray(row.tags) ? row.tags : [],
    }));
  } catch {
    return FALLBACK_BLOGS;
  }
}

export async function fetchServicesFromSupabase(): Promise<ServiceDetailData[]> {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return FALLBACK_SERVICES;
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_SERVICES;
    return data.map((row) => ({
      slug: row.slug,
      code: row.code,
      eyebrowEn: row.eyebrow_en,
      eyebrowIt: row.eyebrow_it,
      titleEn: row.title_en,
      titleIt: row.title_it,
      taglineEn: row.tagline_en,
      taglineIt: row.tagline_it,
      descriptionEn: row.description_en,
      descriptionIt: row.description_it,
      heroImage: row.hero_image,
      heroFullBleed: Boolean(row.hero_full_bleed),
      stats: Array.isArray(row.stats) ? row.stats : [],
      deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
      techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
      workflow: Array.isArray(row.workflow) ? row.workflow : [],
      showcaseImages: Array.isArray(row.showcase_images) ? row.showcase_images : [],
    }));
  } catch {
    return FALLBACK_SERVICES;
  }
}

export async function fetchTeamFromSupabase(): Promise<TeamMemberRecord[]> {
  try {
    if (typeof window !== 'undefined') {
      try {
        const res = await fetch('/api/team', { cache: 'no-store' });
        if (res.ok) {
          const payload = await res.json();
          if (Array.isArray(payload?.team) && payload.team.length > 0) {
            return payload.team;
          }
        }
      } catch {
        // Fall through to direct Supabase query
      }
    }

    const supabase = getSupabaseClient();
    if (!supabase) return FALLBACK_TEAM;
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_TEAM;
    return data.map((row) => ({
      id: row.id,
      name: row.name,
      roleEn: row.role_en,
      roleIt: row.role_it,
      groupName: row.group_name,
      image: row.image,
      sortOrder: row.sort_order ?? 0,
    }));
  } catch {
    return FALLBACK_TEAM;
  }
}
