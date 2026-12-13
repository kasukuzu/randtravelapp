# 日本ルーレット 開発記録

## 1　公開版の調査
基点 main 8448b7d。開発は redesign/travel-roulette-1213 のみ。本番・Pages設定は変更しない。
Codex が公開URLを Chromium 390×844、1440×900 で開き、初期画面・結果を保存（別添 evidence/before*）。開始、訪問、全解除・選択、言語変更を操作。どちらでも初期表示に開始ボタンが入らない。未抽選の結果枠をなくし、地図と操作を先に表示する。
index.html にCSS、Geolonia SVG、JS、地域・県名・紹介文が同居。日本語既定、英中韓対応。地方・県の絞り込み、全選択・解除、未訪問絞り込み、訪問登録、2.6秒の点灯、抽選、検索3種、Yahoo!トラベル・じゃらん広告、共有・コピー、直近履歴を維持する。
preferredLanguage は言語文字列、selectedPrefectures / visitedPrefectures / rouletteHistory は県IDのJSON配列（旧履歴は最大5件・重複可）、unvisitedOnly は true/false の文字列。データ未保存でも利用可能。
次は画面と永続化の設計、実装、QA、独立評価、納品。現時点で新画面は未検証。

## 2　設計（前段 cac8f86）
A/B担当 Codex がUI、制御・保存と統合を担当。独立サブエージェント photos（C 写真と許諾）、sights（C 観光・翻訳）、qa（D ブラウザ自動検証）を起動。Eの実機評価は統合後。モデル個別切替なし。
スマホは上から見出し・地図・開始・条件・固定ナビ、PCは地図と操作の見開き。フィルタは確定時反映、地図タップは即時。ハッシュで4ビューと結果、条件を管理。結果の再表示は抽選とは分ける。旧ID配列と並行して日時を保存し、旧履歴に架空の日時を付けない。端末側で抽選を先に確定し、演出は独立。photos.js, sights.js は県IDを共通キーにする。
Geolonia SVG地図は出典とGFDL本文を同梱。既存の文言・地図を抽出し再利用。テストは統合後に行う。

## 3　主要機能（設計 b84de67）
index.html, style.css, logo.svg, flight.svg, fuji.svg, icons.js, labels.js, model.js, app.js, views.js と写真・観光データを統合。初回から実データで結果確認できるようフェーズ4の画面も先行して実装。抽選はcrypto乱数から余りを棄却し先に確定、表示は別途rAFで減速。旧キーに新規 rouletteDates、favoriteTrips を併用。
Chromium の静的配信模擬で390/1440の画面と抽選結果（京都府・青森県）を確認。Dの予備試験で抽選3,828ケース合格。Cの写真は47件のWebPとクレジットをPHOTOS.md、観光スポット141件の参照先をSIGHTS.mdに記録。次は追加画面の保存・操作・見え方を点検。全サイズの合否は未確定。
