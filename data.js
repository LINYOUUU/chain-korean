const units = [
    {
        id: 1,
        title: "Unit 1: The Basics (Water, Drink, Cold)",
        nodes: [
            {
                id: "u1-n1",
                type: "study",
                nodeType: "word",
                korean: "물",
                koreanSegments: [{ text: "물", color: "red" }],
                audioId: "u1-n1",
                pronunciation: "[mul]",
                meaning: "水",
                details: `在韩国文化中，餐厅通常不分冬夏，一入座就会免费提供冰水（얼음물）。韩国人即使在冬天也非常喜欢喝冰水，这被称为"얼죽아"（冻死也要喝冰）文化。`,
                examples: [
                    { korean: "찬물", meaning: "冷水" },
                    { korean: "뜨거운물", meaning: "热水" }
                ]
            },
            {
                id: "u1-n2",
                type: "quiz",
                nodeType: "word",
                korean: "물",
                koreanSegments: [{ text: "물", color: "red" }],
                audioId: "u1-n2",
                pronunciation: null,
                meaning: "水",
                options: ["水", "牛奶", "果汁"],
                correctOption: "水",
            },
            {
                id: "u1-n3",
                type: "study",
                nodeType: "phrase",
                korean: "물을 마시다",
                koreanSegments: [
                    { text: "물", color: "green" },
                    { text: "을 ", color: "grey" },
                    { text: "마시다", color: "red" }
                ],
                audioId: "u1-n3",
                pronunciation: "[mur-eul masida]",
                meaning: "喝水",
                details: `"을/를"是宾格助词，附在名词后表示宾语。"물"有韵尾，所以加"을"；"마시다"是动词原形，意为"喝"。`,
                examples: []
            },
            {
                id: "u1-n4",
                type: "quiz",
                nodeType: "phrase",
                korean: "물을 마시다",
                koreanSegments: [
                    { text: "물", color: "green" },
                    { text: "을 ", color: "grey" },
                    { text: "마시다", color: "red" }
                ],
                audioId: "u1-n4",
                pronunciation: null,
                meaning: "喝水",
                options: ["喝水", "喝果汁", "喝牛奶"],
                correctOption: "喝水",
            },
            {
                id: "u1-n5",
                type: "study",
                nodeType: "word",
                korean: "마시다",
                koreanSegments: [{ text: "마시다", color: "red" }],
                audioId: "u1-n5",
                pronunciation: "[masida]",
                meaning: "喝",
                details: `"마시다"不仅用于喝水、喝咖啡，在韩国语境中也高频用于喝酒（술을 마시다）。在韩国，下班后的饮酒聚餐（회식）是非常重要的职场纽带。`,
                examples: [
                    { korean: "커피를 마시다", meaning: "喝咖啡" }
                ]
            },
            {
                id: "u1-n6",
                type: "quiz",
                nodeType: "word",
                korean: "마시다",
                koreanSegments: [{ text: "마시다", color: "red" }],
                audioId: "u1-n6",
                pronunciation: null,
                meaning: "喝",
                options: ["吃饭", "喝", "看"],
                correctOption: "喝",
            },
            {
                id: "u1-n7",
                type: "study",
                nodeType: "phrase",
                korean: "커피를 마시다",
                koreanSegments: [
                    { text: "커피", color: "red" },
                    { text: "를 ", color: "grey" },
                    { text: "마시다", color: "green" }
                ],
                audioId: "u1-n7",
                pronunciation: "[keo-pi-reul masida]",
                meaning: "喝咖啡",
                details: `"커피"是咖啡（Coffee的外来词），没有韵尾，所以宾格助词加"를"。韩国是世界上人均咖啡消费量最高的国家之一。`,
                examples: []
            },
            {
                id: "u1-n8",
                type: "quiz",
                nodeType: "phrase",
                korean: "커피를 마시다",
                koreanSegments: [
                    { text: "커피", color: "red" },
                    { text: "를 ", color: "grey" },
                    { text: "마시다", color: "green" }
                ],
                audioId: "u1-n8",
                pronunciation: null,
                meaning: "喝咖啡",
                options: ["喝牛奶", "喝果汁", "喝咖啡"],
                correctOption: "喝咖啡",
            },
            {
                id: "u1-n9",
                type: "study",
                nodeType: "word",
                korean: "커피",
                koreanSegments: [{ text: "커피", color: "red" }],
                audioId: "u1-n9",
                pronunciation: "[keo-pi]",
                meaning: "咖啡",
                details: `"아메리카노"（美式咖啡）是最受欢迎的种类，特别是"아아"（아이스 아메리카노的缩写，冰美式）。`,
                examples: [
                    { korean: "아이스 커피", meaning: "冰咖啡" }
                ]
            },
            {
                id: "u1-n10",
                type: "quiz",
                nodeType: "word",
                korean: "커피",
                koreanSegments: [{ text: "커피", color: "red" }],
                audioId: "u1-n10",
                pronunciation: null,
                meaning: "咖啡",
                options: ["果汁", "咖啡", "水"],
                correctOption: "咖啡",
            },
            {
                id: "u1-n11",
                type: "study",
                nodeType: "phrase",
                korean: "따뜻한 커피",
                koreanSegments: [
                    { text: "따뜻한 ", color: "red" },
                    { text: "커피", color: "green" }
                ],
                audioId: "u1-n11",
                pronunciation: "[tta-tteut-han keo-pi]",
                meaning: "热咖啡",
                details: `"따뜻한"是形容词"따뜻하다"（温暖的/热的）的冠词形，用来修饰后面的名词。`,
                examples: []
            },
            {
                id: "u1-n12",
                type: "quiz",
                nodeType: "phrase",
                korean: "따뜻한 开啡",
                koreanSegments: [
                    { text: "따뜻한 ", color: "red" },
                    { text: "커피", color: "green" }
                ],
                audioId: "u1-n12",
                pronunciation: null,
                meaning: "热咖啡",
                options: ["冰咖啡", "热茶", "热咖啡"],
                correctOption: "热咖啡",
            },
            {
                id: "u1-n13",
                type: "study",
                nodeType: "word",
                korean: "따뜻하다",
                koreanSegments: [{ text: "따뜻하다", color: "red" }],
                audioId: "u1-n13",
                pronunciation: "[tta-tteut-ha-da]",
                meaning: "温暖/热",
                details: `相较于描述物体烫的"뜨겁达"，"따뜻하达"更多用于描述令人感到舒适的温暖温度。`,
                examples: [
                    { korean: "따뜻한 물", meaning: "温水" }
                ]
            },
            {
                id: "u1-n14",
                type: "quiz",
                nodeType: "word",
                korean: "따뜻하다",
                koreanSegments: [{ text: "따뜻하다", color: "red" }],
                audioId: "u1-n14",
                pronunciation: null,
                meaning: "温暖/热",
                options: ["冷", "温暖/热", "冰"],
                correctOption: "温暖/热",
            },
            {
                id: "u1-n15",
                type: "study",
                nodeType: "phrase",
                korean: "따뜻한 차",
                koreanSegments: [
                    { text: "따뜻한 ", color: "green" },
                    { text: "차", color: "red" }
                ],
                audioId: "u1-n15",
                pronunciation: "[tta-tteut-han cha]",
                meaning: "热茶",
                details: `"차"是茶。在韩国，除了绿茶，还有很多传统的健康果茶，如"유자차"（柚子茶）、"인삼차"（人参茶）。`,
                examples: []
            },
            {
                id: "u1-n16",
                type: "quiz",
                nodeType: "phrase",
                korean: "따뜻한 차",
                koreanSegments: [
                    { text: "따뜻한 ", color: "green" },
                    { text: "차", color: "red" }
                ],
                audioId: "u1-n16",
                pronunciation: null,
                meaning: "热茶",
                options: ["热茶", "冰茶", "热咖啡"],
                correctOption: "热茶",
            },
            {
                id: "u1-n17",
                type: "study",
                nodeType: "word",
                korean: "차",
                koreanSegments: [{ text: "차", color: "red" }],
                audioId: "u1-n17",
                pronunciation: "[cha]",
                meaning: "茶",
                details: `有趣的是，"차"也是汽车的意思（汉字词"车"），通过上下文可以轻松区分。`,
                examples: [
                    { korean: "녹차", meaning: "绿茶" }
                ]
            },
            {
                id: "u1-n18",
                type: "quiz",
                nodeType: "word",
                korean: "차",
                koreanSegments: [{ text: "차", color: "red" }],
                audioId: "u1-n18",
                pronunciation: null,
                meaning: "茶",
                options: ["水", "咖啡", "茶"],
                correctOption: "茶",
            }
        ]
    },
    {
        id: 2,
        title: "Unit 2: Food & Flavors (Rice, Eat, Meat)",
        nodes: [
            {
                id: "u2-n1",
                type: "study",
                nodeType: "word",
                korean: "밥",
                koreanSegments: [{ text: "밥", color: "red" }],
                audioId: "u2-n1",
                pronunciation: "[bap]",
                meaning: "饭 / 米饭",
                details: `在韩国文化中，"밥"不仅指米饭，也可以指代一顿饭。韩国人打招呼时常问"밥 먹었어요?"（吃饭了吗？），以此表达对对方的关心。`,
                examples: [
                    { korean: "국밥", meaning: "汤饭" },
                    { korean: "비빔밥", meaning: "拌饭" }
                ]
            },
            {
                id: "u2-n2",
                type: "quiz",
                nodeType: "word",
                korean: "밥",
                koreanSegments: [{ text: "밥", color: "red" }],
                audioId: "u2-n2",
                pronunciation: null,
                meaning: "饭",
                options: ["水", "饭", "咖啡"],
                correctOption: "饭",
            },
            {
                id: "u2-n3",
                type: "study",
                nodeType: "phrase",
                korean: "밥을 먹다",
                koreanSegments: [
                    { text: "밥", color: "green" },
                    { text: "을 ", color: "grey" },
                    { text: "먹다", color: "red" }
                ],
                audioId: "u2-n3",
                pronunciation: "[bab-eul meok-da]",
                meaning: "吃饭",
                details: `"을/를"是宾格助词。"밥"有韵尾，后接"을"；"먹다"是动词原形，意为"吃"。`,
                examples: []
            },
            {
                id: "u2-n4",
                type: "quiz",
                nodeType: "phrase",
                korean: "밥을 먹다",
                koreanSegments: [
                    { text: "밥", color: "green" },
                    { text: "을 ", color: "grey" },
                    { text: "먹다", color: "red" }
                ],
                audioId: "u2-n4",
                pronunciation: null,
                meaning: "吃饭",
                options: ["喝水", "吃饭", "喝咖啡"],
                correctOption: "吃饭",
            },
            {
                id: "u2-n5",
                type: "study",
                nodeType: "word",
                korean: "먹다",
                koreanSegments: [{ text: "먹다", color: "red" }],
                audioId: "u2-n5",
                pronunciation: "[meok-da]",
                meaning: "吃",
                details: `这是一个最基本的动词。在韩国，吃饭前通常会说"잘 먹겠습니다"（我会好好享用的），借此表达对准备食物的人的感谢。`,
                examples: [
                    { korean: "많이 먹다", meaning: "多吃" }
                ]
            },
            {
                id: "u2-n6",
                type: "quiz",
                nodeType: "word",
                korean: "먹다",
                koreanSegments: [{ text: "먹다", color: "red" }],
                audioId: "u2-n6",
                pronunciation: null,
                meaning: "吃",
                options: ["喝", "看", "吃"],
                correctOption: "吃",
            },
            {
                id: "u2-n7",
                type: "study",
                nodeType: "phrase",
                korean: "고기를 먹다",
                koreanSegments: [
                    { text: "고기", color: "red" },
                    { text: "를 ", color: "grey" },
                    { text: "먹다", color: "green" }
                ],
                audioId: "u2-n7",
                pronunciation: "[go-gi-reul meok-da]",
                meaning: "吃肉",
                details: `"고기"没有韵尾，所以宾格助词用"를"。"韩式烤肉"（고기구이）是韩国最具代表性的饮食文化之一。`,
                examples: []
            },
            {
                id: "u2-n8",
                type: "quiz",
                nodeType: "phrase",
                korean: "고기를 먹다",
                koreanSegments: [
                    { text: "고기", color: "red" },
                    { text: "를 ", color: "grey" },
                    { text: "먹다", color: "green" }
                ],
                audioId: "u2-n8",
                pronunciation: null,
                meaning: "吃肉",
                options: ["吃饭", "吃肉", "吃泡菜"],
                correctOption: "吃肉",
            },
            {
                id: "u2-n9",
                type: "study",
                nodeType: "word",
                korean: "고기",
                koreanSegments: [{ text: "고기", color: "red" }],
                audioId: "u2-n9",
                pronunciation: "[go-gi]",
                meaning: "肉",
                details: `在语境中通常指猪肉（돼지고기）或牛肉（소고기）。最受欢迎的烤肉种类是五花肉（삼겹살）。`,
                examples: [
                    { korean: "닭고기", meaning: "鸡肉" }
                ]
            },
            {
                id: "u2-n10",
                type: "quiz",
                nodeType: "word",
                korean: "고기",
                koreanSegments: [{ text: "고기", color: "red" }],
                audioId: "u2-n10",
                pronunciation: null,
                meaning: "肉",
                options: ["水", "饭", "肉"],
                correctOption: "肉",
            },
            {
                id: "u2-n11",
                type: "study",
                nodeType: "phrase",
                korean: "맛있는 고기",
                koreanSegments: [
                    { text: "맛있는 ", color: "red" },
                    { text: "고기", color: "green" }
                ],
                audioId: "u2-n11",
                pronunciation: "[ma-sin-neun go-gi]",
                meaning: "好吃的肉",
                details: `"맛있는"是形容词"맛있다"（好吃）的冠形词形式，用来修饰后面的名词"고기"。`,
                examples: []
            },
            {
                id: "u2-n12",
                type: "quiz",
                nodeType: "phrase",
                korean: "맛있는 고기",
                koreanSegments: [
                    { text: "맛있는 ", color: "red" },
                    { text: "고기", color: "green" }
                ],
                audioId: "u2-n12",
                pronunciation: null,
                meaning: "好吃的肉",
                options: ["热的肉", "好吃的肉", "好吃的饭"],
                correctOption: "好吃的肉",
            },
            {
                id: "u2-n13",
                type: "study",
                nodeType: "word",
                korean: "맛있다",
                koreanSegments: [{ text: "맛있다", color: "red" }],
                audioId: "u2-n13",
                pronunciation: "[ma-sit-da / ma-din-nda]",
                meaning: "好吃 / 美味",
                details: `由"맛"（味道）和"있다"（有）组合而成，字面意思是"有味道"，引申为"美味"。相反词是"맛없다"（难吃）。`,
                examples: [
                    { korean: "진짜 맛있다", meaning: "真好吃" }
                ]
            },
            {
                id: "u2-n14",
                type: "quiz",
                nodeType: "word",
                korean: "맛있다",
                koreanSegments: [{ text: "맛있다", color: "red" }],
                audioId: "u2-n14",
                pronunciation: null,
                meaning: "好吃 / 美味",
                options: ["温暖", "难吃", "好吃"],
                correctOption: "好吃",
            },
            {
                id: "u2-n15",
                type: "study",
                nodeType: "phrase",
                korean: "맛있는 김치",
                koreanSegments: [
                    { text: "맛있는 ", color: "green" },
                    { text: "김치", color: "red" }
                ],
                audioId: "u2-n15",
                pronunciation: "[ma-sin-neun gim-chi]",
                meaning: "好吃的泡菜",
                details: `韩国人几乎每顿饭都离不开泡菜。发酵良好的泡菜酸酸脆脆，被认为是绝佳的配菜。`,
                examples: []
            },
            {
                id: "u2-n16",
                type: "quiz",
                nodeType: "phrase",
                korean: "맛있는 김치",
                koreanSegments: [
                    { text: "맛있는 ", color: "green" },
                    { text: "김치", color: "red" }
                ],
                audioId: "u2-n16",
                pronunciation: null,
                meaning: "好吃的泡菜",
                options: ["好吃的肉", "辣的泡菜", "好吃的泡菜"],
                correctOption: "好吃的泡菜",
            },
            {
                id: "u2-n17",
                type: "study",
                nodeType: "word",
                korean: "김치",
                koreanSegments: [{ text: "김치", color: "red" }],
                audioId: "u2-n17",
                pronunciation: "[gim-chi]",
                meaning: "泡菜",
                details: `韩国国民美食，种类繁多。每年初冬，韩国家庭还会聚集在一起制作足量供一年食用的泡菜，这被称为"김장"（越冬泡菜）。`,
                examples: [
                    { korean: "김치찌개", meaning: "泡菜汤" }
                ]
            },
            {
                id: "u2-n18",
                type: "quiz",
                nodeType: "word",
                korean: "김치",
                koreanSegments: [{ text: "김치", color: "red" }],
                audioId: "u2-n18",
                pronunciation: null,
                meaning: "泡菜",
                options: ["泡菜", "肉", "饭"],
                correctOption: "泡菜",
            }
        ]
    },
    {
        id: 3,
        title: "Unit 3: Locations & Movement (School, Go, Come)",
        nodes: [
            {
                id: "u3-n1",
                type: "study",
                nodeType: "word",
                korean: "학교",
                koreanSegments: [{ text: "학교", color: "red" }],
                audioId: "u3-n1",
                pronunciation: "[hak-gyo]",
                meaning: "学校",
                details: `汉字词"学校"。韩国的学制与中国相似（6-3-3制），不过高考（수능）竞争极其激烈，被称为"改变命运的考试"。`,
                examples: [
                    { korean: "대학교", meaning: "大学" },
                    { korean: "고등학교", meaning: "高中" }
                ]
            },
            {
                id: "u3-n2",
                type: "quiz",
                nodeType: "word",
                korean: "학교",
                koreanSegments: [{ text: "학교", color: "red" }],
                audioId: "u3-n2",
                pronunciation: null,
                meaning: "学校",
                options: ["公司", "学校", "家"],
                correctOption: "学校",
            },
            {
                id: "u3-n3",
                type: "study",
                nodeType: "phrase",
                korean: "학교에 가다",
                koreanSegments: [
                    { text: "학교", color: "green" },
                    { text: "에 ", color: "grey" },
                    { text: "가다", color: "red" }
                ],
                audioId: "u3-n3",
                pronunciation: "[hak-gyo-e ga-da]",
                meaning: "去学校 / 上学",
                details: `"에"是表示方向、目的地的助词；"가다"是动词原形"去"。连在一起就是去某个地方的方向。`,
                examples: []
            },
            {
                id: "u3-n4",
                type: "quiz",
                nodeType: "phrase",
                korean: "학교에 가다",
                koreanSegments: [
                    { text: "학교", color: "green" },
                    { text: "에 ", color: "grey" },
                    { text: "가다", color: "red" }
                ],
                audioId: "u3-n4",
                pronunciation: null,
                meaning: "去学校",
                options: ["去公司", "去学校", "来学校"],
                correctOption: "去学校",
            },
            {
                id: "u3-n5",
                type: "study",
                nodeType: "word",
                korean: "가다",
                koreanSegments: [{ text: "가다", color: "red" }],
                audioId: "u3-n5",
                pronunciation: "[ga-da]",
                meaning: "去",
                details: `表示远离说话者向外移动的动作。送别他人时常说的"잘 가"（走好/再见）就是由此动词衍生。`,
                examples: [
                    { korean: "집에 가다", meaning: "回家" }
                ]
            },
            {
                id: "u3-n6",
                type: "quiz",
                nodeType: "word",
                korean: "가다",
                koreanSegments: [{ text: "가다", color: "red" }],
                audioId: "u3-n6",
                pronunciation: null,
                meaning: "去",
                options: ["来", "吃", "去"],
                correctOption: "去",
            },
            {
                id: "u3-n7",
                type: "study",
                nodeType: "phrase",
                korean: "집에 가다",
                koreanSegments: [
                    { text: "집", color: "red" },
                    { text: "에 ", color: "grey" },
                    { text: "가다", color: "green" }
                ],
                audioId: "u3-n7",
                pronunciation: "[ji-be ga-da]",
                meaning: "回家",
                details: `"집"有韵尾，后面的"에"要连读发音，听起来像"ji-be"。在韩国职场，准时回家（칼퇴근）是很多年轻人的追求。`,
                examples: []
            },
            {
                id: "u3-n8",
                type: "quiz",
                nodeType: "phrase",
                korean: "집에 가다",
                koreanSegments: [
                    { text: "집", color: "red" },
                    { text: "에 ", color: "grey" },
                    { text: "가다", color: "green" }
                ],
                audioId: "u3-n8",
                pronunciation: null,
                meaning: "回家",
                options: ["去学校", "回家", "来家里"],
                correctOption: "回家",
            },
            {
                id: "u3-n9",
                type: "study",
                nodeType: "word",
                korean: "집",
                koreanSegments: [{ text: "집", color: "red" }],
                audioId: "u3-n9",
                pronunciation: "[jip]",
                meaning: "家 / 房子",
                details: `"집"不仅指家庭，也指物理意义上的房子。韩国流行的居家宅文化人群被称为"집돌이"（宅男）或"집순이"（宅女）。`,
                examples: [
                    { korean: "우리 집", meaning: "我家" }
                ]
            },
            {
                id: "u3-n10",
                type: "quiz",
                nodeType: "word",
                korean: "집",
                koreanSegments: [{ text: "집", color: "red" }],
                audioId: "u3-n10",
                pronunciation: null,
                meaning: "家 / 房子",
                options: ["学校", "公司", "家"],
                correctOption: "家",
            },
            {
                id: "u3-n11",
                type: "study",
                nodeType: "phrase",
                korean: "집에 오다",
                koreanSegments: [
                    { text: "집", color: "green" },
                    { text: "에 ", color: "grey" },
                    { text: "오다", color: "red" }
                ],
                audioId: "u3-n11",
                pronunciation: "[ji-be o-da]",
                meaning: "来家里 / 回到家",
                details: `"오다"是"来"，方向朝向说话者。如果说话者在家里，别人朝他走来，就会用"집에 오다"；另外也用来泛指"回到了家"这个动作完成。`,
                examples: []
            },
            {
                id: "u3-n12",
                type: "quiz",
                nodeType: "phrase",
                korean: "집에 오다",
                koreanSegments: [
                    { text: "집", color: "green" },
                    { text: "에 ", color: "grey" },
                    { text: "오다", color: "red" }
                ],
                audioId: "u3-n12",
                pronunciation: null,
                meaning: "来家里",
                options: ["去家里", "回家", "来家里"],
                correctOption: "来家里",
            },
            {
                id: "u3-n13",
                type: "study",
                nodeType: "word",
                korean: "오다",
                koreanSegments: [{ text: "오다", color: "red" }],
                audioId: "u3-n13",
                pronunciation: "[o-da]",
                meaning: "来",
                details: `"가다"（去）的反义词。此外，下雨、下雪等自然现象在韩语中也用"오다"，例如"비가 오다"（下雨）。`,
                examples: [
                    { korean: "빨리 오다", meaning: "快点来" }
                ]
            },
            {
                id: "u3-n14",
                type: "quiz",
                nodeType: "word",
                korean: "오다",
                koreanSegments: [{ text: "오다", color: "red" }],
                audioId: "u3-n14",
                pronunciation: null,
                meaning: "来",
                options: ["去", "来", "吃"],
                correctOption: "来",
            },
            {
                id: "u3-n15",
                type: "study",
                nodeType: "phrase",
                korean: "회사에 오다",
                koreanSegments: [
                    { text: "회사", color: "red" },
                    { text: "에 ", color: "grey" },
                    { text: "오다", color: "green" }
                ],
                audioId: "u3-n15",
                pronunciation: "[hoe-sa-e o-da]",
                meaning: "来公司",
                details: `"회사"是公司。"회사에 오다"常用于说话者已经在公司，描述别人来到了公司；或者指已经到达了公司这个状态。`,
                examples: []
            },
            {
                id: "u3-n16",
                type: "quiz",
                nodeType: "phrase",
                korean: "회사에 오다",
                koreanSegments: [
                    { text: "회사", color: "red" },
                    { text: "에 ", color: "grey" },
                    { text: "오다", color: "green" }
                ],
                audioId: "u3-n16",
                pronunciation: null,
                meaning: "来公司",
                options: ["去公司", "去学校", "来公司"],
                correctOption: "来公司",
            },
            {
                id: "u3-n17",
                type: "study",
                nodeType: "word",
                korean: "회사",
                koreanSegments: [{ text: "회사", color: "red" }],
                audioId: "u3-n17",
                pronunciation: "[hoe-sa]",
                meaning: "公司",
                details: `"회사원"（公司职员）是韩国非常普遍的职业群体。韩国大企业（대기업）的企业文化通常有较强的等级观念。`,
                examples: [
                    { korean: "회사원", meaning: "公司职员" }
                ]
            },
            {
                id: "u3-n18",
                type: "quiz",
                nodeType: "word",
                korean: "회사",
                koreanSegments: [{ text: "회사", color: "red" }],
                audioId: "u3-n18",
                pronunciation: null,
                meaning: "公司",
                options: ["学校", "家", "公司"],
                correctOption: "公司",
            }
        ]
    }
];
