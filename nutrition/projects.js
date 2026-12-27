// プロジェクトを追加・更新したら、このバージョン番号を変更してください（例: 'v1' -> 'v2'）
const CACHE_VERSION = 'nutrition-v1';

// プロジェクト一覧（ここに足すだけでメニューとオフライン保存に自動反映されます）
const PROJECTS = [
  {
    id: 'project-1',
    title: '食品学マスタークイズ', // お好きな表示名に変更できます
    description: '栄養・食事管理 1',
    tag: '01',
    assets: [
      'icon_pajamas.svg' // ◀ これを追記するとアイコンもオフライン保存されます
    ]
  }
];

