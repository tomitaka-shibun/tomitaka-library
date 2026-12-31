/*
  本棚に並ぶ本の一覧（このファイルが「本棚の目録」）
  本を増やすときは：
   1. 原稿のWordから本のデータを作り、books/ に置く（tools/build_books.py）
   2. 下の books に1冊ぶん書き足す。shelf で「詩文」「鉄スクラップ伝」のどちらの段に並ぶか決まる
  id は半角英小文字と数字だけ。ほかの本と重ならない名前に。
  cover：表紙の色（← ここを変えると表紙の地の色が変わる）。art: "mountains" で墨絵の山の表紙。
*/
window.LIBRARY = {
  name: "日本鉄スクラップ史探索　時に詩文とコラム",   // ← サイトの名前（ページ上部・タブに出る）
  author: "冨高　幸雄",

  // 本棚の段。上から順に並ぶ
  shelves: [
    { name: "詩文とコラム", note: "詩（志）らしきものと、ホームページに公表してきたコラム。" },
    { name: "日本鉄スクラップ史探索", note: "鉄屑（鉄スクラップ）業界の歴史と、そこに生きた人びとをめぐる本。これからも増えていきます。", empty: "これから本を並べていきます。" }
  ],

  books: [
    {
      id: "aruhi1", shelf: "詩文とコラム",
      title: "ある日　詩らしきものとコラム",
      coverTitle: "ある日", subtitle: "詩らしきものとコラム",
      edition: "Ver・1", year: "2022年7月",
      note: "業界紙記者を退いたのち、折々に書きとめた詩らしきものと「つぶやき」、二十歳代の若書き。",
      file: "books/aruhi1.js", cover: "#efe9dc", art: "mountains"
    },
    {
      id: "ashita", shelf: "詩文とコラム",
      title: "ある朝（あした）に　詩らしきものとコラム",
      coverTitle: "ある朝（あした）に", subtitle: "詩らしきものとコラム",
      edition: "Ver・2", year: "2024年7月",
      note: "「朝の便りに」の詩と、わたる世間に言うべきことを言うコラム、日本鉄スクラップ史の後記集。",
      file: "books/ashita.js", cover: "#e9e4d6", art: "mountains"
    },
    {
      id: "aruhi", shelf: "詩文とコラム",
      title: "ある日の便りに　詩らしきものとコラム",
      coverTitle: "ある日の便りに", subtitle: "詩らしきものとコラム",
      edition: "Ver・3", year: "2025年6月",
      note: "詩（志）らしきものと、ホームページに公表してきたコラムのとりまとめ。Ver・1、Ver・2の再掲を含む。",
      file: "books/aruhi.js", cover: "#f3eee2", art: "mountains"
    },
    {
      id: "sonogo", shelf: "詩文とコラム",
      title: "その後の便りとして",
      edition: "2025年5月〜",
      note: "「ある日の便りに　Ver・3」以後、折に触れて14行に分かち書いた感慨と述志文。書き足すたびに更新します。",
      file: "books/sonogo.js", cover: "#e6e0d0", art: "mountains"
    },
    {
      id: "ito", shelf: "日本鉄スクラップ史探索",
      title: "戦前、戦後の鉄屑業界の大参謀　伊藤信治",
      coverTitle: "伊藤信治", subtitle: "戦前、戦後の鉄屑業界の大参謀",
      edition: "戦時鉄屑統制・戦後鉄屑カルテル秘史",
      note: "戦前最年少で東京府会議員となり、戦中の統制、戦後の鉄屑カルテルと渡り合った中堅鉄屑業者の理論的代弁者の評伝。",
      file: "books/ito.js", cover: "#d6d0c4", art: "cloth"   // ← 鉄の本は布目の表紙で、詩文の本と見分けがつくように
    }
  ]
};
