import { useState, useMemo } from "react";

// updated: データ確認時点 (YYYY-MM)
// newFlag: 2024年以降に大きな変化があった物質
const substances = [
  // ── アルコール系 ──
  { name: "アルコール（酒）", category: "アルコール", dependence: "高", route: "経口", updated: "2024-01",
    note: "世界で最も広く使用される依存性物質。サウジ・UAEはイスラム法により原則禁止",
    JP:"合法（20歳以上）", US:"合法（21歳以上）", NL:"合法（18歳以上）", DE:"合法（18歳以上）", PT:"合法（18歳以上）", TH:"合法（20歳以上）", AU:"合法（18歳以上）", CA:"合法（19歳以上）", UK:"合法（18歳以上）", CN:"合法", IN:"州により異なる", SA:"禁止", AE:"特定エリアのみ合法", SG:"合法（18歳以上）", KR:"合法（19歳以上）", MX:"合法（18歳以上）", BR:"合法（18歳以上）", AR:"合法（18歳以上）", RU:"合法（18歳以上）", CH:"合法（18歳以上）" },

  // ── ニコチン系 ──
  { name: "タバコ（紙巻き）", category: "ニコチン", dependence: "高", route: "吸入", updated: "2024-01",
    note: "ニコチン依存。多くの国で規制強化・値上げが継続中",
    JP:"合法（20歳以上）", US:"合法（21歳以上）", NL:"合法（18歳以上）", DE:"合法（18歳以上）", PT:"合法（18歳以上）", TH:"合法（20歳以上）", AU:"合法（18歳以上）", CA:"合法（19歳以上）", UK:"合法（18歳以上）", CN:"合法", IN:"合法（18歳以上）", SA:"合法", AE:"合法", SG:"合法（18歳以上）", KR:"合法（19歳以上）", MX:"合法（18歳以上）", BR:"合法（18歳以上）", AR:"合法（18歳以上）", RU:"合法（18歳以上）", CH:"合法（18歳以上）" },

  { name: "電子タバコ（ENDS）", category: "ニコチン", dependence: "高", route: "吸入", updated: "2024-06", newFlag: true,
    note: "🆕 国によって規制が大きく異なる。インド・タイ・ブラジル等は輸入・販売禁止。規制は急速に変化中",
    JP:"加熱式のみ合法、液体式は禁止", US:"合法（21歳以上・FDA承認製品のみ）", NL:"合法（18歳以上）", DE:"合法（18歳以上）", PT:"合法（18歳以上）", TH:"禁止（所持でも罰金）", AU:"処方箋必要（ニコチン入り）", CA:"合法（規制あり）", UK:"合法（18歳以上）", CN:"合法（国内製品のみ・2022年規制）", IN:"禁止（2019年〜）", SA:"合法", AE:"合法", SG:"禁止", KR:"合法（19歳以上）", MX:"禁止", BR:"禁止", AR:"禁止", RU:"合法（規制あり）", CH:"合法（18歳以上）" },

  { name: "無煙タバコ（噛みタバコ・スヌース）", category: "ニコチン", dependence: "高", route: "経口/粘膜", updated: "2024-01",
    note: "スカンジナビアで一般的。EU加盟国は域内販売禁止（スウェーデンを除く）",
    JP:"合法", US:"合法（21歳以上）", NL:"禁止（EU規制）", DE:"禁止（EU規制）", PT:"禁止（EU規制）", TH:"禁止", AU:"合法", CA:"合法", UK:"禁止（EU規制遺残）", CN:"合法", IN:"州により禁止", SA:"合法", AE:"合法", SG:"禁止", KR:"合法", MX:"合法", BR:"禁止", AR:"合法", RU:"合法", CH:"合法" },

  // ── カフェイン系 ──
  { name: "カフェイン（コーヒー・茶）", category: "カフェイン", dependence: "低〜中", route: "経口", updated: "2024-01",
    note: "最も広く摂取される向精神物質。世界中で無規制",
    JP:"合法（無規制）", US:"合法（無規制）", NL:"合法（無規制）", DE:"合法（無規制）", PT:"合法（無規制）", TH:"合法（無規制）", AU:"合法（無規制）", CA:"合法（無規制）", UK:"合法（無規制）", CN:"合法（無規制）", IN:"合法（無規制）", SA:"合法（無規制）", AE:"合法（無規制）", SG:"合法（無規制）", KR:"合法（無規制）", MX:"合法（無規制）", BR:"合法（無規制）", AR:"合法（無規制）", RU:"合法（無規制）", CH:"合法（無規制）" },

  { name: "エナジードリンク（高カフェイン）", category: "カフェイン", dependence: "低〜中", route: "経口", updated: "2024-01",
    note: "未成年への販売規制が各国で増加中。カフェイン過剰摂取による死亡事例あり",
    JP:"合法（規制なし）", US:"合法（規制なし）", NL:"合法（18歳以上推奨）", DE:"合法（規制なし）", PT:"合法（規制なし）", TH:"合法", AU:"合法", CA:"合法", UK:"合法（16歳以上）", CN:"合法", IN:"合法", SA:"合法", AE:"合法", SG:"合法", KR:"合法", MX:"合法", BR:"合法", AR:"合法", RU:"合法", CH:"合法" },

  // ── 糖・食品系 ──
  { name: "砂糖（精製糖）", category: "食品", dependence: "低〜中", route: "経口", updated: "2024-01",
    note: "ドーパミン分泌を促進。WHO推奨：1日摂取量を総エネルギーの5%未満に。英国・メキシコで砂糖税導入済み",
    JP:"合法（無規制）", US:"合法（無規制）", NL:"合法（無規制）", DE:"合法（無規制）", PT:"合法（無規制）", TH:"合法（無規制）", AU:"合法（無規制）", CA:"合法（無規制）", UK:"合法（飲料に砂糖税あり）", CN:"合法（無規制）", IN:"合法（無規制）", SA:"合法（無規制）", AE:"合法（無規制）", SG:"合法（無規制）", KR:"合法（無規制）", MX:"合法（砂糖税あり）", BR:"合法（無規制）", AR:"合法（無規制）", RU:"合法（無規制）", CH:"合法（無規制）" },

  { name: "超加工食品（スナック・ファストフード）", category: "食品", dependence: "低〜中", route: "経口", updated: "2024-01",
    note: "食品依存の研究対象。WHO・各国の規制議論が進行中。行動・神経的な報酬系への影響が研究されている",
    JP:"合法（無規制）", US:"合法（無規制）", NL:"合法（無規制）", DE:"合法（無規制）", PT:"合法（無規制）", TH:"合法（無規制）", AU:"合法（無規制）", CA:"合法（無規制）", UK:"合法（未成年向け広告規制あり）", CN:"合法（無規制）", IN:"合法（無規制）", SA:"合法（無規制）", AE:"合法（無規制）", SG:"合法（無規制）", KR:"合法（無規制）", MX:"合法（包装規制あり）", BR:"合法（無規制）", AR:"合法（無規制）", RU:"合法（無規制）", CH:"合法（無規制）" },

  // ── 大麻系 ──
  { name: "大麻（マリファナ・THC）", category: "大麻", dependence: "中", route: "吸入/経口", updated: "2025-02", newFlag: true,
    note: "🆕 2024年ドイツ合法化（クラブ制度・25g所持）。チェコも2024年合法化。タイは2025年現在、再規制議論中だが依然として事実上合法",
    JP:"禁止", US:"連邦禁止・州により合法（24州+DCで娯楽合法）", NL:"コーヒーショップで容認（≤5g）", DE:"合法（2024年〜・25g所持・クラブ購入）", PT:"非犯罪化（個人使用）", TH:"合法（2022年〜・再規制議論中）", AU:"州により異なる・医療用は合法", CA:"合法（成人娯楽・2018年〜）", UK:"禁止（Class B）", CN:"禁止", IN:"禁止（バング等は容認地域あり）", SA:"禁止（厳罰）", AE:"禁止（厳罰）", SG:"禁止（死刑も）", KR:"禁止", MX:"非犯罪化・医療用合法", BR:"非犯罪化（所持）・医療用合法", AR:"非犯罪化・医療用合法", RU:"禁止", CH:"医療用合法・低THC大麻は合法" },

  { name: "大麻（CBD）", category: "大麻", dependence: "低", route: "経口/吸入/局所", updated: "2025-01", newFlag: true,
    note: "🆕 非精神活性成分。日本は2024年12月法改正でTHC残留基準設定（CBD製品の流通条件が明確化）",
    JP:"合法（THC0%・2024年改正で基準明確化）", US:"合法（THC0.3%以下・農業法）", NL:"合法（THC0.2%以下）", DE:"合法（THC0.2%以下）", PT:"合法（THC0.2%以下）", TH:"合法", AU:"合法（THC1%以下）", CA:"合法", UK:"合法（THC0.2%以下）", CN:"禁止", IN:"グレーゾーン", SA:"禁止", AE:"禁止", SG:"禁止", KR:"合法（食品用途一部禁止）", MX:"合法", BR:"医療用合法", AR:"医療用合法", RU:"禁止", CH:"合法（THC1%以下）" },

  // ── 覚醒剤・コカイン系 ──
  { name: "コカイン", category: "覚醒剤系", dependence: "非常に高", route: "吸引/注射", updated: "2024-01",
    note: "南米原産コカから精製。医療用局所麻酔薬として一部使用。BCカナダは2023〜2025年個人所持非犯罪化実験",
    JP:"禁止（厳罰）", US:"禁止（医療用Schedule II）", NL:"禁止（少量所持は低優先）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止", CA:"禁止（BC州2023-2025年実験）", UK:"禁止（Class A）", CN:"禁止", IN:"禁止", SA:"禁止（厳罰）", AE:"禁止（厳罰）", SG:"禁止（死刑も）", KR:"禁止", MX:"非犯罪化（少量）", BR:"禁止", AR:"非犯罪化（少量）", RU:"禁止", CH:"禁止（個人使用は非犯罪化）" },

  { name: "覚醒剤（メタンフェタミン）", category: "覚醒剤系", dependence: "非常に高", route: "吸引/注射/経口", updated: "2024-01",
    note: "日本では覚醒剤取締法で厳罰。医療用（ADHD等）は別途アンフェタミンとして一部国で処方可",
    JP:"禁止（覚醒剤取締法・厳罰）", US:"禁止（医療用は処方可・Schedule II）", NL:"禁止", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止", CA:"禁止", UK:"禁止（Class A）", CN:"禁止", IN:"禁止", SA:"禁止（厳罰）", AE:"禁止（厳罰）", SG:"禁止（死刑も）", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  { name: "MDMA（エクスタシー）", category: "覚醒剤系", dependence: "中", route: "経口", updated: "2024-08", newFlag: true,
    note: "🆕 PTSD治療での医療研究が進行。豪州は2023年から医療用合法化。米国FDAは2024年承認を見送り（追加研究要求）",
    JP:"禁止", US:"禁止（FDA承認見送り2024年・臨床研究は継続）", NL:"禁止（非犯罪化議論あり）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"医療用合法（PTSD・2023年〜）", CA:"禁止（緩和的執行）", UK:"禁止（Class A）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止（厳罰）", SG:"禁止（死刑も）", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  { name: "アンフェタミン（医療用ADHD薬）", category: "覚醒剤系", dependence: "高", route: "経口", updated: "2024-01",
    note: "ADHD・ナルコレプシー治療薬（アデラル・リスデキサンフェタミン等）。日本では覚醒剤扱いで処方不可",
    JP:"禁止（覚醒剤扱い）", US:"処方箋合法（Schedule II）", NL:"処方箋合法", DE:"処方箋合法", PT:"処方箋合法", TH:"処方箋合法", AU:"処方箋合法", CA:"処方箋合法", UK:"処方箋合法", CN:"処方箋合法（厳格管理）", IN:"処方箋合法", SA:"禁止", AE:"処方箋合法（持込制限あり）", SG:"禁止", KR:"禁止", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法", RU:"禁止", CH:"処方箋合法" },

  // ── オピオイド系 ──
  { name: "ヘロイン（ジアモルフィン）", category: "オピオイド", dependence: "非常に高", route: "注射/吸引", updated: "2024-01",
    note: "英国では末期疼痛に医療使用（ジアモルフィン）。スイス・オランダは管理使用プログラムあり",
    JP:"禁止", US:"禁止（Schedule I）", NL:"禁止（害軽減プログラムあり）", DE:"禁止（一部処方プログラム）", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止", CA:"禁止（BC一部非犯罪化実験）", UK:"医療用処方可（ジアモルフィン）", CN:"禁止", IN:"禁止", SA:"禁止（厳罰）", AE:"禁止（厳罰）", SG:"禁止（死刑）", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"管理使用プログラムあり" },

  { name: "モルヒネ・オピオイド鎮痛剤", category: "オピオイド", dependence: "高", route: "経口/注射", updated: "2024-01",
    note: "疼痛管理に不可欠な医薬品。処方薬乱用（オピオイド危機）が米国で深刻",
    JP:"処方箋合法（麻薬指定）", US:"処方箋合法（危機的乱用問題）", NL:"処方箋合法", DE:"処方箋合法", PT:"処方箋合法", TH:"処方箋合法", AU:"処方箋合法", CA:"処方箋合法", UK:"処方箋合法", CN:"処方箋合法（厳格管理）", IN:"処方箋合法", SA:"処方箋合法", AE:"処方箋合法", SG:"処方箋合法", KR:"処方箋合法", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法", RU:"処方箋合法", CH:"処方箋合法" },

  { name: "フェンタニル", category: "オピオイド", dependence: "非常に高", route: "経口/注射/貼付", updated: "2024-01",
    note: "医療用麻酔薬。不正合成フェンタニルが北米で年間7万人超の死者を出している（2023年米国データ）",
    JP:"処方箋合法（麻薬指定）", US:"処方箋合法（不正品で社会問題・年間7万人超死亡）", NL:"処方箋合法", DE:"処方箋合法", PT:"処方箋合法", TH:"処方箋合法", AU:"処方箋合法", CA:"処方箋合法", UK:"処方箋合法", CN:"処方箋合法（前駆体は国際規制）", IN:"処方箋合法", SA:"処方箋合法", AE:"処方箋合法", SG:"処方箋合法（厳格）", KR:"処方箋合法", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法", RU:"処方箋合法", CH:"処方箋合法" },

  { name: "コデイン", category: "オピオイド", dependence: "中", route: "経口", updated: "2024-01",
    note: "一部の国では鎮咳薬として市販。日本はOTC販売禁止（処方箋必要）",
    JP:"処方箋合法", US:"処方箋合法（一部州でOTC低用量）", NL:"処方箋合法（低用量OTC）", DE:"処方箋合法（低用量OTC）", PT:"処方箋合法（低用量OTC）", TH:"処方箋合法", AU:"処方箋合法（低用量はOTC）", CA:"処方箋合法（低用量OTC）", UK:"処方箋合法（低用量OTC）", CN:"処方箋合法", IN:"処方箋合法（一部OTC）", SA:"処方箋合法", AE:"処方箋合法", SG:"処方箋合法", KR:"処方箋合法", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法（一部OTC）", RU:"処方箋合法", CH:"処方箋合法（低用量OTC）" },

  // ── 幻覚剤系 ──
  { name: "LSD（リゼルグ酸ジエチルアミド）", category: "幻覚剤", dependence: "低（身体的）", route: "経口", updated: "2024-01",
    note: "精神依存の可能性あり。うつ・依存症治療での医療研究が再評価中",
    JP:"禁止", US:"禁止（Schedule I・医療研究は進行中）", NL:"禁止（執行優先度低）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止（医療研究は合法）", CA:"禁止", UK:"禁止（Class A）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止（厳罰）", SG:"禁止（死刑も）", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止（医療研究は進行中）" },

  { name: "マジックマッシュルーム（シロシビン）", category: "幻覚剤", dependence: "低", route: "経口", updated: "2024-06", newFlag: true,
    note: "🆕 うつ・依存症治療での医療研究が急増。豪州2023年医療用合法化。米国は一部州・市で非犯罪化（OR・CO・MA等）",
    JP:"禁止（2002年から）", US:"禁止（一部州・市で非犯罪化）", NL:"トリュフ形態は合法（キノコは禁止）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"医療用合法（うつ・PTSD・2023年〜）", CA:"禁止（緩和的執行）", UK:"禁止（Class A）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止（厳罰）", SG:"禁止", KR:"禁止", MX:"先住民族の宗教的使用は容認", BR:"禁止（天然形態はグレー）", AR:"禁止", RU:"禁止", CH:"禁止（医療研究は進行中）" },

  { name: "ケタミン", category: "幻覚剤", dependence: "中", route: "注射/吸引/経口", updated: "2024-01",
    note: "医療麻酔薬。エスケタミン（Spravato）はFDA承認うつ病治療薬として各国で普及中",
    JP:"禁止（医療用麻酔は可）", US:"医療用合法・娯楽用禁止", NL:"処方箋合法・娯楽用禁止", DE:"処方箋合法・娯楽用禁止", PT:"処方箋合法・娯楽用禁止", TH:"処方箋合法（厳格）", AU:"処方箋合法", CA:"処方箋合法", UK:"禁止（Class B・医療用は処方可）", CN:"禁止", IN:"処方箋合法", SA:"処方箋合法", AE:"処方箋合法", SG:"禁止（医療用は処方可）", KR:"処方箋合法", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法", RU:"禁止（医療用は処方可）", CH:"処方箋合法" },

  { name: "アヤワスカ（DMT含有）", category: "幻覚剤", dependence: "低", route: "経口", updated: "2024-01",
    note: "アマゾン先住民の宗教的飲料。ブラジルは2010年に宗教目的での使用を合法と認定",
    JP:"禁止（DMT規制）", US:"禁止（DMT規制・宗教使用は一部容認）", NL:"グレーゾーン（DMT自体は禁止）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止", CA:"禁止（宗教使用は議論中）", UK:"禁止", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"先住民族使用は容認", BR:"合法（宗教目的・2010年〜）", AR:"グレーゾーン", RU:"禁止", CH:"禁止" },

  { name: "ペヨーテ（メスカリン）", category: "幻覚剤", dependence: "低", route: "経口", updated: "2024-01",
    note: "メキシコ先住民の聖なるサボテン。米国はネイティブアメリカンの宗教的使用のみ例外",
    JP:"禁止", US:"禁止（ネイティブアメリカンの宗教使用のみ容認）", NL:"禁止（メスカリン規制）", DE:"禁止", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止", CA:"禁止", UK:"禁止", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"先住民族使用は合法", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  // ── 解離剤・吸引剤 ──
  { name: "亜酸化窒素（笑気ガス）", category: "吸入剤", dependence: "低〜中", route: "吸入", updated: "2024-01", newFlag: true,
    note: "🆕 医療麻酔薬。英国2023年・オランダ2023年に娯楽使用を禁止。韓国2015年・中国2021年・タイ2022年から禁止",
    JP:"医療用合法・娯楽用グレー", US:"医療用合法・娯楽用グレー", NL:"禁止（2023年〜）", DE:"医療用合法・娯楽用グレー", PT:"グレーゾーン", TH:"禁止（2022年〜）", AU:"医療用合法・娯楽用グレー", CA:"医療用合法・娯楽用グレー", UK:"禁止（2023年〜・Class C）", CN:"禁止（2021年〜）", IN:"医療用合法", SA:"医療用合法", AE:"医療用合法", SG:"医療用合法", KR:"禁止（2015年〜）", MX:"グレーゾーン", BR:"医療用合法", AR:"グレーゾーン", RU:"禁止", CH:"医療用合法" },

  { name: "有機溶剤（ガスリ・シンナー等）", category: "吸入剤", dependence: "中〜高", route: "吸入", updated: "2024-01",
    note: "製品自体は合法だが吸引目的での使用は多くの国で違法。主に若年層・低所得層の問題",
    JP:"禁止（吸引目的）", US:"禁止（吸引目的）", NL:"禁止（吸引目的）", DE:"禁止（吸引目的）", PT:"禁止（吸引目的）", TH:"禁止（吸引目的）", AU:"禁止（吸引目的）", CA:"禁止（吸引目的）", UK:"禁止（吸引目的）", CN:"禁止（吸引目的）", IN:"禁止（吸引目的）", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止（吸引目的）", MX:"禁止（吸引目的）", BR:"禁止（吸引目的）", AR:"禁止（吸引目的）", RU:"禁止（吸引目的）", CH:"禁止（吸引目的）" },

  // ── 植物由来・伝統的 ──
  { name: "コカの葉", category: "植物由来", dependence: "低〜中", route: "経口（噛む）", updated: "2024-01",
    note: "アンデス地方の伝統。コカインの原料だが葉自体の作用は穏やか。ペルー・ボリビアでは合法",
    JP:"禁止", US:"禁止", NL:"禁止", DE:"禁止", PT:"禁止", TH:"禁止", AU:"禁止", CA:"禁止", UK:"禁止", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  { name: "クラトム（キクウチノキ）", category: "植物由来", dependence: "中", route: "経口", updated: "2024-01",
    note: "東南アジア原産。低用量で興奮作用、高用量でオピオイド様作用。タイは2021年に規制緩和（原産国）",
    JP:"禁止（2021年〜・指定薬物）", US:"合法（一部州で禁止：AL・AR・IN・RI・VT・WI）", NL:"合法", DE:"合法", PT:"合法", TH:"合法（2021年に規制緩和）", AU:"処方箋必要", CA:"合法", UK:"合法（TCDO対象外）", CN:"禁止", IN:"グレーゾーン", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"合法", BR:"禁止", AR:"グレーゾーン", RU:"禁止", CH:"合法" },

  { name: "カート（チャット）", category: "植物由来", dependence: "中", route: "経口（噛む）", updated: "2024-01",
    note: "東アフリカ・アラビア半島の伝統植物。アンフェタミン様作用。エチオピア・イエメン・ケニアでは合法",
    JP:"禁止", US:"禁止", NL:"禁止（2012年〜）", DE:"禁止", PT:"禁止", TH:"禁止", AU:"禁止", CA:"禁止", UK:"禁止（2014年〜）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  { name: "ビンロウ（アレカヤシの実）", category: "植物由来", dependence: "高", route: "経口（噛む）", updated: "2024-01",
    note: "アジアで4億人以上が使用。IARC発がん性物質Group 1に分類。日本ではほとんど流通なし",
    JP:"合法", US:"合法", NL:"合法", DE:"合法", PT:"合法", TH:"合法", AU:"合法", CA:"合法", UK:"合法", CN:"合法（規制議論あり）", IN:"合法（一部州で禁止）", SA:"合法", AE:"合法", SG:"合法", KR:"合法", MX:"合法", BR:"合法", AR:"合法", RU:"合法", CH:"合法" },

  { name: "カバ（カヴァ）", category: "植物由来", dependence: "低〜中", route: "経口", updated: "2024-01",
    note: "太平洋島嶼の伝統飲料。リラックス・抗不安効果。ドイツ・スイスは肝障害リスクで禁止",
    JP:"合法", US:"合法", NL:"合法", DE:"禁止（肝障害リスク）", PT:"合法", TH:"合法", AU:"合法（規制緩和済み）", CA:"合法", UK:"合法", CN:"グレーゾーン", IN:"合法", SA:"禁止", AE:"禁止", SG:"合法", KR:"合法", MX:"合法", BR:"合法", AR:"合法", RU:"グレーゾーン", CH:"禁止（肝障害リスク）" },

  { name: "サルビア・ジビノラム", category: "植物由来", dependence: "低", route: "吸入/経口", updated: "2024-01",
    note: "強力な短時間幻覚作用。研究用途が主。メキシコ原産だが現地でも実質的に規制",
    JP:"禁止（指定薬物）", US:"禁止（一部州・連邦レベルは規制なし）", NL:"禁止", DE:"禁止（2008年〜）", PT:"禁止", TH:"禁止", AU:"禁止", CA:"禁止", UK:"禁止（2016年〜・精神活性物質法）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"禁止（原産国）", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  // ── 処方薬乱用 ──
  { name: "ベンゾジアゼピン（睡眠薬・抗不安薬）", category: "処方薬", dependence: "高", route: "経口", updated: "2024-01",
    note: "ジアゼパム・アルプラゾラム等。処方依存が世界的に問題化。長期使用で離脱症状が重篤",
    JP:"処方箋合法", US:"処方箋合法（Schedule IV）", NL:"処方箋合法", DE:"処方箋合法", PT:"処方箋合法", TH:"処方箋合法", AU:"処方箋合法", CA:"処方箋合法", UK:"処方箋合法（Class C）", CN:"処方箋合法（厳格管理）", IN:"処方箋合法", SA:"処方箋合法", AE:"処方箋合法", SG:"処方箋合法", KR:"処方箋合法", MX:"処方箋合法", BR:"処方箋合法", AR:"処方箋合法", RU:"処方箋合法", CH:"処方箋合法" },

  { name: "GHB（γ-ヒドロキシ酪酸）", category: "処方薬", dependence: "高", route: "経口", updated: "2024-01",
    note: "医療用（ナルコレプシー・アルコール依存症離脱）。デートレイプドラッグとして悪用事例多数",
    JP:"禁止（医療用は処方可）", US:"禁止（医療用はSchedule III）", NL:"禁止", DE:"禁止（医療用は処方可）", PT:"非犯罪化（個人使用）", TH:"禁止", AU:"禁止（医療用は処方可）", CA:"禁止（医療用は処方可）", UK:"禁止（Class C）", CN:"禁止", IN:"禁止", SA:"禁止", AE:"禁止", SG:"禁止", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"医療用のみ処方可" },

  // ── 新精神活性物質 ──
  { name: "デザイナードラッグ（合成カンナビノイド等）", category: "新精神活性物質", dependence: "高（変動大）", route: "吸入/経口", updated: "2024-01",
    note: "K2・スパイス等。法規制の抜け穴を狙った製品群。自然大麻より危険性が高い場合あり",
    JP:"指定薬物として禁止（随時追加）", US:"禁止（類似体法・連邦）", NL:"禁止", DE:"禁止（新精神活性物質法）", PT:"禁止", TH:"禁止", AU:"禁止（類似体法）", CA:"禁止", UK:"禁止（全種類・2016年精神活性物質法）", CN:"禁止（リスト随時更新・世界最速）", IN:"禁止", SA:"禁止", AE:"禁止（厳罰）", SG:"禁止", KR:"禁止", MX:"禁止", BR:"禁止", AR:"禁止", RU:"禁止", CH:"禁止" },

  // ── 行動依存（参考） ──
  { name: "ギャンブル", category: "行動依存（参考）", dependence: "中〜高", route: "行動", updated: "2024-01",
    note: "WHO/DSM-5で疾患認定済み。物質ではなく行動依存。日本は公営ギャンブルのみ合法。オンラインカジノは国内からのアクセスで賭博罪（2024年に摘発が激増・2025年法改正でさらに規制強化）",
    JP:"公営のみ合法・オンラインカジノは禁止", US:"州により異なる（多くで合法）", NL:"合法（規制あり）", DE:"合法（規制あり）", PT:"合法（規制あり）", TH:"禁止（一部競馬等は合法）", AU:"合法（規制あり）", CA:"合法（規制あり）", UK:"合法（規制あり）", CN:"マカオのみ合法（本土禁止）", IN:"州により異なる", SA:"禁止（イスラム法）", AE:"禁止（イスラム法）", SG:"合法（規制あり）", KR:"合法（規制あり）", MX:"合法（規制あり）", BR:"合法（2023年〜）", AR:"合法（規制あり）", RU:"特定地域のみ合法", CH:"合法（規制あり）" },
];

const countries = [
  { code: "JP", name: "🇯🇵 日本" },
  { code: "US", name: "🇺🇸 米国" },
  { code: "NL", name: "🇳🇱 オランダ" },
  { code: "DE", name: "🇩🇪 ドイツ" },
  { code: "PT", name: "🇵🇹 ポルトガル" },
  { code: "TH", name: "🇹🇭 タイ" },
  { code: "AU", name: "🇦🇺 豪州" },
  { code: "CA", name: "🇨🇦 カナダ" },
  { code: "UK", name: "🇬🇧 英国" },
  { code: "CN", name: "🇨🇳 中国" },
  { code: "IN", name: "🇮🇳 インド" },
  { code: "SA", name: "🇸🇦 サウジ" },
  { code: "AE", name: "🇦🇪 UAE" },
  { code: "SG", name: "🇸🇬 シンガポール" },
  { code: "KR", name: "🇰🇷 韓国" },
  { code: "MX", name: "🇲🇽 メキシコ" },
  { code: "BR", name: "🇧🇷 ブラジル" },
  { code: "AR", name: "🇦🇷 アルゼンチン" },
  { code: "RU", name: "🇷🇺 ロシア" },
  { code: "CH", name: "🇨🇭 スイス" },
];

const categories = ["すべて", "アルコール", "ニコチン", "カフェイン", "食品", "大麻", "覚醒剤系", "オピオイド", "幻覚剤", "吸入剤", "植物由来", "処方薬", "新精神活性物質", "行動依存（参考）"];

// 判定順序: 死刑 > 非犯罪化 > 処方・医療（純粋） > 禁止/医療可 > 部分合法 > グレー > 禁止 > 合法
const getStatusColor = (status) => {
  if (!status) return "bg-gray-100 text-gray-400";
  if (status.includes("死刑")) return "bg-red-900 text-white";
  if (status.includes("禁止（厳罰）")) return "bg-red-900 text-white";
  if (status.includes("非犯罪化")) return "bg-orange-400 text-white";
  // 純粋な処方・医療のみ（禁止を含まないケース）
  if ((status.includes("処方箋合法") || status.includes("処方箋必要") || status.includes("医療用合法")) && !status.includes("禁止")) return "bg-blue-500 text-white";
  // 禁止だが医療は処方可（「禁止（医療用は処方可）」等）
  if (status.includes("処方可") && status.includes("禁止")) return "bg-purple-600 text-white";
  // 合法と禁止が混在（例：「加熱式のみ合法、液体式は禁止」「医療用合法・娯楽用禁止」）
  if (status.includes("合法") && status.includes("禁止")) return "bg-yellow-500 text-gray-900";
  if (status.includes("グレーゾーン") || status.includes("グレー")) return "bg-yellow-400 text-gray-800";
  if (status.includes("禁止")) return "bg-red-500 text-white";
  if (status.includes("議論") || status.includes("実験中")) return "bg-yellow-400 text-gray-800";
  if (status.includes("容認") || status.includes("コーヒーショップ")) return "bg-green-600 text-white";
  if (status.includes("合法")) return "bg-green-500 text-white";
  return "bg-gray-200 text-gray-700";
};

const getShortStatus = (status) => {
  if (!status) return "-";
  if (status.includes("死刑")) return "禁止★死刑";
  if (status.includes("禁止（厳罰）")) return "禁止★厳罰";
  if (status.includes("非犯罪化")) return "非犯罪化";
  if ((status.includes("処方箋合法") || status.includes("処方箋必要")) && !status.includes("禁止")) return "処方箋のみ";
  if (status.includes("医療用合法") && !status.includes("禁止")) return "医療のみ合法";
  if (status.includes("処方可") && status.includes("禁止")) return "禁止/医療可";
  if (status.includes("禁止（吸引目的）")) return "吸引目的禁止";
  // 合法と禁止が混在 → 部分合法（黄色）
  if (status.includes("合法") && status.includes("禁止")) return "部分合法";
  if (status.includes("グレーゾーン") || status.includes("グレー")) return "グレー";
  if (status.includes("容認") || status.includes("コーヒーショップ")) return "事実上合法";
  if (status.includes("合法（無規制）")) return "合法（規制なし）";
  if (status.includes("合法")) return "合法";
  if (status.includes("禁止")) return "禁止";
  return status.substring(0, 12);
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [selectedCountries, setSelectedCountries] = useState(["JP", "US", "NL", "DE", "PT", "AU", "CA", "UK", "SG"]);
  const [search, setSearch] = useState("");
  const [showDetail, setShowDetail] = useState(null);
  const [showNewOnly, setShowNewOnly] = useState(false);

  const filtered = useMemo(() => {
    return substances.filter(s => {
      if (selectedCategory !== "すべて" && s.category !== selectedCategory) return false;
      if (showNewOnly && !s.newFlag) return false;
      if (search && !s.name.includes(search) && !s.category.includes(search) && !s.note.includes(search)) return false;
      return true;
    });
  }, [selectedCategory, search, showNewOnly]);

  const toggleCountry = (code) => {
    setSelectedCountries(prev =>
      prev.includes(code) ? (prev.length > 1 ? prev.filter(c => c !== code) : prev) : [...prev, code]
    );
  };

  const legend = [
    { color: "bg-green-500", label: "合法" },
    { color: "bg-green-600", label: "事実上合法" },
    { color: "bg-yellow-500", label: "部分合法（一部禁止）" },
    { color: "bg-blue-500", label: "処方箋/医療のみ" },
    { color: "bg-purple-600", label: "禁止/医療可" },
    { color: "bg-orange-400", label: "非犯罪化" },
    { color: "bg-yellow-400", label: "グレーゾーン" },
    { color: "bg-red-500", label: "禁止" },
    { color: "bg-red-900", label: "禁止（厳罰・死刑）" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-4 font-sans">
      <h1 className="text-2xl font-bold mb-1 text-white">🌏 依存性物質 国際合法性マップ</h1>
      <p className="text-gray-400 text-sm">{substances.length}種の依存性物質 × {countries.length}カ国の法的地位</p>

      {/* Data timestamp */}
      <div className="flex flex-wrap gap-2 mt-2 mb-4 text-xs">
        <span className="bg-gray-800 border border-gray-600 px-2 py-1 rounded text-gray-300">
          📅 データ最終確認：<strong className="text-white">2025年2月</strong>（法律は随時変更されます）
        </span>
        <span className="bg-yellow-950 border border-yellow-700 px-2 py-1 rounded text-yellow-300">
          🆕 = 2024年以降に主要な変化があった物質
        </span>
        <span className="bg-gray-900 border border-red-800 px-2 py-1 rounded text-gray-500">
          ⚠️ 参考情報のみ。渡航前は各国の公式情報を必ず確認
        </span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-4">
        {legend.map(l => (
          <span key={l.label} className={`${l.color} text-white text-xs px-2 py-1 rounded`}>{l.label}</span>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 mb-3 items-center">
        <input
          className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-sm text-white placeholder-gray-500 w-48"
          placeholder="物質名・キーワード検索..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button
          onClick={() => setShowNewOnly(!showNewOnly)}
          className={`text-xs px-3 py-1 rounded border transition-colors ${showNewOnly ? "bg-yellow-700 border-yellow-500 text-white" : "bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"}`}
        >
          🆕 2024年以降の変化のみ表示
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1 mb-4">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`text-xs px-2 py-1 rounded border transition-colors ${selectedCategory === c ? "bg-indigo-600 border-indigo-500 text-white" : "bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Country Toggle */}
      <div className="flex flex-wrap gap-1 mb-4">
        <span className="text-xs text-gray-500 self-center mr-1">国を選択:</span>
        {countries.map(c => (
          <button
            key={c.code}
            onClick={() => toggleCountry(c.code)}
            className={`text-xs px-2 py-1 rounded border transition-colors ${selectedCountries.includes(c.code) ? "bg-teal-700 border-teal-500 text-white" : "bg-gray-800 border-gray-700 text-gray-500"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="text-xs border-collapse min-w-full">
          <thead>
            <tr className="bg-gray-800">
              <th className="text-left px-3 py-2 border-b border-gray-700 text-gray-300 min-w-36 sticky left-0 bg-gray-800 z-10">物質</th>
              <th className="text-left px-2 py-2 border-b border-gray-700 text-gray-400 min-w-20">カテゴリ</th>
              <th className="text-left px-2 py-2 border-b border-gray-700 text-gray-400 min-w-16">依存性</th>
              {countries.filter(c => selectedCountries.includes(c.code)).map(c => (
                <th key={c.code} className="px-2 py-2 border-b border-gray-700 text-gray-300 min-w-20 text-center">{c.name}</th>
              ))}
              <th className="text-left px-2 py-2 border-b border-gray-700 text-gray-500 min-w-16">確認日</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr
                key={i}
                className="border-b border-gray-800 hover:bg-gray-800 cursor-pointer transition-colors"
                onClick={() => setShowDetail(showDetail === i ? null : i)}
              >
                <td className="px-3 py-2 font-medium text-white sticky left-0 bg-gray-900 hover:bg-gray-800 border-r border-gray-800">
                  <div className="flex items-center gap-1">
                    {s.newFlag && <span className="text-yellow-400">🆕</span>}
                    <span>{s.name}</span>
                  </div>
                  <div className="text-gray-500">{s.route}</div>
                </td>
                <td className="px-2 py-2 text-gray-400">{s.category}</td>
                <td className="px-2 py-2 text-gray-300">{s.dependence}</td>
                {countries.filter(c => selectedCountries.includes(c.code)).map(c => {
                  const status = s[c.code];
                  return (
                    <td key={c.code} className="px-1 py-1 text-center">
                      <span className={`inline-block text-xs px-1 py-0.5 rounded ${getStatusColor(status)}`}>
                        {getShortStatus(status)}
                      </span>
                    </td>
                  );
                })}
                <td className="px-2 py-2 text-gray-600">{s.updated}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={99} className="text-center py-8 text-gray-500">該当する物質が見つかりません</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail Panel */}
      {showDetail !== null && filtered[showDetail] && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-600 p-4 shadow-2xl z-50 max-h-80 overflow-y-auto">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h2 className="text-lg font-bold text-white">{filtered[showDetail].name}</h2>
              <span className="text-xs text-gray-500">データ確認: {filtered[showDetail].updated}</span>
            </div>
            <button onClick={() => setShowDetail(null)} className="text-gray-400 hover:text-white text-xl ml-4">✕</button>
          </div>
          <p className="text-gray-300 text-sm mb-3">{filtered[showDetail].note}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            {countries.map(c => (
              <div key={c.code} className="flex items-center gap-1">
                <span className="text-xs text-gray-400 w-20 shrink-0">{c.name}</span>
                <span
                  className={`text-xs px-1 py-0.5 rounded flex-1 text-center truncate ${getStatusColor(filtered[showDetail][c.code])}`}
                  title={filtered[showDetail][c.code]}
                >
                  {getShortStatus(filtered[showDetail][c.code])}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-gray-700 pt-3">
            <p className="text-xs text-gray-500 mb-1">詳細（選択中の国）:</p>
            <div className="space-y-1">
              {countries.filter(c => selectedCountries.includes(c.code)).map(c => (
                <div key={c.code} className="text-xs text-gray-400">
                  <span className="text-gray-300">{c.name}</span>: {filtered[showDetail][c.code]}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <p className="text-gray-700 text-xs mt-4">
        ※ 法律は随時変更されます。この情報は参考目的のみです。渡航・ビジネス等の実際の判断には各国の公式情報・専門家にご相談ください。
      </p>
    </div>
  );
}
