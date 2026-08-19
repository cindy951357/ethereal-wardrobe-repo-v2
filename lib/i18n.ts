import type { Language } from "@/lib/types";

const en = {
  calendar: "Calendar", items: "Items", outfits: "Outfits", ootd: "OOTD", tags: "Style Tags",
  month: "Month", week: "Week", day: "Day", task: "Task", today: "Today", previous: "Previous", next: "Next",
  wardrobeCalendar: "Your wardrobe, in rhythm", calendarSubtitle: "A quiet view of what you wore — and what you might wear next.",
  addItem: "Add Item", viewItems: "View Items", addOutfit: "Add Outfit", viewOutfits: "View Outfits", addOotd: "Plan OOTD", viewOotd: "View OOTD",
  reset: "Reset demo data", language: "Language", menu: "Menu", close: "Close", more: "More",
  allCategories: "All categories", allTags: "All style tags", category: "Category", styleTag: "Style Tag", filter: "Filter wardrobe",
  noResults: "Nothing here yet", clearFilters: "Clear filters", selected: "selected", select: "Select", edit: "Edit", delete: "Delete",
  addStyleTag: "Add Style Tag", searchTags: "Search style tags", create: "Create", applied: "Applied", createTag: "Create tag",
  itemName: "Item name", saveItem: "Save item", uploadItems: "Upload clothing images", batchUpload: "Drop or choose multiple images", chooseFiles: "Choose images",
  tagsForItems: "Style tags for these items", uploadHint: "PNG, JPG or WebP. All files will use the selected category and tags.",
  createOutfit: "Compose an outfit", editOutfit: "Edit outfit", outfitName: "Outfit name", layout: "Grid layout", selectedItems: "Selected items",
  layoutOne: "1-grid · exactly 1 item", layoutFour: "4-grid · 2–4 items", layoutNine: "9-grid · 5–9 items", saveOutfit: "Save outfit",
  invalidOutfit: "This composition does not fit the selected grid", invalidOutfitBody: "Choose exactly 1 item for 1-grid, 2–4 items for 4-grid, or 5–9 items for 9-grid.",
  planOotd: "Plan an OOTD", editOotd: "Edit OOTD", chooseOutfit: "Choose an outfit", date: "Date", note: "Note", saveOotd: "Save OOTD",
  replaceOotd: "Replace the outfit already planned for this date?", replace: "Replace", cancel: "Cancel", confirmDelete: "Delete this permanently?", confirm: "Confirm",
  itemSaved: "Item saved", itemsSaved: "Items added to your wardrobe", outfitSaved: "Outfit saved", ootdSaved: "OOTD added to your calendar",
  tagApplied: "Style tag applied", tagCreated: "Style tag created", deleted: "Deleted", resetDone: "Demo data restored", updated: "Changes saved",
  taskView: "All planned looks", noOotd: "No outfit planned", pieces: "pieces", looks: "looks", wardrobe: "wardrobe",
  manageTags: "Manage style tags", newTag: "New style tag", add: "Add", tagDeleteBody: "This tag will also be removed from every item.",
  sunday: "Sun", monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat",
  routeNotFound: "This page drifted away", backHome: "Back to calendar", chooseAtLeastOne: "Please choose at least one image.", required: "Please complete the required fields.",
};

const translations: Record<Language, Record<string, string>> = {
  en,
  zh: {
    ...en, calendar: "日曆", items: "單品", outfits: "穿搭", ootd: "今日穿搭", tags: "風格標籤", month: "月", week: "週", day: "日", task: "清單", today: "今天", previous: "上一個", next: "下一個",
    wardrobeCalendar: "讓衣櫥，跟著日子呼吸", calendarSubtitle: "輕輕回望穿過的，也替下一次出門留一點想像。", addItem: "新增單品", viewItems: "瀏覽單品", addOutfit: "新增穿搭", viewOutfits: "瀏覽穿搭", addOotd: "安排 OOTD", viewOotd: "瀏覽 OOTD",
    reset: "重設示範資料", language: "語言", menu: "選單", close: "關閉", more: "更多", allCategories: "全部分類", allTags: "全部標籤", category: "衣物分類", styleTag: "風格標籤", filter: "篩選衣櫥", noResults: "暫時沒有內容", clearFilters: "清除篩選", selected: "已選", select: "選取", edit: "編輯", delete: "刪除",
    addStyleTag: "新增風格標籤", searchTags: "搜尋風格標籤", create: "建立", applied: "已套用", createTag: "建立標籤", itemName: "單品名稱", saveItem: "儲存單品", uploadItems: "上傳衣物圖片", batchUpload: "拖放或選擇多張圖片", chooseFiles: "選擇圖片", tagsForItems: "套用到這批單品的標籤", uploadHint: "支援 PNG、JPG、WebP；此批圖片會使用相同分類與標籤。",
    createOutfit: "組合一套穿搭", editOutfit: "編輯穿搭", outfitName: "穿搭名稱", layout: "拼圖版型", selectedItems: "已選單品", layoutOne: "1-grid · 恰好 1 件", layoutFour: "4-grid · 2–4 件", layoutNine: "9-grid · 5–9 件", saveOutfit: "儲存穿搭", invalidOutfit: "單品數量不符合目前版型", invalidOutfitBody: "1-grid 需恰好 1 件；4-grid 需 2–4 件；9-grid 需 5–9 件。",
    planOotd: "安排一日穿搭", editOotd: "編輯 OOTD", chooseOutfit: "選擇穿搭", date: "日期", note: "備註", saveOotd: "儲存 OOTD", replaceOotd: "這一天已有穿搭，要取代它嗎？", replace: "取代", cancel: "取消", confirmDelete: "確定要永久刪除嗎？", confirm: "確定",
    itemSaved: "單品已儲存", itemsSaved: "單品已加入衣櫥", outfitSaved: "穿搭已儲存", ootdSaved: "OOTD 已加入日曆", tagApplied: "風格標籤已套用", tagCreated: "風格標籤已建立", deleted: "已刪除", resetDone: "示範資料已還原", updated: "變更已儲存", taskView: "所有已安排穿搭", noOotd: "尚未安排穿搭", pieces: "件單品", looks: "套穿搭", wardrobe: "我的衣櫥", manageTags: "管理風格標籤", newTag: "新風格標籤", add: "新增", tagDeleteBody: "此標籤也會從所有單品上移除。", sunday: "日", monday: "一", tuesday: "二", wednesday: "三", thursday: "四", friday: "五", saturday: "六", routeNotFound: "這一頁輕輕飄走了", backHome: "回到日曆", chooseAtLeastOne: "請至少選擇一張圖片。", required: "請填寫必要欄位。",
  },
  fr: {
    ...en, calendar: "Calendrier", items: "Pièces", outfits: "Tenues", ootd: "Tenues du jour", tags: "Étiquettes", month: "Mois", week: "Semaine", day: "Jour", task: "Liste", today: "Aujourd’hui", previous: "Précédent", next: "Suivant", wardrobeCalendar: "Votre garde-robe, au fil des jours", calendarSubtitle: "Un regard léger sur vos tenues passées et à venir.", addItem: "Ajouter une pièce", viewItems: "Voir les pièces", addOutfit: "Créer une tenue", viewOutfits: "Voir les tenues", addOotd: "Planifier", viewOotd: "Voir le planning", reset: "Réinitialiser la démo", language: "Langue", menu: "Menu", close: "Fermer", more: "Plus", allCategories: "Toutes les catégories", allTags: "Toutes les étiquettes", category: "Catégorie", styleTag: "Étiquette de style", filter: "Filtrer la garde-robe", noResults: "Rien pour le moment", clearFilters: "Effacer les filtres", selected: "sélectionné", select: "Choisir", edit: "Modifier", delete: "Supprimer", addStyleTag: "Ajouter une étiquette", searchTags: "Rechercher des étiquettes", create: "Créer", applied: "Ajoutée", itemName: "Nom de la pièce", saveItem: "Enregistrer", uploadItems: "Importer des vêtements", batchUpload: "Déposez ou choisissez plusieurs images", chooseFiles: "Choisir des images", createOutfit: "Composer une tenue", editOutfit: "Modifier la tenue", outfitName: "Nom de la tenue", layout: "Grille", selectedItems: "Pièces choisies", saveOutfit: "Enregistrer la tenue", invalidOutfit: "La composition ne correspond pas à la grille", planOotd: "Planifier une tenue", editOotd: "Modifier la tenue du jour", chooseOutfit: "Choisir une tenue", date: "Date", note: "Note", saveOotd: "Enregistrer", cancel: "Annuler", confirm: "Confirmer", taskView: "Toutes les tenues planifiées", manageTags: "Gérer les étiquettes", newTag: "Nouvelle étiquette", add: "Ajouter", sunday: "Dim", monday: "Lun", tuesday: "Mar", wednesday: "Mer", thursday: "Jeu", friday: "Ven", saturday: "Sam", backHome: "Retour au calendrier",
  },
  ja: {
    ...en, calendar: "カレンダー", items: "アイテム", outfits: "コーデ", ootd: "今日のコーデ", tags: "スタイルタグ", month: "月", week: "週", day: "日", task: "一覧", today: "今日", previous: "前へ", next: "次へ", wardrobeCalendar: "装いを、日々のリズムに", calendarSubtitle: "着たものと、これから着たいものを静かに眺める場所。", addItem: "アイテムを追加", viewItems: "アイテムを見る", addOutfit: "コーデを作成", viewOutfits: "コーデを見る", addOotd: "OOTD を予定", viewOotd: "OOTD 一覧", reset: "デモデータを復元", language: "言語", menu: "メニュー", close: "閉じる", more: "その他", allCategories: "すべてのカテゴリ", allTags: "すべてのタグ", category: "カテゴリ", styleTag: "スタイルタグ", filter: "ワードローブを絞り込む", noResults: "まだ何もありません", clearFilters: "フィルターを解除", selected: "選択中", select: "選択", edit: "編集", delete: "削除", addStyleTag: "スタイルタグを追加", searchTags: "タグを検索", create: "作成", applied: "適用済み", itemName: "アイテム名", saveItem: "保存", uploadItems: "服の画像をアップロード", batchUpload: "複数の画像をドロップまたは選択", chooseFiles: "画像を選択", createOutfit: "コーデを組む", editOutfit: "コーデを編集", outfitName: "コーデ名", layout: "グリッド", selectedItems: "選択中のアイテム", saveOutfit: "コーデを保存", invalidOutfit: "選択数がグリッドに合いません", planOotd: "OOTD を予定", editOotd: "OOTD を編集", chooseOutfit: "コーデを選択", date: "日付", note: "メモ", saveOotd: "OOTD を保存", cancel: "キャンセル", confirm: "確認", taskView: "予定済みコーデ一覧", manageTags: "スタイルタグを管理", newTag: "新しいタグ", add: "追加", sunday: "日", monday: "月", tuesday: "火", wednesday: "水", thursday: "木", friday: "金", saturday: "土", backHome: "カレンダーへ戻る",
  },
  ko: {
    ...en, calendar: "캘린더", items: "아이템", outfits: "코디", ootd: "오늘의 코디", tags: "스타일 태그", month: "월", week: "주", day: "일", task: "목록", today: "오늘", previous: "이전", next: "다음", wardrobeCalendar: "옷장과 하루의 리듬", calendarSubtitle: "입었던 옷과 앞으로 입고 싶은 옷을 조용히 바라보세요.", addItem: "아이템 추가", viewItems: "아이템 보기", addOutfit: "코디 만들기", viewOutfits: "코디 보기", addOotd: "OOTD 계획", viewOotd: "OOTD 보기", reset: "데모 데이터 복원", language: "언어", menu: "메뉴", close: "닫기", more: "더보기", allCategories: "모든 카테고리", allTags: "모든 태그", category: "카테고리", styleTag: "스타일 태그", filter: "옷장 필터", noResults: "아직 내용이 없어요", clearFilters: "필터 지우기", selected: "선택됨", select: "선택", edit: "수정", delete: "삭제", addStyleTag: "스타일 태그 추가", searchTags: "태그 검색", create: "만들기", applied: "적용됨", itemName: "아이템 이름", saveItem: "저장", uploadItems: "의류 이미지 업로드", batchUpload: "여러 이미지를 놓거나 선택하세요", chooseFiles: "이미지 선택", createOutfit: "코디 구성", editOutfit: "코디 수정", outfitName: "코디 이름", layout: "그리드", selectedItems: "선택한 아이템", saveOutfit: "코디 저장", invalidOutfit: "선택 수가 그리드와 맞지 않습니다", planOotd: "OOTD 계획", editOotd: "OOTD 수정", chooseOutfit: "코디 선택", date: "날짜", note: "메모", saveOotd: "OOTD 저장", cancel: "취소", confirm: "확인", taskView: "계획된 코디 전체", manageTags: "스타일 태그 관리", newTag: "새 태그", add: "추가", sunday: "일", monday: "월", tuesday: "화", wednesday: "수", thursday: "목", friday: "금", saturday: "토", backHome: "캘린더로 돌아가기",
  },
};

export const languageLabels: Record<Language, string> = {
  zh: "中文", en: "English", fr: "Français", ja: "日本語", ko: "한국어",
};

export const translate = (language: Language, key: string) => translations[language]?.[key] ?? en[key as keyof typeof en] ?? key;
