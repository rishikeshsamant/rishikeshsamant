/**
 * Asset Path System
 * -----------------
 * Save your images inside the matching folder under `public/assets/`:
 *   - public/assets/common/       (icons & shared graphics)
 *   - public/assets/home/         (profile photo & home images)
 *   - public/assets/about/        (about page photos)
 *   - public/assets/projects/     (project cover images)
 *   - public/assets/code-garage/  (code garage thumbnails)
 *   - public/assets/diary/        (diary post images)
 *   - public/assets/notes/        (note attachments & images)
 *
 * When referencing an image in any data file, you can use:
 *   - Just the filename:  "my-photo.jpg"
 *   - Or a full URL:      "https://example.com/photo.jpg"
 */

const BASE = `${import.meta.env.BASE_URL}assets`;

export function resolveAsset(folder, file) {
  if (!file) return null;
  if (
    file.startsWith('http://') ||
    file.startsWith('https://') ||
    file.startsWith('data:') ||
    file.startsWith('/')
  ) {
    return file;
  }
  return `${BASE}/${folder}/${file}`;
}

export const getCommonAsset = (file) => resolveAsset('common', file);
export const getHomeAsset = (file) => resolveAsset('home', file);
export const getAboutAsset = (file) => resolveAsset('about', file);
export const getProjectAsset = (file) => resolveAsset('projects', file);
export const getGarageAsset = (file) => resolveAsset('code-garage', file);
export const getDiaryAsset = (file) => resolveAsset('diary', file);
export const getNoteAsset = (file) => resolveAsset('notes', file);

export const SHARED_ICONS = {
  github: getCommonAsset('github.png'),
  linkedin: getCommonAsset('linkedin.png'),
  twitter: getCommonAsset('twitter.png'),
  verticalDot: getCommonAsset('vertical-dot.png'),
  penTool: getCommonAsset('pen-tool.png'),
  penIcon: getCommonAsset('pen-icon.png'),
};
