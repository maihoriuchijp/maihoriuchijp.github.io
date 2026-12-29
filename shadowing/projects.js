// プロジェクトを追加・更新したら、このバージョン番号を変更してください（例: 'v1' -> 'v2'）
const CACHE_VERSION = 'shadowing-v1';

// プロジェクト一覧（ここに足すだけでメニューとオフライン保存に自動反映されます）
const PROJECTS = [
  {
    id: 'project-1',
    title: 'Project 1',
    description: '親しい友人との会話（有美）',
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
    description: '親しい友人との近況報告',
    tag: '02',
    assets: [
      'icon.svg'
    ]
  },
  {
    id: 'project-3',
    title: 'Project 3',
    description: '来年の春の海外渡航',
    tag: '03',
    assets: [ ]
  },

  
];
