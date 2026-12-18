// Offline copy of the site. Generated from tools/sw-template.js by tools/build_sw.py; do not edit sw.js.
// Every file the site needs is saved under the exact URL the page asks for (app.js?v=…), so a
// saved page only ever pairs with its own scripts and data. A new deploy gets a new VERSION;
// files whose content did not change are copied from the old cache instead of downloaded again.
const VERSION = "9804118e9bb2";
const CACHE = `whk-quiz-${VERSION}`;
const PRECACHE = [
  ["index.html", "da8e42144411", 16252],
  ["./", "da8e42144411", 16252],
  ["app.js?v=20261218b", "75d674c91169", 163245],
  ["styles.css?v=20261218a", "18dc60284ba5", 72449],
  ["manifest.webmanifest", "38df99f57bf7", 668],
  ["favicon.ico", "6f68a67725b1", 5190],
  ["data/questions.js?v=20261218b", "760eac910aa1", 1929736],
  ["data/analysis/biology.json?v=20261218b", "990fe50dfe09", 615326],
  ["data/analysis/chemistry.json?v=20261218b", "3a76aab6e8d9", 332531],
  ["data/analysis/chinese.json?v=20261218b", "0eda41f9f917", 173844],
  ["data/analysis/english.json?v=20261218b", "26ef46261662", 436632],
  ["data/analysis/math.json?v=20261218b", "0ad12217facc", 312192],
  ["data/analysis/physics.json?v=20261218b", "119c9e7696a5", 277555],
  ["data/assets/biology/image001.png", "a6ef3e8bf5de", 9254],
  ["data/assets/biology/image002.png", "c760d80ee66e", 2930],
  ["data/assets/biology/image003.png", "665d8dfa51d2", 1935],
  ["data/assets/biology/image004.png", "e9267016cb4d", 20677],
  ["data/assets/biology/image005.png", "f5a9a4bdb607", 21959],
  ["data/assets/biology/image006.png", "7b7cc0a49c83", 37936],
  ["data/assets/biology/image007.jpg", "c5a86db461ec", 6400],
  ["data/assets/biology/image008.jpg", "66ecb448aad8", 21028],
  ["data/assets/biology/image009.png", "0e246a8086d2", 15327],
  ["data/assets/biology/image010.png", "417267af0f7d", 14169],
  ["data/assets/biology/image011.png", "9e5156458acf", 13999],
  ["data/assets/biology/image012.png", "5c379521e109", 8443],
  ["data/assets/biology/image013.png", "abe9ba3dbd10", 24271],
  ["data/assets/biology/image014.png", "51dbf9f7f4f0", 9204],
  ["data/assets/biology/image015.png", "38a1ee287d02", 13600],
  ["data/assets/biology/image016.png", "edb95389e9a7", 14231],
  ["data/assets/biology/image017.png", "7325e9728db0", 15918],
  ["data/assets/biology/image018.png", "ea7baf51323a", 16946],
  ["data/assets/biology/image019.png", "dcc39cca0b86", 12570],
  ["data/assets/biology/image020.png", "7b552bcde1d9", 22532],
  ["data/assets/biology/image021.png", "628b89f73236", 1101],
  ["data/assets/biology/image022.png", "c354ca050168", 29297],
  ["data/assets/biology/image023.jpg", "51fb18da0bf2", 36932],
  ["data/assets/biology/image024.png", "4ac8d307417f", 7942],
  ["data/assets/biology/image025.png", "9e3bf3a2c65b", 8756],
  ["data/assets/biology/image026.png", "c92a7b08d673", 8719],
  ["data/assets/biology/image027.png", "8d149da4ff10", 8709],
  ["data/assets/biology/image028.png", "4f4efb9c4e9f", 11020],
  ["data/assets/biology/image029.png", "3f4fd05a8d2e", 5306],
  ["data/assets/biology/image030.png", "9c2322e51de3", 2677],
  ["data/assets/biology/image031.png", "22c02250c39b", 2730],
  ["data/assets/biology/image032.png", "393c5adf316e", 5317],
  ["data/assets/biology/image033.png", "bdd422e465aa", 28711],
  ["data/assets/biology/image034.png", "a93d23ca06e6", 12663],
  ["data/assets/biology/image035.png", "3f46c564a744", 3731],
  ["data/assets/biology/image036.png", "f4bd81231b54", 18804],
  ["data/assets/biology/image037.png", "19738fe3b8f6", 7662],
  ["data/assets/biology/image038.png", "48dde6d7f1fd", 32108],
  ["data/assets/biology/image039.png", "ea669c8ae4d5", 36562],
  ["data/assets/biology/image040.png", "3b7e6a6ef071", 13227],
  ["data/assets/biology/image041.png", "bce750e2865d", 4489],
  ["data/assets/biology/image042.png", "f5e72dfd71aa", 28225],
  ["data/assets/biology/image043.png", "438198d921d0", 19482],
  ["data/assets/biology/image044.jpg", "02f306d4b07b", 68714],
  ["data/assets/biology/image045.png", "ac34ae29c141", 8027],
  ["data/assets/biology/image046.png", "39a5a4f43821", 22524],
  ["data/assets/biology/image047.png", "bc71f87b1e5a", 21859],
  ["data/assets/biology/image048.png", "336d6c1143e9", 19635],
  ["data/assets/biology/image049.png", "0cdc46d52961", 8701],
  ["data/assets/biology/image050.png", "8d57ee85d7b3", 79255],
  ["data/assets/biology/image051.png", "6b015ccb4562", 54613],
  ["data/assets/biology/image052.png", "a38f77ac6327", 14150],
  ["data/assets/biology/image053.png", "51323f6bd88f", 17471],
  ["data/assets/biology/image054.png", "9c5eb5192e56", 13214],
  ["data/assets/biology/image055.png", "5a0b41faaa3f", 18177],
  ["data/assets/biology/image056.png", "10680398a6aa", 3901],
  ["data/assets/biology/image057.png", "00c7bb96fcbc", 3396],
  ["data/assets/biology/image058.png", "96da3b5c776f", 3740],
  ["data/assets/biology/image059.png", "e4ccfed868d4", 3802],
  ["data/assets/biology/image060.png", "44d163b61757", 11663],
  ["data/assets/biology/image061.png", "025445cb1e13", 22011],
  ["data/assets/biology/image062.png", "a3f30ead1947", 17920],
  ["data/assets/biology/image063.png", "f1ca79ccd73b", 303858],
  ["data/assets/biology/image064.png", "e187e28eef22", 38254],
  ["data/assets/biology/image065.png", "a8eceea9aa06", 9767],
  ["data/assets/biology/image066.png", "8ec322bd2b81", 1224],
  ["data/assets/biology/image067.png", "38aa479713da", 11714],
  ["data/assets/biology/image068.png", "9a8418d36aad", 38340],
  ["data/assets/biology/image069.png", "52da71c68312", 15381],
  ["data/assets/biology/image070.png", "aa335441ad04", 11082],
  ["data/assets/biology/image071.png", "41618964b093", 9738],
  ["data/assets/biology/image072.png", "3b3f398af045", 3295],
  ["data/assets/biology/image073.png", "aa1692f97a02", 3695],
  ["data/assets/biology/image074.png", "956e3590581b", 3445],
  ["data/assets/biology/image075.png", "4ae63f08b8c4", 2715],
  ["data/assets/biology/image076.png", "1b57ac3fc348", 6866],
  ["data/assets/biology/image077.png", "2808da7b6d69", 7726],
  ["data/assets/biology/image078.png", "fa447fcdedf8", 5406],
  ["data/assets/biology/image079.png", "36ca0483dc46", 2753],
  ["data/assets/biology/image080.png", "6dd4677ff88c", 10345],
  ["data/assets/biology/image081.png", "d4405e482028", 14641],
  ["data/assets/chemistry/canvas-1.png", "69d644a65f79", 6130],
  ["data/assets/chemistry/docx-image1-w26.png", "83aeabb22b33", 1150],
  ["data/assets/chemistry/docx-image10-w39.png", "44679c8de7d0", 970],
  ["data/assets/chemistry/docx-image11.png", "89a54d5494ab", 2246],
  ["data/assets/chemistry/docx-image15-w462.png", "a73ac6928f79", 51822],
  ["data/assets/chemistry/docx-image2-w47.png", "d330934e6017", 1451],
  ["data/assets/chemistry/docx-image23.png", "f84587ccd3d0", 5869],
  ["data/assets/chemistry/docx-image28-w676.png", "c4d223866b6a", 73160],
  ["data/assets/chemistry/docx-image29-w170.png", "415873265ff2", 18026],
  ["data/assets/chemistry/docx-image3-w44.png", "5fa46024f955", 2326],
  ["data/assets/chemistry/docx-image30-w692.png", "759d4d90ee4e", 50779],
  ["data/assets/chemistry/docx-image33-w322.png", "7dc9bec42fe4", 17254],
  ["data/assets/chemistry/docx-image35-w348.png", "f5a075496026", 38466],
  ["data/assets/chemistry/docx-image36-w338.png", "8db6cb0421bb", 55723],
  ["data/assets/chemistry/docx-image38-w344.png", "fceff7c0f28d", 35398],
  ["data/assets/chemistry/docx-image4-w43.png", "bedac81546a0", 2148],
  ["data/assets/chemistry/docx-image41-w348.png", "a75a102a3e42", 49738],
  ["data/assets/chemistry/docx-image45-w284.png", "70b0715db758", 24949],
  ["data/assets/chemistry/docx-image46-w828.png", "803c1ecf28d8", 51401],
  ["data/assets/chemistry/docx-image47-w252.png", "757aec0e554e", 15361],
  ["data/assets/chemistry/docx-image5-w23.png", "903fc9127f5a", 1142],
  ["data/assets/chemistry/docx-image6.png", "f873434e244c", 331],
  ["data/assets/chemistry/docx-image7-w83.png", "09e3b17dc192", 2079],
  ["data/assets/chemistry/docx-image8-w38.png", "fb5ace1fb0e3", 909],
  ["data/assets/chemistry/docx-image9-w42.png", "ec7aba09d554", 2100],
  ["data/assets/chemistry/image013.png", "a21ce1382566", 1506],
  ["data/assets/chemistry/image014.png", "7c1475fdd34e", 1663],
  ["data/assets/chemistry/image017.png", "08bd2245a58f", 2275],
  ["data/assets/chemistry/image018.png", "fd409b715346", 1623],
  ["data/assets/chemistry/image019.png", "65961b350263", 1153],
  ["data/assets/chemistry/image020.png", "6b47a874c93d", 1421],
  ["data/assets/chemistry/image021.png", "96859f027c31", 1355],
  ["data/assets/chemistry/image022.png", "c81a092a87a8", 2405],
  ["data/assets/chemistry/image023.png", "b7d655c19e64", 2255],
  ["data/assets/chemistry/image025.png", "35477969b582", 544],
  ["data/assets/chemistry/image026.png", "091dca7350ef", 2615],
  ["data/assets/chemistry/image027.png", "220661561402", 716],
  ["data/assets/chemistry/image028.png", "91f2becb7176", 872],
  ["data/assets/chemistry/image032.png", "de43b714a4d4", 3107],
  ["data/assets/chemistry/image033.png", "8ad59ed74bcb", 3215],
  ["data/assets/chemistry/image035.png", "c43862ae95f7", 4470],
  ["data/assets/chemistry/image038.png", "610824e9b9d1", 3984],
  ["data/assets/chemistry/image040.png", "0c14c70e84f9", 2891],
  ["data/assets/chemistry/image041.png", "6f7463881133", 6324],
  ["data/assets/chemistry/image043.png", "f06feb766011", 955],
  ["data/assets/chemistry/image048.png", "9b2d816bdacb", 935],
  ["data/assets/chemistry/image050.png", "b92dcd006a7a", 508],
  ["data/assets/chemistry/wmf-image14.png", "0a34974ed35a", 4227],
  ["data/assets/chemistry/wmf-image43.png", "a7e937f5a9cc", 35629],
  ["data/assets/chemistry/wmf-image44.png", "9280251e7e43", 32970],
  ["data/assets/english/english-reading-b-q2.png", "a5c7e158b694", 19218],
  ["data/assets/math/math-051-option-A.png", "4692a0af2d7c", 5598],
  ["data/assets/math/math-051-option-B.png", "787d59fbfa38", 5448],
  ["data/assets/math/math-051-option-C.png", "2ee19877c089", 5540],
  ["data/assets/math/math-051-option-D.png", "04bd88b30b2e", 5704],
  ["data/assets/math/math-image10.png", "6bc2edf7cb0a", 18130],
  ["data/assets/math/math-image11.png", "7d0f48183689", 24489],
  ["data/assets/math/math-image12.png", "ffadf5aae170", 9613],
  ["data/assets/math/math-image13.png", "cdc2ed96a904", 10920],
  ["data/assets/math/math-image14.png", "08590f5b1430", 7746],
  ["data/assets/math/math-image15.png", "8e2345bfcbd8", 5691],
  ["data/assets/math/math-image16.png", "e0ba481ad6ca", 6583],
  ["data/assets/math/math-image17.png", "ec37797ef91a", 5510],
  ["data/assets/math/math-image18.png", "5ecd17c2f1b9", 5830],
  ["data/assets/math/math-image19.png", "5b0170f3ed1f", 7093],
  ["data/assets/math/math-image2.png", "ece39c7d5630", 9139],
  ["data/assets/math/math-image20.png", "ba5dc2dd6a89", 7702],
  ["data/assets/math/math-image21.png", "b4e43b4522d1", 3350],
  ["data/assets/math/math-image22.png", "4a0a6fbb8885", 8176],
  ["data/assets/math/math-image23.png", "6eb537ae3eb7", 10369],
  ["data/assets/math/math-image24.png", "39ed5cb7445f", 6436],
  ["data/assets/math/math-image25.png", "294bd88dc652", 12167],
  ["data/assets/math/math-image26.png", "8541e6cdff59", 7171],
  ["data/assets/math/math-image3.png", "646e60b7aaca", 8732],
  ["data/assets/math/math-image4.png", "267bdd7e91bc", 17885],
  ["data/assets/math/math-image5.png", "75d9e19573d6", 14587],
  ["data/assets/math/math-image6.png", "520dbf3a356b", 14750],
  ["data/assets/math/math-image7.png", "ef4b20f90dd0", 10030],
  ["data/assets/math/math-image8.png", "bee86a902326", 7201],
  ["data/assets/math/math-image9.png", "8bfce459da2e", 6413],
  ["data/assets/physics/image001.jpg", "0c55279c1662", 3412],
  ["data/assets/physics/image002.png", "cc0b76786090", 20020],
  ["data/assets/physics/image003.jpg", "23e093f2ce31", 12132],
  ["data/assets/physics/image004.jpg", "eee69c48ed45", 8538],
  ["data/assets/physics/image005.jpg", "d340fa8862a7", 13480],
  ["data/assets/physics/image006.jpg", "6748d0859a30", 13970],
  ["data/assets/physics/image007.jpg", "87d502a264d3", 12614],
  ["data/assets/physics/image008.jpg", "5c62387ffdc9", 22370],
  ["data/assets/physics/image009.png", "49fd0aa2331b", 1047],
  ["data/assets/physics/image010.jpg", "e313397f122b", 6983],
  ["data/assets/physics/image011.jpg", "279056ec7f21", 4374],
  ["data/assets/physics/image012.jpg", "58d75fae26b6", 15511],
  ["data/assets/physics/image013.jpg", "82c857d21487", 21253],
  ["data/assets/physics/image014.jpg", "db0199310494", 7948],
  ["data/assets/physics/image015.jpg", "a6b1e8ea71c3", 70408],
  ["data/assets/physics/image016.png", "25f762518b7a", 858],
  ["data/assets/physics/image017.png", "f32113f13f28", 1266],
  ["data/assets/physics/image018.png", "df6b6df6063b", 631],
  ["data/assets/physics/image019.png", "b2c86e587be5", 727],
  ["data/assets/physics/image020.png", "0ebb4ecd7ecb", 853],
  ["data/assets/physics/image021.png", "d2ac0ce9bef1", 9036],
  ["data/assets/physics/image022.png", "9e5c22c68792", 507],
  ["data/assets/physics/image023.png", "3f92ddc98e3b", 771],
  ["data/assets/physics/image024.png", "ab6df66c9db2", 1044],
  ["data/assets/physics/image025.png", "a52bd6e8c1fe", 2923],
  ["data/assets/physics/image026.png", "74190282c52c", 2764],
  ["data/assets/physics/image028.png", "96e3ef5a9b20", 4772],
  ["data/assets/physics/image029.png", "4b67b8365054", 4321],
  ["data/assets/physics/image030.png", "89883bab86d5", 5170],
  ["data/assets/physics/image031.png", "ef162e012a78", 5005],
  ["data/assets/physics/image032.png", "ce09683c7b98", 11227],
  ["data/assets/physics/image033.png", "75063bd272ee", 37687],
  ["data/assets/physics/image034.png", "8a33882ac0ff", 2437],
  ["data/assets/physics/image035.png", "17b8ae254ced", 2418],
  ["data/assets/physics/image036.png", "7e2080f3b9cc", 2251],
  ["data/assets/physics/image037.png", "245dfbd9b05d", 403],
  ["data/assets/physics/image038.png", "b2ba6d374219", 1357],
  ["data/assets/physics/image039.png", "61139f354727", 38982],
  ["data/assets/physics/image040.png", "a3bfe42adfff", 815],
  ["data/assets/physics/image041.png", "993eb24330a5", 951],
  ["data/assets/physics/image042.png", "48ad09cc823c", 1073],
  ["data/assets/physics/image043.png", "311740a5df16", 632],
  ["data/assets/physics/image044.png", "89bdd3c9bf03", 1362],
  ["data/assets/physics/image045.png", "dcb62a7aa33a", 1492],
  ["data/assets/physics/image046.png", "55898c9ccc32", 589],
  ["data/assets/physics/image048.png", "84d695de98cd", 931],
  ["data/assets/physics/image049.png", "633dfe38b423", 1183],
  ["data/assets/physics/image050.png", "2f595894d706", 2013],
  ["data/assets/physics/image051.png", "6ec870ce0878", 6465],
  ["data/assets/physics/image052.png", "000429e23a1d", 41500],
  ["data/assets/physics/image053.png", "423e1eb395a8", 3208],
  ["data/assets/physics/image054.png", "bf4100f17ec9", 2020],
  ["data/assets/physics/image055.png", "599b7fc8c847", 821],
  ["data/assets/physics/image056.png", "f1ba48d34796", 801],
  ["data/assets/physics/image057.png", "cbae7e6cf5d9", 1295],
  ["data/assets/physics/image058.png", "fb4a02dcdb52", 2923],
  ["data/assets/physics/image059.png", "ea7806944144", 19162],
  ["data/assets/physics/image060.png", "e5a7c1cbf599", 4706],
  ["data/assets/physics/image061.png", "c00f085938ac", 733],
  ["data/assets/physics/image062.png", "bebcaa47df63", 1107],
  ["data/assets/physics/image063.png", "af43ed9b18ee", 812],
  ["data/assets/physics/image064.png", "41903019b1da", 669],
  ["data/assets/physics/image065.png", "0cc827c9108d", 824],
  ["data/assets/physics/image066.png", "b4ee105f0654", 2688],
  ["data/assets/physics/image067.png", "e44cb5edc1c7", 3320],
  ["data/assets/physics/image068.png", "73809c3925de", 571],
  ["data/assets/physics/image069.png", "19ebdc3eff88", 703],
  ["data/assets/physics/image070.png", "d58033eccdaa", 533],
  ["data/assets/physics/image071.png", "9a3606ba9bed", 726],
  ["data/assets/physics/image072.png", "95403e754bdd", 1161],
  ["data/assets/physics/image073.png", "8653c98d0a20", 1166],
  ["data/assets/physics/image074.png", "7ece1a16a7c9", 1219],
  ["data/assets/physics/image075.png", "894c5ed24d78", 1210],
  ["data/assets/physics/image076.png", "aa385a2645a8", 1097],
  ["data/assets/physics/image077.png", "39e9933b913d", 10790],
  ["data/assets/physics/image078.png", "d5a8eba7ad69", 1023],
  ["data/assets/physics/image079.png", "b118b2ed2113", 789],
  ["data/assets/physics/image080.png", "d18d6cfc2585", 802],
  ["data/assets/physics/image081.png", "761735e788ac", 8031],
  ["data/assets/physics/image082.png", "2cc5d61f55de", 2342],
  ["data/assets/physics/image083.png", "eacf9a54c5e7", 2449],
  ["data/assets/physics/image084.png", "3f3bef8134a3", 2421],
  ["data/assets/physics/image085.png", "b479b10129a6", 2321],
  ["data/assets/physics/image086.png", "d6574a331973", 7472],
  ["data/assets/physics/image087.png", "139a6376e9fb", 519],
  ["data/assets/physics/image088.png", "30c7242f4570", 791],
  ["data/assets/physics/image089.png", "f20b311e1d63", 801],
  ["data/assets/physics/image090.png", "e467cf333284", 766],
  ["data/assets/physics/image091.png", "7eb6c2d3675e", 1907],
  ["data/assets/physics/image092.png", "38cc27250783", 2105],
  ["data/assets/physics/image093.png", "80c536128448", 1948],
  ["data/assets/physics/image094.png", "fad13da09f2a", 2101],
  ["data/assets/physics/image095.png", "3f3afcb21ee0", 10243],
  ["data/assets/physics/image096.png", "fa64ef582fc7", 1000],
  ["data/assets/physics/image097.png", "bc5e3beb36bb", 1222],
  ["data/assets/physics/image098.png", "1a2b847cd8fd", 1727],
  ["data/assets/physics/image099.png", "7f9bc797b3e1", 1479],
  ["data/assets/physics/image100.png", "100285fbd0d2", 4414],
  ["data/assets/physics/image101.png", "2e03ba4f377f", 2418],
  ["data/assets/physics/image102.png", "9b5474c927c9", 2194],
  ["data/assets/physics/image103.png", "5c259c9d5d8a", 2066],
  ["data/assets/physics/image104.png", "f9f8027380b3", 941],
  ["data/assets/physics/image105.png", "0c2a48fc391f", 803],
  ["data/assets/physics/image106.png", "b1f376b2d037", 869],
  ["data/assets/physics/image107.png", "98b23a6fae9d", 1255],
  ["data/assets/physics/image108.png", "98515d2efd32", 1186],
  ["data/assets/physics/image109.png", "5b96d53f9aa3", 1792],
  ["data/assets/physics/image110.png", "4ba6d0f2fee4", 1748],
  ["data/assets/physics/image111.png", "3821f22ad7f9", 4802],
  ["data/assets/physics/image112.png", "b7a6514f519e", 986],
  ["data/assets/physics/image113.png", "bc1532afe4db", 1047],
  ["data/assets/physics/image114.png", "f6450e3e8ba1", 1070],
  ["data/assets/physics/image115.png", "28b300337051", 757],
  ["data/assets/physics/image116.png", "0467dfe8b438", 827],
  ["data/assets/physics/image117.png", "31bc2dffb89b", 675],
  ["data/assets/physics/image118.png", "dba91688e679", 16096],
  ["data/assets/physics/image119.png", "04c1965a4715", 936],
  ["data/assets/physics/image120.png", "3ba55f26dd6f", 1280],
  ["data/assets/physics/image121.png", "a730cde3e010", 1088],
  ["data/assets/physics/image122.png", "4ff179350d73", 626],
  ["data/assets/physics/image123.png", "884c632cb34f", 568],
  ["data/assets/physics/image124.png", "2f2b72f4ea03", 984],
  ["data/assets/physics/image125.png", "1ee230b9614a", 3462],
  ["data/assets/physics/image126.png", "160d1d6f62c4", 2843],
  ["data/assets/physics/image127.png", "1c7d406af137", 468],
  ["data/assets/physics/image128.png", "75eb0efb07da", 4633],
  ["data/assets/physics/image129.png", "1f67b3e828d3", 1735],
  ["data/assets/physics/image130.png", "0424d16955e1", 1381],
  ["data/assets/physics/image131.png", "b4ea7ea6e851", 2283],
  ["data/assets/physics/image132.png", "06faf6b9c065", 1634],
  ["data/assets/physics/image133.png", "38f564628d63", 1597],
  ["data/assets/physics/image134.png", "137ab3ec6a72", 2263],
  ["data/assets/physics/image135.png", "f9c229a84609", 5135],
  ["data/assets/physics/image136.png", "44945836443d", 1011],
  ["data/assets/physics/image137.png", "dc181dc07447", 1447],
  ["data/assets/physics/image138.png", "06ca229aeb49", 2617],
  ["data/assets/physics/image139.png", "d7edf0ee8e06", 2712],
  ["data/assets/physics/image140.png", "104ce7c073a9", 1736],
  ["data/assets/physics/image141.png", "0c4aa2cba870", 1966],
  ["data/assets/physics/image142.png", "a01a22c679ca", 1400],
  ["data/assets/physics/image143.png", "254d669013ff", 2394],
  ["data/assets/physics/image144.png", "a0cc9148e6cc", 9686],
  ["data/assets/physics/image145.png", "8337705f6f4e", 2651],
  ["data/assets/physics/image146.png", "042413d4957c", 3881],
  ["data/assets/physics/image147.png", "c743fe1e97a4", 3197],
  ["data/assets/physics/image148.png", "df90249d22cc", 836],
  ["data/assets/physics/image149.png", "69c587a34a06", 911],
  ["data/assets/physics/image150.png", "2acd21d194f1", 1073],
  ["data/assets/physics/image151.png", "bdead84d4ad7", 734],
  ["data/assets/physics/image152.png", "f24afb7f1049", 722],
  ["data/assets/physics/image153.png", "dfd8d3f479f6", 964],
  ["data/assets/physics/image154.png", "5ff1164e51d9", 1572],
  ["data/assets/physics/image155.png", "ca60f4fd6ec6", 4535],
  ["data/assets/physics/image156.png", "0dd7ea5531d7", 5309],
  ["data/assets/physics/image157.png", "293f4fc959a4", 3169],
  ["data/assets/physics/image158.png", "07febc3f5fcc", 1295],
  ["data/assets/physics/image159.png", "c0d6f1eeacf5", 855],
  ["data/assets/physics/image160.png", "8414b921e4fd", 675],
  ["data/assets/physics/image161.png", "e80c13420599", 163633],
  ["data/assets/physics/image162.png", "7f31bbaf57d8", 43109],
  ["data/assets/physics/image163.png", "2ff0c6143f21", 51384],
  ["data/assets/physics/image164.png", "6d22dcd9af8f", 22392],
  ["data/assets/physics/image165.png", "2ae604030e38", 46727],
  ["data/assets/physics/image166.png", "514919833ed3", 577],
  ["data/assets/physics/image167.png", "41cf5427e9a4", 789],
  ["data/assets/physics/image168.png", "403eb6afe576", 1412],
  ["data/assets/physics/image169.png", "876fdf9c77dc", 1961],
  ["data/assets/physics/image170.png", "29833b32f782", 745],
  ["data/assets/physics/image171.png", "fcef5912ad74", 1349],
  ["data/assets/physics/image172.png", "3b9ebfb10635", 1971],
  ["data/assets/physics/image173.png", "4c00bd15a3e4", 54211],
  ["data/assets/physics/image174.png", "f4fbd9b30c91", 5366],
  ["data/assets/physics/image175.png", "94a1d3cb4c1a", 4784],
  ["data/assets/physics/image176.png", "2cde7e9af1af", 3406],
  ["data/assets/physics/image177.png", "11ee4aae5924", 6599],
  ["data/assets/physics/image178.png", "85b138ed5794", 16988],
  ["data/assets/physics/image179.png", "69765257f55c", 2358],
  ["data/assets/physics/image180.png", "b46deefbfe35", 2559],
  ["data/assets/physics/image181.png", "4cf9d4c141a1", 1734],
  ["data/assets/physics/image182.png", "214b0ea85266", 2905],
  ["data/assets/physics/image183.png", "ad7d4621014c", 3435],
  ["data/assets/physics/image184.png", "86455c0f1747", 2268],
  ["data/assets/physics/image185.png", "a5625e0855ba", 4750],
  ["data/assets/physics/image186.png", "93149fa7e076", 897],
  ["data/assets/physics/image188.png", "21f34fd36ed0", 937],
  ["data/assets/physics/image189.png", "6c343b80a5bf", 947],
  ["data/assets/physics/image190.png", "db07370075af", 7688],
  ["data/assets/physics/image191.png", "7e6f19dd2e6c", 8433],
  ["data/assets/physics/image192.png", "4000c0a8c420", 4847],
  ["data/assets/physics/image193.png", "1950f2c3d0ed", 3369],
  ["data/assets/physics/image194.png", "73ad1667cd8e", 2485],
  ["data/assets/physics/image196.png", "c7f30bb8c6d9", 18972],
  ["data/assets/physics/image197.png", "813d18ed01a0", 10363],
  ["data/assets/physics/image198.png", "aaed97ec892d", 5430],
  ["data/assets/physics/image199.png", "a70bcd3a9a0a", 6731],
  ["data/assets/physics/physics-010-option-A.png", "d4db2e6d02d3", 10178],
  ["data/assets/physics/physics-010-option-B.png", "711012c0a55e", 5702],
  ["data/assets/physics/physics-010-option-C.png", "bd172ec8a93f", 9713],
  ["data/assets/physics/physics-010-option-D.png", "fe4557e9c2d9", 9873],
  ["data/assets/physics/physics-013-option-A.png", "009aa94461a6", 9020],
  ["data/assets/physics/physics-013-option-B.png", "ccc3944ab5c0", 9257],
  ["data/assets/physics/physics-013-option-C.png", "d7c65fdf72d1", 9190],
  ["data/assets/physics/physics-013-option-D.png", "09074877395e", 12172],
  ["data/assets/physics/physics-018-option-A.png", "6ef59452e6a1", 19003],
  ["data/assets/physics/physics-018-option-B.png", "8e2f0fc01e93", 24712],
  ["data/assets/physics/physics-018-option-C.png", "0977b5e1a138", 20519],
  ["data/assets/physics/physics-018-option-D.png", "2dbabe6f3bba", 18720],
  ["data/assets/physics/physics-021-option-A.png", "57b088d993dc", 14815],
  ["data/assets/physics/physics-021-option-B.png", "dd0c904b99a5", 14739],
  ["data/assets/physics/physics-021-option-C.png", "e0c8de126b7d", 14825],
  ["data/assets/physics/physics-021-option-D.png", "2e6081bead45", 13714],
  ["data/assets/physics/physics-025-option-A.png", "58f4e3ee9966", 12168],
  ["data/assets/physics/physics-025-option-B.png", "382af6828705", 10468],
  ["data/assets/physics/physics-025-option-C.png", "7416bd727d72", 11861],
  ["data/assets/physics/physics-025-option-D.png", "ef8a52bc8e61", 10339],
  ["data/assets/physics/physics-030-option-A.png", "2e4ad68f88bb", 50771],
  ["data/assets/physics/physics-030-option-B.png", "682519d40228", 50993],
  ["data/assets/physics/physics-030-option-C.png", "08282652b398", 51324],
  ["data/assets/physics/physics-030-option-D.png", "68b6db08cd8f", 50802],
  ["data/assets/physics/physics-031-option-A.png", "ebaaccb3d29d", 21234],
  ["data/assets/physics/physics-031-option-B.png", "57c515a070de", 20881],
  ["data/assets/physics/physics-031-option-C.png", "ad99e6030046", 21039],
  ["data/assets/physics/physics-031-option-D.png", "5f65bf1de21d", 19249],
  ["data/assets/physics/physics-crop-k02-q5.png", "a0d00a5dad04", 28736],
  ["data/assets/physics/physics-crop-k04-q1.png", "e1b812e91570", 6301],
  ["data/assets/physics/physics-crop-k05-q1.png", "d722f4f0e0ff", 51204],
  ["data/assets/physics/physics-crop-k07-q2.png", "fdc82922bdd0", 6269],
  ["data/assets/physics/physics-crop-k07-q3.png", "69c4512dd327", 14497],
  ["data/assets/physics/physics-crop-k10-q2.png", "33f277d9e58d", 4709],
  ["data/assets/physics/physics-crop-k12-q5.png", "be98d28920b3", 6493],
  ["icons/apple-touch-icon.png", "3a3c54a3445f", 15197],
  ["icons/icon-192.png", "8ccac6eb0a12", 15455],
  ["icons/icon-512.png", "63867c9b3380", 139344],
  ["icons/icon-maskable-512.png", "1e74104919b2", 50703],
  ["icons/icon.svg", "c9c1d1ac6150", 777],
  ["icons/mark.svg", "458f9bdaf18e", 678],
  ["vendor/mathjax/LICENSE", "cfc7749b96f6", 11358],
  ["vendor/mathjax/input/tex/extensions/action.js", "37b44965893d", 2611],
  ["vendor/mathjax/input/tex/extensions/all-packages.js", "b44661fc134a", 215178],
  ["vendor/mathjax/input/tex/extensions/ams.js", "624d59b8b858", 29459],
  ["vendor/mathjax/input/tex/extensions/amscd.js", "7dc7256ebc58", 6769],
  ["vendor/mathjax/input/tex/extensions/autoload.js", "7656bc471cb7", 6357],
  ["vendor/mathjax/input/tex/extensions/bbox.js", "73d208a3425e", 3006],
  ["vendor/mathjax/input/tex/extensions/boldsymbol.js", "d6771fee0772", 4056],
  ["vendor/mathjax/input/tex/extensions/braket.js", "2abb032ca0ea", 6729],
  ["vendor/mathjax/input/tex/extensions/bussproofs.js", "47c46e011949", 18344],
  ["vendor/mathjax/input/tex/extensions/cancel.js", "0d263ecf2671", 3326],
  ["vendor/mathjax/input/tex/extensions/cases.js", "9c11e0644dab", 7064],
  ["vendor/mathjax/input/tex/extensions/centernot.js", "a1e4be1e20d1", 3477],
  ["vendor/mathjax/input/tex/extensions/color.js", "7fdc8f7cda16", 8627],
  ["vendor/mathjax/input/tex/extensions/colortbl.js", "d9c0e39634f4", 5392],
  ["vendor/mathjax/input/tex/extensions/colorv2.js", "30c09ca19b5d", 1998],
  ["vendor/mathjax/input/tex/extensions/configmacros.js", "a6d4604cbd3a", 4676],
  ["vendor/mathjax/input/tex/extensions/empheq.js", "f425b835aeb4", 11100],
  ["vendor/mathjax/input/tex/extensions/enclose.js", "8804f756f369", 2387],
  ["vendor/mathjax/input/tex/extensions/extpfeil.js", "d8d5ecd75abc", 3451],
  ["vendor/mathjax/input/tex/extensions/gensymb.js", "9f55af256604", 2104],
  ["vendor/mathjax/input/tex/extensions/html.js", "e3647c848f26", 2969],
  ["vendor/mathjax/input/tex/extensions/mathtools.js", "04272d69a0b6", 31845],
  ["vendor/mathjax/input/tex/extensions/mhchem.js", "aec2e1e1c423", 38270],
  ["vendor/mathjax/input/tex/extensions/newcommand.js", "a41669a4ae92", 11768],
  ["vendor/mathjax/input/tex/extensions/noerrors.js", "9317a33b00e1", 1226],
  ["vendor/mathjax/input/tex/extensions/noundefined.js", "b90ecf838a6f", 1852],
  ["vendor/mathjax/input/tex/extensions/physics.js", "83d5ad43ea47", 24029],
  ["vendor/mathjax/input/tex/extensions/require.js", "d508f823c2cf", 6286],
  ["vendor/mathjax/input/tex/extensions/setoptions.js", "a259b86c9f49", 5549],
  ["vendor/mathjax/input/tex/extensions/tagformat.js", "a1407f0ba6ab", 2864],
  ["vendor/mathjax/input/tex/extensions/textcomp.js", "6eaa4c938145", 6808],
  ["vendor/mathjax/input/tex/extensions/textmacros.js", "cd783f048f64", 16138],
  ["vendor/mathjax/input/tex/extensions/unicode.js", "903e7d0d11d5", 3450],
  ["vendor/mathjax/input/tex/extensions/upgreek.js", "4335d722671b", 2676],
  ["vendor/mathjax/input/tex/extensions/verb.js", "fdaface3c13d", 2562],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_AMS-Regular.woff", "3de784d07b9f", 40808],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Bold.woff", "af04542b29ea", 9908],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Regular.woff", "26683bf201fb", 9600],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Fraktur-Bold.woff", "721921bab0d0", 22340],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Fraktur-Regular.woff", "870673df72e7", 21480],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Main-Bold.woff", "88b98cad3688", 34464],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Main-Italic.woff", "355254db9ca1", 20832],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Main-Regular.woff", "1cb1c39ea642", 34160],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Math-BoldItalic.woff", "8ea8dbb1b02e", 19776],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Math-Italic.woff", "a009bea404f7", 19360],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Math-Regular.woff", "c01d3321e89b", 19288],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_SansSerif-Bold.woff", "32792104b5ef", 15944],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_SansSerif-Italic.woff", "fc6ddf5df402", 14628],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_SansSerif-Regular.woff", "b418136e3b38", 12660],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Script-Regular.woff", "af96f67d7acc", 11852],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Size1-Regular.woff", "c49810b53ecc", 5792],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Size2-Regular.woff", "30e889b58cbc", 5464],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Size3-Regular.woff", "5cda41563a09", 3244],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Size4-Regular.woff", "3bc6ecaae7ec", 5148],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Typewriter-Regular.woff", "c56da8d69f1a", 17604],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Vector-Bold.woff", "36e0d72d8a7a", 1116],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Vector-Regular.woff", "72bc573386dd", 1136],
  ["vendor/mathjax/output/chtml/fonts/woff-v2/MathJax_Zero.woff", "481e39042508", 1368],
  ["vendor/mathjax/tex-chtml.js?v=3.2.2", "0a6ded5abbce", 1160989],
]; // [url relative to the site, content hash, bytes]

const scopeUrl = (path) => new URL(path, self.registration.scope).href;
let progress = { cached: 0, total: PRECACHE.length };

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("whk-quiz-") && key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
    broadcast();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "offline-status") {
    status().then((data) => event.source?.postMessage(data));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate" ? page(request) : asset(request));
});

async function precache() {
  const cache = await caches.open(CACHE);
  const older = (await caches.keys()).filter((key) => key.startsWith("whk-quiz-") && key !== CACHE);
  let cached = 0;
  const queue = [...PRECACHE];
  const worker = async () => {
    while (queue.length) {
      const [path, rev] = queue.shift();
      const url = scopeUrl(path);
      if (!(await cache.match(url))) {
        const response = (await fromOlder(older, url, rev)) || (await download(url, rev));
        await cache.put(url, response);
      }
      cached += 1;
      progress = { cached, total: PRECACHE.length };
      if (cached % 20 === 0) broadcast();
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

async function fromOlder(older, url, rev) {
  for (const key of older) {
    const response = await (await caches.open(key)).match(url);
    if (response && response.headers.get("x-offline-rev") === rev) return response;
  }
  return null;
}

async function download(url, rev) {
  const response = await fetch(url, { cache: "reload" });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  const headers = new Headers(response.headers);
  headers.set("x-offline-rev", rev);
  return new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers });
}

// The page itself: fresh when online, the saved copy when not.
async function page(request) {
  try {
    return await fetch(request);
  } catch (error) {
    const cache = await caches.open(CACHE);
    return (await cache.match(scopeUrl("./"))) || (await cache.match(scopeUrl("index.html"))) || Response.error();
  }
}

async function asset(request) {
  const cache = await caches.open(CACHE);
  let response = await cache.match(request.url);
  if (!response) {
    try {
      return await fetch(request);
    } catch (error) {
      // Offline and asked for a version we don't have: any saved copy of the file beats nothing.
      response = await cache.match(request.url, { ignoreSearch: true });
      if (!response) return Response.error();
    }
  }
  const range = request.headers.get("range");
  return range ? partial(response, range) : response;
}

// Audio players ask for byte ranges; answer them from the saved file.
async function partial(response, range) {
  const body = await response.arrayBuffer();
  const size = body.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(range);
  let start = match && match[1] ? Number(match[1]) : 0;
  let end = match && match[2] ? Number(match[2]) : size - 1;
  if (match && !match[1] && match[2]) {
    start = Math.max(0, size - Number(match[2]));
    end = size - 1;
  }
  end = Math.min(end, size - 1);
  if (start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") || "application/octet-stream",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

async function status() {
  const cache = await caches.open(CACHE);
  const keys = new Set((await cache.keys()).map((request) => request.url));
  const cached = PRECACHE.filter(([path]) => keys.has(scopeUrl(path))).length;
  const bytes = PRECACHE.reduce((sum, [, , size]) => sum + size, 0);
  return {
    type: "offline-status",
    version: VERSION,
    cached: Math.max(cached, progress.cached),
    total: PRECACHE.length,
    done: cached === PRECACHE.length,
    megabytes: (bytes / 1048576).toFixed(1),
  };
}

async function broadcast() {
  const data = await status();
  (await self.clients.matchAll({ includeUncontrolled: true })).forEach((client) => client.postMessage(data));
}
