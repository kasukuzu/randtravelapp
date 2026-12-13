// Photo credits, source links and localized alt text. See PHOTOS.md for reuse terms.
const photos = {
  "hokkaido": {
    "title": "Biei Blue-pond.jpg",
    "author": "MaedaAkihiko",
    "source": "https://commons.wikimedia.org/wiki/File:Biei_Blue-pond.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "美瑛の白金青い池",
      "en": "Shirogane Blue Pond, Biei",
      "zh": "美瑛白金青池",
      "ko": "비에이의 시로가네 청의 호수"
    }
  },
  "aomori": {
    "title": "Hirosaki Castle Keep Tower 20170329-5.jpg",
    "author": "Suicasmo",
    "source": "https://commons.wikimedia.org/wiki/File:Hirosaki_Castle_Keep_Tower_20170329-5.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "弘前城の天守",
      "en": "Hirosaki Castle keep",
      "zh": "弘前城天守",
      "ko": "히로사키성 천수각"
    }
  },
  "iwate": {
    "title": "Jodogahama Beach (51971544590).jpg",
    "author": "Raita Futo from Tokyo, Japan",
    "source": "https://commons.wikimedia.org/wiki/File:Jodogahama_Beach_(51971544590).jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": {
      "ja": "浄土ヶ浜",
      "en": "Jōdogahama Beach",
      "zh": "净土滨",
      "ko": "조도가하마 해변"
    }
  },
  "miyagi": {
    "title": "211030 Kameshima Matsushima Miyagi pref Japan01n.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:211030_Kameshima_Matsushima_Miyagi_pref_Japan01n.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "松島の亀島",
      "en": "Kameshima Island, Matsushima",
      "zh": "松岛的龟岛",
      "ko": "마쓰시마의 가메시마섬"
    }
  },
  "akita": {
    "title": "Lake Tazawa and Kansa-gū 20210213.jpg",
    "author": "(Tea-making tea) 掬茶",
    "source": "https://commons.wikimedia.org/wiki/File:Lake_Tazawa_and_Kansa-g%C5%AB_20210213.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "田沢湖と浮木神社",
      "en": "Lake Tazawa and Kansagū Shrine",
      "zh": "田泽湖与浮木神社",
      "ko": "다자와호와 간사구 신사"
    }
  },
  "yamagata": {
    "title": "Afternoon in Ginzan Onsen Town in January 2022 A.jpg",
    "author": "さかおり",
    "source": "https://commons.wikimedia.org/wiki/File:Afternoon_in_Ginzan_Onsen_Town_in_January_2022_A.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "雪の銀山温泉",
      "en": "Ginzan Onsen in the snow",
      "zh": "雪中的银山温泉",
      "ko": "눈 덮인 긴잔 온천"
    }
  },
  "fukushima": {
    "title": "Ouchijuku town like Edo era - panoramio.jpg",
    "author": "MAKIKO OMOKAWA",
    "source": "https://commons.wikimedia.org/wiki/File:Ouchijuku_town_like_Edo_era_-_panoramio.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "大内宿の茅葺き屋根",
      "en": "Thatched roofs of Ōuchi-juku",
      "zh": "大内宿的茅草屋顶",
      "ko": "오우치주쿠의 초가지붕"
    }
  },
  "ibaraki": {
    "title": "2025 Hitachi Seaside Park 2.jpg",
    "author": "Kakidai",
    "source": "https://commons.wikimedia.org/wiki/File:2025_Hitachi_Seaside_Park_2.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "国営ひたち海浜公園のネモフィラ",
      "en": "Baby blue eyes at Hitachi Seaside Park",
      "zh": "国营常陆海滨公园的喜林草花海",
      "ko": "히타치 해변공원의 네모필라"
    }
  },
  "tochigi": {
    "title": "Lake chuzenji and kegon waterfall.jpg",
    "author": "Uraomote yamaneko",
    "source": "https://commons.wikimedia.org/wiki/File:Lake_chuzenji_and_kegon_waterfall.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "華厳の滝と中禅寺湖",
      "en": "Kegon Falls and Lake Chūzenji",
      "zh": "华严瀑布与中禅寺湖",
      "ko": "게곤 폭포와 주젠지호"
    }
  },
  "gunma": {
    "title": "Yubatake (14308957671).jpg",
    "author": "hoge asdf",
    "source": "https://commons.wikimedia.org/wiki/File:Yubatake_(14308957671).jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": {
      "ja": "草津温泉の湯畑",
      "en": "Yubatake at Kusatsu Onsen",
      "zh": "草津温泉的汤畑",
      "ko": "구사쓰 온천의 유바타케"
    }
  },
  "saitama": {
    "title": "TokiNoKane Kawagoe 2013Feb.JPG",
    "author": "Kentagon",
    "source": "https://commons.wikimedia.org/wiki/File:TokiNoKane_Kawagoe_2013Feb.JPG",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "川越の時の鐘",
      "en": "Toki no Kane bell tower in Kawagoe",
      "zh": "川越的时之钟",
      "ko": "가와고에의 도키노카네 종탑"
    }
  },
  "chiba": {
    "title": "Jigou-nozoki 2013-08-07 (9461737847).jpg",
    "author": "Guilhem Vellut from Annecy, France",
    "source": "https://commons.wikimedia.org/wiki/File:Jigou-nozoki_2013-08-07_(9461737847).jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": {
      "ja": "鋸山の地獄のぞき",
      "en": "Jigoku Nozoki lookout, Mount Nokogiri",
      "zh": "锯山的地狱窥视台",
      "ko": "노코기리야마의 지고쿠노조키 전망대"
    }
  },
  "tokyo": {
    "title": "Tokyo Tower Afterglow.JPG",
    "author": "Kakidai",
    "source": "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_Afterglow.JPG",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "夕暮れの東京タワー",
      "en": "Tokyo Tower at dusk",
      "zh": "黄昏中的东京塔",
      "ko": "해 질 무렵의 도쿄 타워"
    }
  },
  "kanagawa": {
    "title": "Minato Mirai In Blue.jpg",
    "author": "akumach from Kawasaki City, Japan",
    "source": "https://commons.wikimedia.org/wiki/File:Minato_Mirai_In_Blue.jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0/",
    "alt": {
      "ja": "横浜みなとみらいの夜景",
      "en": "Yokohama’s Minato Mirai at night",
      "zh": "横滨港未来夜景",
      "ko": "요코하마 미나토미라이의 야경"
    }
  },
  "niigata": {
    "title": "Find47 Niigata-A Gorge dyed with autumn colors. (Kiyotsu Gorge, Tsunan Town) -m.jpg",
    "author": "Koichi_Hayakawa / FIND/47",
    "source": "https://commons.wikimedia.org/wiki/File:Find47_Niigata-A_Gorge_dyed_with_autumn_colors._(Kiyotsu_Gorge,_Tsunan_Town)_-m.jpg",
    "license": "CC BY 4.0",
    "url": "https://creativecommons.org/licenses/by/4.0/",
    "alt": {
      "ja": "紅葉の清津峡",
      "en": "Autumn colors in Kiyotsu Gorge",
      "zh": "清津峡的秋色",
      "ko": "기요쓰 협곡의 단풍"
    }
  },
  "toyama": {
    "title": "Lake Kurobe 1-1.jpg",
    "author": "柑橘類",
    "source": "https://commons.wikimedia.org/wiki/File:Lake_Kurobe_1-1.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "黒部湖",
      "en": "Lake Kurobe",
      "zh": "黑部湖",
      "ko": "구로베호"
    }
  },
  "ishikawa": {
    "title": "Kenroku-en in Summer.jpg",
    "author": "Danny With Love (DannyWithLove)",
    "source": "https://commons.wikimedia.org/wiki/File:Kenroku-en_in_Summer.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "夏の兼六園",
      "en": "Kenroku-en Garden in summer",
      "zh": "夏日的兼六园",
      "ko": "여름의 겐로쿠엔"
    }
  },
  "fukui": {
    "title": "Japan Tojinbo02n4592.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:Japan_Tojinbo02n4592.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "東尋坊の断崖",
      "en": "Cliffs of Tōjinbō",
      "zh": "东寻坊的悬崖",
      "ko": "도진보 절벽"
    }
  },
  "yamanashi": {
    "title": "Fuji Kawaguchi 357.JPG",
    "author": "Marion & Christoph Aistleitner",
    "source": "https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": {
      "ja": "河口湖から望む富士山",
      "en": "Mount Fuji across Lake Kawaguchi",
      "zh": "从河口湖远眺富士山",
      "ko": "가와구치호 너머로 보이는 후지산"
    }
  },
  "nagano": {
    "title": "Kamikochi - Kamikochi6538.jpg",
    "author": "lumoplank",
    "source": "https://commons.wikimedia.org/wiki/File:Kamikochi_-_Kamikochi6538.jpg",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": {
      "ja": "秋の上高地",
      "en": "Kamikōchi in autumn",
      "zh": "秋日的上高地",
      "ko": "가을의 가미코치"
    }
  },
  "gifu": {
    "title": "Ogi Shirakawa-gō, Gifu, Japan.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:Ogi_Shirakawa-g%C5%8D,_Gifu,_Japan.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "白川郷の合掌造り集落",
      "en": "Thatched farmhouses in Shirakawa-gō",
      "zh": "白川乡的合掌造村落",
      "ko": "시라카와고의 갓쇼즈쿠리 마을"
    }
  },
  "shizuoka": {
    "title": "三保の松原, Miho no matsubara - panoramio.jpg",
    "author": "xe zna",
    "source": "https://commons.wikimedia.org/wiki/File:%E4%B8%89%E4%BF%9D%E3%81%AE%E6%9D%BE%E5%8E%9F,_Miho_no_matsubara_-_panoramio.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "三保松原から望む富士山",
      "en": "Mount Fuji from Miho no Matsubara",
      "zh": "从三保松原远眺富士山",
      "ko": "미호노마쓰바라에서 바라본 후지산"
    }
  },
  "aichi": {
    "title": "Burg Nagoya Mai 2026.jpg",
    "author": "Fckmarcsaar",
    "source": "https://commons.wikimedia.org/wiki/File:Burg_Nagoya_Mai_2026.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "名古屋城",
      "en": "Nagoya Castle",
      "zh": "名古屋城",
      "ko": "나고야성"
    }
  },
  "mie": {
    "title": "Meoto Iwa at dusk.jpg",
    "author": "Emilinho~enwiki",
    "source": "https://commons.wikimedia.org/wiki/File:Meoto_Iwa_at_dusk.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "夕暮れの夫婦岩",
      "en": "Meoto Iwa rocks at dusk",
      "zh": "黄昏中的夫妇岩",
      "ko": "해 질 무렵의 메오토이와"
    }
  },
  "shiga": {
    "title": "Hikone-jō.jpg",
    "author": "Dekimasu at English Wikipedia",
    "source": "https://commons.wikimedia.org/wiki/File:Hikone-j%C5%8D.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "彦根城",
      "en": "Hikone Castle",
      "zh": "彦根城",
      "ko": "히코네성"
    }
  },
  "kyoto": {
    "title": "Kiyomizu.jpg",
    "author": "Jordy Meow",
    "source": "https://commons.wikimedia.org/wiki/File:Kiyomizu.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "清水寺の舞台",
      "en": "The wooden stage of Kiyomizu-dera",
      "zh": "清水寺的清水舞台",
      "ko": "기요미즈데라의 목조 무대"
    }
  },
  "osaka": {
    "title": "Osaka Castle 03bs3200.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:Osaka_Castle_03bs3200.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "街並みに映える大阪城",
      "en": "Osaka Castle against the city skyline",
      "zh": "大阪城与城市天际线",
      "ko": "도심 속 오사카성"
    }
  },
  "hyogo": {
    "title": "Himeji castle in may 2015.jpg",
    "author": "Nikos Kitsakis",
    "source": "https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "姫路城",
      "en": "Himeji Castle",
      "zh": "姬路城",
      "ko": "히메지성"
    }
  },
  "nara": {
    "title": "Deer at nara park 1.jpg",
    "author": "Ian G Shingler",
    "source": "https://commons.wikimedia.org/wiki/File:Deer_at_nara_park_1.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "奈良公園の鹿と石灯籠",
      "en": "Deer and stone lanterns in Nara Park",
      "zh": "奈良公园的鹿与石灯笼",
      "ko": "나라공원의 사슴과 석등"
    }
  },
  "wakayama": {
    "title": "Seiganto-ji Three-storied Pagoda and Nachi Falls.jpg",
    "author": "Suikotei",
    "source": "https://commons.wikimedia.org/wiki/File:Seiganto-ji_Three-storied_Pagoda_and_Nachi_Falls.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "青岸渡寺の三重塔と那智の滝",
      "en": "Seiganto-ji pagoda and Nachi Falls",
      "zh": "青岸渡寺三重塔与那智瀑布",
      "ko": "세이간토지 삼층탑과 나치 폭포"
    }
  },
  "tottori": {
    "title": "Tottori-Sakyu Tottori Japan.JPG",
    "author": "Hashi photo",
    "source": "https://commons.wikimedia.org/wiki/File:Tottori-Sakyu_Tottori_Japan.JPG",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "鳥取砂丘",
      "en": "Tottori Sand Dunes",
      "zh": "鸟取沙丘",
      "ko": "돗토리 사구"
    }
  },
  "shimane": {
    "title": "080720 Matsue Castle Matsue Shimane pref Japan01s.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:080720_Matsue_Castle_Matsue_Shimane_pref_Japan01s.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "松江城",
      "en": "Matsue Castle",
      "zh": "松江城",
      "ko": "마쓰에성"
    }
  },
  "okayama": {
    "title": "250505 Korakuen Okayama Japan06s3.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:250505_Korakuen_Okayama_Japan06s3.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "岡山後楽園",
      "en": "Okayama Kōraku-en Garden",
      "zh": "冈山后乐园",
      "ko": "오카야마 고라쿠엔"
    }
  },
  "hiroshima": {
    "title": "Tori gate 01.jpg",
    "author": "Dariusz Jemielniak (\"Pundit\")",
    "source": "https://commons.wikimedia.org/wiki/File:Tori_gate_01.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "嚴島神社の大鳥居",
      "en": "The great torii gate of Itsukushima Shrine",
      "zh": "严岛神社的大鸟居",
      "ko": "이쓰쿠시마 신사의 대형 도리이"
    }
  },
  "yamaguchi": {
    "title": "Iwakuni, ponte kintai-kyo, 03,0.jpg",
    "author": "Sailko",
    "source": "https://commons.wikimedia.org/wiki/File:Iwakuni,_ponte_kintai-kyo,_03,0.jpg",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0/",
    "alt": {
      "ja": "岩国の錦帯橋",
      "en": "Kintai Bridge in Iwakuni",
      "zh": "岩国锦带桥",
      "ko": "이와쿠니의 긴타이교"
    }
  },
  "tokushima": {
    "title": "Naruto Whirlpools taken 4-21-2008.jpg",
    "author": "Hellbuny",
    "source": "https://commons.wikimedia.org/wiki/File:Naruto_Whirlpools_taken_4-21-2008.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "鳴門の渦潮",
      "en": "Naruto whirlpools",
      "zh": "鸣门漩涡",
      "ko": "나루토의 소용돌이"
    }
  },
  "kagawa": {
    "title": "Ritsurin park16s3200.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:Ritsurin_park16s3200.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "栗林公園",
      "en": "Ritsurin Garden",
      "zh": "栗林公园",
      "ko": "리쓰린 공원"
    }
  },
  "ehime": {
    "title": "Dogo onsen honkan long exposure.jpg",
    "author": "Japanexperterna.se",
    "source": "https://commons.wikimedia.org/wiki/File:Dogo_onsen_honkan_long_exposure.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "夜の道後温泉本館",
      "en": "Dōgo Onsen Honkan at night",
      "zh": "夜幕下的道后温泉本馆",
      "ko": "도고 온천 본관의 야경"
    }
  },
  "kochi": {
    "title": "Kochi Katsurahama Daytime 3.JPG",
    "author": "京浜にけ",
    "source": "https://commons.wikimedia.org/wiki/File:Kochi_Katsurahama_Daytime_3.JPG",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "桂浜の海岸",
      "en": "Katsurahama Beach",
      "zh": "桂滨海岸",
      "ko": "가쓰라하마 해변"
    }
  },
  "fukuoka": {
    "title": "Dazaifu Tenmangu 03.jpg",
    "author": "STA3816",
    "source": "https://commons.wikimedia.org/wiki/File:Dazaifu_Tenmangu_03.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "太宰府天満宮の楼門",
      "en": "The gate of Dazaifu Tenmangū Shrine",
      "zh": "太宰府天满宫的楼门",
      "ko": "다자이후 덴만구의 누문"
    }
  },
  "saga": {
    "title": "唐津城 - panoramio.jpg",
    "author": "mahlervv",
    "source": "https://commons.wikimedia.org/wiki/File:%E5%94%90%E6%B4%A5%E5%9F%8E_-_panoramio.jpg",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0/",
    "alt": {
      "ja": "桜と唐津城",
      "en": "Karatsu Castle and cherry blossoms",
      "zh": "樱花与唐津城",
      "ko": "벚꽃과 가라쓰성"
    }
  },
  "nagasaki": {
    "title": "Nagasaki City view from Hamahira01s3.jpg",
    "author": "663highland",
    "source": "https://commons.wikimedia.org/wiki/File:Nagasaki_City_view_from_Hamahira01s3.jpg",
    "license": "CC BY 2.5",
    "url": "https://creativecommons.org/licenses/by/2.5/",
    "alt": {
      "ja": "浜平から見た夕暮れの長崎港",
      "en": "Nagasaki Harbor at dusk from Hamahira",
      "zh": "从滨平远望黄昏的长崎港",
      "ko": "하마히라에서 본 해 질 무렵의 나가사키항"
    }
  },
  "kumamoto": {
    "title": "Mount-Aso-Naka-dake.jpg",
    "author": "Igorberger",
    "source": "https://commons.wikimedia.org/wiki/File:Mount-Aso-Naka-dake.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": {
      "ja": "阿蘇中岳の火口",
      "en": "Nakadake crater on Mount Aso",
      "zh": "阿苏中岳的火山口",
      "ko": "아소산 나카다케 분화구"
    }
  },
  "oita": {
    "title": "180131 Umi-Jigoku.jpg",
    "author": "Totti",
    "source": "https://commons.wikimedia.org/wiki/File:180131_Umi-Jigoku.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "別府の海地獄",
      "en": "Umi Jigoku hot spring in Beppu",
      "zh": "别府的海地狱温泉",
      "ko": "벳푸의 우미지고쿠 온천"
    }
  },
  "miyazaki": {
    "title": "TakachihokyoWithManaiFalls.JPG",
    "author": "Ippukucho",
    "source": "https://commons.wikimedia.org/wiki/File:TakachihokyoWithManaiFalls.JPG",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0/",
    "alt": {
      "ja": "高千穂峡と真名井の滝",
      "en": "Takachiho Gorge and Manai Falls",
      "zh": "高千穗峡与真名井瀑布",
      "ko": "다카치호 협곡과 마나이 폭포"
    }
  },
  "kagoshima": {
    "title": "Sakurajima55.jpg",
    "author": "TANAKA Juuyoh",
    "source": "https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0/",
    "alt": {
      "ja": "海越しに望む桜島",
      "en": "Sakurajima across the bay",
      "zh": "隔海远眺樱岛",
      "ko": "바다 너머로 보이는 사쿠라지마"
    }
  },
  "okinawa": {
    "title": "Kabira-Bay-Kabira-park-2019.jpg",
    "author": "Tokyo-Good",
    "source": "https://commons.wikimedia.org/wiki/File:Kabira-Bay-Kabira-park-2019.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": {
      "ja": "石垣島の川平湾",
      "en": "Kabira Bay on Ishigaki Island",
      "zh": "石垣岛的川平湾",
      "ko": "이시가키섬의 가비라만"
    }
  }
};
