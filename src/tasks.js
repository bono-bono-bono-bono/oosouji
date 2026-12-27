export const ASSIGNEES = [
  { id: "yuji", label: "ゆーじ" },
  { id: "chi", label: "ち" },
  { id: "both", label: "ふたり" },
];

export const AREAS = [
  { id: "kitchen", label: "キッチン" },
  { id: "bathroom", label: "浴室" },
  { id: "washroom", label: "トイレ・洗面" },
  { id: "living", label: "リビング・ダイニング" },
  { id: "bedroom", label: "寝室" },
  { id: "desk", label: "各自デスク" },
  { id: "balcony", label: "ベランダ・窓" },
  { id: "entrance", label: "玄関・廊下" },
];

export const INITIAL_TASKS = [
  { id: "k-hood", area: "kitchen", title: "レンジフード・換気扇フィルター", hint: "つけ置き洗いと内部の油拭き", defaultAssignee: "yuji" },
  { id: "k-stove", area: "kitchen", title: "コンロ・五徳の油汚れ", hint: "セスキ・重曹で焦げと油を落とす", defaultAssignee: "yuji" },
  { id: "k-fridge", area: "kitchen", title: "冷蔵庫の中身整理・棚拭き", hint: "期限切れ処分とトレー水洗い", defaultAssignee: "chi" },
  { id: "k-appliances", area: "kitchen", title: "電子レンジ・炊飯器・トースター", hint: "庫内拭き・パンくずトレー清掃", defaultAssignee: "chi" },
  { id: "k-sink", area: "kitchen", title: "シンク・排水口・蛇口の水垢", hint: "クエン酸パックと排水トラップ洗浄", defaultAssignee: "both" },
  { id: "k-counter", area: "kitchen", title: "調理台・食器棚・壁面の拭き掃除", hint: "よく触る取っ手やタイル面を仕上げ", defaultAssignee: "chi" },

  { id: "b-fan", area: "bathroom", title: "換気扇フィルター・カバー", hint: "ホコリ吸引と水洗い乾燥", defaultAssignee: "yuji" },
  { id: "b-tub", area: "bathroom", title: "浴槽・エプロン周り・壁面", hint: "石鹸カスとピンク汚れを除去", defaultAssignee: "yuji" },
  { id: "b-mirror", area: "bathroom", title: "鏡の水垢・ウロコ取り", hint: "クエン酸ラップまたは専用パッド", defaultAssignee: "chi" },
  { id: "b-drain", area: "bathroom", title: "排水口・ヘアキャッチャー", hint: "部品分解してぬめり取り", defaultAssignee: "yuji" },
  { id: "b-finish", area: "bathroom", title: "カウンター・ボトル底・防カビ仕上げ", hint: "水気を拭いてから防カビくん煙剤", defaultAssignee: "both" },

  { id: "w-toilet", area: "washroom", title: "便器・フチ裏・タンク・ノズル", hint: "中性洗剤とクエン酸で仕上げ", defaultAssignee: "yuji" },
  { id: "w-toilet-room", area: "washroom", title: "トイレの床・壁・換気扇", hint: "ホコリ取りと拭き上げ", defaultAssignee: "chi" },
  { id: "w-basin", area: "washroom", title: "洗面ボウル・蛇口・排水口", hint: "水垢・歯磨き粉飛びを落とす", defaultAssignee: "chi" },
  { id: "w-mirror", area: "washroom", title: "洗面台の鏡・収納内の整理", hint: "使い切り・期限切れコスメ処分", defaultAssignee: "chi" },
  { id: "w-washer", area: "washroom", title: "洗濯機の洗濯槽・糸くずフィルター", hint: "槽洗浄コースと洗剤投入口の清掃", defaultAssignee: "yuji" },

  { id: "l-ac", area: "living", title: "エアコンフィルター・吹き出し口", hint: "フィルター水洗いと本体拭き", defaultAssignee: "yuji" },
  { id: "l-lights", area: "living", title: "照明カバー・スイッチプレート", hint: "高い所のホコリと手垢拭き", defaultAssignee: "yuji" },
  { id: "l-curtains", area: "living", title: "カーテン洗濯・カーテンレール", hint: "レールを拭いてそのまま吊るして乾燥", defaultAssignee: "chi" },
  { id: "l-cables", area: "living", title: "テレビ裏・ルーター周りの配線ホコリ", hint: "コンセント周りを乾拭きして火災予防", defaultAssignee: "yuji" },
  { id: "l-floor", area: "living", title: "ソファ下・家具裏の掃除機・床拭き", hint: "家具を動かしてまとめて水拭き", defaultAssignee: "both" },
  { id: "l-trash", area: "living", title: "ゴミ箱の丸洗い・日用品ストック確認", hint: "消耗品の買い出しリスト作成も兼ねて", defaultAssignee: "both" },

  { id: "r-bedding", area: "bedroom", title: "布団乾燥・シーツやカバーの洗濯", hint: "晴れの日にまとめて洗い替え", defaultAssignee: "chi" },
  { id: "r-closet", area: "bedroom", title: "クローゼット・衣類の断捨離", hint: "1年着ていない服の整理と防虫剤確認", defaultAssignee: "both" },
  { id: "r-ac", area: "bedroom", title: "エアコンフィルター・照明", hint: "リビングと一緒にフィルター洗浄", defaultAssignee: "yuji" },
  { id: "r-floor", area: "bedroom", title: "ベッド下・巾木のホコリ取り", hint: "ワイパーでホコリを回収してから拭き", defaultAssignee: "chi" },

  { id: "d-yuji-gear", area: "desk", title: "ゆーじデスク：モニター・キーボード・配線整理", hint: "画面拭きとケーブルのホコリ除去", defaultAssignee: "yuji" },
  { id: "d-yuji-space", area: "desk", title: "ゆーじデスク：デスク周り・チェアの拭き掃除", hint: "不要な紙類・小物も片付け", defaultAssignee: "yuji" },
  { id: "d-chi-gear", area: "desk", title: "ちデスク：モニター・キーボード・配線整理", hint: "画面拭きとケーブルのホコリ除去", defaultAssignee: "chi" },
  { id: "d-chi-space", area: "desk", title: "ちデスク：デスク周り・チェアの拭き掃除", hint: "不要な紙類・小物も片付け", defaultAssignee: "chi" },

  { id: "v-window", area: "balcony", title: "窓ガラス・サッシ・レールの汚れ", hint: "レールを掃いてからスクイージー拭き", defaultAssignee: "both" },
  { id: "v-screen", area: "balcony", title: "網戸の拭き掃除", hint: "マイクロファイバーで両面を挟み拭き", defaultAssignee: "yuji" },
  { id: "v-floor", area: "balcony", title: "ベランダの床・排水口の落ち葉除去", hint: "ゴミを掃き取ってから軽く水洗い", defaultAssignee: "yuji" },
  { id: "v-ac-unit", area: "balcony", title: "室外機周り・物干し竿の拭き掃除", hint: "吹き出し口周りの枯れ葉や砂を除去", defaultAssignee: "both" },

  { id: "e-shoes", area: "entrance", title: "靴箱の整理・棚の拭き掃除", hint: "不要な靴を処分して除湿剤を入れ替え", defaultAssignee: "chi" },
  { id: "e-door", area: "entrance", title: "玄関たたき・ドア内外の拭き掃除", hint: "水拭きして乾拭きで仕上げ", defaultAssignee: "both" },
  { id: "e-hall", area: "entrance", title: "廊下・巾木・ドアノブの拭き掃除", hint: "よく触る箇所を中心に除菌拭き", defaultAssignee: "chi" },
  { id: "e-vents", area: "entrance", title: "換気口フィルター・宅配周り確認", hint: "室内給気口の汚れ取りとフィルター交換", defaultAssignee: "yuji" },
];
