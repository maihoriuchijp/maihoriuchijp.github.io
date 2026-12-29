// プロジェクトを追加・更新したら、このバージョン番号を変更してください（例: 'nutrition-v1' -> 'nutrition-v2'）
const CACHE_VERSION = 'nutrition-v2';

// プロジェクト一覧（ここに足すだけでメニューとオフライン保存に自動反映されます）
const PROJECTS = [
  {
    id: 'project-1',
    title: '穀類・豆類・いも類',
    description: 'project1',
    tag: '01',
    assets: ['icon_pajamas.svg'] // ◀ これを追記するとアイコンもオフライン保存されます
  },
  {
    id: 'project-2',
    title: '種実類・野菜類',
    description: 'project2',
    tag: '02',
    assets: []
  },
  {
    id: 'project-3',
    title: '果実・きのこ・藻類',
    description: 'project3',
    tag: '03',
    assets: []

  }
];
