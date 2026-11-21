/*
  図書館の本棚に並ぶ本の一覧
  本を増やすときは：
   1. books/ に本のデータ（例 books/asa.js）を置く
   2. この一覧に1冊ぶん書き足す（新しい本を上に）
  id は半角英小文字と数字だけ。ほかの本と重ならない名前に。
  cover：表紙の色。art: "mountains" で墨絵の山の表紙になる。
*/
window.LIBRARY = {
  name: "冨高幸雄の詩文",
  author: "冨高　幸雄",
  books: [
    {
      id: "aruhi",
      title: "ある日の便りに",
      subtitle: "詩らしきものとコラム",
      edition: "Ver・3",
      year: "2025年6月",
      note: "詩（志）らしきものと、ホームページに公表してきたコラムのとりまとめ。2022年版・2024年版の再掲を含む。",
      file: "books/aruhi.js",
      wp: { id: null, password: "" },   // WordPressの投稿番号とパスワードが決まったら入れる
      cover: "#f6f1e4",
      art: "mountains"
    }
    ,{
      id: "sonogo",
      title: "ある日の便りに　その後",
      subtitle: "詩らしきものとコラム",
      edition: "2025年6月〜",
      note: "本（Ver・3）のあとに書かれた作品。WordPressの投稿に書き足すと、ここに新しい順で並びます。",
      live: true,   // WordPressの投稿から、Ver・3より後の作品を読み込む
      heading: "ある日の便りに　その後",
      file: "books/sonogo.js",
      cover: "#e9e2d0",
      art: "mountains"
    }
  ]
};
