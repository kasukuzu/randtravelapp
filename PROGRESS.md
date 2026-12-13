# 日本ルーレット 開発記録

## 1　公開版の調査
基点 main 8448b7d。開発は redesign/travel-roulette-1213 のみ。本番・Pages設定は変更しない。
Codex が公開URLを Chromium 390×844、1440×900 で開き、初期画面・結果を保存（別添 evidence/before*）。開始、訪問、全解除・選択、言語変更を操作。どちらでも初期表示に開始ボタンが入らない。未抽選の結果枠をなくし、地図と操作を先に表示する。
index.html にCSS、Geolonia SVG、JS、地域・県名・紹介文が同居。日本語既定、英中韓対応。地方・県の絞り込み、全選択・解除、未訪問絞り込み、訪問登録、2.6秒の点灯、抽選、検索3種、Yahoo!トラベル・じゃらん広告、共有・コピー、直近履歴を維持する。
preferredLanguage は言語文字列、selectedPrefectures / visitedPrefectures / rouletteHistory は県IDのJSON配列（旧履歴は最大5件・重複可）、unvisitedOnly は true/false の文字列。データ未保存でも利用可能。
次は画面と永続化の設計、実装、QA、独立評価、納品。現時点で新画面は未検証。
