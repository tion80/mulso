// ========== 117 ASSETS from Lease_List_claude.xlsx ==========
const ASSETS=[{id:0,name:"켄달스퀘어 일죽로지스틱스파크 E블럭",addr:"경기도 안성시 일죽면 능국리 23-41번지",city:"경기도 안성시",region:"경기 남부",area:10811,cat:"warm",type:"상온",warm:6071,cold:0,office:104,vacancy:6175,emoji:"📦"},{id:1,name:"켄달스퀘어 일죽로지스틱스파크 D블럭",addr:"경기도 안성시 일죽면 능국리 23-2번지",city:"경기도 안성시",region:"경기 남부",area:21430,cat:"warm",type:"상온",warm:5129,cold:0,office:194,vacancy:5324,emoji:"📦"},{id:2,name:"이천 대대리 복합 물류센터",addr:"경기도 이천시 대월면 대대리 861번지",city:"경기도 이천시",region:"경기 동남",area:16485,cat:"mix",type:"복합(저온 13%)",warm:0,cold:2192,office:150,vacancy:2342,emoji:"🔄"},{id:3,name:"상봉리 물류센터",addr:"경기도 이천시 설성면 상봉리 3번지",city:"경기도 이천시",region:"경기 동남",area:13249,cat:"mix",type:"복합(저온 24%)",warm:1890,cold:3070,office:0,vacancy:4960,emoji:"🔄"},{id:4,name:"트레스텔라 미음",addr:"부산광역시 강서구 미음동 1651-6번지",city:"부산광역시 강서구",region:"기타",area:10582,cat:"mix",type:"복합(저온 81%)",warm:1735,cold:3490,office:0,vacancy:5226,emoji:"🔄"},{id:5,name:"북항물류센터",addr:"인천광역시 서구 원창동 393-53번지",city:"인천광역시 서구",region:"인천/서부",area:33868,cat:"cold",type:"저온",warm:0,cold:5379,office:0,vacancy:5379,emoji:"❄️"},{id:6,name:"로지스포인트 신해리",addr:"경기도 여주시 가남읍 신해리 674번지",city:"경기도 여주시",region:"경기 동남",area:15997,cat:"mix",type:"복합(저온 17%)",warm:12432,cold:2580,office:846,vacancy:15859,emoji:"🔄"},{id:7,name:"안성 대덕물류센터 (A동)",addr:"경기도 안성시 대덕면 무능리 2번지",city:"경기도 안성시",region:"경기 남부",area:56686,cat:"warm",type:"상온",warm:34328,cold:0,office:0,vacancy:34328,emoji:"📦"},{id:8,name:"국제종합물류 동탄센터",addr:"경기도 화성시 방교동 800-1번지",city:"경기도 화성시",region:"경기 중앙",area:7184,cat:"warm",type:"상온",warm:2814,cold:0,office:0,vacancy:2814,emoji:"📦"},{id:9,name:"이퀄베이스 백사 물류센터",addr:"경기도 이천시 백사면 조읍리 520-29번지",city:"경기도 이천시",region:"경기 동남",area:12642,cat:"warm",type:"상온",warm:5433,cold:0,office:552,vacancy:5986,emoji:"📦"},{id:10,name:"메이플트리로지스틱스센터 호법2",addr:"경기도 이천시 호법면 매곡리 988-3번지",city:"경기도 이천시",region:"경기 동남",area:7648,cat:"warm",type:"상온",warm:598,cold:0,office:0,vacancy:598,emoji:"📦"},{id:11,name:"팀프레시 화성 물류센터",addr:"경기도 화성시 양감면 송산리 743-2번지",city:"경기도 화성시",region:"경기 남부",area:15317,cat:"mix",type:"복합(저온 45%)",warm:7285,cold:7329,office:879,vacancy:15493,emoji:"🔄"},{id:12,name:"곤지암 DC2",addr:"경기도 광주시 도척면 진우리 1008번지",city:"경기도 광주시",region:"경기 동남",area:8992,cat:"warm",type:"상온",warm:917,cold:0,office:23,vacancy:940,emoji:"📦"},{id:13,name:"문학 물류센터",addr:"경기도 용인시 처인구 백암면 백봉리 753-5번지",city:"경기도 용인시",region:"경기 동남",area:4361,cat:"warm",type:"상온",warm:1153,cold:0,office:135,vacancy:1288,emoji:"📦"},{id:14,name:"메이플트리로지스틱스센터 백사1",addr:"경기도 이천시 백사면 조읍리 8-33번지",city:"경기도 이천시",region:"경기 동남",area:12447,cat:"warm",type:"상온",warm:12116,cold:0,office:331,vacancy:12447,emoji:"📦"},{id:15,name:"여주 은봉 물류센터",addr:"경기도 여주시 가남읍 은봉리 233번지",city:"경기도 여주시",region:"경기 동남",area:13322,cat:"warm",type:"상온",warm:1000,cold:0,office:0,vacancy:1000,emoji:"📦"},{id:16,name:"부천내동 복합물류센터",addr:"경기도 부천시 오정구 내동 222-11번지",city:"경기도 부천시",region:"경기 서북",area:24846,cat:"mix",type:"복합",warm:4201,cold:5091,office:1382,vacancy:10675,emoji:"🔄"},{id:17,name:"덕평SLX",addr:"경기도 이천시 호법면 매곡리 122-10번지",city:"경기도 이천시",region:"경기 동남",area:2980,cat:"mix",type:"복합",warm:806,cold:0,office:74,vacancy:880,emoji:"🔄"},{id:18,name:"동탄 센트럴 로지스 허브",addr:"경기도 화성시 장지동 211번지",city:"경기도 화성시",region:"경기 중앙",area:22809,cat:"mix",type:"복합(저온 81%)",warm:0,cold:2777,office:137,vacancy:2914,emoji:"🔄"},{id:19,name:"큐브인더스트리얼 안성미양센터",addr:"경기도 안성시 미양면 양변리 238-3번지",city:"경기도 안성시",region:"경기 남부",area:10350,cat:"warm",type:"상온",warm:3088,cold:0,office:614,vacancy:3702,emoji:"📦"},{id:20,name:"오산 Logipolis 물류센터",addr:"경기도 오산시 가수동 379-6번지",city:"경기도 오산시",region:"경기 중앙",area:45488,cat:"mix",type:"복합(저온 71%)",warm:0,cold:8124,office:0,vacancy:8124,emoji:"🔄"},{id:21,name:"의왕물류센터",addr:"경기도 의왕시 삼동 715번지",city:"경기도 의왕시",region:"경기 중앙",area:25964,cat:"mix",type:"복합(저온 43%)",warm:0,cold:5315,office:227,vacancy:5542,emoji:"🔄"},{id:22,name:"청북읍 삼계리 창고시설",addr:"경기도 평택시 청북읍 삼계리 487-3번지",city:"경기도 평택시",region:"경기 남부",area:14195,cat:"mix",type:"복합(저온 59%)",warm:4897,cold:0,office:413,vacancy:5309,emoji:"🔄"},{id:23,name:"카파네트웍스",addr:"경기도 이천시 마장면 오천리 118-15번지",city:"경기도 이천시",region:"경기 동남",area:10144,cat:"mix",type:"복합",warm:2066,cold:0,office:0,vacancy:2066,emoji:"🔄"},{id:24,name:"양주시 남면 상수리 물류창고",addr:"경기도 양주시 남면 상수리 551-15번지",city:"경기도 양주시",region:"경기 북부",area:13315,cat:"mix",type:"복합",warm:7976,cold:4734,office:455,vacancy:13165,emoji:"🔄"},{id:25,name:"안성 에이치더블유 물류센터",addr:"경기도 안성시 삼죽면 내강리 95-10번지",city:"경기도 안성시",region:"경기 남부",area:9661,cat:"mix",type:"복합(저온 58%)",warm:3879,cold:5262,office:0,vacancy:9141,emoji:"🔄"},{id:26,name:"평택비스트물류센터",addr:"경기도 평택시 청북읍 어연리 244-16번지",city:"경기도 평택시",region:"경기 남부",area:5625,cat:"mix",type:"복합(저온 32%)",warm:3370,cold:1597,office:0,vacancy:4967,emoji:"🔄"},{id:27,name:"양주 옥정 물류센터",addr:"경기도 양주시 고암동 593-1번지",city:"경기도 양주시",region:"경기 북부",area:52625,cat:"mix",type:"복합",warm:43401,cold:3961,office:1589,vacancy:48950,emoji:"🔄"},{id:28,name:"메이플트리로지스틱스센터 대월",addr:"경기도 이천시 대월면 도리리 3-2번지",city:"경기도 이천시",region:"경기 동남",area:5659,cat:"warm",type:"상온",warm:0,cold:0,office:319,vacancy:319,emoji:"📦"},{id:29,name:"메이플트리로지스틱스센터 용인콜드",addr:"경기도 용인시 처인구 백암면 옥산리 17번지",city:"경기도 용인시",region:"경기 동남",area:4892,cat:"cold",type:"저온",warm:0,cold:471,office:0,vacancy:471,emoji:"❄️"},{id:30,name:"마스턴 로지스포인트 호법A 물류센터",addr:"경기도 이천시 호법면 안평리 483번지",city:"경기도 이천시",region:"경기 동남",area:14979,cat:"warm",type:"상온",warm:2000,cold:0,office:0,vacancy:2000,emoji:"📦"},{id:31,name:"마스턴 수정리 물류센터",addr:"경기도 이천시 부발읍 수정리 83번지",city:"경기도 이천시",region:"경기 동남",area:24470,cat:"mix",type:"복합(저온 39%)",warm:1700,cold:0,office:0,vacancy:1700,emoji:"🔄"},{id:32,name:"인천 남동 스마트NIC 물류센터",addr:"인천광역시 남동구 고잔동 655-5번지",city:"인천광역시 남동구",region:"인천/서부",area:24951,cat:"mix",type:"복합(저온 38%)",warm:0,cold:4312,office:0,vacancy:4312,emoji:"🔄"},{id:33,name:"별내ONE물류창고",addr:"경기도 남양주시 별내동 798번지",city:"경기도 남양주시",region:"경기 동북",area:14700,cat:"warm",type:"상온",warm:11118,cold:0,office:0,vacancy:11118,emoji:"📦"},{id:34,name:"인천항동 드림물류센터",addr:"인천광역시 중구 항동7가 104-7번지",city:"인천광역시 중구",region:"인천/서부",area:40326,cat:"warm",type:"상온",warm:8707,cold:0,office:985,vacancy:9693,emoji:"📦"},{id:35,name:"아레나스 영종",addr:"인천광역시 중구 운북동 1328-1번지",city:"인천광역시 중구",region:"인천/서부",area:56294,cat:"warm",type:"상온",warm:11234,cold:0,office:0,vacancy:11234,emoji:"📦"},{id:36,name:"인천 남청라 복합물류단지2차",addr:"인천광역시 서구 원창동 391-11번지",city:"인천광역시 서구",region:"인천/서부",area:20085,cat:"mix",type:"복합(저온 26%)",warm:0,cold:0,office:377,vacancy:377,emoji:"🔄"},{id:37,name:"시흥 데콘 스마트물류센터",addr:"경기도 시흥시 정왕동 2100-2번지",city:"경기도 시흥시",region:"인천/서부",area:30209,cat:"mix",type:"복합(저온 42%)",warm:14454,cold:10883,office:3652,vacancy:28989,emoji:"🔄"},{id:38,name:"로지스코 안산",addr:"경기도 안산시 단원구 원시동 780번지",city:"경기도 안산시",region:"인천/서부",area:16588,cat:"mix",type:"복합(저온 44%)",warm:1749,cold:5637,office:775,vacancy:8161,emoji:"🔄"},{id:39,name:"석남 복합물류",addr:"인천광역시 서구 석남동 223-41번지",city:"인천광역시 서구",region:"인천/서부",area:44842,cat:"mix",type:"복합",warm:8216,cold:4202,office:0,vacancy:12418,emoji:"🔄"},{id:40,name:"CBRE IM 김포 물류센터",addr:"경기도 김포시 고촌읍 전호리 662번지",city:"경기도 김포시",region:"경기 서북",area:20361,cat:"warm",type:"상온",warm:3837,cold:0,office:0,vacancy:3837,emoji:"📦"},{id:41,name:"메이플트리로지스틱스센터 백암1",addr:"경기도 용인시 처인구 백암면 백봉리 937-5번지",city:"경기도 용인시",region:"경기 동남",area:9952,cat:"mix",type:"복합",warm:0,cold:1227,office:111,vacancy:1338,emoji:"🔄"},{id:42,name:"메이플트리로지스틱스센터 일죽1",addr:"경기도 안성시 일죽면 고은리 452-1번지",city:"경기도 안성시",region:"경기 남부",area:7078,cat:"warm",type:"상온",warm:2390,cold:0,office:0,vacancy:2390,emoji:"📦"},{id:43,name:"메이플트리로지스틱스 평택",addr:"경기도 평택시 포승읍 원정리 1203-1번지",city:"경기도 평택시",region:"경기 남부",area:30526,cat:"warm",type:"상온",warm:2048,cold:0,office:0,vacancy:2048,emoji:"📦"},{id:44,name:"파주H로지스틱스",addr:"경기도 파주시 조리읍 대원리 296-8번지",city:"경기도 파주시",region:"경기 서북",area:12613,cat:"mix",type:"복합",warm:7688,cold:3471,office:498,vacancy:11657,emoji:"🔄"},{id:45,name:"용인 백암 물류센터",addr:"경기도 용인시 처인구 백암면 백봉리 488번지",city:"경기도 용인시",region:"경기 동남",area:29974,cat:"warm",type:"상온",warm:924,cold:0,office:0,vacancy:924,emoji:"📦"},{id:46,name:"메이플트리로지스틱스센터 원삼1",addr:"경기도 용인시 처인구 원삼면 맹리 673-1번지",city:"경기도 용인시",region:"경기 동남",area:8871,cat:"warm",type:"상온",warm:1476,cold:0,office:0,vacancy:1476,emoji:"📦"},{id:47,name:"케이로지스 양지 물류센터",addr:"경기도 용인시 처인구 양지면 제일리 453-10번지",city:"경기도 용인시",region:"경기 동남",area:34813,cat:"mix",type:"복합(저온 33%)",warm:6257,cold:0,office:0,vacancy:6257,emoji:"🔄"},{id:48,name:"용인 다코넷 물류센터",addr:"경기도 용인시 처인구 백암면 백봉리 755번지",city:"경기도 용인시",region:"경기 동남",area:9427,cat:"warm",type:"상온",warm:2699,cold:0,office:121,vacancy:2820,emoji:"📦"},{id:49,name:"박곡리 물류센터",addr:"경기도 용인시 처인구 백암면 박곡리 282-10번지",city:"경기도 용인시",region:"경기 동남",area:5086,cat:"warm",type:"상온",warm:3847,cold:0,office:84,vacancy:3931,emoji:"📦"},{id:50,name:"안성 로지스포인트 서운",addr:"경기도 안성시 서운면 현매리 476번지",city:"경기도 안성시",region:"경기 남부",area:16433,cat:"mix",type:"복합(저온 54%)",warm:6368,cold:7982,office:306,vacancy:14657,emoji:"🔄"},{id:51,name:"로지스포인트 안성",addr:"경기도 안성시 미양면 개정리 137-6번지",city:"경기도 안성시",region:"경기 남부",area:13684,cat:"warm",type:"상온",warm:12317,cold:0,office:602,vacancy:12919,emoji:"📦"},{id:52,name:"용인 남사 방아리 물류센터",addr:"경기도 용인시 처인구 남사읍 방아리 1103-6번지",city:"경기도 용인시",region:"경기 동남",area:11705,cat:"mix",type:"복합",warm:5438,cold:1965,office:0,vacancy:7403,emoji:"🔄"},{id:53,name:"로지포트 이천",addr:"경기도 이천시 마장면 이치리 253-1번지",city:"경기도 이천시",region:"경기 동남",area:13130,cat:"warm",type:"상온",warm:1400,cold:0,office:0,vacancy:1400,emoji:"📦"},{id:54,name:"광주오포저온물류센터",addr:"경기도 광주시 장지동 388-24번지",city:"경기도 광주시",region:"경기 동남",area:8078,cat:"cold",type:"저온",warm:0,cold:2931,office:72,vacancy:3004,emoji:"❄️"},{id:55,name:"이천시 설성면 행죽리1차 물류센터",addr:"경기도 이천시 설성면 행죽리 44-20번지",city:"경기도 이천시",region:"경기 동남",area:12463,cat:"warm",type:"상온",warm:12009,cold:0,office:270,vacancy:12280,emoji:"📦"},{id:56,name:"로고스 심석리 물류센터",addr:"경기도 여주시 가남읍 심석리 84-2번지",city:"경기도 여주시",region:"경기 동남",area:12825,cat:"warm",type:"상온",warm:2837,cold:0,office:128,vacancy:2965,emoji:"📦"},{id:57,name:"부천IC내동물류센터",addr:"경기도 부천시 오정구 내동 207-1번지",city:"경기도 부천시",region:"경기 서북",area:14331,cat:"mix",type:"저온(상온 전환 가능)",warm:0,cold:12489,office:0,vacancy:12489,emoji:"🔄"},{id:58,name:"도화 CBRE IM DLC 물류센터",addr:"인천광역시 미추홀구 도화동 957번지",city:"인천광역시 미추홀구",region:"인천/서부",area:75390,cat:"mix",type:"복합",warm:0,cold:16953,office:385,vacancy:17338,emoji:"🔄"},{id:59,name:"안평 로지스틱스파크",addr:"경기도 이천시 호법면 안평리 13-4번지",city:"경기도 이천시",region:"경기 동남",area:11246,cat:"warm",type:"상온",warm:10679,cold:0,office:385,vacancy:11064,emoji:"📦"},{id:60,name:"일죽 방초지구 물류센터",addr:"경기도 안성시 일죽면 방초리 221번지",city:"경기도 안성시",region:"경기 남부",area:39446,cat:"warm",type:"상온",warm:0,cold:0,office:313,vacancy:313,emoji:"📦"},{id:61,name:"평택 BLK 복합물류센터",addr:"경기도 평택시 포승읍 만호리 666번지",city:"경기도 평택시",region:"경기 남부",area:37225,cat:"mix",type:"복합(저온 40%)",warm:0,cold:4807,office:226,vacancy:5033,emoji:"🔄"},{id:62,name:"여주 로지스허브 물류센터 A-3",addr:"경기도 여주시 가남읍 본두리 925번지",city:"경기도 여주시",region:"경기 동남",area:7479,cat:"cold",type:"저온",warm:0,cold:7189,office:0,vacancy:7189,emoji:"❄️"},{id:63,name:"로지스허브인천",addr:"인천광역시 서구 원창동 488번지",city:"인천광역시 서구",region:"인천/서부",area:37940,cat:"mix",type:"복합(저온 45%)",warm:12845,cold:2167,office:1062,vacancy:16074,emoji:"🔄"},{id:64,name:"이천 로지포트 부발센터 Ⅰ",addr:"경기도 이천시 부발읍 고백리 239-6번지",city:"경기도 이천시",region:"경기 동남",area:8315,cat:"mix",type:"복합(저온 36%)",warm:826,cold:3009,office:149,vacancy:3984,emoji:"🔄"},{id:65,name:"스카이박스1",addr:"인천광역시 서구 오류동 1549-4번지",city:"인천광역시 서구",region:"인천/서부",area:10706,cat:"warm",type:"상온",warm:2086,cold:0,office:312,vacancy:2398,emoji:"📦"},{id:66,name:"스카이박스2",addr:"인천광역시 서구 오류동 1544-2번지",city:"인천광역시 서구",region:"인천/서부",area:15189,cat:"warm",type:"상온",warm:2406,cold:0,office:15,vacancy:2421,emoji:"📦"},{id:67,name:"큐브인더스트리얼 김포고촌센터",addr:"경기도 김포시 고촌읍 전호리 748번지",city:"경기도 김포시",region:"경기 서북",area:23691,cat:"mix",type:"복합(저온 19%)",warm:526,cold:2799,office:0,vacancy:3325,emoji:"🔄"},{id:68,name:"안성시 공도기업단지 물류센터",addr:"경기도 안성시 공도읍 용두리 744-1번지",city:"경기도 안성시",region:"경기 남부",area:15498,cat:"mix",type:"복합(저온 40%)",warm:5054,cold:5054,office:0,vacancy:10108,emoji:"🔄"},{id:69,name:"김포고촌 물류단지P3",addr:"경기도 김포시 고촌읍 전호리 749번지",city:"경기도 김포시",region:"경기 서북",area:4745,cat:"mix",type:"복합",warm:0,cold:1082,office:0,vacancy:1082,emoji:"🔄"},{id:70,name:"켄달스퀘어 검단로지스틱스파크",addr:"인천광역시 서구 당하동 457-1번지",city:"인천광역시 서구",region:"인천/서부",area:45291,cat:"mix",type:"복합(저온30%)",warm:0,cold:2891,office:111,vacancy:3002,emoji:"🔄"},{id:71,name:"MQ로지스큐브 김포대포물류센터",addr:"경기도 김포시 양촌읍 대포리 455번지",city:"경기도 김포시",region:"경기 서북",area:37064,cat:"mix",type:"복합(저온 40%)",warm:10846,cold:6996,office:112,vacancy:17954,emoji:"🔄"},{id:72,name:"안성 성은지구 물류센터",addr:"경기도 안성시 원곡면 성은리 316번지",city:"경기도 안성시",region:"경기 남부",area:35020,cat:"mix",type:"복합",warm:0,cold:2097,office:734,vacancy:2831,emoji:"🔄"},{id:73,name:"화성 해창리 물류센터",addr:"경기도 화성시 팔탄면 해창리 259-23번지",city:"경기도 화성시",region:"경기 남부",area:16606,cat:"mix",type:"복합(저온 30%)",warm:0,cold:4681,office:448,vacancy:5130,emoji:"🔄"},{id:74,name:"시화MTV 물류센터",addr:"경기도 안산시 단원구 성곡동 796번지",city:"경기도 안산시",region:"인천/서부",area:72281,cat:"warm",type:"상온",warm:0,cold:0,office:4961,vacancy:4961,emoji:"📦"},{id:75,name:"청북읍 후사리 창고시설",addr:"경기도 평택시 청북읍 후사리 330-1번지",city:"경기도 평택시",region:"경기 남부",area:21741,cat:"mix",type:"복합",warm:7413,cold:8918,office:0,vacancy:16330,emoji:"🔄"},{id:76,name:"이천 백사면 현방리 물류센터",addr:"경기도 이천시 백사면 현방리 268번지",city:"경기도 이천시",region:"경기 동남",area:17575,cat:"mix",type:"복합",warm:0,cold:2800,office:642,vacancy:3442,emoji:"🔄"},{id:77,name:"김포 M93 PFV SMART 물류센터",addr:"경기도 김포시 양촌읍 학운리 4304번지",city:"경기도 김포시",region:"경기 서북",area:60251,cat:"mix",type:"복합",warm:31183,cold:18627,office:1329,vacancy:51138,emoji:"🔄"},{id:78,name:"김포 학운3단지 레이더스밸리",addr:"경기도 김포시 양촌읍 학운리 3885번지",city:"경기도 김포시",region:"경기 서북",area:16584,cat:"mix",type:"복합",warm:0,cold:3300,office:0,vacancy:3300,emoji:"🔄"},{id:79,name:"케이원김포로지스 물류창고",addr:"경기도 김포시 양촌읍 학운리 4290번지",city:"경기도 김포시",region:"경기 서북",area:55260,cat:"mix",type:"복합",warm:6617,cold:13524,office:666,vacancy:20808,emoji:"🔄"},{id:80,name:"이천 대포동 물류센터",addr:"경기도 이천시 대포동 816번지",city:"경기도 이천시",region:"경기 동남",area:14406,cat:"mix",type:"복합(저온 33%)",warm:2741,cold:1781,office:229,vacancy:4752,emoji:"🔄"},{id:81,name:"GREENWAVE 시화물류센터",addr:"경기도 시흥시 정왕동 2676번지",city:"경기도 시흥시",region:"인천/서부",area:71277,cat:"mix",type:"복합",warm:11537,cold:15509,office:0,vacancy:27045,emoji:"🔄"},{id:82,name:"시화MTV1BL물류센터",addr:"경기도 시흥시 정왕동 2673번지",city:"경기도 시흥시",region:"인천/서부",area:42102,cat:"mix",type:"복합(저온 42%)",warm:13404,cold:13355,office:1497,vacancy:28256,emoji:"🔄"},{id:83,name:"시흥원앤원스마트물류창고",addr:"경기도 시흥시 정왕동 1292-5번지",city:"경기도 시흥시",region:"인천/서부",area:26060,cat:"mix",type:"복합(저온 26%)",warm:14220,cold:5646,office:0,vacancy:19866,emoji:"🔄"},{id:84,name:"인천 논현고잔동 물류센터",addr:"인천광역시 남동구 고잔동 662-1번지",city:"인천광역시 남동구",region:"인천/서부",area:37528,cat:"mix",type:"복합(저온 43%)",warm:12328,cold:11278,office:1026,vacancy:24631,emoji:"🔄"},{id:85,name:"알앤알물류 평택센터",addr:"경기도 평택시 청북읍 고렴리 741-24번지",city:"경기도 평택시",region:"경기 남부",area:43271,cat:"mix",type:"복합(저온 34%)",warm:21241,cold:12197,office:0,vacancy:33438,emoji:"🔄"},{id:86,name:"마장면 장암리 물류센터",addr:"경기도 이천시 마장면 장암리 618번지",city:"경기도 이천시",region:"경기 동남",area:10714,cat:"mix",type:"복합",warm:4111,cold:925,office:127,vacancy:5164,emoji:"🔄"},{id:87,name:"이천 도립리 물류센터",addr:"경기도 이천시 백사면 도립리 93번지",city:"경기도 이천시",region:"경기 동남",area:12205,cat:"mix",type:"복합(저온 33%)",warm:4246,cold:3655,office:538,vacancy:8440,emoji:"🔄"},{id:88,name:"와이드크릭 군량리 물류센터",addr:"경기도 이천시 대월면 군량리 147번지",city:"경기도 이천시",region:"경기 동남",area:12741,cat:"mix",type:"복합(저온 29%)",warm:735,cold:0,office:126,vacancy:861,emoji:"🔄"},{id:89,name:"도지물류센터",addr:"경기도 이천시 백사면 조읍리 25번지",city:"경기도 이천시",region:"경기 동남",area:13878,cat:"mix",type:"복합(저온 34%)",warm:0,cold:0,office:449,vacancy:449,emoji:"🔄"},{id:90,name:"군량리 623 물류센터",addr:"경기도 이천시 대월면 군량리 623번지",city:"경기도 이천시",region:"경기 동남",area:11417,cat:"mix",type:"복합(저온 29%)",warm:2357,cold:1323,office:197,vacancy:3877,emoji:"🔄"},{id:91,name:"남이천 양평리 물류센터",addr:"경기도 이천시 모가면 양평리 1-2번지",city:"경기도 이천시",region:"경기 동남",area:13592,cat:"mix",type:"복합(저온 33%)",warm:2410,cold:0,office:54,vacancy:2464,emoji:"🔄"},{id:92,name:"여주 로지스포인트 물류센터",addr:"경기도 여주시 삼교동 460-8번지",city:"경기도 여주시",region:"경기 동남",area:39624,cat:"mix",type:"복합(저온 54%)",warm:0,cold:19511,office:638,vacancy:20149,emoji:"🔄"},{id:93,name:"광주 도척 노곡리 물류센터",addr:"경기도 광주시 도척면 노곡리 361-8번지",city:"경기도 광주시",region:"경기 동남",area:16258,cat:"mix",type:"복합(저온 62%)",warm:2898,cold:8628,office:591,vacancy:12117,emoji:"🔄"},{id:94,name:"이천 롯데 복합 물류센터",addr:"경기도 이천시 대월면 대대리 576번지",city:"경기도 이천시",region:"경기 동남",area:8443,cat:"mix",type:"복합(저온 25%)",warm:5849,cold:1895,office:0,vacancy:7744,emoji:"🔄"},{id:95,name:"장호원읍 이황리 물류센터",addr:"경기도 이천시 장호원읍 이황리 375번지",city:"경기도 이천시",region:"경기 동남",area:13366,cat:"warm",type:"상온",warm:4151,cold:0,office:866,vacancy:5017,emoji:"📦"},{id:96,name:"이천 회억리 물류센터",addr:"경기도 이천시 마장면 회억리 105번지",city:"경기도 이천시",region:"경기 동남",area:13531,cat:"mix",type:"복합(저온 25%)",warm:2850,cold:0,office:0,vacancy:2850,emoji:"🔄"},{id:97,name:"그린플랫폼 물류센터",addr:"경기도 이천시 부발읍 가산리 196-1번지",city:"경기도 이천시",region:"경기 동남",area:13435,cat:"warm",type:"상온",warm:8057,cold:0,office:324,vacancy:8381,emoji:"📦"},{id:98,name:"로지스코 안성",addr:"경기도 안성시 일죽면 고은리 495번지",city:"경기도 안성시",region:"경기 남부",area:23996,cat:"mix",type:"복합(저온 35%)",warm:1638,cold:0,office:2377,vacancy:4015,emoji:"🔄"},{id:99,name:"가유지구 물류센터",addr:"경기도 안성시 고삼면 가유리 산 33-7번지",city:"경기도 안성시",region:"경기 남부",area:29048,cat:"warm",type:"상온",warm:27607,cold:0,office:0,vacancy:27607,emoji:"📦"},{id:100,name:"안성 아레나스",addr:"경기도 안성시 양성면 산정리 51-3번지",city:"경기도 안성시",region:"경기 남부",area:37656,cat:"mix",type:"복합(저온 30%)",warm:3354,cold:11451,office:0,vacancy:14805,emoji:"🔄"},{id:101,name:"하인즈 일죽 물류센터",addr:"경기도 안성시 일죽면 신흥리 1006번지",city:"경기도 안성시",region:"경기 남부",area:30029,cat:"mix",type:"복합",warm:0,cold:5735,office:255,vacancy:5990,emoji:"🔄"},{id:102,name:"지오앤에스 용인 물류센터",addr:"경기도 용인시 처인구 마평동 538번지",city:"경기도 용인시",region:"경기 동남",area:50364,cat:"mix",type:"복합",warm:0,cold:25892,office:1119,vacancy:27011,emoji:"🔄"},{id:103,name:"트레스텔라 미음(부산)",addr:"부산광역시 강서구 미음동 1651-6번지",city:"부산광역시 강서구",region:"기타",area:10582,cat:"mix",type:"복합(저온 81%)",warm:1735,cold:3490,office:0,vacancy:5226,emoji:"🔄"},{id:104,name:"일신방직 청주물류센터",addr:"충청북도 청주시 청원구 오창읍 성산리 231-1번지",city:"충청북도 청주시",region:"기타",area:33284,cat:"mix",type:"복합",warm:2406,cold:2693,office:0,vacancy:5099,emoji:"🔄"},{id:105,name:"진천 은암리 물류센터",addr:"충청북도 진천군 초평면 은암리 406-8번지",city:"충청북도 진천군",region:"기타",area:13570,cat:"mix",type:"복합(저온 16%)",warm:2249,cold:2122,office:27,vacancy:4399,emoji:"🔄"},{id:106,name:"양산 유산동 물류센터",addr:"경상남도 양산시 유산동 509번지",city:"경상남도 양산시",region:"기타",area:15954,cat:"mix",type:"복합(저온 25%)",warm:11278,cold:3781,office:0,vacancy:15059,emoji:"🔄"},{id:107,name:"케이클라비스 아산물류센터",addr:"충청남도 아산시 염치읍 서원리 72-16번지",city:"충청남도 아산시",region:"기타",area:11244,cat:"mix",type:"복합(저온 33%)",warm:1825,cold:968,office:0,vacancy:2793,emoji:"🔄"},{id:108,name:"로지필드 양산 복합물류센터",addr:"경상남도 양산시 북정동 98-11번지",city:"경상남도 양산시",region:"기타",area:23978,cat:"mix",type:"복합(저온 50%)",warm:3043,cold:7283,office:821,vacancy:11146,emoji:"🔄"},{id:109,name:"양산 어곡동 물류센터",addr:"경상남도 양산시 어곡동 1070-2번지",city:"경상남도 양산시",region:"기타",area:26799,cat:"mix",type:"복합",warm:11391,cold:8356,office:0,vacancy:19747,emoji:"🔄"},{id:110,name:"창원 용원동 복합 물류센터",addr:"경상남도 창원시 진해구 용원동 1333-12번지",city:"경상남도 창원시",region:"기타",area:28233,cat:"mix",type:"복합",warm:8656,cold:11646,office:82,vacancy:20384,emoji:"🔄"},{id:111,name:"김해 덕암 복합물류센터",addr:"경상남도 김해시 주촌면 덕암리 996번지",city:"경상남도 김해시",region:"기타",area:39956,cat:"mix",type:"복합(저온 32%)",warm:2233,cold:4600,office:1797,vacancy:8630,emoji:"🔄"},{id:112,name:"켄달스퀘어 김해로지스틱스파크3",addr:"경상남도 김해시 상동면 대감리 1471번지",city:"경상남도 김해시",region:"기타",area:39755,cat:"mix",type:"복합",warm:4772,cold:0,office:0,vacancy:4772,emoji:"🔄"},{id:113,name:"광주 평동3차 TIL물류센터",addr:"광주광역시 광산구 연산동 1178번지",city:"광주광역시 광산구",region:"기타",area:27804,cat:"mix",type:"복합(저온 21%)",warm:955,cold:2700,office:0,vacancy:3655,emoji:"🔄"},{id:114,name:"에코장안 산업단지 물류센터",addr:"부산광역시 기장군 장안읍 기룡리 1147번지",city:"부산광역시 기장군",region:"기타",area:52244,cat:"mix",type:"복합",warm:26055,cold:9450,office:4212,vacancy:39717,emoji:"🔄"},{id:115,name:"음성군 내산리 물류센터",addr:"충청북도 음성군 대소면 내산리 461번지",city:"충청북도 음성군",region:"기타",area:13738,cat:"mix",type:"복합(저온 18%)",warm:0,cold:2313,office:614,vacancy:2927,emoji:"🔄"},{id:116,name:"화성 복합물류센터",addr:"경기도 화성시 정남면 덕절리",city:"경기도 화성시",region:"경기 남부",area:30622,cat:"warm",type:"상온",warm:24779,cold:0,office:460,vacancy:25239,emoji:"📦"}];

// ========== STATE ==========
let currentRegion = 'all';
let currentType = 'all';
let searchQuery = '';
let displayCount = 15;
let llTypeFilter = 'all';
let selectedIds = new Set(); // Short List 선택된 자산 ID

function fmt(n) { return n ? n.toLocaleString() : '0'; }
function fmtShort(n) {
  if (n >= 10000) return (n/10000).toFixed(1) + '만평';
  return fmt(n) + '평';
}

// ========== LONG LIST FILTER (임차인 조건: 경기남부/동남, 상온+복합, 5000평 이상) ==========
function getLongList() {
  return ASSETS.filter(a => {
    // 임차인 조건 필터
    if (a.region !== '경기 남부' && a.region !== '경기 동남') return false;
    if (a.cat === 'cold') return false; // 저온 전용 제외
    if (a.vacancy < 5000) return false;
    // 추가 타입 필터
    if (llTypeFilter !== 'all' && a.cat !== llTypeFilter) return false;
    return true;
  });
}

function llFilterType(type, el) {
  llTypeFilter = type;
  displayCount = 15;
  document.querySelectorAll('.ll-type-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderLongList();
}

// ========== LONG LIST RENDER ==========
// 자산별 임대조건 샘플 데이터
function getLeaseTerms(id) {
  const rent = [28000,30000,31500,33000,33900,35000,36200,38000,40000,42000][id % 10];
  const mgmt = [6500,7000,7500,8000,8500,9000,9500,10000][id % 8];
  const depositMo = [4,5,6,6,8,10][id % 6];
  const depositPy = rent * depositMo;
  const term = [24,36,36,48,60][id % 5];
  const rfArr = [[3,0],[4,0],[5,1],[7,1],[6,2],[8,2]][id % 6];
  const rf = rfArr[0]; const fo = rfArr[1];
  const escalation = [2.0,2.5,2.5,3.0,3.0][id % 5];
  const moveIn = ['즉시','2026.04','2026.06','2026.08','2026.Q3','2026.Q4','2027.01'][id % 7];
  // 실질임대료 계산
  const totalMonths = term;
  const effRentRF = Math.round(rent * (totalMonths - rf) / totalMonths);
  const effRentRFFO = Math.round(rent * (totalMonths - rf - fo) / totalMonths);
  return { rent, mgmt, depositMo, depositPy, term, rf, fo, escalation, moveIn, effRentRF, effRentRFFO };
}

function llCardHTML(a) {
  const isSelected = selectedIds.has(a.id);
  const catLabel = a.cat === 'cold' ? '저온' : a.cat === 'warm' ? '상온' : '복합';
  const catColor = a.cat === 'cold' ? '#6BA3FF' : a.cat === 'warm' ? 'var(--accent)' : '#b794f6';
  const lt = getLeaseTerms(a.id);
  
  let vacTags = '';
  if (a.warm > 0) vacTags += `<span class="spec-tag">상온 ${fmtShort(a.warm)}</span>`;
  if (a.cold > 0) vacTags += `<span class="spec-tag" style="color:#6BA3FF">저온 ${fmtShort(a.cold)}</span>`;

  // 실질 임대료 총액 (B기준)
  const effTotal = fmt(lt.effRentRFFO * a.vacancy);
  // 실질 관리비 총액
  const mgmtTotal = fmt(lt.mgmt * a.vacancy);

  return `<div class="ll-card ${isSelected ? 'selected' : ''}" data-id="${a.id}" onclick="toggleLLSelect(${a.id})">
    <div class="ll-checkbox">${isSelected ? '✓' : ''}</div>
    <div class="ll-card-info">
      <div class="ll-card-name">
        <span style="font-size:15px;">${a.emoji}</span>
        ${a.name}
        <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:${a.cat === 'warm' ? 'rgba(255,212,80,0.12)' : a.cat === 'cold' ? 'rgba(107,163,255,0.12)' : 'rgba(183,148,246,0.12)'};color:${catColor};font-weight:600;">${catLabel}</span>
      </div>
      <div class="ll-card-addr">📍 ${a.addr}</div>
      <div class="ll-card-tags">${vacTags}</div>
      <div class="ll-card-bottom" style="margin-bottom:10px;">
        <div class="ll-card-vacancy">임대가능 ${fmtShort(a.vacancy)}</div>
        <div class="ll-card-area">연면적 ${fmt(a.area)}평</div>
      </div>
      <div class="ll-lease-grid">
        <div class="ll-lease-section">
          <div class="ll-lease-title">임대 조건</div>
          <div class="ll-lease-row"><span class="ll-lease-label">임대료</span><span class="ll-lease-val">₩${fmt(lt.rent)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">관리비</span><span class="ll-lease-val">₩${fmt(lt.mgmt)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">보증금</span><span class="ll-lease-val">${lt.depositMo}개월 (₩${fmt(lt.depositPy)}/평)</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">임대차기간</span><span class="ll-lease-val">${lt.term}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">렌트프리</span><span class="ll-lease-val">${lt.rf}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">Fit Out</span><span class="ll-lease-val">${lt.fo}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">입주가능시점</span><span class="ll-lease-val">${lt.moveIn}</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">연 인상률</span><span class="ll-lease-val">${lt.escalation}%</span></div>
        </div>
        <div class="ll-lease-section">
          <div class="ll-lease-title">실질 임대료</div>
          <div class="ll-lease-row"><span class="ll-lease-label">A. 월실질임대료 (RF)</span><span class="ll-lease-val">₩${fmt(lt.effRentRF)} /평/월</span></div>
          <div class="ll-lease-row hl"><span class="ll-lease-label">B. 월실질임대료 (RF+FO)</span><span class="ll-lease-val" style="color:var(--accent);font-weight:700;">₩${fmt(lt.effRentRFFO)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">월 실질 임대료 총액 (B)</span><span class="ll-lease-val">₩${effTotal}</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">월 실질 관리비 총액</span><span class="ll-lease-val">₩${mgmtTotal}</span></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderLongList() {
  const filtered = getLongList();
  const listEl = document.getElementById('long-list');
  const countEl = document.getElementById('long-list-count');
  const moreBar = document.getElementById('ll-load-more');
  
  if (!listEl) return;
  const toShow = filtered.slice(0, displayCount);
  listEl.innerHTML = toShow.map(llCardHTML).join('');
  if (countEl) countEl.textContent = filtered.length + '개 센터';
  if (moreBar) moreBar.style.display = displayCount < filtered.length ? 'block' : 'none';
  updateActionBar();
}

function llLoadMore() {
  displayCount += 15;
  renderLongList();
}

// ========== SELECTION ==========
function toggleLLSelect(id) {
  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }
  renderLongList();
}

function updateActionBar() {
  const bar = document.getElementById('ll-action-bar');
  const countSpan = document.getElementById('ll-selected-count');
  if (!bar) return;
  if (selectedIds.size > 0) {
    bar.style.display = 'flex';
    countSpan.textContent = selectedIds.size;
  } else {
    bar.style.display = 'none';
  }
}

// ========== SHORT LIST ==========
function confirmShortList() {
  if (selectedIds.size === 0) return;
  renderShortList();
  showScreen('shortlist');
  // 네비 탭 업데이트
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.nav-item')[1].classList.add('active');
}

function renderShortList() {
  const listEl = document.getElementById('short-list');
  const countEl = document.getElementById('sl-count');
  if (!listEl) return;
  
  const selected = ASSETS.filter(a => selectedIds.has(a.id));
  countEl.textContent = selected.length;
  
  listEl.innerHTML = selected.map((a, idx) => {
    const catLabel = a.cat === 'cold' ? '저온' : a.cat === 'warm' ? '상온' : '복합';
    const lt = getLeaseTerms(a.id);
    let vacTags = '';
    if (a.warm > 0) vacTags += `<span class="spec-tag">상온 ${fmtShort(a.warm)}</span>`;
    if (a.cold > 0) vacTags += `<span class="spec-tag" style="color:#6BA3FF">저온 ${fmtShort(a.cold)}</span>`;
    const effTotal = fmt(lt.effRentRFFO * a.vacancy);
    const mgmtTotal = fmt(lt.mgmt * a.vacancy);
    
    return `<div class="sl-card" onclick="showDetail(${a.id})">
      <div class="sl-card-header">
        <div class="sl-card-num">${idx + 1}</div>
        <div style="flex:1;">
          <div style="font-size:14px;font-weight:700;color:var(--text-primary);display:flex;align-items:center;gap:6px;">
            ${a.emoji} ${a.name}
          </div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">📍 ${a.city}</div>
        </div>
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">${vacTags}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div style="font-size:13px;font-weight:600;color:var(--accent);">임대가능 ${fmtShort(a.vacancy)}</div>
        <div style="font-size:11px;color:var(--text-muted);">연면적 ${fmt(a.area)}평</div>
      </div>
      <div class="ll-lease-grid">
        <div class="ll-lease-section">
          <div class="ll-lease-title">임대 조건</div>
          <div class="ll-lease-row"><span class="ll-lease-label">임대료</span><span class="ll-lease-val">₩${fmt(lt.rent)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">관리비</span><span class="ll-lease-val">₩${fmt(lt.mgmt)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">보증금</span><span class="ll-lease-val">${lt.depositMo}개월 (₩${fmt(lt.depositPy)}/평)</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">임대차기간</span><span class="ll-lease-val">${lt.term}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">렌트프리</span><span class="ll-lease-val">${lt.rf}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">Fit Out</span><span class="ll-lease-val">${lt.fo}개월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">입주가능시점</span><span class="ll-lease-val">${lt.moveIn}</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">연 인상률</span><span class="ll-lease-val">${lt.escalation}%</span></div>
        </div>
        <div class="ll-lease-section">
          <div class="ll-lease-title">실질 임대료 (Effective Rent)</div>
          <div class="ll-lease-row"><span class="ll-lease-label">A. 월실질임대료 (RF)</span><span class="ll-lease-val">₩${fmt(lt.effRentRF)} /평/월</span></div>
          <div class="ll-lease-row hl"><span class="ll-lease-label">B. 월실질임대료 (RF+FO)</span><span class="ll-lease-val" style="color:var(--accent);font-weight:700;">₩${fmt(lt.effRentRFFO)} /평/월</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">월 실질 임대료 총액 (B)</span><span class="ll-lease-val">₩${effTotal}</span></div>
          <div class="ll-lease-row"><span class="ll-lease-label">월 실질 관리비 총액</span><span class="ll-lease-val">₩${mgmtTotal}</span></div>
        </div>
      </div>
      <div class="sl-card-actions">
        <div class="sl-action-btn secondary" onclick="event.stopPropagation();showDetail(${a.id})">상세 보기</div>
        <div class="sl-action-btn primary" onclick="event.stopPropagation();showScreen('tour')">🗓️ Short List 확정</div>
      </div>
    </div>`;
  }).join('');
}

function goToTour() {
  showScreen('tour');
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.nav-item')[2].classList.add('active');
}

// ========== SHORT LIST TAB ==========
function switchSLTab(tab) {
  document.getElementById('sl-tab-list').classList.toggle('active', tab === 'list');
  document.getElementById('sl-tab-compare').classList.toggle('active', tab === 'compare');
  document.getElementById('sl-tab-map').classList.toggle('active', tab === 'map');
  document.getElementById('sl-view-list').style.display = tab === 'list' ? 'block' : 'none';
  document.getElementById('sl-view-compare').style.display = tab === 'compare' ? 'block' : 'none';
  document.getElementById('sl-view-map').style.display = tab === 'map' ? 'block' : 'none';
  if (tab === 'compare') renderCompareTable();
  if (tab === 'map') renderSLMap();
}

// ========== SHORT LIST MAP ==========
function getCoords(a) {
  // 지역 기반 좌표 매핑 (SVG viewBox 400x380)
  const regionCoords = {
    '경기 남부': { cx: 140, cy: 300 },
    '경기 동남': { cx: 300, cy: 290 },
    '경기 중앙': { cx: 200, cy: 200 },
    '경기 동북': { cx: 310, cy: 100 },
    '경기 북부': { cx: 160, cy: 80 },
    '경기 서북': { cx: 80, cy: 140 },
    '인천/서부': { cx: 50, cy: 180 },
    '기타': { cx: 350, cy: 350 },
  };
  const base = regionCoords[a.region] || { cx: 200, cy: 200 };
  // id 기반으로 같은 지역 내 분산
  const spread = 50;
  const angle = (a.id * 137.5) % 360;
  const r = (a.id * 17 % spread);
  const ox = Math.cos(angle * Math.PI / 180) * r;
  const oy = Math.sin(angle * Math.PI / 180) * r;
  return { x: Math.max(30, Math.min(370, base.cx + ox)), y: Math.max(30, Math.min(360, base.cy + oy)) };
}

function renderSLMap() {
  const svg = document.getElementById('sl-map-svg');
  const mapList = document.getElementById('sl-map-list');
  if (!svg || !mapList) return;

  // 기존 핀 제거
  svg.querySelectorAll('.sl-map-pin').forEach(el => el.remove());

  const selected = ASSETS.filter(a => selectedIds.has(a.id));
  if (selected.length === 0) {
    mapList.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-muted);">선택된 센터가 없습니다</div>';
    return;
  }

  // 핀 그리기
  selected.forEach((a, idx) => {
    const pos = getCoords(a);
    const color = a.cat === 'warm' ? '#FFD450' : a.cat === 'cold' ? '#6BA3FF' : '#b794f6';

    // 핀 그룹
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'sl-map-pin');
    g.style.cursor = 'pointer';

    // 그림자
    const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    shadow.setAttribute('cx', pos.x);
    shadow.setAttribute('cy', pos.y + 14);
    shadow.setAttribute('rx', 8);
    shadow.setAttribute('ry', 3);
    shadow.setAttribute('fill', 'rgba(0,0,0,0.3)');
    g.appendChild(shadow);

    // 핀 마커
    const pin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pin.setAttribute('cx', pos.x);
    pin.setAttribute('cy', pos.y);
    pin.setAttribute('r', 10);
    pin.setAttribute('fill', color);
    pin.setAttribute('stroke', 'rgba(255,255,255,0.9)');
    pin.setAttribute('stroke-width', '2');
    g.appendChild(pin);

    // 번호
    const num = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    num.setAttribute('x', pos.x);
    num.setAttribute('y', pos.y + 4);
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('font-size', '10');
    num.setAttribute('font-weight', '800');
    num.setAttribute('fill', '#0A0A0C');
    num.textContent = idx + 1;
    g.appendChild(num);

    // 라벨 배경
    const labelText = a.name.length > 10 ? a.name.slice(0, 10) + '…' : a.name;
    const labelW = labelText.length * 7 + 12;
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', pos.x - labelW / 2);
    rect.setAttribute('y', pos.y - 28);
    rect.setAttribute('width', labelW);
    rect.setAttribute('height', 16);
    rect.setAttribute('rx', 4);
    rect.setAttribute('fill', 'rgba(10,10,12,0.85)');
    rect.setAttribute('stroke', color);
    rect.setAttribute('stroke-width', '0.5');
    g.appendChild(rect);

    // 라벨 텍스트
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', pos.x);
    label.setAttribute('y', pos.y - 17);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('font-size', '8');
    label.setAttribute('font-weight', '600');
    label.setAttribute('fill', color);
    label.textContent = labelText;
    g.appendChild(label);

    svg.appendChild(g);
  });

  // 지도 아래 간략 목록
  mapList.innerHTML = '<div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:8px;">선정 센터 분포</div>' +
    selected.map((a, idx) => {
      const color = a.cat === 'warm' ? '#FFD450' : a.cat === 'cold' ? '#6BA3FF' : '#b794f6';
      return `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);" onclick="showDetail(${a.id})">
        <div style="width:20px;height:20px;border-radius:50%;background:${color};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#0A0A0C;flex-shrink:0;">${idx + 1}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:12px;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a.name}</div>
          <div style="font-size:10px;color:var(--text-muted);">${a.city} · ${a.region}</div>
        </div>
        <div style="font-size:11px;color:var(--accent);font-weight:600;flex-shrink:0;">${fmtShort(a.vacancy)}</div>
      </div>`;
    }).join('');
}

// ========== COMPARE TABLE ==========
function renderCompareTable() {
  const tableEl = document.getElementById('sl-compare-table');
  if (!tableEl) return;
  const selected = ASSETS.filter(a => selectedIds.has(a.id));
  if (selected.length === 0) {
    tableEl.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-muted);">선택된 센터가 없습니다</div>';
    return;
  }

  const terms = selected.map(a => ({ ...a, lt: getLeaseTerms(a.id) }));

  // 최적값 찾기 (낮을수록 좋은 것: 임대료, 관리비, 보증금, 실질임대료 / 높을수록 좋은 것: 렌트프리, FO, 면적)
  const minRent = Math.min(...terms.map(t => t.lt.rent));
  const minMgmt = Math.min(...terms.map(t => t.lt.mgmt));
  const minDeposit = Math.min(...terms.map(t => t.lt.depositMo));
  const maxTerm = Math.max(...terms.map(t => t.lt.term));
  const maxRF = Math.max(...terms.map(t => t.lt.rf));
  const maxFO = Math.max(...terms.map(t => t.lt.fo));
  const minEsc = Math.min(...terms.map(t => t.lt.escalation));
  const minEffB = Math.min(...terms.map(t => t.lt.effRentRFFO));
  const maxVac = Math.max(...terms.map(t => t.vacancy));

  function best(val, bestVal) { return val === bestVal ? ' cmp-best' : ''; }

  // 헤더
  let html = '<table class="sl-cmp-table"><thead><tr><th>항목</th>';
  terms.forEach((t, i) => {
    html += `<th><div class="cmp-name-cell">${i+1}. ${t.name}</div></th>`;
  });
  html += '</tr></thead><tbody>';

  // 기본 정보 섹션
  html += `<tr class="cmp-section-row"><td colspan="${terms.length+1}">📦 기본 정보</td></tr>`;
  html += '<tr><td>소재지</td>' + terms.map(t => `<td style="white-space:normal;max-width:120px;font-size:10px;">${t.city}</td>`).join('') + '</tr>';
  html += '<tr><td>온도구분</td>' + terms.map(t => `<td>${t.type}</td>`).join('') + '</tr>';
  html += '<tr><td>연면적</td>' + terms.map(t => `<td>${fmt(t.area)}평</td>`).join('') + '</tr>';
  html += '<tr><td>임대가능</td>' + terms.map(t => `<td class="${best(t.vacancy, maxVac)}">${fmtShort(t.vacancy)}</td>`).join('') + '</tr>';

  // 임대조건 섹션
  html += `<tr class="cmp-section-row"><td colspan="${terms.length+1}">💰 임대 조건</td></tr>`;
  html += '<tr><td>임대료</td>' + terms.map(t => `<td class="${best(t.lt.rent, minRent)}">₩${fmt(t.lt.rent)}</td>`).join('') + '</tr>';
  html += '<tr><td>관리비</td>' + terms.map(t => `<td class="${best(t.lt.mgmt, minMgmt)}">₩${fmt(t.lt.mgmt)}</td>`).join('') + '</tr>';
  html += '<tr><td>보증금</td>' + terms.map(t => `<td class="${best(t.lt.depositMo, minDeposit)}">${t.lt.depositMo}개월</td>`).join('') + '</tr>';
  html += '<tr><td>보증금 (평당)</td>' + terms.map(t => `<td>₩${fmt(t.lt.depositPy)}</td>`).join('') + '</tr>';
  html += '<tr><td>임대차기간</td>' + terms.map(t => `<td class="${best(t.lt.term, maxTerm)}">${t.lt.term}개월</td>`).join('') + '</tr>';
  html += '<tr><td>렌트프리</td>' + terms.map(t => `<td class="${best(t.lt.rf, maxRF)}">${t.lt.rf}개월</td>`).join('') + '</tr>';
  html += '<tr><td>Fit Out</td>' + terms.map(t => `<td class="${best(t.lt.fo, maxFO)}">${t.lt.fo}개월</td>`).join('') + '</tr>';
  html += '<tr><td>입주가능시점</td>' + terms.map(t => `<td>${t.lt.moveIn}</td>`).join('') + '</tr>';
  html += '<tr><td>연 인상률</td>' + terms.map(t => `<td class="${best(t.lt.escalation, minEsc)}">${t.lt.escalation}%</td>`).join('') + '</tr>';

  // 실질 임대료 섹션
  html += `<tr class="cmp-section-row"><td colspan="${terms.length+1}">📈 실질 임대료 (Effective Rent)</td></tr>`;
  html += '<tr><td>A. 월실질임대료<br>(RF)</td>' + terms.map(t => `<td>₩${fmt(t.lt.effRentRF)}</td>`).join('') + '</tr>';
  html += '<tr><td>B. 월실질임대료<br>(RF+FO)</td>' + terms.map(t => `<td class="${best(t.lt.effRentRFFO, minEffB)}" style="font-weight:700;">₩${fmt(t.lt.effRentRFFO)}</td>`).join('') + '</tr>';
  html += '<tr><td>월 실질 임대료<br>총액 (B)</td>' + terms.map(t => `<td>₩${fmt(t.lt.effRentRFFO * t.vacancy)}</td>`).join('') + '</tr>';
  html += '<tr><td>월 실질 관리비<br>총액</td>' + terms.map(t => `<td>₩${fmt(t.lt.mgmt * t.vacancy)}</td>`).join('') + '</tr>';

  html += '</tbody></table>';
  tableEl.innerHTML = html;
}

// ========== FILTER (legacy - kept for compatibility) ==========
function getFiltered() {
  return ASSETS.filter(a => {
    if (currentRegion !== 'all' && a.region !== currentRegion) return false;
    if (currentType !== 'all' && a.cat !== currentType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return a.name.toLowerCase().includes(q) || a.addr.toLowerCase().includes(q) || a.city.toLowerCase().includes(q);
    }
    return true;
  });
}

function filterBy(region) {
  currentRegion = region;
  displayCount = 15;
  renderList();
}

function filterByType(type) {
  currentType = type;
  displayCount = 15;
  renderList();
}

function doSearch(q) {
  searchQuery = q;
  displayCount = 15;
  renderList();
}

// ========== RENDER CARD (legacy) ==========
function cardHTML(a) {
  const badgeClass = a.cat === 'cold' ? 'badge-cold' : a.cat === 'warm' ? 'badge-available' : 'badge-new';
  const catLabel = a.cat === 'cold' ? '저온' : a.cat === 'warm' ? '상온' : '복합';
  
  let vacTags = '';
  if (a.warm > 0) vacTags += `<span class="spec-tag">상온 ${fmtShort(a.warm)}</span>`;
  if (a.cold > 0) vacTags += `<span class="spec-tag" style="color:#6BA3FF">저온 ${fmtShort(a.cold)}</span>`;
  if (a.office > 0) vacTags += `<span class="spec-tag">사무실 ${fmt(a.office)}평</span>`;

  return `<div class="center-card compact-card" data-id="${a.id}" onclick="showDetail(${a.id})">
    <div class="center-info" style="padding:14px 16px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:18px;">${a.emoji}</span>
        <div class="center-name" style="margin:0;flex:1;">${a.name}</div>
        <span class="center-badge ${badgeClass}" style="font-size:10px;">${catLabel}</span>
      </div>
      <div class="center-location" style="margin-bottom:6px;">📍 ${a.city}</div>
      <div class="center-specs">${vacTags}</div>
      <div class="center-bottom">
        <div class="center-rent" style="font-size:13px;color:var(--accent);">임대가능 ${fmtShort(a.vacancy)}</div>
        <div class="center-area">연면적 ${fmt(a.area)}평</div>
      </div>
    </div>
  </div>`;
}

// ========== RENDER LIST ==========
function renderList() {
  const filtered = getFiltered();
  const listEl = document.getElementById('center-list');
  const countEl = document.getElementById('list-count');
  const moreBar = document.getElementById('load-more-bar');
  
  if (!listEl) return;
  const toShow = filtered.slice(0, displayCount);
  listEl.innerHTML = toShow.map(cardHTML).join('');
  if (countEl) countEl.textContent = filtered.length + '개 센터';
  if (moreBar) moreBar.style.display = displayCount < filtered.length ? 'block' : 'none';
}

function loadMore() {
  displayCount += 15;
  renderList();
}

// ========== DETAIL ==========
function showDetail(id) {
  const a = ASSETS.find(x => x.id === id);
  if (!a) return;
  document.getElementById('detail-name').textContent = a.name;
  document.getElementById('detail-location').textContent = a.addr;
  document.getElementById('detail-emoji').textContent = a.emoji;
  
  // Update spec grid
  const specGrid = document.querySelector('.spec-grid');
  if (specGrid) {
    let specHTML = `
      <div class="spec-item"><div class="spec-item-label">연면적</div><div class="spec-item-value">${fmt(a.area)}평</div></div>
      <div class="spec-item"><div class="spec-item-label">총 공실</div><div class="spec-item-value highlight">${fmtShort(a.vacancy)}</div></div>`;
    if (a.warm > 0) specHTML += `<div class="spec-item"><div class="spec-item-label">상온 공실</div><div class="spec-item-value">${fmt(a.warm)}평</div></div>`;
    if (a.cold > 0) specHTML += `<div class="spec-item"><div class="spec-item-label">저온 공실</div><div class="spec-item-value">${fmt(a.cold)}평</div></div>`;
    if (a.office > 0) specHTML += `<div class="spec-item"><div class="spec-item-label">사무실 공실</div><div class="spec-item-value">${fmt(a.office)}평</div></div>`;
    specHTML += `<div class="spec-item"><div class="spec-item-label">타입</div><div class="spec-item-value">${a.type}</div></div>
      <div class="spec-item"><div class="spec-item-label">권역</div><div class="spec-item-value">${a.region}</div></div>
      <div class="spec-item"><div class="spec-item-label">공실률</div><div class="spec-item-value highlight">${Math.round(a.vacancy/a.area*100)}%</div></div>`;
    specGrid.innerHTML = specHTML;
  }

  document.getElementById('detail-rent').innerHTML = '임대가능 ' + fmtShort(a.vacancy) + '<span style="font-size:14px;font-weight:400"> / 연면적 ' + fmt(a.area) + '평</span>';
  showScreen('detail');
}

// ========== NAVIGATION ==========
// ========== TOP-NAV (상단 고정 네비) ==========
const topNavItems = [
  { screen: 'home', icon: '📦', label: 'Long List' },
  { screen: 'shortlist', icon: '✅', label: 'Short List' },
  { screen: 'tour', icon: '🗓️', label: '투어' },
  { screen: 'compare', icon: '📊', label: '비교' },
  { screen: 'report', icon: '📝', label: '보고서' },
];
const topNavLandlordItems = [
  { screen: 'll-conditions', icon: '💰', label: '임대조건' },
  { screen: 'll-tours', icon: '🗓️', label: '투어 승인' },
];

let currentActiveScreen = 'home';

function buildTopNavHTML(items, activeScreen) {
  return '<div class="top-nav">' + items.map(it =>
    '<div class="tn-item' + (it.screen === activeScreen ? ' active' : '') + '" onclick="navigateTo(\'' + it.screen + '\')">' +
    '<span class="tn-icon">' + it.icon + '</span>' +
    '<span class="tn-label">' + it.label + '</span></div>'
  ).join('') + '</div>';
}

function injectTopNav() {
  const items = currentRole === 'landlord' ? topNavLandlordItems : topNavItems;
  // 현재 활성 screen의 top-bar에 네비 주입
  document.querySelectorAll('.screen').forEach(scr => {
    const tb = scr.querySelector('.top-bar');
    if (!tb) return;
    // 기존 top-nav 제거
    const old = tb.querySelector('.top-nav');
    if (old) old.remove();
    // 현재 screen이 active면 네비 주입
    if (scr.classList.contains('active')) {
      // top-bar-row로 감싸기 (아직 안 감싸져 있으면)
      if (!tb.querySelector('.top-bar-row')) {
        const children = Array.from(tb.childNodes);
        const row = document.createElement('div');
        row.className = 'top-bar-row';
        children.forEach(c => row.appendChild(c));
        tb.appendChild(row);
      }
      tb.insertAdjacentHTML('beforeend', buildTopNavHTML(items, currentActiveScreen));
    }
  });
}

function navigateTo(screen) {
  currentActiveScreen = screen;
  showScreen(screen);
  if (screen === 'll-conditions') renderLLConditions();
}

function navigate(screen) {
  navigateTo(screen);
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + screenId).classList.add('active');
  const cta = document.getElementById('detail-cta');
  if (screenId === 'detail') {
    cta.classList.add('active');
  } else {
    cta.classList.remove('active');
  }
  injectTopNav();
  const activeScreen = document.getElementById('screen-' + screenId);
  activeScreen.scrollTop = 0;
}

function ensureNavVisible() {
  injectTopNav();
}

// ========== TABS & UTILS ==========
function switchTab(el, tabId) {
  document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
  document.getElementById('tab-' + tabId).style.display = 'block';
}
function showChecklist() { document.getElementById('modal-checklist').classList.add('active'); }
function closeModal(e) { if (e.target === e.currentTarget) e.currentTarget.classList.remove('active'); }
function toggleCheck(item) {
  item.querySelector('.checklist-check').classList.toggle('checked');
  item.querySelector('.checklist-text').classList.toggle('checked');
}
function setBarRating(e, fieldId) {
  const segment = e.target.closest('.bar-segment');
  if (!segment) return;
  const score = parseInt(segment.dataset.idx);
  const row = document.querySelector(`.report-rating-row[data-field="${fieldId}"]`);
  row.dataset.score = score;
  const colorMap = {1:'s1',2:'s2',3:'s3',4:'s4',5:'s5'};
  const scoreClassMap = {1:'score-1',2:'score-2',3:'score-3',4:'score-4',5:'score-5'};
  row.querySelectorAll('.bar-segment').forEach(seg => {
    const idx = parseInt(seg.dataset.idx);
    seg.className = 'bar-segment';
    if (idx <= score) { seg.classList.add('filled'); seg.classList.add(colorMap[idx]); }
  });
  const label = row.querySelector('.rating-label');
  label.textContent = score + '/5';
  label.className = 'rating-label ' + scoreClassMap[score];
}
function switchReportTab(el, tabId) {
  document.querySelectorAll('.report-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.report-tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('rtab-' + tabId).classList.add('active');
}
function toggleRcl(item) {
  const check = item.querySelector('.rcl-check');
  const text = item.querySelector('.rcl-text');
  check.classList.toggle('checked');
  text.classList.toggle('checked');
  const cl = item.closest('.report-checklist');
  const total = cl.querySelectorAll('.rcl-item').length;
  const checked = cl.querySelectorAll('.rcl-check.checked').length;
  const p = cl.querySelector('.cl-progress');
  if (p) p.textContent = checked + '/' + total;
  // Clear memo placeholder on focus
  const memo = item.querySelector('.rcl-memo');
  if (memo && memo.textContent === '메모 입력...') {
    memo.addEventListener('focus', function handler() {
      if (this.textContent === '메모 입력...') this.textContent = '';
      this.style.fontStyle = 'normal';
      this.style.color = 'var(--text-secondary)';
      this.removeEventListener('focus', handler);
    });
  }
}

// Map filter buttons
document.querySelectorAll('.map-filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.map-filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// ========== ROLE SWITCH (임차인 ↔ 임대인) ==========
let currentRole = 'tenant'; // 'tenant' | 'landlord'

function switchRole(role) {
  currentRole = role;
  if (role === 'landlord') {
    currentActiveScreen = 'll-conditions';
    navigateTo('ll-conditions');
  } else {
    currentActiveScreen = 'home';
    navigateTo('home');
  }
}

function navigateLandlord(screen) {
  navigateTo(screen);
}

// ========== LANDLORD: 임대조건 관리 ==========
let llCondFilterStatus = 'all';

// 임대조건 상태 데이터 (자산별)
const conditionStatus = {};
ASSETS.forEach(a => {
  conditionStatus[a.id] = ['draft','review','review','confirmed','draft','confirmed','review','draft'][a.id % 8];
});

function llCondFilter(status, el) {
  llCondFilterStatus = status;
  document.querySelectorAll('#screen-ll-conditions .ll-type-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderLLConditions();
}

function renderLLConditions() {
  const listEl = document.getElementById('ll-cond-list');
  const countEl = document.getElementById('ll-cond-count');
  if (!listEl) return;

  let assets = ASSETS.filter(a => a.vacancy > 0).slice(0, 20); // 상위 20개
  if (llCondFilterStatus !== 'all') {
    assets = assets.filter(a => conditionStatus[a.id] === llCondFilterStatus);
  }
  if (countEl) countEl.textContent = assets.length + '건';

  listEl.innerHTML = assets.map(a => {
    const lt = getLeaseTerms(a.id);
    const status = conditionStatus[a.id];
    const statusLabel = status === 'draft' ? 'Draft' : status === 'review' ? '검토요청' : '확정';

    return `<div class="ll-cond-card" id="cond-card-${a.id}">
      <div class="ll-cond-header" onclick="toggleCondCard(${a.id})">
        <div>
          <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:3px;">${a.emoji} ${a.name}</div>
          <div style="font-size:11px;color:var(--text-muted);">📍 ${a.city} · 임대가능 ${fmtShort(a.vacancy)}</div>
        </div>
        <div class="ll-cond-status ${status}">${statusLabel}</div>
      </div>
      <div class="ll-cond-body">
        <div style="font-size:10px;font-weight:700;color:var(--text-muted);margin-bottom:6px;text-transform:uppercase;">임대 조건</div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">임대료</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">₩${fmt(lt.rent)} /평/월</span>` 
            : `<input class="ll-cond-field-input" value="₩${fmt(lt.rent)} /평/월" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">관리비</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">₩${fmt(lt.mgmt)} /평/월</span>` 
            : `<input class="ll-cond-field-input" value="₩${fmt(lt.mgmt)} /평/월" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">보증금</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.depositMo}개월 (₩${fmt(lt.depositPy)}/평)</span>` 
            : `<input class="ll-cond-field-input" value="${lt.depositMo}개월 (₩${fmt(lt.depositPy)}/평)" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">임대차기간</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.term}개월</span>` 
            : `<input class="ll-cond-field-input" value="${lt.term}개월" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">렌트프리</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.rf}개월</span>` 
            : `<input class="ll-cond-field-input" value="${lt.rf}개월" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">Fit Out</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.fo}개월</span>` 
            : `<input class="ll-cond-field-input" value="${lt.fo}개월" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">입주가능시점</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.moveIn}</span>` 
            : `<input class="ll-cond-field-input" value="${lt.moveIn}" onclick="event.stopPropagation()">`}
        </div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">연 인상률</span>
          ${status === 'confirmed' 
            ? `<span class="ll-cond-field-val">${lt.escalation}%</span>` 
            : `<input class="ll-cond-field-input" value="${lt.escalation}%" onclick="event.stopPropagation()">`}
        </div>

        <div style="font-size:10px;font-weight:700;color:var(--text-muted);margin:10px 0 6px;text-transform:uppercase;">실질 임대료</div>
        <div class="ll-cond-field">
          <span class="ll-cond-field-label">B. 월실질임대료 (RF+FO)</span>
          <span class="ll-cond-field-val" style="color:var(--accent);font-weight:700;">₩${fmt(lt.effRentRFFO)} /평/월</span>
        </div>

        ${status !== 'confirmed' ? `<div class="ll-cond-actions">
          <div class="ll-cond-btn confirm" onclick="event.stopPropagation();confirmCondition(${a.id})">✓ 조건 확정</div>
          <div class="ll-cond-btn memo" onclick="event.stopPropagation()">💬 메모</div>
        </div>` : `<div style="margin-top:10px;padding:8px 12px;background:rgba(34,197,94,0.06);border-radius:6px;font-size:11px;color:#22c55e;text-align:center;">✅ 확정 완료</div>`}
      </div>
    </div>`;
  }).join('');
}

function toggleCondCard(id) {
  const card = document.getElementById('cond-card-' + id);
  if (card) card.classList.toggle('expanded');
}

function confirmCondition(id) {
  conditionStatus[id] = 'confirmed';
  renderLLConditions();
}

// ========== LANDLORD: 투어 승인 ==========
function approveTour(btn) {
  const card = btn.closest('.ll-tour-card');
  const statusEl = card.querySelector('.ll-tour-status');
  statusEl.className = 'll-tour-status approved';
  statusEl.textContent = '승인 완료';
  const actions = card.querySelector('.ll-tour-actions');
  if (actions) actions.innerHTML = '<div style="font-size:11px;color:#22c55e;text-align:center;width:100;">✅ 승인되었습니다</div>';
  card.style.opacity = '0.7';
}

function rescheduleTour(btn) {
  const card = btn.closest('.ll-tour-card');
  const statusEl = card.querySelector('.ll-tour-status');
  statusEl.className = 'll-tour-status rescheduled';
  statusEl.textContent = '일정 변경 요청';
  const actions = card.querySelector('.ll-tour-actions');
  if (actions) actions.innerHTML = '<div style="font-size:11px;color:var(--accent);text-align:center;width:100%;">📅 일정 변경을 요청했습니다. AM에게 알림이 발송됩니다.</div>';
}

function rejectTour(btn) {
  const card = btn.closest('.ll-tour-card');
  const statusEl = card.querySelector('.ll-tour-status');
  statusEl.className = 'll-tour-status rejected';
  statusEl.textContent = '거절';
  const actions = card.querySelector('.ll-tour-actions');
  if (actions) actions.innerHTML = '<div style="font-size:11px;color:var(--text-muted);text-align:center;width:100%;">투어 요청이 거절되었습니다</div>';
  card.style.opacity = '0.5';
}

// ========== INIT ==========
function initApp() {
  // 로딩 오버레이 숨김
  const overlay = document.getElementById('loading-overlay');
  if (overlay) overlay.style.display = 'none';

  renderLongList();
  injectTopNav();

  const longListEl = document.getElementById('long-list');
  if (longListEl) {
    longListEl.addEventListener('click', function(e) {
      // card click은 llCardHTML의 onclick으로 처리
    });
  }
}

// 바로 실행 (Supabase 연동 시 loadData() 후 호출로 변경)
initApp();
