export const postTypes = ['articles', 'patient-testimonials', 'news-and-updates'] as const;
export type PostType = (typeof postTypes)[number];
