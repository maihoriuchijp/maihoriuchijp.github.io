// プロジェクトを追加・更新したら、このバージョン番号を変更してください（例: 'v1' -> 'v2'）
const CACHE_VERSION = 'shadowing-v1';

// プロジェクト一覧（ここに足すだけでメニューとオフライン保存に自動反映されます）
const PROJECTS = [
  {
    id: 'project-1',
    title: 'Project 1',
    description: 'シャドーイング練習 1',
    tag: '01',
    // このフォルダ内でオフライン保存したいファイル（index.htmlは自動なので不要）
    assets: [
      'icon-192.png',
      'icon-512.png'
    ]
  },
  {
    id: 'project-2',
    title: 'Project 2',
    description: 'シャドーイング練習 2',
    tag: '02',
    assets: [
      'icon.svg'
    ]
  }
];
