import { readAllBlogs } from '@/lib/blogs-store';
import { deleteImageKitAssetIfUnused } from '@/lib/imagekit';
import { readAllProjects } from '@/lib/projects-store';
import { readAllTeamMembers } from '@/lib/team-store';

export async function cleanupUnusedCmsImage(candidateUrl?: string | null) {
  if (!candidateUrl || !candidateUrl.trim()) return;

  const [projects, blogs, team] = await Promise.all([
    readAllProjects(),
    readAllBlogs(),
    readAllTeamMembers(),
  ]);

  const activeUrls = [
    ...projects.map((p) => p.image),
    ...blogs.map((b) => b.image),
    ...team.map((m) => m.image),
  ];

  await deleteImageKitAssetIfUnused(candidateUrl, activeUrls);
}
