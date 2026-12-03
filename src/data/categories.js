// Domain categories used to browse the Learn page. Each track belongs to exactly one.
export const CATEGORIES = [
  { id: 'frontend', icon: '🖥️', en: 'Frontend', ja: 'フロントエンド', tracks: ['web', 'css', 'js', 'react', 'uiux'] },
  { id: 'backend', icon: '🛠️', en: 'Backend & Databases', ja: 'バックエンド・DB', tracks: ['backend', 'data'] },
  { id: 'systemdesign', icon: '🏗️', en: 'System Design', ja: 'システム設計', tracks: ['sysdesign', 'distributed'] },
  { id: 'devops', icon: '☁️', en: 'DevOps & Cloud', ja: 'DevOps・クラウド', tracks: ['devops'] },
  { id: 'quality', icon: '🛡️', en: 'Testing & Security', ja: 'テスト・セキュリティ', tracks: ['quality'] },
  { id: 'craft', icon: '🧭', en: 'Software Engineering', ja: 'ソフトウェア設計', tracks: ['eng'] },
  { id: 'cs', icon: '🧠', en: 'Computer Science', ja: 'コンピュータサイエンス', tracks: ['cs'] },
]

export const categoryOfTrack = (trackId) => CATEGORIES.find((c) => c.tracks.includes(trackId))
