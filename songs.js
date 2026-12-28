// 歌唱者データ（画像URL・フレーム色）
const singerData = {
  "渡会雲雀": { 
    icon: "https://yt3.googleusercontent.com/aWEFJyI7Z6HdwGNwm1GRfWv-srsmeAsROYq-hDeXa_yQlGPJ-3bhCQRWb-DtXziW65li0E4-=s160-c-k-c0x00ffffff-no-rj", 
    color: "#CD3764" 
  },
  "不破湊": { 
    icon: "https://yt3.googleusercontent.com/ytc/AIdro_k17CVzPDI7wtJ4a74xH2zXKK7pGwbmvf_GSRMqjYsmo_U=s160-c-k-c0x00ffffff-no-rj", 
    color: "#BF69F4" 
  },
  "風楽奏斗": { 
    icon: "https://pbs.twimg.com/profile_images/1755118742298865664/1gFLQ813_400x400.jpg", 
    color: "#F0F0F5" 
  },
   "笹木咲": { 
    icon: "https://pbs.twimg.com/profile_images/2123030945158873088/h-WCEwDi_400x400.jpg", 
    color: "#EF9AAF" 
  },
  "戌亥とこ": { 
    icon: "https://pbs.twimg.com/profile_images/1630523710661869569/Tau_ykbA_400x400.jpg", 
    color: "#92F3A4" 
  },
   "ナラ・ハラマウン": { 
    icon: "https://pbs.twimg.com/profile_images/1629914013806084096/UgDme-J9_400x400.jpg", 
    color: "#26C2CD" 
  },
  "レザ・アファンルナ": { 
    icon: "https://pbs.twimg.com/profile_images/1708142642629120000/nM3eLhFs_400x400.jpg", 
    color: "#765CB8" 
  },
   "Nox": { 
    icon: "https://pbs.twimg.com/profile_images/1510130887702290433/CwOS0Tr1_400x400.jpg", 
    color: "#41877F" 
    },
   "阿萨（アザ）": { 
    icon: "https://pbs.twimg.com/profile_images/1716029682188185600/_ZlCXXiS_400x400.jpg", 
    color: "#B8E994" 
 },
"セフィナ": { 
    icon: "https://pbs.twimg.com/profile_images/2039256693067153408/vPr3fos-_400x400.jpg", 
    color: "#C92235" 
  },
  "ミン・スゥーハ": { 
    icon: "https://pbs.twimg.com/profile_images/1932190326116306944/gmLBTMnI_400x400.jpg", 
    color: "#5AC8FF" 
  },
   "ペトラ グリン": { 
    icon: "https://pbs.twimg.com/profile_images/2040461681877528576/sV0yKmIg_400x400.jpg", 
    color: "#FFAE42" 
  },
  "長尾景": { 
    icon: "https://pbs.twimg.com/profile_images/1643256735686361092/YnotNczQ_400x400.jpg", 
    color: "#625DA1" 
  },
   "闇ノシュウ": { 
    icon: "https://pbs.twimg.com/profile_images/1775974351470211072/vhaxLHTt_400x400.jpg", 
    color: "#A660A7" 
  },
  "弦月藤士郎": { 
    icon: "https://pbs.twimg.com/profile_images/1557169586256355328/V32RK4IS_400x400.jpg", 
    color: "#B43246" 
  },
  "四季凪アキラ": { 
    icon: "https://pbs.twimg.com/profile_images/1806677951574163456/7aaj_7oT_400x400.jpg", 
    color: "#235AAA" 
  },
  "甲斐田晴": { 
    icon: "https://pbs.twimg.com/profile_images/1509697646872924166/jLBki8xD_400x400.jpg", 
    color: "#4DD7E3	" 
  },
  "セラフ・ダズルガーデン": { 
    icon: "https://pbs.twimg.com/profile_images/1755122006478245888/T3OIxNOw_400x400.jpg", 
    color: "#DC3C41" 
  },
  "天ヶ瀬むゆ": { 
    icon: "https://pbs.twimg.com/profile_images/1815090914018344960/DmKosqGv_400x400.jpg", 
    color: "#FA5578" 
  },
  "海妹四葉": { 
    icon: "https://pbs.twimg.com/profile_images/1743485706885079040/Oy0Ne3BJ_400x400.png", 
    color: "#FFE632" 
  },
  "鏑木ろこ": { 
    icon: "https://pbs.twimg.com/profile_images/1907054998527307776/8hUv9mD3_400x400.jpg", 
    color: "#198CAA" 
  },
  "先斗寧": { 
    icon: "https://pbs.twimg.com/profile_images/2007426788159610880/Pm6SvKfC_400x400.jpg", 
    color: "#5A7DFF" 
  },
  "緑仙": { 
    icon: "https://pbs.twimg.com/profile_images/1843924637895536641/ERQJLUHQ_400x400.jpg", 
    color: "#5DCCAB" 
  },
  "リゼ・ヘルエスタ": { 
    icon: "https://pbs.twimg.com/profile_images/1644181526501031938/u8YZw8ds_400x400.jpg", 
    color: "#42FFFF" 
  },
  "西園チグサ": { 
    icon: "https://pbs.twimg.com/profile_images/2078062239945510912/i1N26QKj_400x400.jpg", 
    color: "#3A8FB7" 
  },
  "レイン・パターソン": { 
    icon: "https://pbs.twimg.com/profile_images/1747486600223965184/en8hMQsl_400x400.jpg", 
    color: "#F74848" 
  },
  "星川サラ": { 
    icon: "https://pbs.twimg.com/profile_images/1906907112892157952/MTbEHxlU_400x400.jpg", 
    color: "#FAB80D" 
  },
"葉加瀬冬雪": { 
    icon: "https://pbs.twimg.com/profile_images/1907056079336554496/FaXEwfsZ_400x400.jpg", 
    color: "#EEFFFF" 
  },
  "ましろ爻": { 
    icon:"https://pbs.twimg.com/profile_images/1544254778678865920/4aqMJzdr_400x400.jpg", 
    color:"#1E2232" 
  },
  "樋口楓": { 
    icon: "https://pbs.twimg.com/profile_images/1756331331351666688/KOnQTFEf_400x400.jpg", 
    color: "#FBAF71" 
  },
  "町田ちま": { 
    icon: "https://pbs.twimg.com/profile_images/1893277715194695680/SowLuRol_400x400.jpg", 
    color: "#80C8EF" 
  },
 "三枝明那": { 
    icon: "https://pbs.twimg.com/profile_images/1660981075026526208/WbFMkeLR_400x400.jpg", 
    color: "#F03C32" 
  },
    "イブラヒム": { 
    icon: "https://pbs.twimg.com/profile_images/1221692992613842945/Sjax9T-b_400x400.jpg", 
    color: "#7CA1F0" 
  },
    "ローレン・イロアス": { 
    icon: "https://pbs.twimg.com/profile_images/1416860122400260098/XQ6OGZhK_400x400.jpg", 
    color: "#C10E49" 
  },
   "ジョー・力一": { 
    icon: "https://pbs.twimg.com/profile_images/2061098386229743616/-4bD6juC_400x400.jpg", 
    color: "#D598DD" 
  },
  "ルンルン": { 
    icon: "https://pbs.twimg.com/profile_images/2069386314081034240/_4mudUio_400x400.jpg", 
    color: "#D8E9FC" 
  },
  "北見遊征": { 
    icon: "https://pbs.twimg.com/profile_images/1817905701999775744/NdTY_VJf_400x400.png", 
    color: "#FF6E1E" 
  },
  "珠乃井ナナ": { 
    icon: "https://pbs.twimg.com/profile_images/2070115316433391616/4FN2-Ky4_400x400.jpg", 
    color: "#63AED9" 
  },
  "ドーラ": { 
    icon: "https://pbs.twimg.com/profile_images/2017630619816366080/2HLV6h8L_400x400.jpg", 
    color: "#A83E4A" 
  },
  "佐伯イッテツ": { 
    icon: "https://pbs.twimg.com/profile_images/1641252046300155904/4htSThlZ_400x400.png", 
    color: "#8C4664" 
  },
  "天宮こころ": { 
    icon: "https://pbs.twimg.com/profile_images/1809637363762753539/UyEo6SBO_400x400.jpg", 
    color: "#C5EDFF" 
  },
  "ハナ・マキア": { 
    icon: "https://pbs.twimg.com/profile_images/2013573779058774017/tcjwvUQA_400x400.jpg", 
    color: "#FFEFD5" 
  },
  "クロード・クローマーク": { 
    icon: "https://pbs.twimg.com/profile_images/1907294622738722816/X6WxBm4l_400x400.jpg", 
    color: "#7D3CAF" 
  },
"デレム・カド": { 
    icon: "https://pbs.twimg.com/profile_images/2117473035469078528/RBEt7z9y_400x400.jpg", 
    color: "#F6D4DF" 
  },
  "愛園愛美": { 
    icon: "https://pbs.twimg.com/profile_images/1480050423180689409/dzE-XRlt_400x400.jpg", 
    color: "#F98FB7" 
  },
  "ロゼミ・ラブロック": { 
    icon: "https://pbs.twimg.com/profile_images/1955335116491739137/-d_gZDDt_400x400.jpg", 
    color: "#DC3753" 
  },
  "レンゾット": { 
    icon: "https://pbs.twimg.com/profile_images/1590553426727145472/TEG1G71v_400x400.jpg", 
    color: "#429B76" 
  },
  "家長むぎ": { 
    icon: "https://pbs.twimg.com/profile_images/2049100266704924673/-aSq1DN8_400x400.jpg", 
    color: "#FF899D" 
  },
   "宇志海いちご": { 
    icon: "https://pbs.twimg.com/profile_images/1139817243879997445/zpQsnX2L_400x400.jpg", 
    color: "#FFCACE" 
  },
"ギルザレンⅢ世": { 
    icon: "https://pbs.twimg.com/profile_images/1509916138549157892/PGR0Irnt_400x400.jpg", 
    color: "#002FA7" 
  },
  "剣持刀也": { 
    icon: "https://pbs.twimg.com/profile_images/1642185352516612104/aB__Rgos_400x400.jpg", 
    color: "#A590AF" 
  },
  "鈴鹿詩子": { 
    icon: "https://pbs.twimg.com/profile_images/1501543051315265536/e1TsaSem_400x400.jpg", 
    color: "#FA4F62" 
  },
  "伏見ガク": { 
    icon: "https://pbs.twimg.com/profile_images/1642157502900101120/0KNELj_O_400x400.jpg", 
    color: "#FFCB5B" 
  },
  "文野環": { 
    icon: "https://pbs.twimg.com/profile_images/1909393451747360768/eJLb8OwB_400x400.jpg", 
    color: "#EBDDB4" 
  },
   "物述有栖": { 
    icon: "https://pbs.twimg.com/profile_images/1140763523221319680/hwigf250_400x400.jpg", 
    color: "#81D4E2" 
  },
  "森中花咲": { 
    icon: "https://pbs.twimg.com/profile_images/2039219243192066048/TkD4CNYz_400x400.jpg", 
    color: "#C8F39A" 
  },
  "夕陽リリ": { 
    icon: "https://pbs.twimg.com/profile_images/1889981456619077632/Yx1e1arm_400x400.jpg", 
    color: "#BFFFFF" 
  },
  "フレン・E・ルスタリオ": { 
    icon: "https://pbs.twimg.com/profile_images/1774839516072988672/F5DLmFL1_400x400.jpg", 
    color: "#EC1D2F" 
  },
   "海妹四葉": { 
    icon: "https://pbs.twimg.com/profile_images/1743485706885079040/Oy0Ne3BJ_400x400.png", 
    color: "#FFE632" 
  },
  "加賀美ハヤト": { 
    icon: "https://pbs.twimg.com/profile_images/1907086617971765248/Wm4O-t65_400x400.jpg", 
    color: "#B9ADB9" 
  },
   "早乙女ベリー": { 
    icon: "https://pbs.twimg.com/profile_images/1823270934045986816/747eEwpg_400x400.jpg", 
    color: "#DF6D7C" 
  },
  "田中ヒメ": { 
    icon: "https://pbs.twimg.com/profile_images/1331624747432435712/x3nYICJp_400x400.jpg", 
    color: "#FF0000" 
  },
  "鈴木ヒナ": { 
    icon: "https://pbs.twimg.com/profile_images/1331624828781031424/WZCxS4VZ_400x400.jpg", 
    color: "#0000FF" 
  },
  "火威青": { 
    icon: "https://pbs.twimg.com/profile_images/1955109897001115648/FSyePwHI_400x400.jpg", 
    color: "#1d3467" 
  },
  "狂蘭メロコ": { 
    icon: "https://pbs.twimg.com/profile_images/2039307526949457920/e7COIll__400x400.jpg", 
    color: "#A09BD8" 
  },
  "榊ネス": { 
    icon: "https://pbs.twimg.com/profile_images/1819605676936908808/px6MOKaK_400x400.jpg", 
    color: "#C2AAE6" 
  },
  "五十嵐梨花": { 
    icon: "https://pbs.twimg.com/profile_images/2039195228922691584/A53ZwG0H_400x400.jpg", 
    color: "#FF8C3C"
    },
   "夢追翔": { 
    icon: "https://pbs.twimg.com/profile_images/1774787418602020864/_pf1JQjF_400x400.jpg", 
    color: "#AC324B"
    }, 
    "小清水透": { 
    icon: "https://pbs.twimg.com/profile_images/1906937335734018048/fA4n6FWO_400x400.jpg", 
    color: "#CDA5FF" 
    },
    "奈羅花": { 
    icon: "https://pbs.twimg.com/profile_images/1580178761689235456/agUn3KyJ_400x400.jpg", 
    color: "#A02655" 
    },
    "緋八マナ": { 
    icon: "https://pbs.twimg.com/profile_images/1964431724580151296/Uw2Av4us_400x400.jpg", 
    color: "#64C8F0" 
    },
    "伊波ライ": { 
    icon: "https://pbs.twimg.com/profile_images/1922791072003977216/2XeqPkDX_400x400.jpg", 
    color: "#DCFF50" 
    },
    "壱百満天原サロメ": { 
    icon: "https://pbs.twimg.com/profile_images/2039370001510264833/Pnj66iZP_400x400.jpg", 
    color: "#CD3796" 
    },
     "早瀬走": { 
    icon: "https://pbs.twimg.com/profile_images/2039181533786124289/F_KdUfLL_400x400.jpg", 
    color: "#AA7BE8" 
    },
     "星導ショウ": { 
    icon: "https://pbs.twimg.com/profile_images/1955585185556422656/Q41NyNCR_400x400.png", 
    color: "#A58CDC" 
    },
     "ラトナ・プティ": { 
    icon: "https://pbs.twimg.com/profile_images/1768278794719424512/OWbV5Fe5_400x400.jpg", 
    color: "#F36C21" 
    },
     "アルス・アルマル": { 
    icon: "https://pbs.twimg.com/profile_images/2039453277847539713/QZJI4Umo_400x400.jpg", 
    color: "#7FD6E2" 
    },
 "叢雲カゲツ": { 
    icon: "https://pbs.twimg.com/profile_images/1690628824508334080/UFuZUaxr_400x400.jpg", 
    color: "#6EB487" 
    },
     "レヴィ・エリファ": { 
    icon: "https://pbs.twimg.com/profile_images/1907040983046602752/6RQRkEMK_400x400.jpg", 
    color: "#FF5A00" 
    },
     "魁星": { 
    icon: "https://pbs.twimg.com/profile_images/1818483185803837444/IabLfdfS_400x400.jpg", 
    color: "#0C6F72" 
    },
     "綺沙良": { 
    icon: "https://pbs.twimg.com/profile_images/2069903904813531136/-9nu1gxs_400x400.jpg", 
    color: "#846FC7" 
    },
     "栞葉るり": { 
    icon: "https://pbs.twimg.com/profile_images/1774759942827941888/vTifs6KU_400x400.png", 
    color: "#2887FF" 
    },
     "石神のぞみ": { 
    icon: "https://pbs.twimg.com/profile_images/1907053286634737664/SgsXvur1_400x400.jpg", 
    color: "#E6325F" 
    },
     "小柳ロウ": { 
    icon: "https://pbs.twimg.com/profile_images/1896530728017702913/EnkGuGDY_400x400.jpg", 
    color: "#5A5FAA" 
    },
    "レオス・ヴィンセント": { 
    icon: "https://pbs.twimg.com/profile_images/1543969072752529414/88MM19b3_400x400.jpg", 
    color: "#234A87" 
    },
    "オリバー・エバンス": { 
    icon: "https://pbs.twimg.com/profile_images/2039270378665861120/ERlUXBPD_400x400.jpg", 
    color: "#BCC37E" 
    },
    "轟京子": { 
    icon: "https://pbs.twimg.com/profile_images/2039313787959058432/AqAT7X7D_400x400.jpg", 
    color: "#E66186" 
    },
    "小野町春香": { 
    icon: "https://pbs.twimg.com/profile_images/1906905615794069504/0tI5Zva5_400x400.jpg", 
    color: "#FF336E" 
    },
    "成瀬 鳴": { 
    icon: "https://pbs.twimg.com/profile_images/1775735701910523904/AiegMdFT_400x400.jpg", 
    color: "#E06489" 
    },
    "夕陽リリ": { 
    icon: "https://pbs.twimg.com/profile_images/1889981456619077632/Yx1e1arm_400x400.jpg", 
    color: "#BFFFFF" 
    },
    "健屋花那": { 
    icon: "https://pbs.twimg.com/profile_images/2039176268789477376/O9hZNGDd_400x400.jpg", 
    color: "#FF2FA2" 
    },
    "える": { 
    icon: "https://pbs.twimg.com/profile_images/1774815104657457152/HEcyNP2e_400x400.jpg", 
    color: "#E2364F" 
    },
    "周央サンゴ": { 
    icon: "https://pbs.twimg.com/profile_images/1290578128809504774/RRCWQb3e_400x400.jpg", 
    color: "#EF8468" 
    },
     "魁星": { 
    icon: "https://pbs.twimg.com/profile_images/1818483185803837444/IabLfdfS_400x400.jpg", 
    color: "#0C6F72" 
    },
     "椎名唯華": { 
    icon: "https://pbs.twimg.com/profile_images/1907053833894957057/rY4zfjB5_400x400.jpg", 
    color: "#F1C8DE" 
    },
     "叶": { 
    icon: "https://pbs.twimg.com/profile_images/1642138177619243008/u4GXGFiW_400x400.jpg", 
    color: "#ABD3D8" 
    },
     "東堂コハク": { 
    icon: "https://pbs.twimg.com/profile_images/1688181903588032513/Oq0JMatW_400x400.jpg", 
    color: "#EA930A" 
    },
    "赤城ウェン": { 
    icon: "https://pbs.twimg.com/profile_images/1641251652337569793/t6EHCLr0_400x400.jpg", 
    color: "#FF8C9B" 
    },
    "月ノ美兎": { 
    icon: "https://pbs.twimg.com/profile_images/1088727022069637120/hk11wmu5_400x400.jpg", 
    color: "#E43F3B" 
    },
    "卯月コウ": { 
    icon: "https://pbs.twimg.com/profile_images/1022471425636978690/JRJzXlzH_400x400.jpg", 
    color: "#F9E97A" 
    },
     "葛葉": { 
    icon: "https://pbs.twimg.com/profile_images/1135233496463491072/j61CdEPG_400x400.png", 
    color: "#ACA7BB" 
    },
    "リゼ・ヘルエスタ": { 
    icon: "https://pbs.twimg.com/profile_images/1644181526501031938/u8YZw8ds_400x400.jpg", 
    color: "#42FFFF" 
    },
    "エリー・コニファー": { 
    icon: "https://pbs.twimg.com/profile_images/1907036628629250049/7yMTK6kz_400x400.jpg", 
    color: "#DAFFF9" 
    },
    "社築": { 
    icon: "https://pbs.twimg.com/profile_images/1106218936364761089/Hxyuyvvl_400x400.png", 
    color: "#B6C6F2" 
    },
      "ハユン": { 
    icon: "https://pbs.twimg.com/profile_images/2117188121024712704/vNlDwLdq_400x400.jpg", 
    color: "#B14D4D" 
    },
      "樋口楓": { 
    icon: "https://pbs.twimg.com/profile_images/1756331331351666688/KOnQTFEf_400x400.jpg", 
    color: "#FBAF71" 
    },
 "皇れお": { 
    icon: "https://pbs.twimg.com/profile_images/2039332726357266432/CtLf2b-j_400x400.jpg", 
    color: "#EEB1CC" 
    },
 "フィナーナ 竜宮": { 
    icon: "https://pbs.twimg.com/profile_images/2123801754349228032/7WpGbn7M_400x400.jpg", 
    color: "#35D9AD" 
    },
     "エリーラ ペンドラ": { 
    icon: "https://pbs.twimg.com/profile_images/1931482978665795584/Bs_3hdNF_400x400.jpg", 
    color: "#95C8D8" 
    },
     "ミリー・パフェ": { 
    icon: "https://pbs.twimg.com/profile_images/2131649241642659841/_amUsrbj_400x400.jpg", 
    color: "#FEBC87" 
    },
     "ルカ・カネシロ": { 
    icon: "https://pbs.twimg.com/profile_images/1776021216094248960/LlIsqSfF_400x400.jpg", 
    color: "#D4AF37" 
    },
     "ヴォックス・アクマ": { 
    icon: "https://pbs.twimg.com/profile_images/2041036705554137088/sKDkz16u_400x400.jpg", 
    color: "#960018" 
    },
     "浮奇・ヴィオレタ": { 
    icon: "https://yt3.googleusercontent.com/EOhdbdcntWg50PqiDk5wqe1c29qx3Cb7LTKYgco4EDBVFSedPSzfULwlB7uxrgXMK8g7xFumnQ=s160-c-k-c0x00ffffff-no-rj", 
    color: "#B600FF" 
    },
     "スカーレ ヨナグニ": { 
    icon: "https://yt3.googleusercontent.com/2CVK0cKnt9xYLol27q9gmPGmDrL67w0BKvcvHmelALnWLl3EDS6YssvuE2-UTlF9UKiA_E7LPw=s160-c-k-c0x00ffffff-no-rj", 
    color: "#E60012" 
    },
     "ベンタクロウ ブリンガー": { 
    icon: "https://yt3.googleusercontent.com/5C2Pd2GdbBFGmWqv1H4RBtBPppTYvY7Bcpad_iuOuNQC4dJm45NB53lNnCuUMVLMkYT3e50_yA=s160-c-k-c0x00ffffff-no-rj", 
    color: "#8728E1" 
    },
     "クララ チャームウッド": { 
    icon: "https://yt3.googleusercontent.com/yISktHCzo0skZF_iLlad_DcZs5GBZtPNbykgaJaHSEc5NXuOlL1pQ8v73KUnW6DJiwUx3xSy0w=s160-c-k-c0x00ffffff-no-rj", 
    color: "#DFCDBF" 
    },
     "ケイリクス・デボネア": { 
    icon: "https://yt3.googleusercontent.com/vSNfGh98Eg-eOYukdn9YcFuzY-i0cRQ0cJGv3JUFiW2v6-Pcx092CXt1KPR_k2QI2aoGgREQbA=s160-c-k-c0x00ffffff-no-rj", 
    color: "#CDCD00" 
    },


};
// グループのマスターデータ
const groupData = {
  "VOLTACTION": {
    icon: "https://pbs.twimg.com/profile_images/1546313826500747264/jm4AeGlX_400x400.jpg",
    color: "#2A4B71"
  },
  "2時だとか": {
    icon: "2.jpg",
    color: "#2A4B71"
  }
};
// 楽曲リストデータ（ここに200曲追加していきます）
const songs = [
  {
    id: 1,
    title: "StaRt",
    artist: "Mrs. GREEN APPLE",
    date: "2022-08-31",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://www.youtube.com/watch?v=OCtUcgptAUM"
  },
  {
    id: 2,
    title: "READY STEADY GO",
    artist: "L'Arc〜en〜Ciel",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=jOfsMsvk45EhbWm3&t=73"
  },
  {
    id: 3,
    title: "ブラッディ・グルービー",
    artist: "ChroNoiR",
    date: "2026-04-18",
    singers: ["渡会雲雀", "風楽奏斗"],
    tags: ["歌ってみた", "コラボ"],
    youtube: "https://youtu.be/xrfTUfWrKwA?si=ya51QtKauDlI1Vt5"
  },
  {
    id: 4,
    title: "ダンス・デカダンス",
    artist: "Chevon",
    date: "2026-05-22",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/64QKcMutr-s?si=ofgsghldqEzib9wE"
  },
  {
    id:5,
    title: "JAP",
    artist: "abingdon boys school",
    date: "2026-05-10",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/Ts9l4PXYW40?si=va_eKgW7TsOhgAk7"
  },
   {
    id:6,
    title: "IRIS OUT",
    artist: "米津玄師",
    date: "2025-12-06",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/4C3PjXsTDPg?si=7DUuPBCozjJkRym9"
  },
  {
    id:7,
    title: "ライラック",
    artist: "Mrs. GREEN APPLE",
    date: "2025-12-06",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/mY3VbPqztv0?si=wtV6BNgbx0zcZLs4"
  },
  {
    id:8,
    title: "Bling-Bang-Bang-Born",
    artist: "Creepy Nuts",
    date: "2025-07-16",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/Xpg4XJeh76o?si=fTDUJVpgNsqSwwM5"
  },
  {
    id: 9,
    title: "DRINK IT DOWN",
    artist: "L'Arc〜en〜Ciel",
    date: "2025-05-08",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/gbjv_5MTh1o?si=_xD2mzYHNSePVIVG"
  },
  {
    id: 10,
    title: "lulu.",
    artist: "Mrs. GREEN APPLE",
    date: "2026-07-16",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/-C1wNxlJFhA?si=4EqYFYgpnPV1gDBp"
  },
  {
    id: 11,
    title: "絶対零度",
    artist: "なとり",
  date: "2025-04-12",
  singers: ["渡会雲雀"],
  tags: ["歌ってみた"],
  youtube: "https://youtu.be/V5llB91AYFY?si=MVOPhE25tmj0gNXV"
　},
　{
    id: 12,
    title: "アイドル",
    artist: "YOASOBI",
    date: "2025-03-14",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/CXxLUKQJK-Y?si=kCKdcUHlzK-Jc7tJ"
  },

{
    id: 13,
    title: "鬼ノ宴",
    artist: "友成空",
    date: "2024-10-06",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Shorts","Mix"],
    youtube: "https://youtu.be/T7zwk4-_whA?si=8s5aiaZ2WvHgO59p"
  },
  {
    id: 14,
    title: "プレイ",
    artist: "Giga",
    date: "2025-09-12",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Shorts","Mix"],
    youtube: "https://youtu.be/9d-oo90UMjs?si=W6UDagYSMcuP2eQj"
  },
  {
    id: 15,
    title: "fake face dance music",
    artist: "音田雅則",
    date: "2024-08-20",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/hPCP-djQW30?si=1QJCal2Ydzl7SDwp"
  },
  {
    id: 16,
    title: "シャンティ（Rock arrange ver.）",
    artist: "wotaku",
    date: "2024-07-13",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/sbMBr-ISl-o?si=7_H_WH0IPKu6eEi7"
  },
  {
    id: 17,
    title: "1000の言葉（Band cover）",
    artist: "倖田來未",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","3D/ライブ","バンド"],
    youtube: "https://youtu.be/22hYvoHYvAA?si=lAGa3TbAMCGklnRj"
  },
   {
    id: 18,
    title: "ハイド・アンド・シーク",
    artist: "NOMELON NOLEMON",
    date: "2023-12-17",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/lVO-pFh0-DM?si=2FAaqsQZiHC2M3DV"
  },
  {
    id: 19,
    title: "ニュートンダンス",
    artist: "ナユタン星人 × Chinozo(初音ミク & FloweR)",
    date: "2023-11-11",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/x2dgijvTKEU?si=jID640Q_7dKCK0FD"
  },
  {
    id: 20,
    title: "地球最後の告白を",
    artist: "kemu",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/OhDW8g07IMs?si=icTtKQu5jgMqehzs"
  },
  {
    id: 21,
    title: "夜咄ディセイブ",
    artist: "じん",
    date: "2023-08-19",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/B6rf02cviRs?si=VPVOiBP7VncuMPlz"
  },
  {
    id: 22,
    title: "嘘",
    artist: "シド",
    date: "2023-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/gtOdGzypjIk?si=73uIqXp1yXrUVV1e"
  },
  {
    id: 23,
    title: "CHAINSAW BLOOD",
    artist: "Vaundy",
    date: "2023-02-23",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/xvH5WBkZ6KI?si=NsPrSlKyiMUlatYC"
  },
  {
    id: 24,
    title: "神っぽいな",
    artist: "ピノキオピー",
    date: "2022-12-28",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","Mix"],
    youtube: "https://youtu.be/6nZv4Dgrt_A?si=p1UDiGEsRAJ5XKLX"
  },
  {
    id: 25,
    title: "ぼうけんのしょがきえました！",
    artist: "じーざすP",
    date: "2024-09-27",
    singers: ["渡会雲雀", "笹木咲"],
    tags: ["歌ってみた","コラボ","Mix"],
    youtube: "https://youtu.be/JaSwKFMi9Bc?si=EPu4VnfOVpQ4v9iD"
  },
   {
    id: 26,
    title: "月陽 -ツキアカリ-",
    artist: "みきとP",
    date: "2024-09-05",
    singers: ["渡会雲雀", "戌亥とこ"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/SSUZjMD-tF8?si=a4oOF1Jm7s_gv8VQ"
  },
  {
    id: 27,
    title: "W●RK",
    artist: "millenniumparade×椎名林檎",
    date: "2024-06-09",
    singers: ["渡会雲雀", "風楽奏斗"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/gw4Zd9Jlzyw?si=LxRYpwk8GaFU9dL7"
  },
  {
    id: 333,
    title: "セカイ",
    artist: "DECO*27×堀江晶太(kemu) ",
    date: "2024-06-09",
    singers: ["渡会雲雀","戌亥とこ","ナラ・ハラマウン","ペトラ グリン","Nox","阿萨（アザ）","セフィナ","ミン・スゥーハ","レザ・アファンルナ","闇ノシュウ"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/a8Wqhz0ElD8?si=aNUFze3KBrmUdtoB"
  },
  {
    id: 28,
    title: "ユルファ(Yurufuwa)",
    artist: "センラ×nqrse×luz",
    date: "2024-02-15",
    singers: ["渡会雲雀","風楽奏斗"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/Hk_oI2kP0Lk?si=N_MCj83kPP3rr-oV"
  },
  {
    id: 29,
    title: "Mr.Music",
    artist: "れるりり&ロンチーノ=ペペ&かごめP",
    date: "2023-12-16",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","長尾景","弦月藤士郎","甲斐田晴"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/_W5Dw_Oy9Ws?si=ZtAHtcfX7I8fESuN"
  },
  {
    id: 30,
    title:"エイリアンエイリアン",
    artist:"ナユタン星人",
    date: "2023-11-12",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","先斗寧","海妹四葉","天ヶ瀬むゆ","鏑木ろこ"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/a4kIyl0R0Is?si=34ouS0IlXfoMAFLB"
  },
  {
    id: 31,
    title:"ワールド・ランプシェード",
    artist:"buzzG",
    date: "2023-10-15",
    singers: ["渡会雲雀","戌亥とこ"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/_9dvHL1njz8?si=A2wmuyJUZEevUq5q"
  },
  {
    id: 334,
    title:"サマータイムレコード",
    artist:"じん",
    date: "2023-08-25",
    singers: ["渡会雲雀","緑仙","リゼ・ヘルエスタ","弦月藤士郎","西園チグサ","レイン・パターソン","星川サラ","葉加瀬冬雪","ましろ爻","樋口楓","戌亥とこ","町田ちま","三枝明那"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/o0Mt2sGGaeI?si=c0yXqQX2J123dMBG"
  },
   {
    id: 32,
    title:"チルドレンレコード",
    artist:"じん",
    date: "2023-08-11",
    singers: ["渡会雲雀","緑仙","リゼ・ヘルエスタ","弦月藤士郎","西園チグサ","レイン・パターソン","星川サラ","葉加瀬冬雪","ましろ爻","樋口楓","戌亥とこ","町田ちま","三枝明那"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/_8q8NOIRvf8?si=8OC-1N1D0f9bSl3X"
  },
  {
    id: 33,
    title:"逆夢",
    artist:"King Gnu",
    date: "2023-06-25",
    singers: ["渡会雲雀","緑仙","町田ちま","ジョー・力一","長尾景"],
    tags: ["歌ってみた","コラボ"],
    youtube: "https://youtu.be/xAFw99TER0k?si=Vzoc8gq7I6wqmo4m"
  },
    {
    id: 34,
    title:"アイデンティティ",
    artist:"Kanaria",
    date: "2022-11-23",
    singers: ["渡会雲雀","風楽奏斗"],
    tags: ["歌ってみた","コラボ","Mix"],
    youtube: "https://youtu.be/WrqIzuWhJEU?si=CXn96sjKY3MvDHRG"
  },
   {
    id: 35,
    title: "丸ノ内サディスティック",
    artist: "椎名林檎",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=Peky9o6Ixo9Lrtjt&t=570"
  },
  {
    id: 36,
    title: "リライト",
    artist: "ASIAN KUNG-FU GENERATION",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=4Y0P4JT9wZdKgULx&t=1108"
  },
  {
    id: 37,
    title: "シャルル",
    artist: "バルーン",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=jZc-_jqueGcZXHKg&t=1674"
  },
  {
    id: 38,
    title: "アスノヨゾラ哨戒班",
    artist: "Orangestar",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=fs7mDXIt4UJhmTJm&t=2526"
  },
  {
    id: 39,
    title: "残酷な天使のテーゼ",
    artist: "高橋洋子",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=zUsqoF_iO4BuVB7r&t=3099"
  },
  {
    id: 40,
    title: "創聖のアクエリオン",
    artist: "AKINO",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=m6EKpBUB5kK4JBxo&t=3743"
  },
  {
    id: 41,
    title: "ゴールデンタイムラバー",
    artist: "スキマスイッチ",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=yX8yTOz3ihsOkwea&t=4671"
  },
  {
    id: 42,
    title: "スパークル",
    artist: "RADWIMPS",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=yyMohnRYinrjJjLL&t=5153"
  },
  {
    id: 43,
    title: "メルト",
    artist: "ryo(supercell)",
    date: "2022-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/_2D1Fw28iJk?si=GPBk8qFeTnT5_izG&t=5744"
  },
  {
    id: 44,
    title: "skylark",
    artist: "渡会雲雀",
    date: "2023-05-12",
    singers: ["渡会雲雀"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/IH_fW8ttjIc?si=Y-kx33J6Uf8Bkiu9"
  },
  {
    id:45,
    title: "tokyolit",
    artist: "渡会雲雀",
    date: "2025-09-24",
    singers: ["渡会雲雀"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/r6RsOSOnUTs?si=xuRmRFK9zqHT-K8v"
  },
  {
    id:335,
    title: "KING",
    artist: "Kanaria",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=BuOjGViJjHAUSp27&t=60"
  },
  {
    id:336,
    title: "テレキャスタービーボーイ",
    artist: "すりぃ",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=hOd_ihUlOBo07sNd&t=463"
  },
  {
    id:337,
    title: "狂乱 Hey Kids!!",
    artist: "THE ORAL CIGARETTES",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=pwixIu2zT8YaFv_r&t=776"
  },
  {
    id:338,
    title: "空想フォレスト",
    artist: "じん",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=QEAb2ZU5almMXkV9&t=1266"
  },
  {
    id:339,
    title: "夜明けと蛍",
    artist: "n-buna",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=lJJefECfqy7h9pKs&t=1794"
  },
  {
    id:340,
    title: "命に嫌われている。",
    artist: "カンザキイオリ",
    date: "2023-02-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/fA8KModMkVo?si=raX70DCZEeZIYq6P&t=2192"
  },
  {
    id:341,
    title: "敗北の少年",
    artist: "kemu",
    date: "2022-07-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/QP1DHr_w5kw?si=1r3gxdguqSzYlhtd&t=1413"
  },
  {
    id:342,
    title: "サマータイムレコード",
    artist: "じん",
    date: "2022-07-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/QP1DHr_w5kw?si=sSqeE0XUkANg0kvL&t=142"
  },
  {
    id: 46,
    title: "六兆年と一夜物語",
    artist: "kemu",
    date: "2023-05-12",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=o5inyGarD0-yq7PQ&t=114"
  },
  {
    id: 47,
    title: "GO!!!",
    artist: "FLOW",
    date: "2023-05-12",
    singers: ["渡会雲雀","三枝明那"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=_LxWICFMhxPOMhP3&t=998"
  },
  {
    id: 48,
    title: "打上花火",
    artist: "DAOKO×米津玄師",
    date: "2023-05-12",
    singers: ["渡会雲雀","戌亥とこ"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=Im8haC0jncWkE2OZ&t=1330"
  },
  {
    id: 49,
    title: "シルエット",
    artist: "KANA-BOON",
    date: "2023-05-12",
    singers: ["渡会雲雀","不破湊"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=orthWZw1aV0zoN0E&t=1959"
  },
  {
    id: 50,
    title: "BABY BABY",
    artist: "銀杏BOYZ",
    date: "2023-05-12",
    singers: ["渡会雲雀","不破湊"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=YRWgn8HGqDy9zDXD&t=2489"
  },
  {
    id: 51,
    title: "後日譚",
    artist: "じん",
    date: "2023-05-12",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=uC-sD5p0l9DMMdV9&t=2872"
  },
  {
    id: 52,
    title: "skylark",
    artist: "渡会雲雀",
    date: "2023-05-12",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","オリジナル曲"],
    youtube: "https://www.youtube.com/live/IKufdyNH3RE?si=282sPIxKpPkMW8xH&t=3370"
  },
   {
    id: 53,
    title: "マーシャル・マキシマイザー(feat.Kafu)",
    artist: "柊マグネタイト",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=_6RtVlSsTzI5jpmt&t=74"
  },
  {
    id: 54,
    title: "恋愛裁判",
    artist: "40mP",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=QGDZgMfpUyh_goll&t=517"
  },
  {
    id: 55,
    title: "君に届け",
    artist: "flumpool",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=hz3n9npGJZPhXMEX&t=1087"
  },
  {
    id: 56,
    title: "Overdose",
    artist: "なとり",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=rfatFqOd4T0olaYy&t=1756"
  },
  {
    id: 57,
    title: "残響散歌",
    artist: "Aimer",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=bbPJ_gfXRGSGj9bq&t=2128"
  },
  {
    id: 58,
    title: "ダーリン",
    artist: "須田景凪",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=7OQ7UujtR05V3K99&t=2520"
  },
  {
    id: 59,
    title: "ビリミリオン",
    artist: "優里",
    date: "2023-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/gKsShYvmXJM?si=oFI8GLrUuA6Rj1cI&t=2897"
  },
   {
    id: 60,
    title: "君の知らない物語",
    artist: "supercel",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=AdR6jelOKHH8Wp_y&t=92"
  },
  {
    id: 61,
    title: "変わらないもの",
    artist: "奥華子",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=H4jISyV9746AG-aF&t=3264"
  },
  {
    id: 62,
    title: "奏",
    artist: "スキマスイッチ",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=Np4hunm6lgAGBlq8&t=732"
  },
  {
    id: 63,
    title: "だから僕は音楽を辞めた",
    artist: "ヨルシカ",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=HGoU-vN_qyhKcJsP&t=1546"
  },
  {
    id: 64,
    title: "からくりピエロ",
    artist: "40mP",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=Y3q44qUEnVn9jYPo&t=2135"
  },
  {
    id: 65,
    title: "地球最後の告白を",
    artist: "kemu",
    date: "2022-07-31",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/3AYTCuWD9-E?si=g0SQgc-EdI6VS3h5&t=2755"
  },
   {
    id: 66,
    title: "裏表ラバーズ",
    artist: "wowaka",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=5eYhkyJ7zx5cmGQL&t=212"
  },
  {
    id: 67,
    title: "ローリンガール",
    artist: "wowaka",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=gl-aHUtsb5pbdXKP&t=533"
  },
  {
    id: 68,
    title: "シンデレラボーイ",
    artist: "Saucy Dog",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=fybKNVUkJVtTKVKR&t=969"
  },
  {
    id: 69,
    title: "HOT LIMIT",
    artist: "T.M.Revolution",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=d4LEZfhctkWQCop_&t=1595"
  },
  {
    id: 70,
    title: "DAYS",
    artist: "FLOW",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=pl9Yd3r3KZWOaz1v&t=2204"
  },
  {
    id: 71,
    title: "鱗",
    artist: "秦基博",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=v9dkqJQ2B9oGJh7L&t=2966"
  },
  {
    id: 72,
    title: "wherever you are",
    artist: "ONE OK ROCK",
    date: "2022-12-04",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/voh_5pLIm7M?si=8U6nzxZEHnE-9gIt&t=3410"
  },
{
    id: 73,
    title: "Mr.Music",
    artist: "れるりり&ロンチーノ=ペペ&かごめP",
    date: "2023-01-25",
    singers: ["渡会雲雀","緑仙", "西園チグサ", "弦月藤士郎"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=nRRltVngf5g67GbC&t=208"
  },
  {
    id: 74,
    title: "夜咄ディセイブ",
    artist: "じん",
    date: "2023-01-25",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=I-8HyLKAGWDIAaaw&t=622"
  },
  {
    id: 75,
    title: "脳漿炸裂ガール",
    artist: "れるりり",
    date: "2023-01-25",
    singers: ["渡会雲雀","弦月藤士郎"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=bbllGpbDKJNGKGbe&t=1642"
  },
  {
    id: 76,
    title: "ホシアイ",
    artist: "レフティーモンスターP",
    date: "2023-01-25",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=YipcxojPVNDSLhKZ&t=2258"
  },
 {
    id: 77,
    title: "リモコン",
    artist: "じーざすP",
    date: "2023-01-25",
    singers: ["渡会雲雀","緑仙", "西園チグサ", "弦月藤士郎"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=Sg3LhVy5gMNl_ONw&t=3502"
  }, 
  {
    id: 78,
    title: "しわ",
    artist: "buzzG",
    date: "2023-01-25",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=_iTSQMohe6vrWUnF&t=4500"
  },
   {
    id: 79,
    title: "drop pop candy",
    artist: "Reol",
    date: "2023-01-25",
    singers: ["渡会雲雀","緑仙", "西園チグサ", "弦月藤士郎"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=hx2DIcA4N_EaJLGW"
  },
   {
    id: 80,
    title: "Blessing",
    artist: "halyosy",
    date: "2023-01-25",
    singers: ["渡会雲雀","緑仙", "西園チグサ", "弦月藤士郎"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/jQMVPMq-Nqw?si=kUmE3IVUKEJia6Z-&t=6462"
  },
  {
    id: 81,
    title: "sailing day",
    artist: "BUMP OF CHICKEN",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=LEMb_71H4bgjfrX2&t=264"
  },
  {
    id: 82,
    title: "ホログラム",
    artist: "NICO Touches the Walls",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=ez8GUuTSgEI4RShu&t=817"
  },
  {
    id: 83,
    title: "瞬間センチメンタル",
    artist: "SCANDAL",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=e2M-l6TYnZ1qUZCq&t=1175"
  },
  {
    id: 84,
    title: "ギターと孤独と蒼い惑星",
    artist: "結束バンド",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=D4yTKSlTaVFeB-d-&t=1617"
  },
  {
    id: 85,
    title: "星座になれたら",
    artist: "結束バンド",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=rtkfWwwNz2RZu0H1"
  },
  {
    id: 86,
    title: "とても素敵な六月でした",
    artist: "Eight",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=9W4pxJMRaxBu-39R&t=2528"
  },
  {
    id: 87,
    title: "空奏列車",
    artist: "Orangestar",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=je2SYvkWru_1fj4g&t=3127"
  },
  {
    id: 88,
    title: "ray",
    artist: "BUMP OF CHICKEN",
    date: "2024-04-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","バンド"],
    youtube: "https://www.youtube.com/live/APV5ll9ONtk?si=x49kjbSTTxQqvyHG&t=3770"
  },
  {
    id: 89,
    title: "WE GOTTA POWER",
    artist: "影山ヒロノブ",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=oEQKLbmTbN8l7zvx&t=73"
  },
  {
    id: 90,
    title: "僕たちは天使だった",
    artist: "影山ヒロノブ",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=wa_HMus0BTcvQTm6&t=499"
  },
  {
    id:343,
    title: "again",
    artist: "YUI",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=nbND_pKd3e9iVvZx&t=1045"
  },
  {
    id:344,
    title: "The Biggest Dreamer",
    artist: "和田光司",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=4P7xxH2AgxjCrYhn&t=1525"
  },
  {
    id:345,
    title: "修羅",
    artist: "DOES",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=bjumgBR45A-rPmav&t=2042"
  },
  {
    id:346,
    title: "One day",
    artist: "The ROOTLESS",
    date: "2025-02-13",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=B9U0rS0HZg_CmvqB&t=2434"
  },
  {
    id:347,
    title: "タイムパラドックス",
    artist: "Vaundy",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=Tocm0xDdE3qQfMW5&t=3933"
  },
   {
    id: 91,
    title: "ナンセンス文学",
    artist: "Eve",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=OF6g3lBnIJTHHrtE&t=55"
  },
   {
    id: 92,
    title: "おはよう。",
    artist: "Keno",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=fzFRlCkEXKoBCDET&t=440"
  },
   {
    id: 93,
    title: "ロストワンの号哭",
    artist: "Neru",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=BdIKCeY8Hk-xRY8D&t=717"
  },
   {
    id: 94,
    title: "ブリキノダンス",
    artist: "日向電工",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=ismg9eU6gE08a52B&t=1159"
  },
   {
    id: 95,
    title: "夜もすがら君想ふ",
    artist: "TOKOTOKO(西沢さんP)",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=f6dPEb-4r-bYsy-9&t=1652"
  },
   {
    id: 96,
    title: "ロキ",
    artist: "みきとP",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=EFwisPUu3DH8dYfT&t=1892"
  },
   {
    id: 97,
    title: "アイロニ",
    artist: "すこっぷ",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=J5dMrOTF0S7nEel-&t=2378"
  },
   {
    id: 98,
    title: "ウミユリ海底譚",
    artist: "n-buna",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=oPsEx4wVveNl6UpV&t=2992"
  },
   {
    id: 99,
    title: "怪獣",
    artist: "サカナクション",
    date: "2025-09-23",
    singers: ["渡会雲雀"],
    tags: ["歌枠",],
    youtube: "https://www.youtube.com/live/RYez3Xh3Vms?si=N-rQjyHJLsXlIuZm&t=3391"
  },
  {
    id: 100,
    title: "ないものねだり",
    artist: "KANA-BOON",
    date: "2026-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
    group: ["2時だとか"], // グループがある場合（なければ行ごと削除してOK）
    tags: ["歌ってみた","コラボ","バンド"],
    youtube: "https://youtu.be/1SSBqyedZrs?si=iEDbGZF43AG52EtF"
  },
  {
    id: 101,
    title: "小さな恋のうた ",
    artist: "MONGOL800",
    date: "2025-06-11",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
    group: ["2時だとか"],
    tags: ["歌ってみた","コラボ","3D/ライブ","バンド","Mix"],
    youtube: "https://youtu.be/CmLXMa2DVVE?si=YmTNOVpKLpLHir5k"
  },
  {
    id: 102,
    title: "Slow & Easy",
    artist: "平井大",
    date: "2022-12-25",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/F0GLmeGo0C4?si=_oERf2PnGp2BSar2&t=6990"
  },
  {
    id: 103,
    title: "また逢う日まで",
    artist: "平井大",
    date: "2022-12-25",
    singers: ["渡会雲雀","風楽奏斗"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/F0GLmeGo0C4?si=0MkN7W5jBuOiqrtZ&t=7372"
  },
   {
    id: 104,
    title: "Never-ending tale",
    artist: "麦野優衣(実況パワフルプロ野球2016)",
    date: "2025-07-24",
    singers: ["渡会雲雀","ルンルン","風楽奏斗","北見遊征","珠乃井ナナ","ドーラ","佐伯イッテツ","天宮こころ","ハナ・マキア","クロード・クローマーク","天ヶ瀬むゆ","デレム・カド","愛園愛美","ロゼミ・ラブロック","レンゾット","セラフ・ダズルガーデン"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/n6R6BSDTFPU?si=ezERNC3iURrjLNAO"
  },
  {
    id: 105,
    title: "Blessing",
    artist: "halyosy",
    date: "2023-03-14",
    singers: ["家長むぎ","宇志海いちご","ギルザレンⅢ世","剣持刀也","鈴鹿詩子","伏見ガク","文野環","物述有栖","森中花咲","夕陽リリ"],
    tags: ["Mix"],
    youtube: "https://youtu.be/HuUe34mOGjA?si=llZA_0yyhDesC4BZ"
  },
  {
    id: 106,
    title: "Overdose",
    artist: "なとり",
    date: "2022-12-13",
    singers: ["四季凪アキラ"],
    tags: ["Mix"],
    youtube: "https://youtu.be/CR5LZTX06JQ?si=lwGEUJKodxvcEI81"
  },
  {
    id: 107,
    title: "神っぽいな",
    artist: "ピノキオピー",
    date: "2022-08-25",
    singers: ["フレン・E・ルスタリオ"],
    tags: ["Mix"],
    youtube: "https://youtu.be/8sG1jizVhkw?si=QFKmruARUPglnJ7M"
  },
  {
    id: 108,
    title: "CH4NGE",
    artist: "Giga",
    date: "2022-08-29",
    singers: ["フレン・E・ルスタリオ"],
    tags: ["Mix"],
    youtube: "https://youtu.be/gvZGnYfdG2g?si=M3cHpXObiKD-uzes"
  },
  {
    id: 109,
    title: "Henceforth",
    artist: "Orangestar",
    date: "2022-08-31",
    singers: ["フレン・E・ルスタリオ"],
    tags: ["Mix"],
    youtube: "https://youtu.be/E0CC-6eUUKw?si=H5ogp-UgzyO82OCY"
  },
  {
    id: 110,
    title: "トラフィック・ジャム",
    artist: "煮ル果実",
    date: "2023-03-25",
    singers: ["風楽奏斗"],
    tags: ["Mix"],
    youtube: "https://youtu.be/4h7Mokvx1-M?si=ceygHa-6yVxQavqs"
  },
  {
    id: 111,
    title: "金曜日のおはよう",
    artist: "HoneyWorks feat.Gero",
    date: "2022-12-22",
    singers: ["海妹四葉"],
    tags: ["Mix"],
    youtube: "https://youtu.be/vFy6e5J3-Kk?si=CbCue6C3dEr0yc8K"
  },
   {
    id: 112,
    title: "Beyond the way",
    artist: "Giga",
    date: "2024-11-27",
    singers: ["渡会雲雀","風楽奏斗","三枝明那"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/hvQO6pjF93M?si=vvK71Nc9x6pH2t5G"
  },
  {
    id: 113,
    title: "怪獣の花唄",
    artist: "Vaundy",
    date: "2023-04-26",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/8aENEC5fqak?si=c9Pz_54k2ytPJiQT"
  },
  {
    id: 114,
    title: "シネマ",
    artist: "Ayase",
    date: "2022-10-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/UZpbEHj3mao?si=Z2bfZ3UGLWnd5UEa"
  },
  {
    id: 115,
    title: "唱",
    artist: "Ado",
    date: "2024-02-20",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/IGkun5p6Whk?si=qtVEOlOS6bB8hQ5S"
  },
  {
  id: 116,
    title: "宿命",
    artist: "Official髭男dism",
    date: "2024-07-10",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/VKpjZ3ZQmNQ?si=0Gt2QwIbjc4xu3LQ"
  },
  
  {
    id: 117,
    title: "I wonder",
    artist: "Da-iCE",
    date: "2024-11-16",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/5VpywEX0fBo?si=11UVmhiRCUsHFDrh"
  },
  {
    id: 118,
    title: "Bunny Girl ",
    artist: "AKASAKI",
    date: "2025-03-02",
    singers: ["渡会雲雀","四季凪アキラ"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/-a2J6ekNfjk?si=K7G_87VEPKnHVQ4O"
  },
  {
    id: 119,
    title: "栞",
    artist: "クリープハイプ",
    date: "2025-04-28",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/83qD1iGg8j0?si=y8Cs_GtVZD7P_rAP"
  },
  {
    id: 120,
    title: "ロウワー",
    artist: "ぬゆり",
    date: "2026-08-05",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた","3D/ライブ","Shorts"],
    youtube: "https://youtu.be/_6CXJMKW9ug?si=ZVCLY-tB1etV_AJV"
  },
  {
    id: 121,
    title: "ロキ",
    artist: "みきとP",
    date: "2026-08-01",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた","3D/ライブ","Shorts"],
    youtube: "https://youtu.be/pAXCAHceLC0?si=vsgtRa5ryafQiRQy"
  },
{
    id: 122,
    title: "満ちてゆく",
    artist: "藤井風",
    date: "2026-04-24",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/adTABM0LJBk?si=Tdmgb_F6pPU1xJyU"
  },
{
    id: 123,
    title: "好きすぎて滅！",
    artist: "M!LK",
    date: "2026-03-27",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/zSj4JuvvmPE?si=-g3oSLgNyQ7cj7SW"
  },
  {
    id: 124,
    title: "おもかげ",
    artist: "Vaundy",
    date: "2025-12-22",
    singers: ["渡会雲雀","風楽奏斗","北見遊征"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/bPD_6kC7J1g?si=ERike11cW8NgVWWf"
  },
  {
    id: 125,
    title: "DIGGY DIGGY",
    artist: "3SKM",
    date: "2025-12-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/_j1aTiArGCA?si=Y-0FE5K6NLZa3o0X"
  },
  {
    id: 126,
    title: "Magic",
    artist: "Mrs. GREEN APPLE",
    date: "2025-06-29",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌ってみた"],
    youtube: "https://youtu.be/Rggsx3WLAQw?si=5WR6f1RPZ82h5Wtb"
  },
   {
    id: 127,
    title: "現状ディストラクション",
    artist: "SPYAIR",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=-Yv6rEPh0G8-2x5x&t=95"
  },
  {
    id: 128,
    title: "skylark",
    artist: "渡会雲雀",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","オリジナル曲","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=a6MLnBLqhMj4jXlE&t=309"
  },
  {
    id: 129,
    title: "青のすみか",
    artist: "キタニタツヤ",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=9GiigHm66h-Wixbt&t=526"
  },
  {
    id: 130,
    title: "一途",
    artist: "King Gnu",
    date: "2024-09-23",
    singers: ["渡会雲雀","加賀美ハヤト"],
    tags: ["3D/ライブ","コラボ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=IoyZRDo76_UJM2RZ&t=965"
  },
  {
    id: 131,
    title: "Re:member",
    artist: "FLOW",
    date: "2024-09-23",
    singers: ["渡会雲雀","風楽奏斗"],
    tags: ["3D/ライブ","コラボ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=N8zVQu6lnbL-0VaO&t=1305"
  },
  {
    id: 132,
    title: "欲望に満ちた青年団",
    artist: "ONE OK ROCK",
    date: "2024-09-23",
    singers: ["渡会雲雀","イブラヒム"],
    tags: ["3D/ライブ","コラボ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=huQndYUEpa8ChVe2&t=1757"
  },
  {
    id: 133,
    title: "NO.1",
    artist: "UVERworld",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=7AoOoJ5Q9t7y2pLs&t=2162"
  },
  {
    id: 134,
    title: "アイのシナリオ",
    artist: "HoneyWorks",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=UgZ9NuPqdba6EEyD&t=2461"
  },
  {
    id: 135,
    title: "サマータイムレコード",
    artist: "じん",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=kGzKQyZ7rx-bOm4F&t=2870"
  },
  {
    id: 136,
    title: "tokyolit",
    artist: "渡会雲雀",
    date: "2024-09-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド","オリジナル曲","再生リスト未追加"],
    youtube: "https://www.youtube.com/live/wVQYPGNPvxA?si=0EVwgEzAtGnhydNw&t=3456"
  },
   {
    id: 137,
    title: "ファイアダンス",
    artist: "Vivid BAD SQUAD",
    date: "2025-11-30",
    singers: ["渡会雲雀","ドーラ","加賀美ハヤト","早乙女ベリー"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/EnncoxqOYJE?si=Y8ED7o_jkIb9NMql"
  },
   {
    id: 138,
    title: "ヤンキーボーイ・ヤンキーガール",
    artist: "トーマ",
    date: "2025-05-20",
    singers: ["渡会雲雀","田中ヒメ","鈴木ヒナ","火威青","加賀美ハヤト","狂蘭メロコ","榊ネス"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/GGwF2-BNqL0?si=9FiOL56o4oyoYmBs"
  },
  {
    id: 140, // 最後のIDの続きの番号にする
    title: "オルターエゴ",
    artist: "Misumi",
    date: "2024-09-06", // 投稿日
    singers: ["渡会雲雀","五十嵐梨花","戌亥とこ","夢追翔"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/f-NTlSrUHFY?si=51h8S6eLlK6uN3y-&t=1596" // YouTubeのURL
  },{
    id: 141, // 最後のIDの続きの番号にする
    title: "shake it！",
    artist: "emon",
    date: "2024-05-17", // 投稿日
    singers: ["渡会雲雀","小清水透","奈羅花","ローレン・イロアス"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/Dopc4AVV6TA?si=t4GlGYJRFvpMR7PD&t=2473" // YouTubeのURL
  },{
    id: 142, // 最後のIDの続きの番号にする
    title: "スカー",
    artist: "キタニタツヤ",
    date: "2025-03-07", // 投稿日
    singers: ["渡会雲雀","緋八マナ"], // 歌っている人
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/yazLkvXBzcQ?si=DUzcPCZBx-037aiV&t=1874" // YouTubeのURL
  },{
    id: 143, // 最後のIDの続きの番号にする
    title: "MONSTER DANCE",
    artist: "KEYTALK",
    date: "2025-04-18", // 投稿日
    singers: ["渡会雲雀","伊波ライ","壱百満天原サロメ"], // 歌っている人
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/80laTCdX1lQ?si=oN-QfrVb35BHKUQo&t=1838" // YouTubeのURL
  },{
    id: 144, // 最後のIDの続きの番号にする
    title: "農夫と神様～大きなイチモツ～",
    artist: "どぶろっく",
    date: "2025-09-12", // 投稿日
    singers: ["渡会雲雀","榊ネス","加賀美ハヤト","早瀬走","星導ショウ","イブラヒム"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/feSwnTEI3WA?si=1ZKst82YZ2acTzjq&t=1750" // YouTubeのURL
  },{
    id: 145, // 最後のIDの続きの番号にする
    title: "ようこそジャパリパークへ",
    artist: "どうぶつビスケッツ×PPP",
    date: "2025-06-13", // 投稿日
    singers: ["渡会雲雀","ラトナ・プティ","アルス・アルマル","不破湊"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/7augI3wfhAI?si=e4uFGmNvmNhruoFE&t=1934" // YouTubeのURL
  },{
    id: 146, // 最後のIDの続きの番号にする
    title: "Fire◎Flower",
    artist: "halyosy",
    date: "2025-08-25", // 投稿日
    singers: ["渡会雲雀","アルス・アルマル","叢雲カゲツ"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/UFJuTdZTCoQ?si=n71T6kJpTcJG3fVV&t=2538" // YouTubeのURL
  },{
    id: 147, // 最後のIDの続きの番号にする
    title: "PLATONIC GIRL",
    artist: "みきとP",
    date: "2025-11-15", // 投稿日
    singers: ["渡会雲雀", "クロード・クローマーク"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/-baBxRWB6qA?si=lscaH-xRjAFxPOUm&t=2395" // YouTubeのURL
  },{
    id: 148, // 最後のIDの続きの番号にする
    title: "全力少年",
    artist: "スキマスイッチ",
    date: "2026-08-18", // 投稿日
    singers: ["渡会雲雀","レヴィ・エリファ","緋八マナ","伊波ライ"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/eJJLP6zOUq0?si=RCA81JHNRyZAD5EK&t=2241" // YouTubeのURL
  },{
    id: 149, // 最後のIDの続きの番号にする
    title: "異端なスター",
    artist: "Official髭男dism",
    date: "2026-08-18", // 投稿日
    singers: ["渡会雲雀","レヴィ・エリファ","緋八マナ","伊波ライ","ドーラ","早瀬走","早乙女ベリー","珠乃井ナナ","綺沙良"], // 歌っている人
    tags: ["3D/ライブ","コラボ"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/eJJLP6zOUq0?si=1fSf_FceCCPUckAq&t=3713" // YouTubeのURL
  },
  {
    id: 150, // 最後のIDの続きの番号にする
    title: "イマジネーション",
    artist: "SPYAIR",
    date: "2024-12-21", // 投稿日
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"], // 歌っている人
    group: ["2時だとか"], // グループがある場合（なければ行ごと削除してOK）
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーや
    youtube: "https://www.youtube.com/live/GDxTC7vitP0?si=-yUW-6fLPUdsqD-J&t=5044" // YouTubeのURL
  },
  {
    id: 151, // 最後のIDの続きの番号にする
    title: "＊〜アスタリスク〜",
    artist: "ORANGE RANGE",
    date: "2024-05-11", // 投稿日
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"], // 歌っている人
    group: ["2時だとか"], // グループがある場合（なければ行ごと削除してOK）
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/ukdxGDE7Jyo?si=FVjv7PZyVzyIJIX7&t=1330" // YouTubeのURL
  },{
    id: 152, // 最後のIDの続きの番号にする
    title: "The Beginning",
    artist: "ONE OK ROCK",
    date: "2023-12-23", // 投稿日
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"], // 歌っている人
    group: ["2時だとか"], // グループがある場合（なければ行ごと削除してOK）
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/FoCAWFHV8FM?si=fuLdlLou0yHqmsJi&t=23703" // YouTubeのURL
  },
  {
    id: 153, // 最後のIDの続きの番号にする
    title: "アフターダーク",
    artist: "ASIAN KUNG-FU GENERATION",
    date: "2023-12-23", // 投稿日
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"], // 歌っている人
    group: ["2時だとか"], // グループがある場合（なければ行ごと削除してOK）
    tags: ["3D/ライブ","コラボ","バンド"], // カテゴリーやタグ
    youtube: "https://www.youtube.com/live/FoCAWFHV8FM?si=mv1Xb-e3RX3-6aiX&t=23999" // YouTubeのURL
  },
  {
    id: 154,
    title: "READY STEADY GO",
    artist: "L'Arc〜en〜Ciel",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
    group: ["2時だとか"],
    tags: ["3D/ライブ","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/i6CSz3aUXLM?si=enMeKJoJYF2v6oo9&t=3697"
  },
  {
    id: 155,
    title: "オレンジ",
    artist: "SPYAIR",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
    group: ["2時だとか"],
    tags: ["3D/ライブ","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/i6CSz3aUXLM?si=BkHCY2vmUUhajlzD&t=3931"
  },
  {
    id: 156,
    title: "飛行艇",
    artist: "King Gnu",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=pFKhOEYuCFuOAQbe&t=391"
  },
  {
    id: 157,
    title: "キミシダイ列車",
    artist: "ONE OK ROCK",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=g7O_Z90_we3yew4T&t=910"
  },
  {
    id: 158,
    title: "Salamander",
    artist: "ELLEGARDEN",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=9nHd58dL77ML57HA&t=1419"
  },
  {
    id: 159,
    title: "Re:Re:",
    artist: "ASIAN KUNG-FU GENERATION",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=t3hiMw-RShbjJZ7U&t=1641"
  },
  {
    id: 160,
    title: "Funny  Bunny(ELLEGARDEN ver)",
    artist: "the pillows",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=ojWIIMjHu_RSCfu-&t=2197"
  },
  {
    id: 161,
    title: "シグナル",
    artist: "WANIMA",
    date: "2023-08-01",
    singers: ["渡会雲雀","不破湊"],
    tags: ["3D/ライブ","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/Zi1EP0Hh2Es?si=14v39peGUnyr5SoF&t=2565"
  },
  { id: 162,
    title: "1/3の純情な感情",
    artist: "SIAM SHADE",
    date: "2023-10-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=1eRxJrN2mtbVTobZ&t=757"
  },
   { id: 163,
    title: "ジャガーノート",
    artist: "夏代孝明",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","ましろ爻"],
tags: ["コラボ", "コーラス/演奏"],
   youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=cy8PLBh7obvIbN67&t=1486"
  },
   { id: 164,
    title: "一途",
    artist: "King Gnu",
    date: "2023-10-01",
    singers: ["渡会雲雀","ましろ爻"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=KIbbGCSr9ODw2S-U&t=2518"
  },
   { id: 165,
    title: "ヨンジュウナナ",
    artist: "りぶ",
    date: "2023-10-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=j725z7H9H3FDgSUD&t=2949"
  },
   { id: 166,
    title: "青春コンプレックス",
    artist: "結束バンド",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","緑仙"],
    tags: ["コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=KIQGrpRFQHRvP1TE&t=3738"
  },
   { id: 167,
    title: "死ぬな！",
    artist: "こっちのけんと",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","緑仙","ましろ爻"],
    tags: ["コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=2ZnDRnm1wtvzDLmB&t=4554"
  },
   { id: 168,
    title: "夢遊病者は此岸にて",
    artist: "キタニタツヤ",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=0eLscwDMO4iMY_m1&t=4815"
  },
   { id: 169,
    title: "NIGHT DANCER",
    artist: "imase",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","緑仙","ましろ爻"],
    tags: ["コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=mh-5ppTLhYiLHdHc&t=5186"
  },
   { id: 170,
    title: "Sincerely",
    artist: "TRUE",
    date: "2023-10-01",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=bjmOuKKLWIpwq3on&t=5724"
  },
   { id: 171,
    title: "ラストダンス",
    artist: "Eve",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","ましろ爻"],
    tags: ["コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=qzXMcehOOxN5HOOQ&t=6540"
  },
   { id: 172,
    title: "光るなら",
    artist: "Goose house",
    date: "2023-10-01",
    singers: ["渡会雲雀","緑仙"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=Je4rJBKQm-I-Mb26&t=6847"
  },
  { id: 173,
    title: "バッド・ダンス・ホール",
    artist: "カラスヤサボウ",
    date: "2023-10-01",
    singers: ["渡会雲雀","伊波ライ","緑仙","ましろ爻"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/dgBABPXRj_4?si=6_OE0T0c24UdQPJc&t=7593"
  },
  { id: 174,
    title: "ライカ",
    artist: "yamada",
    date: "2024-12-24",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=gyJ8_sTb_2PKUl3M&t=718"
  },
  { id: 175,
    title: "愛包ダンスホール",
    artist: "HIMEHINA",
    date: "2024-12-24",
    singers: ["渡会雲雀","風楽奏斗","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["歌枠","コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=kBimSwAM6xtEuFOK&t=1633"
  },
  { id: 176,
    title: "ポケットにファンタジー",
    artist: "さち&じゅり",
    date: "2024-12-24",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=63Cf67Okr9QUaZsd&t=1935"
  },
  { id: 177,
    title: "女々しくて",
    artist: "ゴールデンボンバー",
    date: "2024-12-24",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=kLARCz8HuK7nliQE&t=2899"
  },
  { id: 178,
    title: "MAD HEAD LOVE",
    artist: "米津玄師",
    date: "2024-12-24",
    singers: ["渡会雲雀","四季凪アキラ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=8n9aqihBPVaY2pK8&t=3798"
  },
  { id: 179,
    title: "曇天",
    artist: "DOES",
    date: "2024-12-24",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=JAPW-pU3P-TqmdyA&t=4205"
  },
  { id: 180,
    title: "️Lovers Again",
    artist: "EXILE",
    date: "2024-12-24",
    singers: ["渡会雲雀","風楽奏斗"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=sR85TS4ytzhLyOrY&t=4895"
  },
  { id: 181,
    title: "️春夏秋冬",
    artist: "Hilcrhyme",
    date: "2024-12-24",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=x49cO-EiUcHKbEFM&t=5290"
  },
  { id: 182,
    title: "Snow halation",
    artist: "μ's",
    date: "2024-12-24",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/Qn7EOu3er2k?si=oekDfqnNYmrGTrCq&t=6219"
  },
  { id: 183,
    title: "ワールズエンド・ダンスホール",
    artist: "μ's",
    date: "2023-08-07",
    singers: ["渡会雲雀","緑仙","弦月藤士郎","西園チグサ"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=DxhL7TodVMT3eVpI&t=93"
  },
  { id: 184,
    title: "シュガーソングとビターステップ",
    artist: "UNISON SQUARE GARDEN",
    date: "2025-05-15",
    singers: ["渡会雲雀","風楽奏斗","戌亥とこ","町田ちま"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/vMZDxvCIf0w?si=NLn2URhaVW83ncNZ&t=3396"
  },
  { id: 185,
    title: "ウミユリ海底譚",
    artist: "n-buna",
    date: "2023-08-07",
    singers: ["渡会雲雀"],
    tags: ["歌枠","3D/ライブ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=mgEFWOEEobU5B_EY&t=1244"
  },
  { id: 186,
    title: "Fire◎Flower",
    artist: "halyosy",
    date: "2023-08-07",
    singers: ["渡会雲雀","弦月藤士郎"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=-clHT2_9CH6eUD4U&t=1809"
  },
  { id: 187,
    title: "ハッピーシンセサイザー",
    artist: "EasyPop",
    date: "2023-08-07",
    singers: ["渡会雲雀","西園チグサ"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=nEB0m1ag6D_rzMvR&t=3586"
  },
  { id: 188,
    title: "背景、夏に溺れる",
    artist: "n-buna",
    date: "2023-08-07",
    singers: ["渡会雲雀"],
    tags: ["歌枠","3D/ライブ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=7ghwbiXqnh6IUYLL&t=2948"
  },
  { id: 189,
    title: "8月のレイニー",
    artist: "はるまきごはん",
    date: "2023-08-07",
    singers: ["渡会雲雀","弦月藤士郎"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=6FBeGEYUS5uYg1K3&t=4419"
  },
  { id: 190,
    title: "おこちゃま戦争",
    artist: "Giga",
    date: "2023-08-07",
    singers: ["渡会雲雀","緑仙"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=4JRGyc5LkrMYg8YD&t=4748"
  },
  { id: 191,
    title: "チルドレンレコード",
    artist: "じん",
    date: "2023-08-07",
    singers: ["渡会雲雀","緑仙","弦月藤士郎","西園チグサ"],
    tags: ["歌枠","3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/iuJa9jkXQsg?si=etdX9UBkQtn2W8dc&t=5696"
  },
   { id: 192,
    title: "恋音と雨空",
    artist: "AAA",
    date: "2025-05-15",
    singers: ["渡会雲雀","風楽奏斗","戌亥とこ","町田ちま"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/vMZDxvCIf0w?si=N4N_qHsVi4kwsB68&t=3735"
  },
  { id: 193,
    title: "劣等上等",
    artist: "Giga",
    date: "2025-09-28",
    singers: ["渡会雲雀","緑仙"],
    tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/KFC363UnL5k?si=bSbMAg9UR91SrDGv"
  },
   { id: 194,
    title: "秒針を噛む",
    artist: "ずっと真夜中でいいのに。",
    date: "2023-10-23",
    singers: ["渡会雲雀","伊波ライ"],
    tags: ["歌枠","コラボ","バンド"],
    youtube: "https://www.youtube.com/live/p1Q2-vq-hy0?si=P0qoXHU4Nd8PIKX2&t=1162"
  },
  { id: 195,
    title: "さくゆいたいそう",
    artist: "さくゆい",
    date: "2023-09-27",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/KgvljPPPgWM?si=gnyO2zDR1ytIJHG6&t=3501"
  },
   { id: 196,
    title: "ドクター＝ファンクビート",
    artist: "nyanyannya feat.レオス・ヴィンセント",
    date: "2023-01-18",
    singers: ["渡会雲雀","レオス・ヴィンセント","壱百満天原サロメ","四季凪アキラ","セラフ・ダズルガーデン","オリバー・エバンス","轟京子","小野町春香","成瀬 鳴",,"天ヶ瀬むゆ","夕陽リリ","天宮こころ","健屋花那","える","エリー・コニファー"],
    tags: ["コラボ","コーラス/演奏"],
    youtube: "https://youtu.be/X4IvjtfivNk?si=5MZAcsVhY2mpKKOD"
  },
   { id: 197,
    title: "サマータイムレコード",
    artist: "じん",
    date: "2022-08-14",
    singers: ["渡会雲雀"],
    tags: ["歌ってみた","バンド",,"Mix","再生リスト未追加"],
    youtube: "https://youtu.be/vrMxRJnDXjQ?si=yroSUrzSZV_KGq6I"
  },
   { id: 198,
    title: "曖昧劣情Lover",
    artist: "電ポルP",
    date: "2023-04-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/omVKW5GFswI?si=0LIulWnCpxN3L_Av&t=4788"
  },
  { id: 199,
    title: "世界の真ん中を歩く",
    artist: "夏代孝明",
    date: "2023-04-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/omVKW5GFswI?si=KSk96oxx9bui4rXi&t=5592"
  },
  { id: 200,
    title: "カミサマネジマキ",
    artist: "kemu",
    date: "2023-04-16",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/omVKW5GFswI?si=nAyLsBQLp3wmens_&t=6396"
  },
 { id: 201,
    title: "HOT LIMIT",
    artist: "T.M.Revolution",
    date: "2023-07-04",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ"],
    youtube: "https://youtu.be/9ShTIofk7Q4?si=-pNvTc0yO3KQLK4D&t=593"
  },
  { id: 202,
    title: "ヤンキーボーイ・ヤンキーガール",
    artist: "トーマ",
    date: "2023-07-11",
    singers: ["渡会雲雀","周央サンゴ"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://youtu.be/T8l7QF-FYuY?si=jBkFDe0E2zqpJj11&t=869"
  },
{ id: 203,
    title: "死ぬな！",
    artist: "こっちのけんと",
    date: "2024-02-09",
    singers: ["渡会雲雀","レヴィ・エリファ","伊波ライ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=RWjUdT15Op5hApt9&t=71"
  },
  { id: 204,
    title: "君色に染まる",
    artist: "TOKOTOKO(西沢さんP)",
    date: "2024-02-09",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=_IPAlaHlLhNJZQp6&t=823"
  },
  { id: 205,
    title: "エンヴィキャットウォーク",
    artist: "トーマ",
    date: "2024-02-09",
    singers: ["渡会雲雀","伊波ライ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=5d9aLHm1FvYFUKzo&t=1780"
  },
  { id: 206,
    title: "PLATONIC GIRL",
    artist: "みきとP",
    date: "2024-02-09",
    singers: ["渡会雲雀","レヴィ・エリファ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=Dx1rf45NM-PJ9Aoz&t=2100"
  },
  { id: 207,
    title: "ドラマツルギー",
    artist: "Eve",
    date: "2024-02-09",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=QbLQoHaozCHzP0iM&t=3771"
  },
   { id: 208,
    title: "恋愛裁判",
    artist: "40mP",
    date: "2024-02-09",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=5auCnwGaw7vBaDSP&t=4910"
  },
  { id: 209,
    title: "絶え間なく藍色",
    artist: "獅子志司",
    date: "2024-02-09",
    singers: ["渡会雲雀","伊波ライ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=lnc5rW97TJesJ83p&t=5934"
  },
  { id: 210,
    title: "君じゃなきゃダメみたい",
    artist: "オーイシマサヨシ",
    date: "2024-02-09",
    singers: ["渡会雲雀","レヴィ・エリファ","伊波ライ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/O7yLcJUqQgM?si=8srwBgRbI7Vs-dEn&t=7091"
  },
  { id: 211,
    title: "サンセットワンルーム",
    artist: "渡会雲雀",
    date: "2024-04-20",
    singers: ["渡会雲雀"],
    tags: ["オリジナル曲"],
    youtube: "https://www.youtube.com/live/u07ZZVNrRXg?si=6A3nlEqJ4elmL4UO&t=27883"
  },
   { id: 212,
    title: "君の知らない物語",
    artist: "supercel",
    date: "2025-06-30",
    singers: ["渡会雲雀","フレン・E・ルスタリオ","三枝明那","五十嵐梨花"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=Jh83s_Up_b-zsase&t=115"
  },
   { id: 213,
    title: "決意の朝に",
    artist: "Aqua Timez",
    date: "2025-06-30",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=qtvIOf0RkLGH2MWd&t=950"
  },
   { id: 214,
    title: "光るなら",
    artist: "Goose house",
    date: "2025-06-30",
    singers: ["渡会雲雀","フレン・E・ルスタリオ"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=HKPwFOqz0e2NJjMF&t=2053"
  },
   { id: 215,
    title: "友達の唄",
    artist: "BUMP OF CHICKEN",
    date: "2025-06-30",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=I94RvdB-2Z0P1WSp&t=3421"
  },
   { id: 216,
    title:"お願いマッスル",
    artist: "紗倉ひびき(ファイルーズあい)&街雄鳴造(石川界人)",
    date: "2025-06-30",
    singers: ["渡会雲雀","五十嵐梨花"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=nNpuilufUdMoBiS_&t=4553"
  },
   { id:348,
    title:"裸の勇者",
    artist: "Vaundy",
    date: "2025-06-30",
    singers: ["渡会雲雀"],
    tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=ithiJlUSnx4wSwjQ&t=5274"
  },
   { id:349,
    title:"リライト",
    artist: "ASIAN KUNG-FU GENERATION",
    date: "2025-06-30",
    singers: ["渡会雲雀","三枝明那"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=-ZCQVpMM-8-GC5IO&t=6522"
  },
  { id:139,
    title:"心絵",
    artist: "ロードオブメジャー",
    date: "2025-06-30",
    singers: ["渡会雲雀","フレン・E・ルスタリオ","三枝明那","五十嵐梨花"],
    tags: ["歌枠","コラボ"],
    youtube: "https://www.youtube.com/live/g5Ti7RhlfAk?si=Dv2VK5aLtbFDtzF3&t=7359"
  },
   { id: 217,
    title:"Choo Choo TRAIN",
    artist:"EXILE",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=RfYwnqs9PcUIjha5&t=1868"
  },
  { id: 218,
    title:"EZ DO DANCE",
    artist:"TRF",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=c1x0iPtmQxvNUafa&t=2347"
  },
  { id: 219,
    title:"おしゃれ番長 feat.ソイソース",
    artist:"ORANGE RANGE",
    date: "2026-01-06",
    singers: ["渡会雲雀","四季凪アキラ","魁星"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=ADZF8ciL-WYeBUGt&t=2644"
  },
  { id: 220,
    title:"タマシイレボリューション",
    artist:"Superfly",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","北見遊征","榊ネス"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=3SY805Hxsv8qvtTO&t=2732"
  },
  { id: 221,
    title:"R.Y.U.S.E.I.",
    artist:"三代目 J SOUL BROTHERS from EXILE TRIBE",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=qPdqtVxM0RjThXLo&t=2834"
  },
  { id: 222,
    title:"ふっかつのじゅもん",
    artist:"sumika",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","北見遊征"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=7ao5hs-qnix4NSSm&t=3460"
  },
  { id: 223,
    title: "De Lu Lu",
    artist: "VOLTACTION",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=j3QCaqXhc112Dl5Q&t=4516"
  },
  { id: 224,
    title:"Snow halation",
    artist:"µ's",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=zbViXtzHF6bvB_j0&t=4712"
  },
  { id: 225,
    title: "インレイド",
    artist: "VOLTACTION",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=wWHA3OmJhsdvC4Sl&t=5046"
  },
  { id: 226,
    title:"Crashing Winners",
    artist:"VOLTACTION×3SKM",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/73l3bvqZNMk?si=5Ca9cale5w9MIPQr&t=5802"
  },
  { id: 227,
    title:"De Lu Lu feat.ざくしい",
    artist:"VOLTACTION",
    date: "2026-01-06",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","笹木咲","椎名唯華"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://youtu.be/orY1QJ2dAm4?si=N1P346nZaaTqmO6M"
  },
  { id: 228,
    title:"愛 罠 Get U",
    artist:"VOLTACTION",
    date: "2026-08-22",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/HQUDxxZawAARWwu?format=jpg&name=large"
    },
  { id: 229,
    title:"マジ！Magic！PEACH！",
    artist:"VOLTACTION",
    date: "2026-08-22",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/HQUDxxZawAARWwu?format=jpg&name=large"
  },
  { id: 230,
    title:"ELEVATE",
    artist:"VOLTACTION",
    date: "2026-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/wEvCRGo6S6M?si=F_6m5hYEslVwRG01"
  },
  { id: 231,
    title:"BUZZ LOVE",
    artist:"VOLTACTION",
    date: "2026-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/WwDRNn9Upjc?si=_J3Tvp_br8zq_Jvh"
  },
  { id: 232,
    title:"Seasons",
    artist:"VOLTACTION",
    date: "2026-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/hXPPKNzfF-E?si=e5lyG7NBt2IU4wO5"
  },
  { id: 233,
    title:"Your Monster",
    artist:"VOLTACTION",
    date: "2026-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/ID-ewsivv04?si=QtxjO0DsUXiI46jm&t=12"
  },
  { id: 234,
    title:"マジ！Magic！PEACH！",
    artist:"VOLTACTION",
    date: "2026-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/BSDwBfvRNGk?si=FIkK_ESHrz_cusW5&t=12"
  },
  { id: 235,
    title:"Your Monster",
    artist:"VOLTACTION",
    date: "2025-12-01",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/eCmbfafXUXI?si=lPuRMlRLyxYktMV_"
  },
  { id: 236,
    title:"Desert Diamond",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=pXuLNNrk42AMGi6f&t=5548"
  },
  { id: 237,
    title:"インレイド -Dance Remix-",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=UgFz6U-S0kHKsHnC&t=5633"
  },
  { id: 238,
    title:"I can be the One",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=SkJzveLYX1OHZuXU&t=5692"
  },
  { id: 239,
    title:"RELOAD!!!!",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=sMMsJimIbWG7ropP&t=5795"
  },
  { id: 240,
    title:"閃光",
    artist:"Alexandros",
    date: "2025-07-13",
    singers: ["渡会雲雀","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/jNGNtl1BJMI?si=Hz19UZG0vIrCTY2w"
  },
  { id: 241,
    title:"ジョジョ～その血の運命～",
    artist:"富永TOMMY弘明",
    date: "2025-07-13",
    singers: ["渡会雲雀","四季凪アキラ"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/rvmq_pzdqLo?si=inI8W2Nr6jKzpoL-"
  },
  { id: 242,
 title:"Sanctuary",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=6GR22HYDiGa4TJ4Z&t=6413"
  },
  { id: 243,
   title:"エゴロック",
    artist:"すりぃ",
    date: "2026-08-30",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
       group: ["VOLTACTION"],
        tags: ["歌ってみた","Shorts"],
    youtube: "https://youtube.com/shorts/yGExcILWOOg?si=MRkvApLpm_j9M0i3"
  },
  { id: 244,
    title:"サマラヴァ！",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=d1MGPRBFmS8u9ofn&t=6603"
  },
  { id: 245,
    title:"RELOAD!!!!～3rd Anniversary ver～",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=d1MGPRBFmS8u9ofn&t=6603"
  },
   { id: 246,
    title:"TAKE ACTION",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=NljUlEx9VG_jn3Bo&t=3643"
  },
  { id: 247,
    title:"Checkmate",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=bRnreG-U7iPjY7NN&t=3848"
  },
  { id: 248,
    title:"De Lu Lu",
    artist:"VOLTACTION",
    date: "2025-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/vO5I-DYcIGc?si=tF8_i1HvDidwUsGy&t=7885"
  },
  { id: 249,
    title:"I can be the One",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/jVVyj0mrOtM?si=4lr3-kncZzk1huNq"
  },
  { id: 250,
    title:"インレイド-Dance Remix-",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/T5y0dHuvMr8?si=k3QM5jYQC1brqtMr"
  },
  { id: 251,
    title:"De Lu Lu",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/UT_9O4E8tM8?si=3Pf_fWAFi10wxQjC"
  },
  { id: 252,
    title:"Watercolor",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/TnPedAxM2vc?si=zmJvIfY2yfhNCbah"
  },
  { id: 253,
    title:"TAKE ACTION",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/oqHkMAYV98c?si=Wye_Al6FueVBmjUw&t=8"
  },
  { id: 254,
    title:"バッド・ダンス・ホール",
    artist:"カラスヤサボウ",
    date: "2025-02-23",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ"],
    youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
   { id:351,
    title:"Checkmate",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
   youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
   { id:352,
    title:"Crazy World",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
   { id:353,
    title:"Desert Diamond",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
   youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
   { id: 255,
    title:"キセキ",
    artist:"GReeeeN",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ"],
    youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },

  { id: 256,
    title:"RELOAD!!!!",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
   youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
  { id: 257,
    title:"マジLOVE1000%",
    artist:"ST☆RISH",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ"],
    youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id: 258,
    title:"Sanctuary",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
   youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
  { id: 259,
    title:"インレイド",
    artist:"VOLTACTION",
    date: "2025-02-23",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
    customThumbnail: "https://pbs.twimg.com/media/Gb3CgxabwAE92xv?format=jpg&name=large"
  },
   { id: 260,
    title:"Watercolor",
    artist:"VOLTACTION",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/ZkgpugM4-mg?si=JD-STtgPv7UOqXng",
  },
   { id: 261,
    title:"イケナイ太陽",
    artist:"ORANGE RANGE",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ"],
    youtube: "https://youtu.be/LSYvYgyB0vI?si=HSNEwe8pUi_y8eA7",
  },
  { id: 262,
    title:"トンデモワンダーズ",
    artist:"sasakure.UK",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ"],
    youtube: "https://youtu.be/NwNWLyGP9Ug?si=C5pEHYANBzhrx4zk",
  },
  { id: 263,
    title:"インレイド",
    artist:"VOLTACTION",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=DdIsx6htcA7I5-01&t=113",
  },
  { id: 264,
    title:"KICK BACK",
    artist:"米津玄師",
    date: "2023-07-15",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=NBRxCBkcWWXJNXNK&t=335",
  },
  { id: 265,
    title:"ばかまじめ",
    artist:"Creepy Nuts×Ayase×幾田りら",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=Hsx33xsBoHm-oAgh&t=2285",
  },
  { id: 266,
    title:"RELOAD!!!!",
    artist:"VOLTACTION",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=v6yyryxHprq2XGnp&t=3316",
  },
  { id: 267,
    title:"Hurrah!!",
    artist:"にじさんじ",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=ljNhPBECR6i_c2h6&t=3654",
  },
   { id: 268,
    title:"Watercolor",
    artist:"VOLTACTION",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/_LQYOxSXL_k?si=zc8MobeLz5t17xlU&t=4097",
  },
  { id: 269,
    title:"インレイド",
    artist:"VOLTACTION",
    date: "2023-05-26",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/GxoqmNFeIow?si=H5BnI9Zioa2uB5q2&t=1959",
  },
  { id:270,
    title:"愛 罠 Get U",
    artist:"VOLTACTION",
    date: "2026-08-14",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
        group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/pSaI0npUsmM?si=NrYU8Rb_-MbJTmug",
  },
  { id:271,
    title:"マジ！Magic！PEACH！",
    artist:"VOLTACTION",
    date: "2026-08-10",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/q-WSr-39PAA?si=T4PI1oVh4Z1xrfPz",
  },
  { id:272,
    title:"ELEVATE",
    artist:"VOLTACTION",
    date: "2026-07-14",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/AFaWBGveFOM?si=5LF-s5Qys9dHnYV8",
  },
  { id:273,
    title:"Seasons",
    artist:"VOLTACTION",
    date: "2026-05-27",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/n72iPfcSzko?si=Evniyt_HovCgKUki",
  },

  { id:354,
    title:"Crashing Winners",
    artist:"VOLTACTION×3SKM",
    date: "2026-01-05",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","北見遊征","榊ネス","魁星"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/Aj0qUkRK5Ec?si=64LuGy_6ZwsPlfRI",
  },

  { id:274,
    title:"BUZZ LOVE",
    artist:"VOLTACTION",
    date: "2025-12-03",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube:"https://youtu.be/un4MQcih5K8?si=nfpsfU1Z-VX4NIJ8",
  },
  { id:275,
    title:"Your Monster",
    artist:"VOLTACTION",
    date: "2025-09-26",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/68YtkfmBFfE?si=T7Ik2Bg_-FLHvlNW",
  },
  { id:276,
    title:"Crazy World",
    artist:"VOLTACTION",
    date: "2025-09-12",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/X32jvQairAU?si=Di9B47oTyQq1RH4o",
  },
  { id:277,
    title:"Checkmate",
    artist:"VOLTACTION",
    date: "2025-07-23",
    singers: ["渡会雲雀","風楽奏斗"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/I5vtWLMUAoQ?si=Lwgf0PiWQw2meDCi",
  },
  { id:278,
    title:"サマラヴァ！",
    artist:"VOLTACTION",
    date: "2025-07-14",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/sXeed62cBfo?si=4iKB_Kt5iIPmefOq",
  },
  { id:279,
    title:"Sanctuary",
    artist:"VOLTACTION",
    date: "2025-05-29",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/mZiYCVm9hN0?si=HESApcoPeSg2XHlx",
  },
  { id:280,
    title:"I can be the One",
    artist:"VOLTACTION",
    date: "2025-04-04",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/3ne78_oczho?si=v1vQUJ_qJAMx_QiW",
  },
  { id:281,
    title:"TAKE ACTION",
    artist:"VOLTACTION",
    date: "2025-01-10",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/X6YBXuUVh5E?si=Pm7-Sdrt2Cwp6PNK",
  },
  { id:282,
    title:"De Lu Lu",
    artist:"VOLTACTION",
    date: "2024-12-24",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/IY-rMEJXWUs?si=UCg4XjlD-0Dchn98",
  },
  { id:283,
    title:"Desert Diamond",
    artist:"VOLTACTION",
    date: "2024-04-18",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/wkn502r5GvU?si=9kRP1CDGU4HdM-BW",
  },
  { id:284,
    title:"RELOAD!!!!",
    artist:"VOLTACTION",
    date: "2023-07-15",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/k2YfBhCaFaU?si=YidLiG2JMYRPJjS9",
  },
  { id:285,
    title:"Watercolor",
    artist:"VOLTACTION",
    date: "2023-01-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/x4nuyvhjS68?si=NPPgWwifdo--Xykv",
  },
  { id:286,
    title:"インレイド",
    artist:"VOLTACTION",
    date: "2022-07-13",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
    tags: ["オリジナル曲"],
    youtube: "https://youtu.be/08ThYpCs7jk?si=Ol6bUlypYeX5vo-L",
  },
  { id:287,
    title:"いーあるふぁんくらぶ",
    artist:"みきとP",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:288,
    title:"ないものねだり",
    artist:"KANA-BOON",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:289,
    title:"走れSAKAMOTO",
    artist:"Vaundy",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:290,
    title:"Sign",
    artist:"FLOW",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:291,
    title:"7th Trigger",
    artist:"UVERworld",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:292,
    title:"バクチ・ダンサー",
    artist:"DOES",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド","コーラス/演奏"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:293,
    title:"敗北の少年",
    artist:"PENGUIN RESEARCH",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド","コーラス/演奏"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:294,
    title:"狂騒RIOT Demo Ver.",
    artist:"2時だとか",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド","オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:295,
    title:"アカシア",
    artist:"BUMP OF CHICKEN",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
  customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

  },
   { id:296,
    title:"Hurrah!!",
    artist:"にじさんじ",
    date: "2025-06-04",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["3D/ライブ","バンド"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GlmcNKQbYAAVRkq?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
  },
  { id:297,
    title:"喧奏",
    artist:"2時だとか",
    date: "2025-12-19",
    singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
    tags: ["オリジナル曲","バンド","再生リスト未追加"],
    youtube: "https://youtu.be/0PFEXIAkKhc?si=9ZaprBDa0706lSn6",
  },
   { id:298,
    title:"ファミリア",
    artist:"にじさんじ",
    date: "2024-12-19",
    singers: ["渡会雲雀","叶", "アルス・アルマル","東堂コハク","レオス・ヴィンセント", "小清水透"],
    tags: ["コラボ","オリジナル曲"],
    youtube: "https://youtu.be/KAKO4fu_eAw?si=WqvC7I3TH54FS2R6",
  },
  { id:299,
    title:"Virtual to LIVE",
    artist:"にじさんじ",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン","小柳ロウ","栞葉るり","榊ネス", "珠乃井ナナ"],
    tags: ["3D/ライブ","バンド","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/CZDffwLJ6ho?si=zEtj9sZIHZj4lRRo&t=12665",
},
{ id:300,
    title:"超最強",
    artist:"超ときめき♡宣伝部",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン","小柳ロウ","栞葉るり","榊ネス", "珠乃井ナナ"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "https://www.youtube.com/live/CZDffwLJ6ho?si=jO3qelUq-CtbnmKu&t=13458",
},
{ id:301,
    title:"イケナイ太陽",
    artist:"ORANGE RANGE",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン","小柳ロウ","栞葉るり","榊ネス", "珠乃井ナナ"],
    tags: ["3D/ライブ","バンド","コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/CZDffwLJ6ho?si=yehAVAYlGLv9J0lq&t=15034",
},
{ id:302,
    title:"インザバックルーム",
    artist:"syudou",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:303,
    title:"裸の勇者",
    artist:"Vaundy",
    date: "2025-12-31",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","バンド"],
    youtube: "https://youtu.be/Ax1aEWHesVk?si=h6EPWwLgkmBzqy0Q",
},
{ id:304,
    title:"Preserved Roses",
    artist:"T.M.Revolution×水樹奈々",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:305,
    title:"DOGLAND",
    artist:"PEOPLE 1",
    date: "2025-12-31",
    singers: ["渡会雲雀","赤城ウェン","小柳ロウ","榊ネス"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:306,
    title:"かつて天才だった俺たちへ",
    artist:"Creepy Nuts",
    date: "2025-12-31",
    singers: ["渡会雲雀","石神のぞみ","小柳ロウ"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:307,
    title:"オドループ",
    artist:"フレデリック",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン","小柳ロウ","栞葉るり","榊ネス", "珠乃井ナナ"],
    tags: ["3D/ライブ","バンド","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:308,
    title:"Arc goes oN",
    artist:"にじさんじ",
    date: "2025-12-31",
    singers: ["渡会雲雀","壱百満天原サロメ","石神のぞみ","赤城ウェン","小柳ロウ","栞葉るり","榊ネス", "珠乃井ナナ"],
    tags: ["3D/ライブ","バンド","コラボ","オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/G6U6xMOaEAAfaLL?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:309,
    title:"Arc goes oN",
    artist:"にじさんじ",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙","葉加瀬冬雪","長尾景","先斗寧","小清水透"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/uMN9Xt5NdWg?si=Ox_3dlj38kLuxovv&t=1890",
},
{ id:310,
    title:"main dishが足りてない",
    artist:"宮守文学",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙","葉加瀬冬雪","長尾景","先斗寧","小清水透"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/uMN9Xt5NdWg?si=Yc7taPxgcvt2OBYe&t=2164",
},
{ id:311,
    title:"サラマンダー",
    artist:"DECO*27",
    date: "2025-06-22",
    singers: ["渡会雲雀","先斗寧"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:312,
    title:"Glory Steady Go!",
    artist:"キノシタ",
    date: "2025-06-22",
    singers: ["渡会雲雀","長尾景","小清水透"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:313,
    title:"聖者の行進",
    artist:"キタニタツヤ",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:314,
    title:"サムライハート(Some Like It Hot!!)",
    artist:"SPYAIR",
    date: "2025-06-22",
    singers: ["渡会雲雀"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:315,
    title:"ファイアダンス",
    artist:"Vivid BAD SQUAD",
    date: "2025-06-22",
    singers: ["渡会雲雀","葉加瀬冬雪","長尾景"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:316,
    title:"仮死化",
    artist:"遼遼",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙","葉加瀬冬雪","長尾景","先斗寧","小清水透"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://youtu.be/TrlOGcyePVc?si=TiQh2Vzj9alPuRov",
},
{ id:317,
    title:"Budding!",
    artist:"にじさんじ",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙","葉加瀬冬雪","長尾景","先斗寧","小清水透"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://youtu.be/0zXZmhBR8ik?si=R0PNVtpu60vnU87L",
},
{ id:355,
    title:"Virtual to LIVE",
    artist:"にじさんじ",
    date: "2025-06-22",
    singers: ["渡会雲雀","緑仙","葉加瀬冬雪","長尾景","先斗寧","小清水透"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:350,
    title:"インレイド Dance Remix",
    artist:"VOLTACTION",
    date: "2024-12-31",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Ip0bQfyoqgs?si=BFb1Vqcyt2TS8cPh&t=4909",
},
{ id:356,
    title:"De Lu Lu",
    artist:"VOLTACTION",
    date: "2024-12-31",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Ip0bQfyoqgs?si=y4hBjnKCj4ZsVKIo&t=5495",
},
{ id:357,
    title:"Not For You",
    artist:"叶、葛葉",
    date: "2024-12-31",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","加賀美ハヤト","剣持刀也","不破湊","甲斐田晴"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/Ip0bQfyoqgs?si=cswGGUQtzCRIrLVA&t=11400",
},
{ id:332,
    title:"Virtual to LIVE",
    artist:"にじさんじ",
    date: "2024-12-31",
    singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン","葛葉","叶","加賀美ハヤト","剣持刀也","不破湊","甲斐田晴","夢追翔","星川サラ","月ノ美兎","樋口楓","伏見ガク","笹木咲","椎名唯華","周央サンゴ","壱百満天原サロメ","町田ちま","戌亥とこ"],
    group: ["VOLTACTION"],
    tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Ip0bQfyoqgs?si=GxQa4_Gbl55gk9V_&t=12385",
},
{ id:318,
    title:"KING",
    artist:"Kanaria",
    date: "2024-12-20",
    singers: ["渡会雲雀","卯月コウ"],
    tags: ["3D/ライブ","コラボ"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/Ga9zkilbAAAOY5g?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:319,
    title:"Desert Diamond",
    artist:"VOLTACTION",
    date: "2024-12-22",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
        tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Cj6qVVDU3as?si=XWwxOYa8k5_LhYq6&t=6404",
},
{ id:320,
    title:"Hurrah!!",
    artist:"にじさんじ",
    date: "2023-12-24",
   singers: ["渡会雲雀","月ノ美兎","ジョー・力一","リゼ・ヘルエスタ","星川サラ","不破湊","長尾景","壱百満天原サロメ"],
        tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Cj6qVVDU3as?si=XWwxOYa8k5_LhYq6&t=6404",
 customThumbnail:"https://pbs.twimg.com/media/Ga9zkilbAAAOY5g?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:321,
    title:"skylark",
    artist:"渡会雲雀",
    date: "2023-12-24",
   singers: ["渡会雲雀"],
        tags: ["3D/ライブ","オリジナル曲"],
 youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:322,
    title:"神のまにまに",
    artist:"れるりり",
    date: "2023-12-24",
   singers: ["渡会雲雀","星川サラ","不破湊","長尾景"],
        tags: ["3D/ライブ","コラボ"],
 youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:323,
    title:"ヴィラン",
    artist:"てにをは",
    date: "2023-12-24",
   singers: ["渡会雲雀","リゼ・ヘルエスタ","不破湊"],
        tags: ["3D/ライブ","コラボ"],
youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
 },
{ id:324,
    title:"Beat Eater",
    artist:"ポリスピカデリー",
    date: "2023-12-24",
   singers: ["渡会雲雀","ジョー・力一","星川サラ"],
        tags: ["3D/ライブ","コラボ"],
youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:325,
    title:"スターマイン",
    artist:"Da-iCE",
    date: "2023-12-24",
   singers: ["渡会雲雀","長尾景"],
        tags: ["3D/ライブ","コラボ"],
  youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:326,
    title:"Teenager Forever",
    artist:"King Gnu",
    date: "2023-12-24",
   singers: ["渡会雲雀","ジョー・力一","不破湊","長尾景"],
        tags: ["3D/ライブ","コラボ"],
    youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:327,
    title:"Virtual to LIVE",
    artist:"にじさんじ",
    date: "2023-12-24",
   singers: ["渡会雲雀","月ノ美兎","ジョー・力一","リゼ・ヘルエスタ","星川サラ","不破湊","長尾景","壱百満天原サロメ"],
        tags: ["3D/ライブ","コラボ","オリジナル曲"],
    youtube: "",
 customThumbnail:"https://pbs.twimg.com/media/F2w-nIJboAAnib9?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）
},
{ id:328,
    title:"真・古城より愛を込めて",
    artist:"ギルザレンⅢ世",
    date: "2025-05-16",
   singers: ["ギルザレンⅢ世"],
        tags: ["Mix","オリジナル曲"],
    youtube: "https://www.youtube.com/live/yc9E5FSMFAI?si=WSpKbQHb_MLR3GVk&t=3264",
},
{ id:329,
    title:"G4L",
    artist:"Giga",
    date: "2026-09-12",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
    group: ["VOLTACTION"],
        tags: ["歌ってみた","Shorts"],
    youtube: "https://youtube.com/shorts/GApQWc0Dt9k?si=44L8SWCxhh8gWTTi",
},
{ id:330,
    title:"アトラクトライト",
    artist:"*Luna",
    date: "2023-01-06",
   singers: ["セラフ・ダズルガーデン"],
  tags: ["Mix"],
    youtube: "https://youtu.be/SDklLvMpVuw?si=WaDnMpqj2Le4UwzF",
},
{ id:331,
    title:"Ever",
    artist:"ミセカイ",
    date: "2024-10-22",
   singers: ["渡会雲雀","戌亥とこ"],
  tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/OarzCYSujBs?si=5cO1QKg8Gwz6mYKl",
},
{ id:358,
    title:"rail",
    artist:"渡会雲雀",
    date: "2026-09-23",
   singers: ["渡会雲雀"],
  tags: ["オリジナル曲"],
    youtube: "https://youtu.be/HH_1ueq1kX0?si=zSv5kukf0fC_K20c",
},
{ id:359,
    title:"愛 罠 Get U",
    artist:"VOLTACTION",
    date: "2026-08-13",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
     customThumbnail:"https://pbs.twimg.com/media/HIEa85qbEAAd0U2?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:360,
    title:"マジ！Magic！PEACH！",
    artist:"VOLTACTION",
    date: "2026-08-13",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "",
     customThumbnail:"https://pbs.twimg.com/media/HIEa85qbEAAd0U2?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:361,
    title:"I can be the One",
    artist:"VOLTACTION",
    date: "2025-08-30",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/tnuP_qjD_8g?si=wFF9ZCMiFB5KlF4-",

},
{ id:362,
    title:"Crazy World",
    artist:"VOLTACTION",
    date: "2025-08-30",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/tnuP_qjD_8g?si=RWhJwC5-fJi3HqbD&t=193",

},
{ id:363,
    title:"サマラヴァ！",
    artist:"VOLTACTION",
    date: "2025-08-30",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/tnuP_qjD_8g?si=kBuZV68KJzNpC3vE&t=637",

},
{ id:364,
    title:"インレイド",
    artist:"VOLTACTION",
    date: "2023-12-24",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Dp_hBaDNKns?si=zFES67XdEh7eNXar&t=3927",

},
{ id:365,
    title:"RELOAD!!!!",
    artist:"VOLTACTION",
    date: "2023-12-24",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://www.youtube.com/live/Dp_hBaDNKns?si=PrBfr3zIZKNFitu3&t=4338",

},
{ id:366,
    title:"クラクション・ラヴ～ONISAN MOTTO GANBATTE～",
    artist:"風味堂",
    date: "2025-06-22",
   singers: ["渡会雲雀","緑仙","長尾景","葉加瀬冬雪","先斗寧","小清水透"],
  tags: ["3D/ライブ","コラボ","コーラス/演奏"],
    youtube: "",
customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:367,
    title:"群青",
    artist:"YOASOBI",
    date: "2025-06-22",
   singers: ["渡会雲雀","葉加瀬冬雪","緑仙","長尾景","先斗寧","小清水透"],
  tags: ["3D/ライブ","コラボ","コーラス/演奏"],
    youtube: "",
customThumbnail:"https://pbs.twimg.com/media/GmSphssaoAAFfTR?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:368,
    title:"Life is Beautiful",
    artist:"平井大",
    date: "2022-12-25",
   singers: ["渡会雲雀","風楽奏斗"],
  tags: ["歌枠","コラボ","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/F0GLmeGo0C4?si=aZCvPrq1cbhf7Iwk&t=6463",

},
{ id:369,
    title:"狂騒RIOT",
    artist:"2時だとか",
    date: "2025-09-17",
   singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
  tags: ["オリジナル曲","バンド"],
    youtube: "https://music.youtube.com/watch?v=BPDU3-DjoRc&si=G_BtUQ9ez04ahuuZ",

},
{ id:370,
    title:"OMG",
    artist:"2時だとか",
    date: "2025-09-17",
   singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
  tags: ["オリジナル曲","バンド"],
    youtube: "https://music.youtube.com/watch?v=pLo1gdeLnPQ&si=dnv0CqwYuyPy4vJE",

},
{ id:371,
    title:"狂騒RIOT(Demo Ver.)",
    artist:"2時だとか",
    date: "2025-05-27",
   singers: ["渡会雲雀","不破湊", "イブラヒム", "ローレン・イロアス"],
   group: ["2時だとか"],
  tags: ["オリジナル曲","バンド"],
    youtube: "https://music.youtube.com/watch?v=lUQO-SyDR-s&si=0ha_vgesAkXXNCmz",

},
{ id:372,
    title:"Watercolor(セルフソロカバー)",
    artist:"VOLTACTION",
    date: "2025-01-08",
   singers: ["渡会雲雀"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "",
customThumbnail:"https://pbs.twimg.com/media/Ggu5mWpawAAGTeU?format=jpg&name=medium" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:373,
    title:"TAKE ACTION(セルフソロカバー)",
    artist:"VOLTACTION",
    date: "2025-11-19",
   singers: ["渡会雲雀"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "",
customThumbnail:"https://prcdn.freetls.fastly.net/release_image/30865/1306/30865-1306-e1e919b269d4acca87e57566ab359f93-1920x1080.png?width=1950&height=1350&quality=85%2C65&format=jpeg&auto=webp&fit=bounds&bg-color=fff" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:374,
    title:"ひとりごつ",
    artist:"ハチワレ(CV:田中誠人)",
    date: "2024-03-25",
   singers: ["風楽奏斗"],
  tags: ["歌枠","コーラス/演奏"],
    youtube: "https://www.youtube.com/live/F5QSDB7nGe4?si=4ZNINDP_bGPPZYIS&t=2398",

},
{ id:375,
    title:"Seven Days",
    artist:"VOLTACTION",
    date: "2026-08-22",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
      group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
    youtube: "https://youtu.be/FQmSbVixyzY?si=sZ9VPhwoEBssjgm8",

},
{ id:376,
    title:"ゲーム・ボーイ・アワー",
    artist:"社築",
    date: "2025-01-01",
   singers: ["社築","加賀美ハヤト"],
  tags: ["コーラス/演奏"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/GgMVE4za0AA74IT?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:377,
    title:"逆に的な I LOVE YOU",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "https://youtu.be/TVUhlgDNeiY?si=VIi6WGnuqOFLJhNJ",

},
{ id:382,
    title:"サマラヴァ！(セルフソロカバー)",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/HPBib5Za4AAgmuP?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},

{ id:381,
    title:"Our Universe",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube:"https://youtu.be/MOH3EqHU0hs?si=U_5qn5Tx07lhQfj5",
},
{ id:378,
    title:"泣いていたんだ",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "https://music.youtube.com/watch?v=tHFpvD39GT8&si=y8znCFxkqGP3gU0n",
},
{ id:379,
    title:"Dream Action!!",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","四季凪アキラ"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "https://music.youtube.com/watch?v=15ZI-jZS50Y&si=tmuHAH_28Gko7P60",
},
{ id:380,
    title:"Spacecraft",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "https://music.youtube.com/watch?v=-68UxHxClIU&si=Aisk55E3LjRKsSPf",
},
{ id:383,
    title:"Growing Together",
    artist:"VOLTACTION",
    date: "2026-10-28",
   singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["オリジナル曲"],
    youtube: "https://music.youtube.com/watch?v=gBq8RG6jl7Q&si=2q73sPQUyE-zyb_L",
},
{ id:384,
    title:"DADDY!DADDY!DO!",
    artist:"鈴木雅之feat.鈴木愛理",
    date: "2025-02-13",
   singers: ["渡会雲雀"],
  tags: ["歌枠"],
    youtube: "https://www.youtube.com/live/0aFoYjn4KxQ?si=8m772SsoAaOAuifH&t=2832",
},
{ id:385,
   title:"サマータイムレコード",
    artist:"じん",
    date: "2026-11-13",
   singers: ["渡会雲雀","ハユン","小柳ロウ"],
  tags: ["3D/ライブ","コラボ"],
    youtube: "https://www.youtube.com/live/zo_aAXasJhc?si=0iQMMJWo_ubO9ndz&t=3834",
},
{ id:386,
   title:"逆に的な I LOVE YOU",
    artist:"VOLTACTION",
    date: "2026-11-07",
 singers: ["渡会雲雀","風楽奏斗","四季凪アキラ","セラフ・ダズルガーデン"],
   group: ["VOLTACTION"],
  tags: ["3D/ライブ","オリジナル曲"],
youtube: "",
    customThumbnail:"https://pbs.twimg.com/media/HWh15sLbEAAHCh6?format=jpg&name=large" // ← 手動で入れたいサムネイルのパス（無い場合は空欄でNo Imageになる）

},
{ id:387,
   title:"The Beginning",
    artist:"ONE OK ROCK",
    date: "2026-11-21",
   singers: ["渡会雲雀","レンゾット"],
  tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/Tl_ExPBeiMw?si=h2TRnyWamQaug59H",
},
{ id:388,
   title:"シルエット",
    artist: "KANA-BOON",
    date: "2026-12-28",
   singers: ["渡会雲雀","加賀美ハヤト","樋口楓","剣持刀也","町田ちま","リゼ・ヘルエスタ","星川サラ","不破湊","フレン・E・ルスタリオ","甲斐田晴","佐伯イッテツ","珠乃井ナナ","早乙女ベリー","皇れお","フィナーナ 竜宮","エリーラ ペンドラ","ペトラ グリン","ミリー・パフェ","ルカ・カネシロ","ヴォックス・アクマ","闇ノシュウ","浮奇・ヴィオレタ","スカーレ ヨナグニ","狂蘭メロコ","ベンタクロウ ブリンガー","クロード・クローマーク","クララ チャームウッド","ケイリクス・デボネア"],
  tags: ["歌ってみた","コラボ","再生リスト未追加"],
    youtube: "https://youtu.be/BWpjj4fbIGg?si=mW10mdAyeUVJ-36Y",
},








];