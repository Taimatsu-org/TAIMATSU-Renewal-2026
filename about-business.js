/* TAIMATSU corporate site: the About Us and Business sections and the Home page's brand cards. Built 2026-12-14 14:08
   from the project's preview (worklog/corporate-site-briefing/mockups-v2, build-webflow.py); change it there and rebuild,
   not here. Each page has an empty slot in Webflow (<div data-v2-slot="about">, "business" or "home"); the section goes
   there. The old blocks it stands in for stay in Webflow: on About Us our script hides them, elsewhere they carry
   data-v2-old. English pages (/en/...) get the English twin of each section ("about.en", "business.en", "home.en",
   "company.en"); a page with no twin keeps its old sections. */
(function () {
  var me = document.currentScript, src = me && me.src ? me.src.split('?')[0] : '';
  var base = src.replace(/[^\/]*$/, ''), sheet = (src.split('/').pop() || 'about-business.js').replace(/\.js$/, '.css');
  window.__v2card = true;
  var HTML = {"about": "\n<div class=\"v2 v2-about\" data-v2=\"about\" data-skin=\"dark\" lang=\"ja\">\n<section class=\"v2-a\" aria-label=\"Mission, Vision, Philosophy, Policy\">\n<div class=\"v2-a-text\"><article class=\"v2-st\" data-en=\"Mission\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">01</span></b><i></i><span class=\"v2-jp hero-caption\">果たすべき<wbr>使命</span></span><span class=\"v2-re hero-caption\">Mission</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Mission</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"伝統を、未来の産業へ。\"><span style=\"--i:0\"><span>伝統を、</span></span><span style=\"--i:1\"><span>未来の産業へ。</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">長い歴史の中で磨かれてきた技術や美意識が、時代の変化とともに失われようとしている。しかし、伝統は守るだけでは残らない。人々に求められ、経済的な価値を生み出し、次の世代へと受け継がれてこそ、その命をつなぐことができる。</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">私たちは、職人の技と現代の感性、革新的なビジネスモデルを掛け合わせ、伝統文化に新たな市場と可能性を生み出していく。</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">職人が正当に評価され、若い世代がその仕事に憧れ、伝統産業が世界を舞台に成長し続ける。</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">守るために、変える。</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">文化を過去の遺産にとどめず、未来を切り拓く産業へと進化させること。それが、私たちTAIMATSUの使命である。</p></div></div></article><article class=\"v2-st\" data-en=\"Vision\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">02</span></b><i></i><span class=\"v2-jp hero-caption\">実現したい<wbr>未来</span></span><span class=\"v2-re hero-caption\">Vision</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Vision</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"伝統が、世界の日常になる。\"><span style=\"--i:0\"><span>伝統が、</span></span><span style=\"--i:1\"><span>世界の日常になる。</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">職人技や美意識が、国境を越え、世界中の人々の暮らしに息づく未来。</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">伝統工芸が特別な人だけのものではなく、日々の生活を豊かにする身近な存在となり、世界中から選ばれ続ける。</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">私たちは、ものづくり、ブランド、販売、体験を一つにつなぎ、世界規模の伝統工芸経済圏を築いていく。</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">そこでは、職人の技術が正当な価値を生み、地域の産業に新たな雇用が生まれ、次の世代が誇りを持って伝統を受け継いでいく。</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">日本から始まった挑戦を、やがて世界中の文化や技術へ。</p><p class=\"rich-text-blog japanese\" style=\"--i:5\">伝統が衰退していく世界ではなく、時代とともに進化し、100年先も新しい価値を生み続ける世界を実現する。</p></div></div></article><article class=\"v2-st\" data-en=\"Policy\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">03</span></b><i></i><span class=\"v2-jp hero-caption\">理想の<wbr>組織<wbr>状態</span></span><span class=\"v2-re hero-caption\">Policy</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Policy</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"違いを力に、責任を自ら引き受ける挑戦者集団へ。\"><span style=\"--i:0\"><span>違いを力に、</span></span><span style=\"--i:1\"><span>責任を自ら引き受ける</span></span><span style=\"--i:2\"><span>挑戦者集団へ。</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">国籍、年齢、経験、役職の違いを越え、多様な価値観が交わることで、新しい可能性を生み出す組織でありたい。</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">そこでは、誰もが当事者として課題に向き合い、自ら考え、行動し、立場に関係なく本質的な意見を交わすことができる。</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">私たちは、問題が起きたとき、他人や環境のせいにして思考を止めない。上司、部下、他部署、店舗、本部など、誰かに責任を押しつけるのではなく、「自分には何ができるか」「どうすれば解決できるか」を常に問い続ける。</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">課題を見つけた人が、解決に向けた最初の一歩を踏み出す。自分の担当範囲だけにとらわれず、組織全体の成果に責任を持つ。互いの立場を尊重しながら、必要な協力を惜しまない。</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">私たちは、前例がないことを諦める理由にはしない。完璧な正解を待つのではなく、まず挑み、失敗から学び、何度でも進化していく。失敗を誰かの責任で終わらせず、組織全体の学びと次の成果につなげる。</p><p class=\"rich-text-blog japanese\" style=\"--i:5\">個人の成果だけでなく、仲間の挑戦を支え、部門や立場の垣根を越えて協力し、ともに大きな目標を実現する。</p><p class=\"rich-text-blog japanese\" style=\"--i:6\">一人ひとりが自分の仕事に誇りと責任を持ち、できない理由を探すよりも、できる方法を考え続ける。</p><p class=\"rich-text-blog japanese\" style=\"--i:7\">誰かが変えてくれるのを待つのではなく、自分たちの手で会社をより良くしていく。</p><p class=\"rich-text-blog japanese\" style=\"--i:8\">特定の誰かに依存することなく、一人ひとりの意思と行動によって、挑戦と進化が生まれ続ける組織をつくる。</p></div></div></article><article class=\"v2-st\" data-en=\"Philosophy\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">04</span></b><i></i><span class=\"v2-jp hero-caption\">大切に<wbr>すべき<wbr>精神</span></span><span class=\"v2-re hero-caption\">Philosophy</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Philosophy</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"伝統の価値を、選ばれる理由に変える。\"><span style=\"--i:0\"><span>伝統の価値を、</span></span><span style=\"--i:1\"><span>選ばれる理由に変える。</span></span></h2></div><div class=\"v2-tx v2-jp v2-tx-rows\"><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:0\"><b>自らが、新たな火種となる。</b><span>未来は、誰かが切り拓いてくれるものではない。良いと思ったら、まず小さく試して数字で確かめ、手応えがあれば一気に広げる。失敗は隠さず共有し、仲間の次の挑戦の燃料にする。</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:1\"><b>伝統に敬意を、常識に問いを。</b><span>職人の工程や想いを、自分の言葉で語れるまで深く理解する。そのうえで、「昔からこうだから」「日本ではこうだから」を変えない理由にしない。敬意があるからこそ、変える勇気が持てる。</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:2\"><b>違いの中に、可能性を見いだす。</b><span>国籍も文化も違う仲間が集まっていることが、TAIMATSUの強みである。自分の常識を世界の常識とせず、違う意見ほど最後まで聞く。大事なことは、どの国の仲間にも伝わる形で共有する。</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:3\"><b>価値は、伝わってこそ価値になる。</b><span>どれほど優れた技も、伝わらなければ未来にはつながらない。職人の想いを、世界の顧客の言葉と暮らしに置き換えて届ける。安さや歴史、希少性に頼らず、選ばれる理由を自分の言葉で語れるまで磨く。</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:4\"><b>誇りに、ふさわしい仕事を。</b><span>私たちの仕事の先には、技を磨き続ける職人と、それを選んでくださるお客様がいる。商品も、写真も、資料も、数字も、職人の前で胸を張れる質でしか出さない。速く動くことと、雑に出すことは違う。</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:5\"><b>今日灯す火を、百年先へ。</b><span>目の前の売上だけでなく、つくり手、使い手、次の世代まで豊かになる道を選ぶ。売った、送った、提出したで終わらせず、受け取った人が使い続けられるところまで責任を持つ。その積み重ねが、伝統を次の時代へつなぐ。</span></p></div></div></article></div>\n<aside class=\"v2-a-rail\" aria-hidden=\"true\"><div class=\"v2-pn\"><canvas data-v2-dots></canvas></div></aside>\n</section>\n<section class=\"v2-values\" id=\"values\" aria-label=\"Values\">\n<header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">05</span></b><i></i><span class=\"v2-jp hero-caption\">社会に<wbr>提供する<wbr>価値</span></span><span class=\"v2-re hero-caption\">Value</span></header>\n<div class=\"v2-vc-run\"><div class=\"v2-vc-pin\"><div class=\"v2-vc-view\"><div class=\"v2-vc-track\"><div class=\"v2-vc-head\"><h2 class=\"v2-vhead-en heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Brand</span></span><span class=\"v2-roll\" data-v2-roll><span>Values</span></span></h2><p class=\"paragraph japanese\">私たちが大切にする<br>8つの行動原則</p></div><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">ONE</span></div><h3 class=\"v2-jp\">指示を待たず<br>自分から動く</h3><p class=\"v2-vt paragraph japanese vw\"><span>目の前の課題を誰かの仕事と決めつけず、自ら考え、行動する。</span><span>小さな気づきや改善の機会を見逃さず、できることから実行する。</span><span>一人ひとりが当事者意識を持ち、自分の行動で組織を前に進める。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>ONE</b><span class=\"v2-jp\">指示を待たず自分から動く</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">TWO</span></div><h3 class=\"v2-jp\">お客様の期待を<br>一歩超える</h3><p class=\"v2-vt paragraph japanese vw\"><span>商品を販売することや、決められた業務をこなすことだけを目的にしない。</span><span>お客様一人ひとりの想いや期待を理解し、その先にある満足と感動を追求する。</span><span>一つひとつの行動が、TAIMATSUへの信頼とブランドの価値をつくる。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>TWO</b><span class=\"v2-jp\">お客様の期待を一歩超える</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">THREE</span></div><h3 class=\"v2-jp\">職人の想いまで<br>価値として届ける</h3><p class=\"v2-vt paragraph japanese vw\"><span>商品やサービスの背景にある技術、文化、つくり手の想いを大切にする。</span><span>その価値を自ら理解し、お客様に伝わる言葉や体験へと変えていく。</span><span>単に商品を届けるのではなく、日本のものづくりへの感動と誇りを届ける。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>THREE</b><span class=\"v2-jp\">職人の想いまで価値として届ける</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">FOUR</span></div><h3 class=\"v2-jp\">できない理由より<br>次の一手を探す</h3><p class=\"v2-vt paragraph japanese vw\"><span>困難や想定外の問題が起きても、できないという結論で終わらせない。</span><span>お客様や仲間との約束を大切にし、状況に応じた最善の方法を考える。</span><span>制約を言い訳にせず、目的を実現するための行動を選ぶ。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>FOUR</b><span class=\"v2-jp\">できない理由より次の一手を探す</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">FIVE</span></div><h3 class=\"v2-jp\">現場の声と数字で<br>判断を磨く</h3><p class=\"v2-vt paragraph japanese vw\"><span>経験や感覚だけに頼らず、お客様の声と事実に向き合う。</span><span>売上や成果の数字だけでなく、その背景にある理由や課題まで考える。</span><span>現場で得た気づきを改善につなげ、一つひとつの仕事の質を高める。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>FIVE</b><span class=\"v2-jp\">現場の声と数字で判断を磨く</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">SIX</span></div><h3 class=\"v2-jp\">立場を越えて<br>率直に伝え合う</h3><p class=\"v2-vt paragraph japanese vw\"><span>国籍、年齢、役職、経験の違いを尊重し、多様な視点を力に変える。</span><span>相手への敬意を忘れず、必要な意見は遠慮せずに伝える。</span><span>誰が正しいかではなく、何がお客様と会社にとって最善かを追求する。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>SIX</b><span class=\"v2-jp\">立場を越えて率直に伝え合う</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">SEVEN</span></div><h3 class=\"v2-jp\">仲間の仕事まで<br>想像して動く</h3><p class=\"v2-vt paragraph japanese vw\"><span>自分だけの成果ではなく、チーム全体の成果を大切にする。</span><span>店舗と本部、部門や役職の垣根を越え、互いの仕事を理解し、支え合う。</span><span>自分の行動が次の誰かにつながることを意識し、組織全体で価値を生み出す。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>SEVEN</b><span class=\"v2-jp\">仲間の仕事まで想像して動く</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">EIGHT</span></div><h3 class=\"v2-jp\">挑戦と失敗を<br>次の成果に変える</h3><p class=\"v2-vt paragraph japanese vw\"><span>前例がないことや、失敗する可能性を理由に行動を止めない。</span><span>まず行動し、結果を振り返り、より良い方法へと進化させる。</span><span>成功も失敗も仲間と共有し、一人ひとりの学びを次の成果につなげる。</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>EIGHT</b><span class=\"v2-jp\">挑戦と失敗を次の成果に変える</span></div></article></div></div></div></div>\n</section>\n<section class=\"v2-hist\" id=\"history\" aria-label=\"History\" style=\"--n:7\">\n<header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">06</span></b><i></i><span class=\"v2-jp hero-caption\">沿革</span></span><span class=\"v2-re hero-caption\">History</span></header>\n<div class=\"hs-run\"><div class=\"hs-stage\"><canvas aria-hidden=\"true\"></canvas><div class=\"hs-rows\"><h2 class=\"hs-title heading-small\"><span class=\"v2-roll\" data-v2-roll><span>History of</span></span><span class=\"v2-roll\" data-v2-roll><span>TAIMATSU</span></span></h2><article class=\"hs-row hs-m\" data-k=\"6\" data-s=\"0\"><h3 class=\"hs-yr\">2026</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>MUSASHI JAPAN が<a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000094.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"海外出店について（PR TIMES）\">パリとワイキキへ海外展開</a>。</span></li><li><span>包丁ブランド <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000072.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"FE のブランド発表（PR TIMES）\">FE</a> と和食ブランド ITTO を立ち上げ。</span></li><li><span>複数の金融機関からの<a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000081.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"累計資金調達について（PR TIMES）\">累計資金調達額40億円</a>に到達し、<a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000100.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"Forbes JAPAN 選出について（PR TIMES）\">Forbes JAPAN のスタートアップ100選</a>に選出。</span></li><li><span>北砂工場を立ち上げ、堺の熟練職人4名が参画。</span></li><li><span>免税手続き支援サービス SAMURAI TAX の提供を開始。</span></li><li><span>晴海オフィスへ本社を完全移転。</span></li><li><span>京都支社を立ち上げ。</span></li><li><span>研ぎ技術の継承と職人育成を担う TAIMATSU LAB を設立。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><b>12月</b><div><span>Forbes JAPAN「時代を開く旗手たち 2027年注目の日本発スタートアップ100選」に選出</span></div></li><li><b>11月</b><div><span>FE 原宿店オープン</span></div></li><li><b>10月</b><div><span>複数の金融機関からの資金調達額が累計40億円に到達。</span><span>MUSASHI JAPAN ハワイ店オープン</span><span>YOKAI Perfume 京都三条店オープン</span><span>FE 京都祇園店オープン</span><span>FE 原宿竹下通り店オープン</span><span>ITTO 大阪・難波店オープン</span><span>東京タワーの「TOWER GALLERY」で期間限定ストアを開催。</span></div></li><li><b>9月</b><div><span>MUSASHI JAPAN EUサイトオープン</span></div></li><li><b>8月</b><div><span>YOKAI Perfume 京都一年坂店オープン</span><span>FE 大阪難波戎橋店オープン</span><span>ITTO 広島本通店オープン</span><span>MUSASHI EXPERIENCE 奈良店をオープン。刃とハンドルを選び、自分だけの一本をつくるナイフ製作体験を開始。</span></div></li><li><b>7月</b><div><span>東京に、和包丁の研ぎ技術の継承と職人育成を担う「TAIMATSU LAB」を設立。</span><span>サマーキャンペーン実施</span></div></li><li><b>6月</b><div><span>Footballキャンペーン実施</span></div></li><li><b>5月</b><div><span>MUSASHI JAPAN フランス赤店 オープン</span><span>YOKAI Perfume 浅草たぬき通り店オープン</span><span>ITTO 金沢店オープン</span></div></li><li><b>4月</b><div><span>MUSASHI JAPAN 金沢店オープン</span><span>MUSASHI JAPAN 大阪難波戎橋店オープン</span><span>MUSASHI JAPAN 渋谷本店オープン</span><span>MUSASHI JAPAN フランス青店オープン</span><span>免税手続き支援サービス「SAMURAI TAX」の提供を開始。</span></div></li><li><b>3月</b><div><span>京都支社立ち上げ</span><span>大規模キャンペーン「Road to SHOGUN」キャンペーンの実施</span><span>MUSASHI JAPAN フランス白店 オープン</span><span>MUSASHI JAPAN 渋谷センター街店オープン</span></div></li><li><b>2月</b><div><span>北砂工場立ち上げ 堺の熟練職人4名が参画</span><span>ドイツ海外展示会「Ambiente」への出展</span></div></li><li><b>1月</b><div><span>晴海オフィスへ本社完全移転</span></div></li><li><b></b><div><span>新たな包丁ブランド「FE」を立ち上げ、第一弾となる「ZAKU」を発表。</span><span>YOKAI JAPAN ブランド初のオードパルファムコレクションを発表。</span><span>和食ブランド「一刀（ITTO）」を立ち上げ。</span></div></li></ul></div></article><article class=\"hs-row hs-m\" data-k=\"5\" data-s=\"1\"><h3 class=\"hs-yr\">2025</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span><a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000009.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"京都清水店の開店（PR TIMES）\">京都</a>・<a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000014.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"表参道駅前店の開店（PR TIMES）\">東京</a>などへ店舗展開を拡大。</span></li><li><span>パリのメゾン・エ・オブジェに出展。</span></li><li><span>MUSASHI JAPAN が世界7カ国で認知度No.1を獲得。</span></li><li><span>子会社 TAIMATSU STUDIO を設立。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><b>11月</b><div><span>MUSASHI JAPAN 世界7カ国認知No.1を獲得</span><span>SAMURAI TAX 自社内サービス開始</span><span>子会社 Taimatsu Studioを設立。</span></div></li><li><b>9月</b><div><span>メゾン・エ・オブジェ に出展。</span></div></li><li><b></b><div><span>京都河原町、河原町駅前、京都四条、京都三条、清水、渋谷、表参道、広島本通 に店舗をオープン。</span></div></li></ul></div></article><article class=\"hs-row\" data-k=\"4\" data-s=\"2\"><h3 class=\"hs-yr\">2024</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>浅草・南合羽橋・対馬へ出店。</span></li><li><span><a class=\"hs-source\" href=\"https://www.tai-matsu.jp/blog-posts/dxaward2024\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"クールジャパンDXアワード2024（TAIMATSU）\">クールジャパンDXアワード2024</a>を受賞。</span></li><li><span>YOKAI JAPAN と FUJI JAPAN（現 MUSASHI EXPERIENCE）を新設。</span></li><li><span>ベンチャー企業100選・おもてなしセレクションを受賞。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>浅草・南合羽橋・対馬・京都三条に新店舗をオープン。</span></li><li><span>YOKAI JAPAN、FUJI JAPAN（現 MUSASHI EXPERIENCE）の2ブランドを京都・東京を拠点に新設。</span></li><li><span>住宅事業子会社 Taimatsu Homes を設立。</span></li><li><span>ベンチャー企業100選・おもてなしセレクション を受賞。</span></li><li><span>クールジャパンDXアワード2024を受賞。</span></li></ul></div></article><article class=\"hs-row\" data-k=\"3\" data-s=\"3\"><h3 class=\"hs-yr\">2023</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>東京・合羽橋に初の旗艦店を開設。</span></li><li><span>株式会社TAIMATSUを設立。</span></li><li><span>東京ほか複数地域で店舗を新規オープンし、小売事業を拡大。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>東京・合羽橋に MUSASHI JAPAN 合羽橋店（初の旗艦店） をオープン。</span></li><li><span>11月に 株式会社TAIMATSU を設立。</span></li><li><span>東京ほか複数地域に店舗を新規オープンし小売事業を拡大。</span></li></ul></div></article><article class=\"hs-row\" data-k=\"2\" data-s=\"4\"><h3 class=\"hs-yr\">2022</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>対馬市のSDGs公式パートナーとなり、<a class=\"hs-source\" href=\"https://www.musashihamono.com/blogs/craftsmanship-artistry/tsushima-island-where-nature-s-splendor-battles-a-tide-of-plastic\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"en\" title=\"対馬とオーシャンナイフ（英語・2025年の記事）\">オーシャンナイフ</a>の開発を開始。</span></li><li><span>BtoC輸出で国内トップクラスを達成（自社調べ）。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>対馬市の SDGs公式パートナー に就任し、オーシャンナイフ の開発を開始。</span></li><li><span>海外輸出体制を強化。</span></li><li><span>BtoC輸出で 国内トップクラスを達成（自社調べ）。</span></li></ul></div></article><article class=\"hs-row\" data-k=\"1\" data-s=\"5\"><h3 class=\"hs-yr\">2021</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span><a class=\"hs-source\" href=\"https://www.musashihamono.com/blogs/knife-knowledge/chokin-knives-musashi-s-hand-engraved-japanese-blades\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"en\" title=\"彫金シリーズの紹介（英語・2025年の記事）\">彫金ナイフシリーズ</a>を発売し、欧州へ販路を拡大。</span></li><li><span>取扱商品は160〜220点に増え、米国・オーストラリアを含む世界120カ国へ販売。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>彫金ナイフシリーズ（Chokin Knife）を発売。</span></li><li><span>欧州（オランダ、ベルギー、ドイツ、オーストリア）へ販売拡大。</span></li><li><span>取扱商品が 160〜220点に増加、米国・オーストラリアを含む 世界120カ国へ販売。</span></li></ul></div></article><article class=\"hs-row\" data-k=\"0\" data-s=\"6\"><h3 class=\"hs-yr\">2020</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>和包丁ブランド <a class=\"hs-source\" href=\"https://www.tai-matsu.jp/blog-posts/allen-wang\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"創業の経緯（Allen Wang インタビュー）\">MUSASHI JAPAN</a> を立ち上げ、海外輸出を開始。</span></li><li><span>日本語・英語のオンラインストアを開設。</span></li><li><span>カナダに続き英国・イタリア・フランスへ販路を拡大。</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>和包丁ブランド MUSASHI JAPAN を立ち上げ、海外輸出を開始。</span></li><li><span>日本語・英語版の公式オンラインストアを開設。</span></li><li><span>カナダに続き、英国・イタリア・フランスへ販路を拡大。商品ラインナップは 80点から130点へ 増加。</span></li></ul></div></article></div><div class=\"hs-view\" role=\"group\" aria-label=\"View\"><button type=\"button\" data-view=\"rock\" aria-pressed=\"true\">3D</button><i aria-hidden=\"true\">/</i><button type=\"button\" data-view=\"list\" aria-pressed=\"false\">List</button></div></div></div>\n</section>\n</div>\n", "about.en": "\n<div class=\"v2 v2-about v2-en\" data-v2=\"about\" data-skin=\"dark\" lang=\"en\">\n<section class=\"v2-a\" aria-label=\"Mission, Vision, Policy, Philosophy\">\n<div class=\"v2-a-text\"><article class=\"v2-st\" data-en=\"Mission\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">01</span></b><i></i><span class=\"v2-jp hero-caption\">The Mission We Must Fulfill</span></span><span class=\"v2-re hero-caption\">Mission</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Mission</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"Turning tradition into an industry of the future.\"><span style=\"--i:0\"><span>Turning tradition into an industry of the future.</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">Skills and aesthetics refined over a long history are at risk of being lost as the times change. But tradition does not survive by being protected alone. It stays alive only when people want it, when it creates economic value, and when it is handed on to the next generation.</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">We combine the skill of craftspeople with a contemporary sensibility and innovative business models to create new markets and new possibilities for traditional culture.</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">Craftspeople are valued fairly, younger generations aspire to the work, and traditional industries keep growing on the world stage.</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">We change in order to protect.</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">To keep culture from remaining a relic of the past, and to evolve it into an industry that opens up the future: that is the mission of TAIMATSU.</p></div></div></article><article class=\"v2-st\" data-en=\"Vision\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">02</span></b><i></i><span class=\"v2-jp hero-caption\">The Future We Want to Realize</span></span><span class=\"v2-re hero-caption\">Vision</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Vision</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"Tradition becomes part of everyday life around the world.\"><span style=\"--i:0\"><span>Tradition becomes part of everyday life around the world.</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">A future in which craftsmanship and aesthetics cross borders and live in the daily lives of people everywhere.</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">Traditional crafts are not only for a special few. They become a familiar presence that enriches daily life, and they keep being chosen around the world.</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">We connect making, brand, sales and experience into one, and build a traditional craft economy on a global scale.</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">There, the skills of craftspeople produce fair value, new jobs are created in regional industries, and the next generation inherits tradition with pride.</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">A challenge that began in Japan will, in time, extend to cultures and techniques across the world.</p><p class=\"rich-text-blog japanese\" style=\"--i:5\">Not a world in which tradition declines, but one in which it evolves with the times and keeps creating new value a hundred years from now.</p></div></div></article><article class=\"v2-st\" data-en=\"Policy\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">03</span></b><i></i><span class=\"v2-jp hero-caption\">Our Ideal Organization</span></span><span class=\"v2-re hero-caption\">Policy</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Policy</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"A group of challengers who turn difference into strength and take responsibility on themselves.\"><span style=\"--i:0\"><span>A group of challengers who turn difference into strength and take responsibility on themselves.</span></span></h2></div><div class=\"v2-tx v2-jp\"><p class=\"rich-text-blog japanese\" style=\"--i:0\">We want to be an organization that creates new possibilities by bringing diverse values together, across differences of nationality, age, experience and position.</p><p class=\"rich-text-blog japanese\" style=\"--i:1\">There, everyone faces issues as their own, thinks and acts for themselves, and can exchange honest, substantive opinions regardless of position.</p><p class=\"rich-text-blog japanese\" style=\"--i:2\">When a problem arises, we do not stop thinking by blaming other people or circumstances. We do not push responsibility onto someone else, whether a manager, a subordinate, another department, a store or head office. We keep asking, “What can I do?” and “How can this be solved?”</p><p class=\"rich-text-blog japanese\" style=\"--i:3\">The person who finds an issue takes the first step toward solving it. We are not confined to our own area, and we take responsibility for the results of the whole organization. We respect each other’s positions and give the cooperation that is needed without holding back.</p><p class=\"rich-text-blog japanese\" style=\"--i:4\">We do not treat the lack of precedent as a reason to give up. We do not wait for a perfect answer. We try first, learn from failure, and evolve again and again. We do not let a failure end as one person’s fault. We turn it into learning for the whole organization and into the next result.</p><p class=\"rich-text-blog japanese\" style=\"--i:5\">Beyond individual results, we support our colleagues’ challenges, cooperate across departments and positions, and achieve large goals together.</p><p class=\"rich-text-blog japanese\" style=\"--i:6\">Each of us takes pride in and responsibility for our own work, and keeps thinking about how it can be done instead of looking for reasons why it cannot.</p><p class=\"rich-text-blog japanese\" style=\"--i:7\">We do not wait for someone else to change things. We make the company better with our own hands.</p><p class=\"rich-text-blog japanese\" style=\"--i:8\">We build an organization that does not depend on any particular person, where challenge and evolution keep arising from the will and action of each individual.</p></div></div></article><article class=\"v2-st\" data-en=\"Philosophy\"><header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">04</span></b><i></i><span class=\"v2-jp hero-caption\">The Spirit We Hold To</span></span><span class=\"v2-re hero-caption\">Philosophy</span></header><div class=\"v2-stpn\" aria-hidden=\"true\"><canvas data-v2-st-dots></canvas></div><div class=\"v2-st-body\"><div class=\"v2-hd\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-hd-w\" aria-hidden=\"true\"><span>Philosophy</span></div><h2 class=\"v2-hd-j service-title vision-and-mission\" aria-label=\"Turning the value of tradition into a reason to be chosen.\"><span style=\"--i:0\"><span>Turning the value of tradition into a reason to be chosen.</span></span></h2></div><div class=\"v2-tx v2-jp v2-tx-rows\"><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:0\"><b>Be the new spark yourself.</b><span>The future is not something someone else opens up for us. If something seems good, first try it small and confirm it with numbers; if it works, expand it all at once. Share failures openly, and make them fuel for a colleague’s next challenge.</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:1\"><b>Respect for tradition, questions for convention.</b><span>Understand the craftspeople’s process and intent deeply enough to tell it in your own words. Then do not let “it has always been this way” or “this is how it is done in Japan” be a reason not to change. It is because we have respect that we can have the courage to change.</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:2\"><b>Find possibility in difference.</b><span>That colleagues of different nationalities and cultures have come together is TAIMATSU’s strength. Do not take your own common sense for the world’s, and listen to the end, most of all when the opinion differs from yours. Share what matters in a form that reaches colleagues from every country.</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:3\"><b>Value becomes value only when it is conveyed.</b><span>However excellent a skill is, it does not lead to the future unless it is conveyed. We translate the craftspeople’s intent into the words and lives of customers around the world. Without relying on low price, history or rarity, we refine the reason to be chosen until we can tell it in our own words.</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:4\"><b>Work worthy of our pride.</b><span>Beyond our work are the craftspeople who keep refining their skill and the customers who choose it. Products, photographs, documents and numbers go out only at a quality we can stand behind in front of the craftspeople. Moving fast and putting out careless work are different things.</span></p><p class=\"rich-text-blog japanese v2-pr\" style=\"--i:5\"><b>The fire we light today, carried a hundred years on.</b><span>We choose the path that enriches not only the sales in front of us but makers, users and the next generation. We do not stop at sold, shipped or submitted; we take responsibility until the person who receives it can keep using it. That accumulation carries tradition into the next era.</span></p></div></div></article></div>\n<aside class=\"v2-a-rail\" aria-hidden=\"true\"><div class=\"v2-pn\"><canvas data-v2-dots></canvas></div></aside>\n</section>\n<section class=\"v2-values\" id=\"values\" aria-label=\"Values\">\n<header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">05</span></b><i></i><span class=\"v2-jp hero-caption\">The Value We Provide to Society</span></span><span class=\"v2-re hero-caption\">Value</span></header>\n<div class=\"v2-vc-run\"><div class=\"v2-vc-pin\"><div class=\"v2-vc-view\"><div class=\"v2-vc-track\"><div class=\"v2-vc-head\"><h2 class=\"v2-vhead-en heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Brand</span></span><span class=\"v2-roll\" data-v2-roll><span>Values</span></span></h2><p class=\"paragraph japanese\">The eight principles<br>of action we hold to</p></div><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">ONE</span></div><h3 class=\"v2-jp\">Act on your own without waiting for instructions</h3><p class=\"v2-vt paragraph japanese vw\"><span>Do not decide that the issue in front of you is someone else’s job; think and act yourself.</span><span>Do not let small observations or chances to improve pass; start with what you can do.</span><span>Each person takes ownership and moves the organization forward through their own actions.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>ONE</b><span class=\"v2-jp\">Act on your own without waiting for instructions</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">TWO</span></div><h3 class=\"v2-jp\">Go one step beyond the customer’s expectations</h3><p class=\"v2-vt paragraph japanese vw\"><span>Selling a product or completing assigned tasks is not the goal in itself.</span><span>Understand each customer’s wishes and expectations, and pursue the satisfaction and delight that lie beyond them.</span><span>Every single action builds trust in TAIMATSU and the value of the brand.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>TWO</b><span class=\"v2-jp\">Go one step beyond the customer’s expectations</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">THREE</span></div><h3 class=\"v2-jp\">Deliver even the craftspeople’s intent as value</h3><p class=\"v2-vt paragraph japanese vw\"><span>Value the skill, culture and makers’ intent behind our products and services.</span><span>Understand that value yourself, and turn it into words and experiences that reach the customer.</span><span>We do not merely deliver products; we deliver the delight and pride of Japanese craftsmanship.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>THREE</b><span class=\"v2-jp\">Deliver even the craftspeople’s intent as value</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">FOUR</span></div><h3 class=\"v2-jp\">Look for the next move, not for reasons it cannot be done</h3><p class=\"v2-vt paragraph japanese vw\"><span>Even when difficulties or unexpected problems arise, do not end with the conclusion that it cannot be done.</span><span>Honor promises to customers and colleagues, and think of the best approach for the situation.</span><span>Do not use constraints as an excuse; choose the actions that achieve the purpose.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>FOUR</b><span class=\"v2-jp\">Look for the next move, not for reasons it cannot be done</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">FIVE</span></div><h3 class=\"v2-jp\">Sharpen judgment with voices from the field and with numbers</h3><p class=\"v2-vt paragraph japanese vw\"><span>Do not rely on experience or intuition alone; face the customer’s voice and the facts.</span><span>Look beyond sales and results figures to the reasons and issues behind them.</span><span>Turn what is noticed in the field into improvement, and raise the quality of each piece of work.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>FIVE</b><span class=\"v2-jp\">Sharpen judgment with voices from the field and with numbers</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">SIX</span></div><h3 class=\"v2-jp\">Speak frankly to each other across positions</h3><p class=\"v2-vt paragraph japanese vw\"><span>Respect differences of nationality, age, position and experience, and turn diverse viewpoints into strength.</span><span>Without losing respect for the other person, say what needs to be said without holding back.</span><span>Pursue not who is right, but what is best for the customer and the company.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>SIX</b><span class=\"v2-jp\">Speak frankly to each other across positions</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">SEVEN</span></div><h3 class=\"v2-jp\">Act with your colleagues’ work in mind</h3><p class=\"v2-vt paragraph japanese vw\"><span>Value the results of the whole team, not only your own.</span><span>Across stores and head office, departments and positions, understand and support each other’s work.</span><span>Stay aware that your actions lead on to the next person, and create value as a whole organization.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>SEVEN</b><span class=\"v2-jp\">Act with your colleagues’ work in mind</span></div></article><article class=\"v2-vc-card\"><em class=\"v2-mk\" aria-hidden=\"true\"></em><div class=\"v2-vnum\" aria-hidden=\"true\"><span class=\"v2-d\">EIGHT</span></div><h3 class=\"v2-jp\">Turn challenge and failure into the next result</h3><p class=\"v2-vt paragraph japanese vw\"><span>Do not stop acting because there is no precedent or because failure is possible.</span><span>Act first, look back at the result, and evolve toward a better way.</span><span>Share both successes and failures with colleagues, and turn each person’s learning into the next result.</span></p><div class=\"v2-vslim\" aria-hidden=\"true\"><b>EIGHT</b><span class=\"v2-jp\">Turn challenge and failure into the next result</span></div></article></div></div></div></div>\n</section>\n<section class=\"v2-hist\" id=\"history\" aria-label=\"History\" style=\"--n:7\">\n<header class=\"v2-rowhead\"><span class=\"v2-rl\"><b class=\"hero-caption\"><span class=\"v2-n\">06</span></b><i></i><span class=\"v2-jp hero-caption\">Company History</span></span><span class=\"v2-re hero-caption\">History</span></header>\n<div class=\"hs-run\"><div class=\"hs-stage\"><canvas aria-hidden=\"true\"></canvas><div class=\"hs-rows\"><h2 class=\"hs-title heading-small\"><span class=\"v2-roll\" data-v2-roll><span>History of</span></span><span class=\"v2-roll\" data-v2-roll><span>TAIMATSU</span></span></h2><article class=\"hs-row hs-m\" data-k=\"6\" data-s=\"0\"><h3 class=\"hs-yr\">2026</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>MUSASHI JAPAN <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000094.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"Opening stores abroad (PR TIMES, in Japanese)\">expanded abroad to Paris and Waikiki</a>.</span></li><li><span>Launched the knife brand <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000072.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"The FE brand announcement (PR TIMES, in Japanese)\">FE</a> and the Japanese dining brand ITTO.</span></li><li><span>Reached <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000081.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"Total funding (PR TIMES, in Japanese)\">¥4 billion in total funding</a> from multiple financial institutions and was named one of <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000100.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"Named by Forbes JAPAN (PR TIMES, in Japanese)\">Forbes JAPAN’s 100 startups to watch</a>.</span></li><li><span>Opened the Kitasuna factory, where four veteran craftspeople from Sakai joined the team.</span></li><li><span>Launched the tax-free sales support service SAMURAI TAX.</span></li><li><span>Completed the move of the head office to Harumi.</span></li><li><span>Opened the Kyoto branch office.</span></li><li><span>Established TAIMATSU LAB to pass on sharpening skills and train craftspeople.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><b>Dec</b><div><span>Named one of Forbes JAPAN’s 100 Japanese startups to watch in 2027.</span></div></li><li><b>Nov</b><div><span>Opened the FE Harajuku store.</span></div></li><li><b>Oct</b><div><span>Reached ¥4 billion in total funding from multiple financial institutions.</span><span>Opened the MUSASHI JAPAN Hawaii store.</span><span>Opened the YOKAI Perfume Kyoto Sanjo store.</span><span>Opened the FE Kyoto Gion store.</span><span>Opened the FE Harajuku Takeshita Street store.</span><span>Opened the ITTO Osaka Namba restaurant.</span><span>Ran a limited-time pop-up store at TOWER GALLERY in Tokyo Tower.</span></div></li><li><b>Sep</b><div><span>Launched the MUSASHI JAPAN EU website.</span></div></li><li><b>Aug</b><div><span>Opened the YOKAI Perfume Kyoto Ichinenzaka store.</span><span>Opened the FE Osaka Namba Ebisubashi store.</span><span>Opened the ITTO Hiroshima Hondori restaurant.</span><span>Opened the MUSASHI EXPERIENCE Nara location and launched a knife-making experience where guests choose a blade and a handle to make a knife of their own.</span></div></li><li><b>Jul</b><div><span>Established TAIMATSU LAB in Tokyo to pass on Japanese knife sharpening skills and train craftspeople.</span><span>Ran a summer campaign.</span></div></li><li><b>Jun</b><div><span>Ran the Football campaign.</span></div></li><li><b>May</b><div><span>Opened the MUSASHI JAPAN France Red store.</span><span>Opened the YOKAI Perfume Asakusa Tanuki-dori store.</span><span>Opened the ITTO Kanazawa restaurant.</span></div></li><li><b>Apr</b><div><span>Opened the MUSASHI JAPAN Kanazawa store.</span><span>Opened the MUSASHI JAPAN Osaka Namba Ebisubashi store.</span><span>Opened the MUSASHI JAPAN Shibuya main store.</span><span>Opened the MUSASHI JAPAN France Blue store.</span><span>Launched SAMURAI TAX, a service that supports tax-free sales procedures.</span></div></li><li><b>Mar</b><div><span>Opened the Kyoto branch office.</span><span>Ran the large-scale “Road to SHOGUN” campaign.</span><span>Opened the MUSASHI JAPAN France White store.</span><span>Opened the MUSASHI JAPAN Shibuya Center-gai store.</span></div></li><li><b>Feb</b><div><span>Opened the Kitasuna factory, where four veteran craftspeople from Sakai joined the team.</span><span>Exhibited at the Ambiente trade fair in Germany.</span></div></li><li><b>Jan</b><div><span>Completed the move of the head office to the Harumi office.</span></div></li><li><b></b><div><span>Launched the new knife brand FE and unveiled ZAKU, its first release.</span><span>Unveiled YOKAI JAPAN’s first eau de parfum collection.</span><span>Launched ITTO, a Japanese dining brand.</span></div></li></ul></div></article><article class=\"hs-row hs-m\" data-k=\"5\" data-s=\"1\"><h3 class=\"hs-yr\">2025</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Opened more stores in <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000009.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"The Kyoto Kiyomizu store opening (PR TIMES, in Japanese)\">Kyoto</a>, <a class=\"hs-source\" href=\"https://prtimes.jp/main/html/rd/p/000000014.000155812.html\" target=\"_blank\" rel=\"noopener noreferrer\" hreflang=\"ja\" title=\"The Omotesando store opening (PR TIMES, in Japanese)\">Tokyo</a> and other cities.</span></li><li><span>Exhibited at Maison&Objet in Paris.</span></li><li><span>MUSASHI JAPAN ranked No. 1 in brand awareness in seven countries.</span></li><li><span>Established the subsidiary TAIMATSU STUDIO.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><b>Nov</b><div><span>MUSASHI JAPAN ranked No. 1 in brand awareness in seven countries.</span><span>Began using SAMURAI TAX in-house.</span><span>Established the subsidiary TAIMATSU STUDIO.</span></div></li><li><b>Sep</b><div><span>Exhibited at Maison&amp;Objet.</span></div></li><li><b></b><div><span>Opened stores in Kyoto Kawaramachi, Kawaramachi Ekimae, Kyoto Shijo, Kyoto Sanjo, Kiyomizu, Shibuya, Omotesando and Hiroshima Hondori.</span></div></li></ul></div></article><article class=\"hs-row\" data-k=\"4\" data-s=\"2\"><h3 class=\"hs-yr\">2024</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Opened stores in Asakusa, Minami Kappabashi and Tsushima.</span></li><li><span>Won the <a class=\"hs-source\" href=\"https://www.tai-matsu.jp/en/blog-posts/dxaward2024\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Cool Japan DX Award 2024 (TAIMATSU)\">Cool Japan DX Award 2024</a>.</span></li><li><span>Launched YOKAI JAPAN and FUJI JAPAN (now MUSASHI EXPERIENCE).</span></li><li><span>Received the 100 Selected Venture Companies and OMOTENASHI SELECTION awards.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>Opened new stores in Asakusa, Minami Kappabashi, Tsushima and Kyoto Sanjo.</span></li><li><span>Launched two brands based in Kyoto and Tokyo: YOKAI JAPAN and FUJI JAPAN (now MUSASHI EXPERIENCE).</span></li><li><span>Established the housing subsidiary TAIMATSU HOMES.</span></li><li><span>Received the 100 Selected Venture Companies and OMOTENASHI SELECTION awards.</span></li><li><span>Won the Cool Japan DX Award 2024.</span></li></ul></div></article><article class=\"hs-row\" data-k=\"3\" data-s=\"3\"><h3 class=\"hs-yr\">2023</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Opened its first flagship store in Kappabashi, Tokyo.</span></li><li><span>Established TAIMATSU Co., Ltd.</span></li><li><span>Expanded the retail business with new stores in Tokyo and other regions.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>Opened the MUSASHI JAPAN Kappabashi store in Tokyo, its first flagship store.</span></li><li><span>Established TAIMATSU Co., Ltd. in November.</span></li><li><span>Expanded the retail business with new stores in Tokyo and other regions.</span></li></ul></div></article><article class=\"hs-row\" data-k=\"2\" data-s=\"4\"><h3 class=\"hs-yr\">2022</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Became an official SDGs partner of Tsushima City and began developing the <a class=\"hs-source\" href=\"https://www.musashihamono.com/blogs/craftsmanship-artistry/tsushima-island-where-nature-s-splendor-battles-a-tide-of-plastic\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Tsushima and the Ocean Knife (MUSASHI JAPAN, 2025 article)\">Ocean Knife</a>.</span></li><li><span>Reached the top tier of B2C exporters in Japan (company research).</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>Became an official SDGs partner of Tsushima City and began developing the Ocean Knife.</span></li><li><span>Strengthened overseas export operations.</span></li><li><span>Reached the top tier of B2C exporters in Japan (company research).</span></li></ul></div></article><article class=\"hs-row\" data-k=\"1\" data-s=\"5\"><h3 class=\"hs-yr\">2021</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Released the <a class=\"hs-source\" href=\"https://www.musashihamono.com/blogs/knife-knowledge/chokin-knives-musashi-s-hand-engraved-japanese-blades\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"The Chokin series (MUSASHI JAPAN, 2025 article)\">Chokin Knife series</a> and expanded sales in Europe.</span></li><li><span>Grew the product range from 160 to 220 items and sold to 120 countries, including the United States and Australia.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>Released the Chokin Knife series of engraved knives.</span></li><li><span>Expanded sales in Europe to the Netherlands, Belgium, Germany and Austria.</span></li><li><span>Grew the product range from 160 to 220 items and sold to 120 countries, including the United States and Australia.</span></li></ul></div></article><article class=\"hs-row\" data-k=\"0\" data-s=\"6\"><h3 class=\"hs-yr\">2020</h3><div class=\"hs-lists hs-short\"><ul class=\"hs-ev hs-summary v2-jp\"><li><span>Launched the Japanese kitchen knife brand <a class=\"hs-source\" href=\"https://www.tai-matsu.jp/en/blog-posts/allen-wang\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"How it started (Meet Allen Wang)\">MUSASHI JAPAN</a> and began exporting overseas.</span></li><li><span>Opened online stores in Japanese and English.</span></li><li><span>After Canada, expanded sales to the UK, Italy and France.</span></li></ul></div><div class=\"hs-lists hs-full\"><ul class=\"hs-ev v2-jp\"><li><span>Launched the Japanese kitchen knife brand MUSASHI JAPAN and began exporting overseas.</span></li><li><span>Opened official online stores in Japanese and English.</span></li><li><span>After Canada, expanded sales to the UK, Italy and France, and grew the product lineup from 80 to 130 items.</span></li></ul></div></article></div><div class=\"hs-view\" role=\"group\" aria-label=\"View\"><button type=\"button\" data-view=\"rock\" aria-pressed=\"true\">3D</button><i aria-hidden=\"true\">/</i><button type=\"button\" data-view=\"list\" aria-pressed=\"false\">List</button></div></div></div>\n</section>\n</div>\n", "business": "\n<div class=\"v2 v2-biz\" data-v2=\"business\" data-skin=\"white\">\n<div class=\"v2-introwrap\">\n<div class=\"v2-intro\"><p class=\"paragraph-large no-text-indent japanese\">TAIMATSU株式会社は、伝統工芸が持つ可能性を見つめ直し現代のライフスタイルに合った形で新たな価値を生み出しています。工芸の魅力を多角的に提案し、その文化を支える仕組みをつくることで、この理念を未来へつなぐブランドを育てています。</p></div></div>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">和包丁事業</h2><div class=\"section-title-number\">01</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Knife</span></span></h2><p class=\"paragraph japanese v2-secline\">和包丁をつくり、届け、長く使い続けていただくための事業。</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><div data-card-reveal-delay=\"0\" data-card-reveal=\"\" class=\"vertical-cards v2-two w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI JAPAN</div><p class=\"project--initiative-texts\">MUSASHI JAPAN は、単なる包丁ブランドではなく、日本の伝統的な職人技を現代の暮らしへとつなぐ架け橋となるブランドです。  これまでに 166カ国以上へ製品を届け、その体験は人々の思い出として、より深い価値をお客様にもたらしています。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">1</div><div class=\"project_number-2-ap\">1</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div><div class=\"v2-bar\"><a class=\"v2-bl\" href=\"https://www.musashihamono.com\" target=\"_blank\" rel=\"noopener\"><span>Online Store</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a><a class=\"v2-bl\" href=\"https://www.musashihamono.jp\" target=\"_blank\" rel=\"noopener\"><span>Brand Site</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a></div></div></div><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://feproject.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">FE</div><p class=\"project--initiative-texts\">日本の刃物づくりの伝統と現代のテクノロジーを融合させたカスタム包丁ブランド。刃と柄を自由に組み合わせ、自分だけの一本をつくる体験を通じて、包丁の選び方とつくり方を再定義し、刃物の新たな可能性を切り拓きます。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">2</div><div class=\"project_number-2-ap\">2</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"#\" class=\"vertical-cards tmb-nolink w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"lab\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5bd62acfc3defe3e0_taimatsu_labo.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"lab\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5bd62acfc3defe3e0_taimatsu_labo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU LAB</div><p class=\"project--initiative-texts\">TAIMATSU LAB は、職人が培ってきた包丁づくりの技と知恵を次の世代へとつなぐ、東京の製造・研究開発拠点です。国内外のお客様の声を製品づくりに生かし、購入後もメンテナンスや修復を通じて、愛用の一本を長く使い続けられるよう支えています。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80e19babf6b283037f_biz26-card-lab-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/803853aba52844a18989bd3e0e070438.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80e19babf6b283037f_biz26-card-lab-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/803853aba52844a18989bd3e0e070438.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">3</div><div class=\"project_number-2-ap\">3</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">文化・体験事業</h2><div class=\"section-title-number\">02</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Experience</span></span></h2><p class=\"paragraph japanese v2-secline\">日本の文化を、体験・香り・食を通じて届ける事業。</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><a data-card-reveal-delay=\"0\" data-card-reveal=\"\" href=\"https://musashiexp.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"exp\" loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5cbf816b838c648fe_biz26-logo-musashi-experience.webp\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"exp\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5cbf816b838c648fe_biz26-logo-musashi-experience.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI EXPERIENCE</div><p class=\"project--initiative-texts\">MUSASHI EXPERIENCE は、旅の思い出で終わらない文化体験ブランドです。“本物”にこだわり、ここでしか味わえない伝統文化体験を通じて、帰国後の暮らしにも息づく日本の技と精神をお届けしています。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad670ff5bf8a4b18529_biz26-poster-b2f8.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/b2f861c8988c4811954593da9a066c7b.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad670ff5bf8a4b18529_biz26-poster-b2f8.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/b2f861c8988c4811954593da9a066c7b.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">4</div><div class=\"project_number-2-ap\">4</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://yokaijapan.jp\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">YOKAI JAPAN</div><p class=\"project--initiative-texts\">日本古来の香道や妖怪文化、そして自然やモノに霊的な存在が宿るという日本独自の世界観に着想を得たフレグランスブランド。日本の風景や文化、日々の暮らしに息づく目には見えない気配や記憶を、独自の香りへと昇華します。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">5</div><div class=\"project_number-2-ap\">5</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://ittojapan.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"itto\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f7f_biz26-logo-itto.webp\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"itto\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f7f_biz26-logo-itto.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">ITTO</div><p class=\"project--initiative-texts\">一刀（ITTO）は、日本各地の風土に根ざした食材や伝統文化や技術が込められた器・内装にこだわった和食ブランドです。世界に最高の和食文化体験をお届けしています。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80b2edb57327f320e0_biz26-card-itto-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a29b3827884c44dab4afc38f44f864f3.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80b2edb57327f320e0_biz26-card-itto-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a29b3827884c44dab4afc38f44f864f3.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">6</div><div class=\"project_number-2-ap\">6</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">グループ事業</h2><div class=\"section-title-number\">03</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Group</span></span></h2><p class=\"paragraph japanese v2-secline\">ブランドの成長を、免税サービス・店舗開発・映像で支える事業。</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><a data-card-reveal-delay=\"0\" data-card-reveal=\"\" href=\"https://samurai-tax.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards v2-photo w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"st\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5b428c6158103d889_biz26-logo-samurai-tax.webp\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"st\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5b428c6158103d889_biz26-logo-samurai-tax.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Service</div><div class=\"project--initiative-title\">SAMURAI TAX</div><p class=\"project--initiative-texts\">SAMURAI TAX は、訪日外国人のお客様を迎える店舗での経験から生まれた、免税販売手続き支援サービスです。パスポートの読み取りや Shopify POS との連携で店舗の入力作業を減らし、旅行者には消費税の還付をスムーズに受けられる仕組みを提供しています。</p></div><img src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b19619a892a5af3a5fd1b5c_biz26-card-samurai-tax-0168.webp\" loading=\"lazy\" decoding=\"async\" alt=\"SAMURAI TAX\" class=\"tmb-photo\" style=\"object-position:40% 50%\"/><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">7</div><div class=\"project_number-2-ap\">7</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"#\" class=\"vertical-cards v2-photo tmb-nolink w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"homes\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5058b203a04ef87e6_taimatsu_home.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"homes\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5058b203a04ef87e6_taimatsu_home.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU HOMES</div><p class=\"project--initiative-texts\">TAIMATSU HOMES は、店舗開発と空間企画、不動産の運営・管理を手がけています。MUSASHI JAPAN をはじめとする各ブランドの国内外での出店を支え、候補地の調査から物件の選定、賃貸借契約、内装の企画までを担います。</p></div><img src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b1b672ab28e60a9a9660126_biz26-card-homes-plan.webp\" loading=\"lazy\" decoding=\"async\" alt=\"TAIMATSU HOMES\" class=\"tmb-photo\"/><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">8</div><div class=\"project_number-2-ap\">8</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://taimatsu-studio.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"studio\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e53b16656508b4e73c_taimatsu_studio.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"studio\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e53b16656508b4e73c_taimatsu_studio.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU STUDIO</div><p class=\"project--initiative-texts\">TAIMATSU STUDIO は、映画やテレビ番組、CMをはじめ、商品のプロモーション映像やブランドムービーの企画から撮影・編集までを手がけています。実写やアニメーション、CGを組み合わせ、お客様の商品やサービスの特長、ブランドの世界観を映像で伝えます。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18f1dfc2e52dc9e0fad31d_biz26-card-studio-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/3bd6097123234075ad3cffe799ac860c.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18f1dfc2e52dc9e0fad31d_biz26-card-studio-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/3bd6097123234075ad3cffe799ac860c.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">9</div><div class=\"project_number-2-ap\">9</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n</div>\n", "business.en": "\n<div class=\"v2 v2-biz v2-en\" data-v2=\"business\" data-skin=\"white\" lang=\"en\">\n<div class=\"v2-introwrap\">\n<div class=\"v2-intro\"><p class=\"paragraph-large no-text-indent japanese\">TAIMATSU Co., Ltd. takes a fresh look at the potential of traditional Japanese crafts and creates new value in forms that suit modern lifestyles. By presenting the appeal of crafts from many angles and building systems that support their culture, it grows brands that carry this vision into the future.</p></div></div>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">JAPANESE KNIFE BUSINESS</h2><div class=\"section-title-number\">01</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Knife</span></span></h2><p class=\"paragraph japanese v2-secline\">Making Japanese kitchen knives, delivering them and helping people use them for years.</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><div data-card-reveal-delay=\"0\" data-card-reveal=\"\" class=\"vertical-cards v2-two w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI JAPAN</div><p class=\"project--initiative-texts\">MUSASHI JAPAN is more than a knife brand: it is a bridge between traditional Japanese craftsmanship and modern life. It has delivered products to more than 166 countries, and that experience lives on in people’s memories, bringing customers deeper value.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">1</div><div class=\"project_number-2-ap\">1</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div><div class=\"v2-bar\"><a class=\"v2-bl\" href=\"https://www.musashihamono.com\" target=\"_blank\" rel=\"noopener\"><span>Online Store</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a><a class=\"v2-bl\" href=\"https://www.musashihamono.jp\" target=\"_blank\" rel=\"noopener\"><span>Brand Site</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a></div></div></div><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://feproject.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">FE</div><p class=\"project--initiative-texts\">FE is a custom knife brand that fuses Japan’s knife-making tradition with modern technology. Through an experience where you freely pair a blade and a handle to make a knife all your own, it redefines how knives are chosen and made, and opens up new possibilities for knives.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">2</div><div class=\"project_number-2-ap\">2</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"#\" class=\"vertical-cards tmb-nolink w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"lab\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5bd62acfc3defe3e0_taimatsu_labo.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"lab\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5bd62acfc3defe3e0_taimatsu_labo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU LAB</div><p class=\"project--initiative-texts\">TAIMATSU LAB is our manufacturing and R&amp;D base in Tokyo, passing the knife-making skills and know-how of craftspeople on to the next generation. It turns feedback from customers in Japan and abroad into better products, and after purchase it offers maintenance and repairs so that a favorite knife can be used for years.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80e19babf6b283037f_biz26-card-lab-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/803853aba52844a18989bd3e0e070438.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80e19babf6b283037f_biz26-card-lab-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/803853aba52844a18989bd3e0e070438.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">3</div><div class=\"project_number-2-ap\">3</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">CULTURE AND EXPERIENCE BUSINESS</h2><div class=\"section-title-number\">02</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Experience</span></span></h2><p class=\"paragraph japanese v2-secline\">Sharing Japanese culture through experiences, fragrance and food.</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><a data-card-reveal-delay=\"0\" data-card-reveal=\"\" href=\"https://musashiexp.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"exp\" loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5cbf816b838c648fe_biz26-logo-musashi-experience.webp\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"exp\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5cbf816b838c648fe_biz26-logo-musashi-experience.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI EXPERIENCE</div><p class=\"project--initiative-texts\">MUSASHI EXPERIENCE is a cultural experience brand that stays with you long after the trip. Committed to the “real thing,” it offers traditional cultural experiences found nowhere else, sharing Japanese craft and spirit that live on in daily life back home.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad670ff5bf8a4b18529_biz26-poster-b2f8.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/b2f861c8988c4811954593da9a066c7b.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad670ff5bf8a4b18529_biz26-poster-b2f8.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/b2f861c8988c4811954593da9a066c7b.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">4</div><div class=\"project_number-2-ap\">4</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://yokaijapan.jp\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">YOKAI JAPAN</div><p class=\"project--initiative-texts\">YOKAI JAPAN is a fragrance brand inspired by Japan’s age-old art of incense, its yokai folklore and the uniquely Japanese view that spirits dwell in nature and in everyday things. It turns the unseen presences and memories that live in Japan’s landscapes, culture and daily life into fragrances of its own.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">5</div><div class=\"project_number-2-ap\">5</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://ittojapan.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"itto\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f7f_biz26-logo-itto.webp\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"itto\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f7f_biz26-logo-itto.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">ITTO</div><p class=\"project--initiative-texts\">ITTO is a Japanese dining brand devoted to ingredients rooted in the land and climate of each region of Japan, and to tableware and interiors that carry traditional culture and craft. It brings the world the finest experience of Japanese food culture.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80b2edb57327f320e0_biz26-card-itto-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a29b3827884c44dab4afc38f44f864f3.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a80b2edb57327f320e0_biz26-card-itto-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a29b3827884c44dab4afc38f44f864f3.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">6</div><div class=\"project_number-2-ap\">6</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n<section class=\"v2-sec\"><div class=\"section-title v2-bizhead\"><h2 class=\"section-title-text japanese\">GROUP BUSINESS</h2><div class=\"section-title-number\">03</div></div><div class=\"v2-sechead\"><h2 class=\"heading-small\"><span class=\"v2-roll\" data-v2-roll><span>Group</span></span></h2><p class=\"paragraph japanese v2-secline\">Supporting our brands’ growth with tax-free services, store development and video.</p></div><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><a data-card-reveal-delay=\"0\" data-card-reveal=\"\" href=\"https://samurai-tax.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards v2-photo w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"st\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5b428c6158103d889_biz26-logo-samurai-tax.webp\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"st\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad5b428c6158103d889_biz26-logo-samurai-tax.webp\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Service</div><div class=\"project--initiative-title\">SAMURAI TAX</div><p class=\"project--initiative-texts\">SAMURAI TAX is a tax-free sales support service born from our experience running stores that welcome visitors from abroad. Passport scanning and integration with Shopify POS cut data entry for stores, and travelers get a smooth way to receive their consumption tax refund.</p></div><img src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b19619a892a5af3a5fd1b5c_biz26-card-samurai-tax-0168.webp\" loading=\"lazy\" decoding=\"async\" alt=\"SAMURAI TAX\" class=\"tmb-photo\" style=\"object-position:40% 50%\"/><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">7</div><div class=\"project_number-2-ap\">7</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"#\" class=\"vertical-cards v2-photo tmb-nolink w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"homes\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5058b203a04ef87e6_taimatsu_home.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"homes\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e5058b203a04ef87e6_taimatsu_home.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU HOMES</div><p class=\"project--initiative-texts\">TAIMATSU HOMES handles store development, space planning, and real estate operation and management. It supports store openings in Japan and abroad for MUSASHI JAPAN and our other brands, from researching locations and choosing properties to lease agreements and interior planning.</p></div><img src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b1b672ab28e60a9a9660126_biz26-card-homes-plan.webp\" loading=\"lazy\" decoding=\"async\" alt=\"TAIMATSU HOMES\" class=\"tmb-photo\"/><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">8</div><div class=\"project_number-2-ap\">8</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://taimatsu-studio.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"studio\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e53b16656508b4e73c_taimatsu_studio.svg\" alt=\"\" class=\"brand--logo-thumbnail blend-normal\"/></div><img data-tmb-logo=\"studio\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/692f97e53b16656508b4e73c_taimatsu_studio.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10 blend-normal\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Group</div><div class=\"project--initiative-title\">TAIMATSU STUDIO</div><p class=\"project--initiative-texts\">TAIMATSU STUDIO produces films, TV programs and commercials, as well as product promotion videos and brand films, from planning through shooting and editing. Combining live action, animation and CG, it conveys the strengths of clients’ products and services and the world of their brands on screen.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18f1dfc2e52dc9e0fad31d_biz26-card-studio-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/3bd6097123234075ad3cffe799ac860c.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18f1dfc2e52dc9e0fad31d_biz26-card-studio-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/3bd6097123234075ad3cffe799ac860c.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">9</div><div class=\"project_number-2-ap\">9</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></section>\n</div>\n", "home": "<div class=\"v2 v2-biz v2-home\" data-v2=\"home\" data-skin=\"white\"><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><div data-card-reveal-delay=\"0\" data-card-reveal=\"\" class=\"vertical-cards v2-two w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI JAPAN</div><p class=\"project--initiative-texts\">MUSASHI JAPAN は、単なる包丁ブランドではなく、日本の伝統的な職人技を現代の暮らしへとつなぐ架け橋となるブランドです。  これまでに 166カ国以上へ製品を届け、その体験は人々の思い出として、より深い価値をお客様にもたらしています。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">1</div><div class=\"project_number-2-ap\">1</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div><div class=\"v2-bar\"><a class=\"v2-bl\" href=\"https://www.musashihamono.com\" target=\"_blank\" rel=\"noopener\"><span>Online Store</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a><a class=\"v2-bl\" href=\"https://www.musashihamono.jp\" target=\"_blank\" rel=\"noopener\"><span>Brand Site</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a></div></div></div><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://feproject.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">FE</div><p class=\"project--initiative-texts\">日本の刃物づくりの伝統と現代のテクノロジーを融合させたカスタム包丁ブランド。刃と柄を自由に組み合わせ、自分だけの一本をつくる体験を通じて、包丁の選び方とつくり方を再定義し、刃物の新たな可能性を切り拓きます。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">2</div><div class=\"project_number-2-ap\">2</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://yokaijapan.jp\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">YOKAI JAPAN</div><p class=\"project--initiative-texts\">日本古来の香道や妖怪文化、そして自然やモノに霊的な存在が宿るという日本独自の世界観に着想を得たフレグランスブランド。日本の風景や文化、日々の暮らしに息づく目には見えない気配や記憶を、独自の香りへと昇華します。</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">3</div><div class=\"project_number-2-ap\">3</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></div>", "home.en": "<div class=\"v2 v2-biz v2-home\" data-v2=\"home\" data-skin=\"white\"><div class=\"container-fluid v2-cardwrap\"><i class=\"v2-cols\" aria-hidden=\"true\"><i></i><i></i><i></i></i><div class=\"hover-components\"><div data-card-reveal-delay=\"0\" data-card-reveal=\"\" class=\"vertical-cards v2-two w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519df_taimatsu_musashi_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">MUSASHI JAPAN</div><p class=\"project--initiative-texts\">MUSASHI JAPAN is more than a knife brand: it is a bridge between traditional Japanese craftsmanship and modern life. It has delivered products to more than 166 countries, and that experience lives on in people’s memories, bringing customers deeper value.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" class=\"project-video\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180ad6d00bce0e0f01da83_biz26-poster-musashi.webp\" data-v2-play class=\"project-video-m\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/cc1de12c6ea94abf872915eec287fcb6.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">1</div><div class=\"project_number-2-ap\">1</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div><div class=\"v2-bar\"><a class=\"v2-bl\" href=\"https://www.musashihamono.com\" target=\"_blank\" rel=\"noopener\"><span>Online Store</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a><a class=\"v2-bl\" href=\"https://www.musashihamono.jp\" target=\"_blank\" rel=\"noopener\"><span>Brand Site</span><span class=\"v2-ar\" aria-hidden=\"true\"><i class=\"v2-c1\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i><i class=\"v2-c2\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke=\"currentColor\" stroke-width=\"12\"/></svg></i></span></a></div></div></div><a data-card-reveal-delay=\"0.13\" data-card-reveal=\"\" href=\"https://feproject.com\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail\"/></div><img data-tmb-logo=\"fe\" loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a81a5cdbe3fbbf20f57_biz26-logo-fe.png\" alt=\"\" class=\"brand--logo-thumbnail-mob left-10\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">FE</div><p class=\"project--initiative-texts\">FE is a custom knife brand that fuses Japan’s knife-making tradition with modern technology. Through an experience where you freely pair a blade and a handle to make a knife all your own, it redefines how knives are chosen and made, and opens up new possibilities for knives.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\">\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b180a7fb428c6158103c3d3_biz26-card-fe-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/da140615b271401eb2a3d2a7b152590d.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">2</div><div class=\"project_number-2-ap\">2</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a><a data-card-reveal-delay=\"0.26\" data-card-reveal=\"\" href=\"https://yokaijapan.jp\" target=\"_blank\" rel=\"noopener\" class=\"vertical-cards w-inline-block\"><div class=\"hover_video_wrapper\"><div class=\"hover_video-cover\"><img loading=\"lazy\" alt=\"\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" class=\"brand--logo-thumbnail\"/></div><img loading=\"lazy\" src=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/68edcfe95180e579dd4519e2_taimatsu_fuji_logo.svg\" alt=\"\" class=\"brand--logo-thumbnail-mob\"/><div class=\"hover_video-info\"><div class=\"project--initiative-subtitle\">Brand</div><div class=\"project--initiative-title\">YOKAI JAPAN</div><p class=\"project--initiative-texts\">YOKAI JAPAN is a fragrance brand inspired by Japan’s age-old art of incense, its yokai folklore and the uniquely Japanese view that spirits dwell in nature and in everyday things. It turns the unseen presences and memories that live in Japan’s landscapes, culture and daily life into fragrances of its own.</p></div><div class=\"video-d w-embed\"><div class=\"hover_video_wrapper\">\n<video class=\"project-video\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" >\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"video-m w-embed\"><div class=\"hover_video_wrapper\">\n<video data-v2-play class=\"project-video-m\" poster=\"https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b18e30b0aff9e6fea598177_biz26-card-yokai-poster.webp\" loop preload=\"none\" muted width=\"100%\" playsinline webkit-playsinline>\n<source src=\"https://cdn.shopify.com/videos/c/o/v/a62042dcaae14c4e9c585d871780aacd.mp4\" type=\"video/mp4\">\n</video>       \n</div></div><div class=\"project_number-container\"><div class=\"text-wrap\"><div class=\"project_number-1\">0</div><div class=\"project_number-1-ap\">0</div></div><div class=\"text-wrap\"><div class=\"project_number-2\">3</div><div class=\"project_number-2-ap\">3</div></div></div><div class=\"hover_caret\"><div class=\"svg-wrap\"><div class=\"caret-right w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div><div class=\"caret-right-ap w-embed\"><svg width=\"1rem\" height=\"1rem\" viewBox=\"0 0 137 113\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268\" stroke-width=\"12\"/>\n</svg></div></div></div></div></a></div></div></div>", "company": "<div class=\"v2 v2-company\" data-v2=\"company\"></div>", "company.en": "<div class=\"v2 v2-company\" data-v2=\"company\"></div>"};
  var link = null, ready = false, failed = false, queue = [], roots = [];
  function english(path) { return /^\/en(\/|$)/.test(path || window.location.pathname); }
  function css(cb) {
    if (ready) { cb(); return; }
    if (failed) return;
    queue.push(cb);
    if (link) return;
    link = document.createElement('link'); link.rel = 'stylesheet'; link.href = base + sheet;
    link.onload = function () { ready = true; var q = queue.splice(0); for (var i = 0; i < q.length; i++) q[i](); };
    /* the styles could not load: the page goes back to its old blocks rather than show the section unstyled */
    link.onerror = function () { failed = true; queue.length = 0; roots.forEach(back); };
    document.head.appendChild(link);
  }
  function back(root) {
    var page = root.closest('[data-barba="container"]');
    if (root.parentNode) root.parentNode.removeChild(root);
    if (page) page.classList.remove('v2-live', 'v2-k-company');
  }
  /* the section goes into its page's slot; it stays hidden until its styles are in, and the old blocks go at once */
  function fill(scope, path) {
    var slot = (scope || document).querySelector('[data-v2-slot]');
    if (!slot || failed) return null;
    var kind = slot.getAttribute('data-v2-slot'), html = HTML[english(path) ? kind + '.en' : kind];
    if (!html) return null;
    slot.insertAdjacentHTML('beforebegin', html);
    var root = slot.previousElementSibling;
    slot.parentNode.removeChild(slot);
    if (kind === 'about' && !document.getElementById('Scroll-down')) root.id = 'Scroll-down';      /* the hero's scroll-down link */
    if (!document.getElementById('v2-early')) {
      var st = document.createElement('style'); st.id = 'v2-early';
      /* the old blocks go at once: those marked in Webflow, and on the Company page the five executives, the profile
         and the OUR DIVISIONS heading, which its new block stands in for (11 Dec) */
      st.textContent = '.v2-live [data-v2-old]{display:none!important}'
        + '.v2-k-company>section.section,.v2-k-company .orange-section>section.section.orange.no-padding.top-padding{display:none!important}';
      document.head.appendChild(st);
    }
    var page = root.closest('[data-barba="container"]');
    if (page) { page.classList.add('v2-live'); if (kind === 'company') page.classList.add('v2-k-company'); }
    roots.push(root);
    if (!ready) { root.style.visibility = 'hidden'; css(function () { root.style.visibility = ''; }); }
    return root;
  }
  /* an address ending in #history (or another id inside the section) opens at that part once the page has settled */
  function opening(root) {
    var id = decodeURIComponent(window.location.hash.slice(1)), el = id && document.getElementById(id);
    if (!el || !root.contains(el)) return;
    var n = 0, t = setInterval(function () {
      if (++n > 60) { clearInterval(t); return; }
      if (!window.lenis || !ready) return;
      clearInterval(t);
      setTimeout(function () { window.lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY, { immediate: true, force: true }); }, 900);
    }, 150);
  }
  /* v2.js starts through this: with the section, once the styles are in; without it, at once (it only looks after card videos) */
  window.__v2gate = function (start) { if (document.querySelector('[data-v2]')) css(start); else start(); };
  /* Webflow sets up its own interactions (the cards' hover: the grey cover lifting) as its script runs, before this one
     on some pages (Business, 9 Dec: the new cards had no hover on staging). If it already has, it is set up again here so
     the new cards get it too, as core.js does after every page change. */
  /* 11 Dec (BJ, hard refresh of Business): the sign used to be an old card that Webflow had already set up; the old cards
     were deleted that day, so on Business the sign was gone and the new cards stayed without their hover (their texts
     showed over the grey covers). Webflow marks the page itself (w-mod-ix on <html>) once its interactions are set up:
     that is the sign now, and the cards are checked again once the page has loaded, in case it comes later. */
  function armed() { return /(^|\s)w-mod-ix(\s|$)/.test(document.documentElement.className) || !!document.querySelector('.hover_video-cover[style*="opacity"]'); }
  function rebind(root) {
    var wf = window.Webflow, ix = wf && wf.require && wf.require('ix2');
    var mine = root.querySelector('.hover_video-cover');
    /* the hover exists from 768px up (Webflow's 'main' and 'medium'); on phones the cover is hidden and nothing is set up, and
       setting Webflow up again there would replay nothing and leave the page title invisible (found in the 11 Dec site pass) */
    if (!window.matchMedia || !window.matchMedia('(min-width: 768px)').matches) return;
    if (!ix || !ix.init || !armed() || !mine || !root.isConnected || /opacity/.test(mine.getAttribute('style') || '')) return;
    try { if (ix.destroy) ix.destroy(); ix.init(); } catch (e) {}
  }
  var first = fill(document);
  if (first) {
    rebind(first); opening(first);
    var again = function () { setTimeout(function () { rebind(first); }, 300); };
    if (document.readyState === 'complete') again(); else window.addEventListener('load', again);
  }
  if (window.barba && window.barba.hooks) window.barba.hooks.beforeEnter(function (data) {
    var next = data && data.next;
    fill(next && next.container, next && next.url && next.url.path);
  });
})();

/* ---- v2-ripples.js ---- */
/* The Mission to Policy illustrations: Stefan's look B, parallel lines (his corrected handoff of 8 Dec 2026, 17:58,
   TAIMATSU-About-Us-B-parallel-lines-CORRECTED-2026-12-08.zip, orange-ripples.js). BJ: take only the Mission, Vision,
   Philosophy and Policy animation from it, so his eight Values movements and History scripts are left out here.
   Same interface as v2-dots.js (V2Dots.Field: go, frame, destroy), which it replaces in the About Us page.
   Four ten-second choreographies played at 2.25x; Mission's wave phase is five seconds (Stefan: keep it). Canvas only. */
(function () {
'use strict';
const TAU = Math.PI * 2, PERIOD = 10, MOTION_SPEED = 2.25;
const MISSION_WAVE_PERIOD = 5;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - clamp(t), 4);
const smooth = (a, b, v) => { const t = clamp((v-a)/(b-a)); return t*t*(3-2*t); };
const bell = (d, w) => Math.exp(-d*d/(w*w));
const crest = p => Math.pow(.5 + .5 * Math.cos(p), 3.2);
const gate = (t, start, attack, end, release) => ease((t-start)/attack) * (1-ease((t-end)/release));
const wrap = t => ((t % PERIOD) + PERIOD) % PERIOD;
const NAMES = ['Mission','Vision','Philosophy','Policy'];
const STILLS = [1.3,1.1,0,2.2];
const INK = ['#71301a','#8f3c1b','#ac481b','#c65a1e','#e8741f','#f68a32','#ff9e48','#ffb765'];
/* The glow belongs to the lines, not to the shape under them (Stefan, 8 Dec). Each bright piece
   of a line is drawn again underneath as up to five strokes, each narrower and stronger than the
   last. `width` is a share of the gap between two lines, so the ground between lines stays dark.
   `from` is the line strength at which a stroke joins in: a stronger piece of line gets more of them. */
const GLOW=[
  {from:.46,width:.80,color:'#f26c16',alpha:.08},
  {from:.52,width:.64,color:'#f26c16',alpha:.11},
  {from:.58,width:.48,color:'#f26c16',alpha:.14},
  {from:.64,width:.34,color:'#f57c1d',alpha:.18},
  {from:.70,width:.22,color:'#f57c1d',alpha:.26}
];

/* Statement movements copied from the selected B preview. */
const statementCrest = s => Math.pow((s + 1) / 2, 2.6);
// 01 Mission, forward: fronts come from the far back left to the near front right and grow as they come
function fMission(t) {
  return (x, z) => {
    const p = 0.6 * x + 0.8 * z, side = Math.abs(0.8 * x - 0.6 * z);
    return statementCrest(Math.sin(TAU * (p / 0.7 - t / MISSION_WAVE_PERIOD))) * lerp(0.34, 1, smooth(-1.05, 0.85, p)) * (1 - smooth(0.2, 0.98, side));
  };
}
// 02 Vision: one broad outward ripple, with a quiet interval before the next.
function fVision(t) {
  const phase = (((t % PERIOD) + PERIOD) % PERIOD) / PERIOD;
  const radius = 0.14 + 1.6 * phase;
  const power = 0.62 * smooth(0, 0.1, phase) * (1 - smooth(0.72, 1, phase));
  const field = (x, z) => {
    const r = Math.hypot(x, z);
    return power * Math.exp(-Math.pow((r - radius) / 0.21, 2)) * smooth(0.12, 0.3, r);
  };
  field.lightScale = 1.6;
  field.centreGlow = 0.96;
  return field;
}
// 03 Philosophy, two as one: two arms wound round each other, turning, never joined
function fPhilosophy(t) {
  return (x, z) => {
    const r = Math.sqrt(x * x + z * z);
    return Math.pow((Math.sin(2 * Math.atan2(z, x) + TAU * r * 0.9 - TAU * t / PERIOD) + 1) / 2, 2) * smooth(0.06, 0.32, r) * 0.92;
  };
}
// 04 Policy, many as one: seven of different sizes gather into one and part again
const RAD = [0.30, 0.20, 0.26, 0.16, 0.28, 0.18, 0.23];
const BASE = RAD.map((_, k) => k * TAU / 7 + 0.4);
const RANK = RAD.map(r => RAD.filter(q => q > r).length);        // 0 is the largest
function policyState(t) {
  const u = ((t % PERIOD) + PERIOD) % PERIOD / PERIOD;
  const hills = [];
  let inn = 0;
  for (let k = 0; k < 7; k++) {
    const g = ease((u - 0.08 - (k ? 0.04 + k * 0.012 : 0)) / 0.22);  // k = 0 moves first
    const p = ease((u - 0.6 - k * 0.02) / 0.24);
    const away = clamp(1 - g + p);
    const a = BASE[k] + (p > 0 ? -0.7 * (1 - p) : 0.7 * g);              // the swing goes on in one direction
    hills.push({ k, x: Math.cos(a) * 0.6 * away, z: Math.sin(a) * 0.6 * away, r: RAD[k], away });
    inn += 1 - away;
  }
  return { hills, inn: inn / 7 };
}
function fPolicy(t) {
  const st = policyState(t), one = Math.pow(st.inn, 3);
  return (x, z) => {
    let q = 1 - one * Math.exp(-(x * x + z * z) / 0.15);
    for (const h of st.hills) {
      const s = h.r * 0.5, dx = x - h.x, dz = z - h.z, here = 1 - h.away;
      q *= 1 - (0.3 + h.r * 1.25) * (1 - 0.85 * here * here) * Math.exp(-(dx * dx + dz * dz) / (2 * s * s));
    }
    return 1 - q;
  };
}

/* Scene preparation runs once per frame, not once per point. x and z are
   coordinates on the same continuous sheet, extending beyond the panel. */
const SCENES = [fMission, fVision, fPhilosophy, fPolicy];

/* Proportions (BJ 8 Dec: "it skews depending on your browser width ... it should show its actual proportions"). Stefan drew
   and checked these in a 600 x 700 panel (the B panel of his comparison page, aspect 6:7). The drawing always keeps that
   proportion: it is fitted inside the panel at ONE scale for both directions, so a wider or taller panel shows more of the
   same line field around it, never a stretched shape. (His own file spread the drawing over the panel's width and height
   separately, so the shapes changed with the window.) */
const DESIGN_W = 600, DESIGN_H = 700;
function centreInk(g,W,H,color,opacity=1,R=Math.max(W,H)*.6) {
  const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
  const light=g.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,R);
  for(const [at,power] of [[0,1],[.25,1],[.6,.4],[1,.025]])
    light.addColorStop(at,'rgba('+rgb.join(',')+','+opacity*power+')');
  return light;
}

/* Look B: the exact parallel-line renderer from the selected preview. */
function paintFullField(g,W,H,paths,glow,px,R) {
  g.save();g.setTransform(px,0,0,px,0,0);
  g.globalAlpha=1;g.fillStyle='#101011';g.fillRect(0,0,W,H);
  g.lineJoin='round';g.lineCap='round';
  // The glow follows the lines: narrow strokes under each bright line, none as wide as the gap between lines.
  for(let q=0;q<GLOW.length;q++){
    g.strokeStyle=centreInk(g,W,H,GLOW[q].color,GLOW[q].alpha,R);g.lineWidth=GLOW[q].width*(H>300?10:6);g.stroke(glow[q]);
  }
  g.lineWidth=1;
  for(let k=0;k<paths.length;k++){g.strokeStyle=centreInk(g,W,H,INK[k],1,R);g.stroke(paths[k]);}
  g.restore();
}
function drawRows(g,V,f,amp) {
  const px=V.lw,W=V.W/px,H=V.H/px;
  // one scale for both directions: the 600 x 700 design fitted inside this panel; ux, uz: px per unit across and in depth
  const s=Math.min(W/DESIGN_W,H/DESIGN_H),ux=DESIGN_W/2*s,uz=DESIGN_H/2*s;
  const cols=clamp(Math.ceil(W/4),64,210),spacing=H>300?10:6;
  const height=Math.min(DESIGN_W*.23,DESIGN_H*.19)*s,overscan=height+spacing*2;
  const rows=Math.ceil((H+overscan*2)/spacing);
  const paths=INK.map(()=>new Path2D()),glow=GLOW.map(()=>new Path2D());
  const horizon=new Float32Array(cols+1);horizon.fill(H+overscan+height+100);
  const ys=new Float32Array(cols+1),values=new Float32Array(cols+1),visible=new Uint8Array(cols+1);
  for(let j=rows;j>=0;j--){
    const by=-overscan+j*(H+overscan*2)/rows,z=(by-H/2)/uz;
    for(let i=0;i<=cols;i++){
      const x=(i/cols*W-W/2)/ux,v=clamp(f(x,z))*amp,y=by-v*height;
      ys[i]=y;values[i]=v;visible[i]=y<horizon[i]-.2?1:0;
      horizon[i]=Math.min(horizon[i],y);
    }
    for(let i=1;i<=cols;i++){
      if(!visible[i-1]||!visible[i])continue;
      if((ys[i]<-25&&ys[i-1]<-25)||(ys[i]>H+25&&ys[i-1]>H+25))continue;
      const cx=((i-.5)/cols*W-W/2)/ux,cy=((ys[i]+ys[i-1])/2-H/2)/(2*uz);
      const core=(f.centreGlow||0)*amp*Math.exp(-Math.pow(cx/.3,2)-Math.pow(cy/.13,2));
      const v=clamp(Math.max((values[i]+values[i-1])*.5*(f.lightScale||1),core)),k=clamp(Math.floor(v*8),0,7);
      const x0=(i-1)*W/cols,x1=i*W/cols,p=paths[k];
      p.moveTo(x0,ys[i-1]);p.lineTo(x1,ys[i]);
      for(let q=0;q<GLOW.length&&v>GLOW[q].from;q++){glow[q].moveTo(x0,ys[i-1]);glow[q].lineTo(x1,ys[i]);}
    }
  }
  paintFullField(g,W,H,paths,glow,px,Math.max(DESIGN_W,DESIGN_H)*.6*s);
}

function render(g,W,H,scene,time,strength=1,px=1) {
  if (!W || !H) return;
  const f=SCENES[scene](wrap(time));
  drawRows(g,{W:W*px,H:H*px,lw:px},f,strength);
}

class Field {
  constructor(canvas,look,ink){
    this.c=canvas;this.g=canvas.getContext('2d');this.i=0;this.want=0;this.t=0;
    this.phase='in';this.elapsed=0;this.strength=0;this.from=1;
    this.W=0;this.H=0;this.px=1;this.cap=2;this.rate=30;this.pending=1;this.stillKey='';this.destroyed=false;
    this.ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>this.size()):null;
    if(this.ro)this.ro.observe(canvas);this.size();
  }
  size(){
    const r=this.c.getBoundingClientRect(),px=Math.min(this.cap,window.devicePixelRatio||1);
    const W=Math.round(r.width),H=Math.round(r.height);
    if(W>0&&H>0&&(W!==this.W||H!==this.H||px!==this.px)){
      this.W=W;this.H=H;this.px=px;this.c.width=Math.round(W*px);this.c.height=Math.round(H*px);
      this.pending=1;this.stillKey='';
    }
  }
  /* the most canvas pixels per page pixel (2 unless a slow device steps it down; v2.js budget) */
  setCap(c){if(c===this.cap)return;this.cap=c;this.size();}
  /* drawings a second: 30 as designed, fewer only as the last steps on a device that cannot keep up */
  setRate(n){this.rate=n;}
  setLook(){ /* The replacement has one continuous line treatment. */ }
  setInk(){ /* Stefan's orange palette is intentional for this version. */ }
  go(i,instant=false){
    i=clamp(Math.round(i),0,SCENES.length-1);
    if(instant){this.i=this.want=i;this.t=0;this.phase='run';this.strength=1;this.elapsed=0;this.pending=1;this.stillKey='';return;}
    if(i===this.want)return;
    this.want=i;this.stillKey='';
    if(this.phase!=='out'){this.from=this.strength;this.phase='out';this.elapsed=0;}
  }
  frame(dt){
    if(this.destroyed||!this.g||!this.W||!this.H)return;
    if(dt===0){
      this.i=this.want;this.phase='run';this.strength=1;
      const key=this.i+':'+this.W+':'+this.H;
      if(key===this.stillKey)return;
      render(this.g,this.W,this.H,this.i,STILLS[this.i],1,this.px);this.stillKey=key;return;
    }
    dt=clamp(dt,0,.05);this.t+=dt*MOTION_SPEED;this.elapsed+=dt;this.pending+=dt;
    if(this.phase==='out'){
      this.strength=this.from*(1-ease(this.elapsed/.46));
      if(this.elapsed>=.46){this.i=this.want;this.t=0;this.phase='in';this.elapsed=0;this.strength=0;}
    }else if(this.phase==='in'){
      this.strength=ease(this.elapsed/1.15);
      if(this.elapsed>=1.15){this.phase='run';this.strength=1;}
    }
    if(this.pending<1/this.rate)return;
    this.pending=0;
    render(this.g,this.W,this.H,this.i,this.t,this.strength,this.px);
  }
  /* for a field that shows one statement only (the phone cards, 8 Dec): leave (the lines fade out over the same .46 s as
     go()), and come in again from the beginning (the same 1.15 s rise) */
  fadeOut(){this.want=this.i;this.from=this.strength;this.phase='out';this.elapsed=0;}
  restart(){this.i=this.want;this.t=0;this.phase='in';this.elapsed=0;this.strength=0;this.pending=1;}
  destroy(){this.destroyed=true;if(this.ro)this.ro.disconnect();}
}

window.V2Dots={Field,looks:['plane'],moves:SCENES.length};
window.V2Ripples={Field,render,names:NAMES,period:PERIOD,speed:MOTION_SPEED,playbackPeriod:PERIOD/MOTION_SPEED,stills:STILLS,
  sample:(i,x,z,t)=>SCENES[clamp(i,0,SCENES.length-1)](wrap(t))(x,z)};
})();

/* ---- hist3d.js ---- */
/* TAIMATSU History: a compact flame emerging from parallel lines, 9 Dec 2026.
   Drawn from scratch on Canvas2D. The Hist3D name is retained only as the
   page-controller interface. Scroll forms the flame; its revealed folds breathe
   gently while visible. Year light follows the same clipped surface paths.
   Stefan Kitanovikj's renderer (Chatwork DM, 9 Dec 2026 15:39, "History flame refined and line joins fixed"), in place of
   the three.js rock (archive/history-rock-2026-12-08). Added here, 9 Dec, so it works as the rock did on every device:
   setCap / setRate (hist-page.js lowers the sharpness and then the frame rate on a device that cannot keep up; a device that
   keeps up is never touched), and tails:false (phones and tablets, where it stands faint behind the list: no year lines run
   across the text and no light beam). frame() reports whether it drew.
   9 Dec, BJ: "as you enter each year, the animation of the pulsing gets stopped ... even if I scroll by really fast, the
   animation still plays out": set({pulses}) takes every running pulse, each on its own year line and at its own phase, so a
   pulse that has started always runs to its end while the next year's starts beside it. */
(function () {
'use strict';
const DEG=5, ALPHA=DEG*Math.PI/180, SE=Math.tan(ALPHA), RISE=Math.sqrt(1-SE*SE), SQRT2=Math.SQRT2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const INK=['#71301a','#8f3c1b','#ac481b','#c65a1e','#e8741f','#f68a32','#ff9e48','#ffb765'];
// Feather the flame into its background row; a hard .25-to-1 opacity switch
// made connected curves look severed at the edge of the bright shape.
const PAINT=Array.from({length:32},(_,i)=>{
  const energy=i/31,tone=clamp(energy*8-.5,0,7),a=Math.floor(tone),b=Math.min(7,a+1);
  const rgb=[1,3,5].map(k=>Math.round(lerp(parseInt(INK[a].slice(k,k+2),16),parseInt(INK[b].slice(k,k+2),16),tone-a)));
  return {color:'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join(''),opacity:.25+.75*smooth(0,.24,energy)};
});
const GLOW=[{from:.46,width:.80,color:'#f26c16',alpha:.08},{from:.52,width:.64,color:'#f26c16',alpha:.11},{from:.58,width:.48,color:'#f26c16',alpha:.14},{from:.64,width:.34,color:'#f57c1d',alpha:.18},{from:.70,width:.22,color:'#f57c1d',alpha:.26}];
const same=(a,b)=>Math.abs(a-b)<1e-7;
// The whole silhouette burns on its own clock; scroll/year never selects a pose.
function poseAt(time){
  return {
    lean:.12+.18*Math.sin(time*1.12)+.065*Math.sin(time*1.91+.7),
    bend:.08*Math.sin(time*.87+.4)+.05*Math.sin(time*1.57+2.4),
    width:.98+.08*Math.sin(time*1.31+.9)+.03*Math.sin(time*2.43),
    height:.98+.045*Math.sin(time*1.71)+.025*Math.sin(time*2.63+1.2),
    curl:.27+.08*Math.sin(time*1.93+.8)
  };
}

// Halfway between the calm body and the pronounced flickers: softer side tongues.
// They still reach, curl and brighten on independent clocks.
const TONGUES=[
  {side:-1,reach:.79,rate:2.3,phase:.4,spread:.45,width:.23,strength:.56},
  {side:1,reach:.70,rate:2.9,phase:2.2,spread:.43,width:.21,strength:.39},
  {side:-1,reach:.94,rate:3.5,phase:4.1,spread:.22,width:.14,strength:.32}
];
/* A broad joined body, a swept primary tip and shorter licking tongues. All are
   part of one surface, so rear lines disappear behind the nearest flame fold. */
function flameProfile(y,top,foot,pose,time) {
  const v=(y-foot)/(top-foot);
  if(v<=0||v>=1)return null;
  // Unequal, upward-running folds give the tip freedom while the base stays joined.
  // All components are smooth; no random per-frame jitter or sharp flashes.
  const sway=Math.pow(v,1.65)*(.0875*Math.sin(time*2.15-v*5.2)+.0335*Math.sin(time*3.71-v*8.6));
  const breath=1+.0525*Math.sin(time*2.7-v*6.3)+.0235*Math.sin(time*4.13-v*10.1);
  const centre=pose.lean*v*v+pose.bend*Math.sin(Math.PI*v)+.075*Math.sin(v*Math.PI*2)*Math.sin(v*Math.PI)+sway;
  const tongues=[];
  for(const tongue of TONGUES){
    const clock=time*tongue.rate+tongue.phase;
    const reach=tongue.reach+.07*Math.sin(clock)+.025*Math.sin(clock*1.73+.8);
    const q=(v-.13)/(reach-.13);
    if(q<=0||q>=1)continue;
    const flare=.78+.17*Math.sin(clock*1.19-1.1)+.05*Math.sin(clock*2.07);
    const lift=smooth(0,.20,q)*(1-smooth(.72,1,q));
    const curl=.09*Math.sin(clock-q*4.8)+.035*Math.sin(clock*1.67-q*8.2);
    tongues.push({
      centre:centre+tongue.side*(tongue.spread*Math.sin(q*Math.PI*.74)+curl*q*q),
      width:Math.max(.025,tongue.width*Math.pow(Math.sin(Math.PI*q),.72)*(1-.58*q)),
      strength:tongue.strength*flare*lift,
      heat:1.05+.12*Math.sin(clock*1.43-q*5.4)
    });
  }
  return {
    width:Math.max(.06,.745*pose.width*Math.pow(Math.sin(Math.PI*v),.68)*(1-.43*v)*breath),
    centre,
    curl:pose.curl*(.84+.16*Math.sin(time*2.4-v*4.6))*smooth(.32,.52,v)*(1-smooth(.72,.94,v)),
    fold:.19+.045*Math.sin(time*2.9-v*5.8),
    tongues,
    envelope:smooth(0,.34,v)*(1-smooth(.94,1,v)),
    flicker:1.02+.05*Math.sin(time*6.2-v*8)+.0285*Math.sin(time*10.7-v*12.3)
  };
}
function flameAt(u,f) {
  if(!f)return {shape:0,heat:0};
  const main=Math.exp(-Math.pow((u-f.centre)/f.width,2));
  const inner=f.curl*Math.exp(-Math.pow((u-f.centre+f.fold)/.14,2));
  let body=clamp(main-inner),heat=0;
  for(const tongue of f.tongues){
    const local=tongue.strength*Math.exp(-Math.pow((u-tongue.centre)/tongue.width,2));
    // Smooth union preserves the connected body instead of stacking separate objects.
    body+=local*(1-body);
    heat=Math.max(heat,local*tongue.heat);
  }
  return {shape:clamp(body*f.envelope),heat:heat*f.envelope};
}

function create(canvas,opts) {
  const g=canvas.getContext('2d');
  if(!g)throw new Error('History line canvas is unavailable');
  const o=Object.assign({g:1.145,S:1,foot:-.12,tails:true},opts||{});
  let W=0,H=0,dpr=1,scale=226,cx=0,cy=0,yRef=0;
  let reveal=1e6,formation=0,win=null,planes=[],pulses=[],dirty=true,dead=false;
  let motionActive=false,motionTime=0;
  let cap=2,fpsMove=Infinity,fpsRest=Infinity,acc=1,moved=true;
  let pose=poseAt(motionTime);
  const api={alpha:ALPHA,S:1,R:.58,g:o.g,ys:[],top:0,foot:o.foot,summit:0,revealSoft:.22};
  const point=(x,y,z)=>{const u=(x-z)/SQRT2;return[cx+scale*u,cy-scale*(RISE*(y-yRef)+SE*u)];};
  const fieldPoint=(u,y,lift)=>point(u/SQRT2,y+lift,-u/SQRT2);
  const profile=()=>{
    const mid=win?(win[0]+win[1])*.5:yRef;
    const height=Math.min(2.65*pose.height,H*.65/Math.max(1,scale*RISE));
    return{mid,half:win?Math.max(.45,(win[1]-win[0])*.5):height/2,foot:mid-height*.52,top:mid+height*.48};
  };
  function rowProfile(y){
    const f=profile();
    const local=1-smooth(.65,1.55,Math.abs((y-f.mid)/f.half));
    const formed=formation*smooth(reveal-api.revealSoft,reveal+api.revealSoft,y)*local;
    const inside=smooth(f.foot-.04,f.foot+.04,y)*(1-smooth(f.top-.025,f.top+.04,y));
    return{formed,inside,flame:flameProfile(y,f.top,f.foot,pose,motionTime)};
  }
  function displacement(u,y,row=rowProfile(y)){
    const fire=flameAt(u,row.flame),edge=row.inside*(1-smooth(1.02,1.28,Math.abs(u)));
    const shape=fire.shape*edge;
    return{shape,heat:fire.heat*edge,formed:row.formed,lift:.46*shape*row.formed};
  }
  const ink=(color,opacity=1,year=false)=>{
    const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
    const grad=g.createLinearGradient(cx-scale*1.38,0,cx+scale*1.38,0);
    for(const [at,a] of [[0,0],[.13,.48],[.32,1],[.5,1],[.68,1],[.87,.48],[1,year?.48:0]])grad.addColorStop(at,'rgba('+rgb.join(',')+','+opacity*a+')');
    return grad;
  };
  function rowLevels(lo,hi,step){
    // Share the small spacing remainder across each complete year interval.
    // No row is removed or inserted next to an otherwise fixed grid.
    const levels=[],ys=api.ys;
    if(!ys.length)return levels;
    for(let y=ys[0]-step;y>=lo;y-=step)if(y<=hi)levels.push(y);
    for(let i=0;i<ys.length-1;i++){
      const gap=ys[i+1]-ys[i],n=Math.max(1,Math.round(gap/step));
      for(let j=0;j<n;j++){const y=ys[i]+gap*j/n;if(y>=lo&&y<=hi)levels.push(y);}
    }
    for(let y=ys[ys.length-1];y<=hi;y+=step)if(y>=lo)levels.push(y);
    return levels.sort((a,b)=>a-b);
  }
  function draw(){
    if(dead||!W||!H)return;
    g.save();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    g.lineCap='round';g.lineJoin='round';
    const spacing=9,span=1.38,cols=clamp(Math.ceil(scale*span*2/3.5),96,230);
    const step=spacing/(scale*RISE),maxLift=.50;
    const lo=yRef+(cy-H-40)/(scale*RISE)-maxLift;
    const hi=yRef+(cy+40)/(scale*RISE)+maxLift;
    const levels=rowLevels(lo,hi,step);
    const paths=PAINT.map(()=>new Path2D()),yearPaths=PAINT.map(()=>new Path2D()),halos=GLOW.map(()=>new Path2D());
    const horizon=new Float32Array(cols+1);horizon.fill(H+500);
    const py=new Float32Array(cols+1),energy=new Float32Array(cols+1),clearance=new Float32Array(cols+1);
    const {mid,half}=profile();
    // Every running pulse: its year row, the broad beat it sends through the lines near it, and its own light stroke.
    const beams=o.tails&&formation>0?pulses.filter(pl=>pl.index>=0&&pl.index<api.ys.length).map(pl=>({phase:pl.phase,y:api.ys[pl.index],path:new Path2D(),
      centre:clamp(api.ys[pl.index],mid-half*.35,mid+half*.35),beat:smooth(0,.16,pl.phase)*(1-smooth(.36,.68,pl.phase))})):[];
    const beatWidth=Math.max(.55,half*.55);
    for(const y of levels){
      const isYear=api.ys.some(level=>same(level,y)),rowPaths=isYear?yearPaths:paths;
      const active=beams.filter(bm=>same(bm.y,y)),row=rowProfile(y);
      const light=.65+.35*Math.exp(-.8*Math.pow((y-mid)/half,2));
      let pulseLight=0;for(const bm of beams)pulseLight=Math.max(pulseLight,bm.beat*Math.exp(-Math.pow((y-bm.centre)/beatWidth,2)));
      for(let i=0;i<=cols;i++){
        const u=-span+i*2*span/cols;
        const {shape,heat,formed,lift}=displacement(u,y,row);
        // Zero formation is exactly flat. Only scroll can raise these same paths.
        const p=fieldPoint(u,y,lift);
        py[i]=p[1];
        energy[i]=(shape+.11*heat)*formed*light*(.66+.34*Math.exp(-u*u/.55))*(.795+.37*pulseLight)*(row.flame?row.flame.flicker:1);
        clearance[i]=horizon[i]-.2-p[1];horizon[i]=Math.min(horizon[i],p[1]);
      }
      for(let i=1;i<=cols;i++){
        if(clearance[i-1]<=0&&clearance[i]<=0)continue;
        if((py[i]<-20&&py[i-1]<-20)||(py[i]>H+20&&py[i-1]>H+20))continue;
        let a=0,b=1;
        if(clearance[i-1]<=0)a=clamp(clearance[i-1]/(clearance[i-1]-clearance[i]));
        if(clearance[i]<=0)b=clamp(clearance[i-1]/(clearance[i-1]-clearance[i]));
        const e=clamp(lerp(energy[i-1],energy[i],(a+b)*.5)),k=Math.round(e*(PAINT.length-1));
        const left=cx+scale*(-span+(i-1)*2*span/cols),right=cx+scale*(-span+i*2*span/cols);
        const x0=lerp(left,right,a),x1=lerp(left,right,b),y0=lerp(py[i-1],py[i],a),y1=lerp(py[i-1],py[i],b);
        rowPaths[k].moveTo(x0,y0);rowPaths[k].lineTo(x1,y1);
        for(const bm of active){bm.path.moveTo(x0,y0);bm.path.lineTo(x1,y1);}
        for(let q=0;q<GLOW.length&&e>GLOW[q].from;q++){halos[q].moveTo(x0,y0);halos[q].lineTo(x1,y1);}
      }
      if(o.tails&&isYear&&clearance[cols]>0){
        const a=fieldPoint(span,y,0),endU=(W-30-cx)/scale,b=fieldPoint(endU,y,0);
        yearPaths[0].moveTo(a[0],a[1]);yearPaths[0].lineTo(b[0],b[1]);
        for(const bm of active){bm.path.moveTo(a[0],a[1]);bm.path.lineTo(b[0],b[1]);}
      }
    }
    // Discrete under-strokes leave dark gaps, as in the selected B illustrations.
    for(let q=0;q<GLOW.length;q++){
      g.strokeStyle=ink(GLOW[q].color,GLOW[q].alpha);g.lineWidth=GLOW[q].width*spacing;g.stroke(halos[q]);
    }
    g.lineWidth=1;
    for(let k=0;k<paths.length;k++){g.strokeStyle=ink(PAINT[k].color,PAINT[k].opacity);g.stroke(paths[k]);}
    // Year rows use the same culled geometry and faint ember tail throughout.
    // The beat below reuses these exact culled segments, including the flat tail.
    for(let k=0;k<yearPaths.length;k++){g.strokeStyle=ink(PAINT[k].color,PAINT[k].opacity,true);g.stroke(yearPaths[k]);}
    const beamWidth=clamp(W*.12,100,180),start=cx-scale*.05,end=W-30;
    for(const bm of beams){
      const head=lerp(start,end+beamWidth,clamp((bm.phase-.12)/.80));
      const beamStrength=formation*smooth(.12,.23,bm.phase)*(1-smooth(.76,.94,bm.phase))*(.88+.08*Math.sin(motionTime*8.1)+.04*Math.sin(motionTime*13.7));
      if(beamStrength<=0)continue;
      for(const [width,alpha] of [[5.5,.09],[3,.22],[1,.85]]){
        const gradient=g.createLinearGradient(head-beamWidth,0,head,0);
        for(const [at,a] of [[0,0],[.28,.12],[.72,.75],[.88,1],[1,0]])gradient.addColorStop(at,'rgba(255,158,72,'+a*alpha*beamStrength+')');
        g.strokeStyle=gradient;g.lineWidth=width;g.stroke(bm.path);
      }
    }
    g.restore();dirty=false;
  }
  api.rebuild=(ys,foot)=>{
    api.ys=ys.slice();api.top=ys[ys.length-1];api.foot=foot;api.summit=api.top+2.15;
    dirty=true;
  };
  api.resize=()=>{
    if(dead)return;
    const r=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
    const px=Math.min(cap,window.devicePixelRatio||1);
    if(w!==W||h!==H||px!==dpr){W=w;H=h;dpr=px;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);dirty=true;}
  };
  api.view=(k,x,y,ref)=>{
    if(!same(k,scale)||!same(x,cx)||!same(y,cy)||!same(ref,yRef)){dirty=true;moved=true;}
    scale=k;cx=x;cy=y;yRef=ref;
  };
  api.px=(x,y,z)=>point(x,y,z);
  api.contour=y=>{
    const points=[],span=1.38,cols=clamp(Math.ceil(scale*span*2/3.5),96,230);
    // Use the field's exact sample positions, then its flat tail to the year anchor.
    for(let i=Math.ceil(cols/2);i<=cols;i++){
      const u=-span+i*2*span/cols;points.push(fieldPoint(u,y,displacement(u,y).lift));
    }
    points.push(fieldPoint(SQRT2,y,0));return points;
  };
  api.set=st=>{
    if(st.motionActive!==undefined)motionActive=!!st.motionActive;
    if(st.formation!==undefined&&!same(clamp(st.formation),formation)){formation=clamp(st.formation);if(formation===0){motionTime=0;pose=poseAt(motionTime);}dirty=true;}
    if(st.reveal!==undefined&&!same(st.reveal,reveal)){reveal=st.reveal;dirty=true;}
    if(st.window!==undefined){
      const next=st.window;
      if((!!next)!=(!!win)||(next&&(!same(next[0],win[0])||!same(next[1],win[1]))))dirty=true;
      win=next?next.slice():null;
    }
    if(st.planes){if(st.planes.length!==planes.length||st.planes.some((v,i)=>!same(v,planes[i])))dirty=true;planes=st.planes.slice();}
    if(st.pulses||st.pulse){
      const list=(st.pulses||[st.pulse]).map(pl=>({index:Number.isFinite(pl.index)?Math.round(pl.index):-1,phase:clamp(Number.isFinite(pl.phase)?pl.phase:1)})).filter(pl=>pl.index>=0);
      if(list.length!==pulses.length||list.some((pl,i)=>pl.index!==pulses[i].index||!same(pl.phase,pulses[i].phase)))dirty=true;
      pulses=list;
    }
  };
  /* the most canvas pixels per page pixel (2, less on a slow device or a phone) and the most drawings a second while the view
     moves / while it rests (hist-page.js budget) */
  api.setCap=c=>{if(c===cap)return;cap=c;api.resize();};
  Object.defineProperty(api,'cap',{get:()=>cap});
  api.setRate=(move,rest)=>{fpsMove=move;fpsRest=rest;};
  api.frame=dt=>{
    if(dead)return false;
    if(motionActive&&formation>0&&Number.isFinite(dt)&&dt>0){motionTime+=clamp(dt,0,.05);pose=poseAt(motionTime);dirty=true;}
    acc+=Number.isFinite(dt)?dt:0;
    if(!dirty||acc<1/((moved?fpsMove:fpsRest)+1))return false;
    draw();acc=0;moved=false;return true;
  };
  api.destroy=()=>{dead=true;planes=[];};
  api.rebuild(o.ys||Array.from({length:7},(_,i)=>i*o.g),o.foot);api.resize();
  return api;
}
window.Hist3D={create,ALPHA,RISE};
})();


/* ---- hist-page.js ---- */
/* History scroll controller. The original newest-first year layout, level anchors,
   measured text, 3D/List switch and plain-list fallbacks are preserved.
   Stefan, 9 Dec: a compact flame forms from the parallel lines only after scrolling into History.
   Initialization waits until History is near the viewport. Formation and its current scan follow
   scrolling directly, returning to flat at the start. Physical scroll
   tracking remains one pixel per page pixel, with a five-degree perspective shared by the drawing
   and its text anchors. Flame poses evolve on the renderer's own elapsed-time clock, independent
   of scroll percentage; that motion and the light pulse pause while the artwork is not visible.
   Merged into the site build 9 Dec (BJ: "Please take a look at Stefan's private message ... the dimensions for the right side
   ... should be the same as his version, where it's less skewed. For the left side, he has provided a flame interaction.
   Please also add that, as well as the little pulsing line"). Kept from the earlier version (archive/history-rock-2026-12-08):
   phones and tablets have the list in the page's own flow with the same artwork faint behind it (B_ below; BJ 8 Dec: "should
   show behind the text in low opacity so that mobile and desktop version are both like similar"), and the sharpness and
   frame rate step down on a device that cannot keep up (budget; BJ 8 Dec: "perform well for ... low tier phones"). */
(function () {
/* Sharpness that suits the device (BJ 8 Dec: "perform well for ... low tier phones ... without sacrificing too much on the
   quality"). While a drawing is on screen, if its frames come slower than about 42 a second for 1.5 s together (after a
   first second of grace, and each step after a step), it is drawn with fewer pixels, one step at a time down the list (2x,
   1.5x, 1x the page's pixels) and, only on a device that still cannot keep up (one without working graphics acceleration),
   fewer times a second; never back up. A device that keeps up never steps down and sees it exactly as designed.
   steps: the settings to step through; apply(s): use setting s. Returns tick(), called with each drawn frame. */
function budget(steps, apply) {
  let i = 0, t = 0, n = 0, sum = 0, grace = 1, last = 0;
  apply(steps[0]);
  return () => {                                   /* timed on the clock, not the page's capped frame time */
    const now = performance.now(), dt = (now - last) / 1000; last = now;
    if (i >= steps.length - 1 || dt > .5) return;  /* a pause (off screen, another tab) is not a slow frame */
    if (grace > 0) { grace -= dt; return; }
    sum += Math.min(dt, .1); n++; t += dt;
    if (t < 1.5) return;
    const slow = sum / n > 1 / 42; t = 0; n = 0; sum = 0;
    if (slow) { i++; apply(steps[i]); grace = 1; }
  };
}

'use strict';
if (window.V2Hist) return;
const KEY = 'v2-history-view';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
/* Shares are of the height under the label row; px are at the design size (a 1512 x 900 window) and scale with --u.
   CX        the rock's place across (a share of the width)
   CY_OPEN   3D: where the newest year's line is when the section arrives (the title stands on it, the whole summit above)
   CY_END    3D: where the oldest year's line has come to when the screen lets go
   WIN       the window in which the rock is brightest: its upper edge (on arrival, high enough that the whole summit is
             lit in a short window too, and afterwards), its lower edge on
             arrival (the first level: the summit above it is lit, as he approved) and afterwards (about two thirds of
             the height under the label row; it was a third, then a half)
   DIM       how bright a plane is at the least, outside the window (it was .42)
   MIN, GAP  3D: the least a year's section is tall (the gap between levels on the poster), and the air under a year's text
   F_*       List: the title's distance from the label row (in rem, which does not scale with the window: clear of the
             soft edge, hist.css --ft, with the air a statement's title has in the sections above; plus a little that
             does scale), the air between the title and
             the first year, where the oldest year's line ends, and the least air between two years */
const CX = .262, CY_OPEN = .62, CY_END = .28, WIN = [.06, .15, .62, .8], DIM = .68, MIN = 241, GAP = 46, FOOT = .12;
const F_TOP_REM = 6.5, F_TOP = 10, F_TITLE = 36, F_END = .42, F_GAP = 56;
/* 3D: the air between the title and the first year's line (it was 10; BJ 9 Dec: the title "is too close to the first year
   item ... move history of taimatsu up without shifting the rest of the layout": only the title moves) */
const TITLE_AIR = 46;
const DEG = 5, SE = Math.tan(DEG * Math.PI / 180), RISE = Math.sqrt(1 - SE * SE);   /* shared with the Canvas2D renderer; text and year anchors use this same perspective */
const expo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t)));                   /* a fast start and a long, soft arrival */
/* Phones and tablets: the list stays in the page's flow; behind it the same lines and flame, faint, in a layer that stays in
   the window while the list passes over it (hist.css .hs-back), without year lines or the light beam (they would cross the
   text). The flame stands in the middle, its lines across most of the width, one level per year at even heights, and the
   view goes down from above the newest level to the foot over the length of the list, slower than the text.
   B_CX the flame's place across (a share of the width); B_K px per unit (a share of the width); B_LOW, B_GAP the lowest level
   and the even step between levels (units); B_START, B_END the height at the middle of the screen when the list starts and
   when it ends */
const B_CX = .5, B_K = .3, B_LOW = 1.2, B_GAP = 1.3, B_START = .9, B_END = 2.6;

function setup(sec, ctx) {
  const frame = ctx.frame, off = ctx.off, reduce = !!ctx.reduce, refresh = ctx.refresh || (() => {});
  const $ = s => sec.querySelector(s);
  const run = $('.hs-run'), stage = $('.hs-stage'), canvas = $('canvas'), cap = $('.v2-rowhead'), title = $('.hs-title'), view = $('.hs-view');
  const rows = Array.from(sec.querySelectorAll('.hs-row')), N = rows.length;
  if (!run || !stage || !canvas || !title || N < 2) return;
  const byYear = rows.slice().sort((a, b) => +b.getAttribute('data-k') - +a.getAttribute('data-k'));      /* newest first: index 0 is the newest year */
  const narrow = window.matchMedia('(max-width:991.98px)');
  let sc = null, rendererReady = false, failed = false, dead = false, mode = 'plain', scFor = '', kB = 0, tickB = null, tickBFor = '';
  let arrived = false, arrive = 0;
  /* sharpness and frame rate: on the desktop 2x the page's pixels, stepping down on a slow device; on phones, where it is faint
     behind the list, 1.5x at most, stepping down to 1x */
  const watch = () => {
    if (!sc) return;
    if (tickBFor !== scFor) {
      tickBFor = scFor;
      /* while the page rests the rock's slow drift is drawn 30 times a second at most (10 Dec, BJ: lag spikes; it was drawn
         at the screen's full rate, 120 a second on a MacBook Pro, about 12% of a fast Mac's processor while nobody scrolled);
         while the page moves it follows every frame, so it never trails the rows */
      const steps = (scFor === 'back' ? [[1.5, Infinity, 30], [1, Infinity, 30]] : [[2, Infinity, 30], [1.5, Infinity, 30], [1, Infinity, 30]]).concat([[1, 30, 30], [1, 20, 20]]);
      tickB = budget(steps, st => { sc.setCap(st[0]); sc.setRate(st[1], st[2]); });
    }
    tickB();
  };
  /* one renderer at a time: the desktop's (with year lines and the beam) or the phone's (without); a window that crosses
     the 992px line gets the other */
  const make = (want, ysIn) => {
    if (sc && scFor !== want) { try { sc.destroy(); } catch (e) {} sc = null; }
    if (!sc) sc = window.Hist3D.create(canvas, { ys: ysIn, foot: -FOOT, tails: want === 'hold' });
    else sc.rebuild(ysIn, -FOOT);
    scFor = want;
  };
  let W = 0, Hs = 0, capH = 0, Hu = 1, u = 1, scale = 226, v = 226 * RISE, cornerX = 0, wide = -1, tall = -1, built = 0;
  let ys = [], off3 = [], offF = [], lineY = 0, lineYF = 0, topF = 0, titleH = 0, T = 0, runH = 0;      /* off3, offF: how far below the first line each year's line is, px (3D, List) */
  let formation = 0, at = 0, revealed = 0;
  let motionActive = false;
  let pulseIndex = -1, pulsePhase = 0, pulses = [];      /* pulseIndex: the year being read; pulses: every light that is running, each to its end */
  let choice = 'rock';
  try { if (window.sessionStorage.getItem(KEY) === 'list') choice = 'list'; } catch (e) {}
  let flat = choice === 'list', fade = 1, flip = null, flatFor = flat ? 9 : 0;        /* flip: the view to change to once the text has faded out */

  /* The light along the year being read (Stefan). BJ, 9 Dec: "as you enter each year, the animation of the pulsing gets
     stopped. And ideally, even if I scroll by really fast, the animation still plays out." So a pulse is never cut short:
     each one, once started, runs to its end on its own year line; reaching a new year starts that year's pulse beside the
     ones still running (scrolling fast past several years leaves each of them its full pulse); and the year being read
     gets a new pulse whenever its last one has ended, as before. All of it rests while the artwork is out of sight. */
  const readingPulse = (centre, dt, visible) => {
    if (!visible) return pulses;
    const speed = window.V2Ripples && Number.isFinite(window.V2Ripples.speed) && window.V2Ripples.speed > 0 ? window.V2Ripples.speed : 2.25;
    const step = clamp(dt, 0, .05) * speed / 10;
    pulses.forEach(pl => { pl.phase += step; });
    pulses = pulses.filter(pl => pl.phase < 1);
    let nearest = 0;
    for (let i = 1; i < ys.length; i++) if (Math.abs(ys[i] - centre) < Math.abs(ys[nearest] - centre)) nearest = i;
    const current = pulseIndex >= 0 && pulseIndex < ys.length;
    const margin = current ? Math.min(20 / v, Math.abs(ys[nearest] - ys[pulseIndex]) * .08) : 0;
    if (!current || (nearest !== pulseIndex && Math.abs(ys[pulseIndex] - centre) - Math.abs(ys[nearest] - centre) > margin)) pulseIndex = nearest;
    if (!pulses.some(pl => pl.index === pulseIndex)) pulses.push({ index: pulseIndex, phase: 0 });
    pulsePhase = pulses.find(pl => pl.index === pulseIndex).phase;
    return pulses;
  };

  const press = () => { if (view) Array.from(view.querySelectorAll('button')).forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-view') === choice ? 'true' : 'false')); };
  press();
  /* Measure the text in both views; from it come the levels of the rock, how far the content travels (the same in both
     views, so the page is as long either way) and where each year stands. */
  const measure = () => {
    wide = stage.clientWidth; tall = stage.clientHeight; W = wide; Hs = tall; capH = cap ? cap.offsetHeight : 0; Hu = Hs - capH;
    u = Math.min(W / 1512, Hu / 640);                                               /* as wide as the design allows, as long as the summit still fits above the first line */
    sec.style.setProperty('--u', u.toFixed(4)); sec.style.setProperty('--cap', capH + 'px');
    scale = 226 * u; v = scale * RISE; cornerX = W * CX + Math.SQRT2 * scale;
    /* CSS shows only the short body in artwork mode and only the original full body in List.
       Measure both, including their titles, before restoring the selected view so neither
       initial choice nor a later resize changes the shared travel calculation. */
    sec.classList.remove('hs-flat'); const h3 = byYear.map(rw => rw.offsetHeight); titleH = title.offsetHeight;
    sec.classList.add('hs-flat'); const hf = byYear.map(rw => rw.offsetHeight), titleHF = title.offsetHeight;
    sec.classList.toggle('hs-flat', flat);
    lineY = capH + Hu * CY_OPEN; topF = F_TOP_REM * (parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16) + F_TOP * u; lineYF = capH + topF + F_TITLE * u + titleHF;
    /* 3D: each year's section is its text and some air, and at least the gap between levels on the poster */
    const need = h3.map(h => Math.max(MIN * u, h + GAP * u));
    const travel = () => need.slice(0, N - 1).reduce((a, b) => a + b, 0) + lineY - (capH + Hu * CY_END);
    /* List: the same distance, shared out as even air between the years. If the list needs more than the rock gives, the
       rock's sections grow by the difference, so neither view ever cuts a year off. */
    const sumF = hf.slice(0, N - 1).reduce((a, b) => a + b, 0), restF = lineYF - (capH + Hu * F_END);
    let gapF = (travel() - restF - sumF) / (N - 1);
    if (gapF < F_GAP * u) { const more = F_GAP * u - gapF; for (let i = 0; i < N - 1; i++) need[i] += more; gapF = F_GAP * u; }
    T = travel();
    off3 = []; offF = []; let a3 = 0, aF = 0;
    for (let i = 0; i < N; i++) { off3.push(a3); offF.push(aF); a3 += need[i]; aF += hf[i] + gapF; }
    /* the levels, lowest first: the oldest year's stands one section above the rock's foot */
    const next = []; for (let k = 0; k < N; k++) next.push((a3 - off3[N - 1 - k]) / v);
    const t0 = window.performance.now();
    if (!sc || scFor !== 'hold' || next.length !== ys.length || next.some((y, i) => Math.abs(y - ys[i]) > .02)) make('hold', next);
    built = Math.round(window.performance.now() - t0);
    ys = sc.ys.slice();
    const h = Math.round(Hs + T);
    if (h !== runH) { runH = h; run.style.height = h + 'px'; refresh(); }             /* the page's length follows the content */
    sc.resize();
  };
  const pauseMotion = () => {
    motionActive = false;
    if (sc) sc.set({ motionActive: false });
  };
  /* the phone's flame: even levels, sized to the canvas */
  const measureBack = () => {
    wide = canvas.clientWidth; tall = canvas.clientHeight; kB = B_K * wide;
    const even = byYear.map((rw, k) => B_LOW + B_GAP * k);                          /* lowest first, as the renderer takes them */
    if (!sc || scFor !== 'back') make('back', even);
    ys = sc.ys.slice(); sc.resize();
  };
  const stepBack = dt => {
    const vh = window.innerHeight, sr = stage.getBoundingClientRect();
    if (sr.bottom < -.5 * vh || sr.top > 1.5 * vh) { pauseMotion(); return; }         /* nothing is drawn while it is far from the window */
    if (!sc || scFor !== 'back' || canvas.clientWidth !== wide || canvas.clientHeight !== tall) measureBack();
    const Hc = canvas.clientHeight, vB = kB * RISE, top = ys[N - 1];
    const prog = clamp(-sr.top / Math.max(1, sr.height - vh)), yc = lerp(top + B_START, -FOOT + B_END, prog);
    at = Math.round(prog * 1000) / 1000;
    sc.view(kB, wide * B_CX, Hc * .5, yc);
    /* it forms once, as the section comes into the window, and then burns while it is in view */
    if (!arrived && sr.top < vh * .7) arrived = true;
    if (arrived && arrive < 1) arrive = Math.min(1, arrive + dt / 1.5);
    formation = expo(arrive); revealed = formation;
    const half = .3 * Hc / vB;
    motionActive = formation > 0 && sr.top < vh && sr.bottom > 0 && !document.hidden;
    sc.set({ reveal: -1e6, formation, motionActive, window: [yc - half, yc + half], pulses: [] });
    sc.frame(dt); watch();
  };
  const setMode = m => {
    mode = m;
    sec.classList.toggle('hs-back', m === 'back');
    sec.classList.toggle('hs-go', m === 'hold'); sec.classList.toggle('hs-flat', m === 'hold' && flat);
    if (m !== 'hold') {
      pauseMotion();
      pulseIndex = -1; pulsePhase = 0; pulses = [];
      formation = 0; revealed = 0; arrived = false; arrive = 0;
      rows.forEach(rw => { rw.style.transform = ''; rw.style.opacity = ''; });
      title.style.transform = ''; title.style.opacity = '';
      sec.style.removeProperty('--u'); sec.style.removeProperty('--cap'); run.style.height = ''; runH = 0; refresh();
    }
    wide = tall = -1; press();
  };
  /* The drawing code is inline. Wait for measured fonts only when History is near the viewport;
     phones and reduced-motion readers retain the plain list without creating a canvas renderer. */
  let asked = false;
  const again = () => { wide = -1; };
  const ensure = () => {
    if (asked) return; asked = true;
    Promise.resolve(document.fonts && document.fonts.ready ? document.fonts.ready : null).then(() => {
      if (dead) return;
      if (!window.Hist3D || typeof window.Hist3D.create !== 'function') throw new Error('History artwork is unavailable');
      rendererReady = true;
    }).catch(e => { failed = true; if (window.console) console.warn('History: the artwork did not initialize, the plain list is shown.', e); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again);
  };
  const put = (el, y) => {
    el.style.transform = flat ? 'translate3d(0,' + y.toFixed(1) + 'px,0)' : 'translate3d(' + cornerX.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) skewY(-' + DEG + 'deg)';
    el.style.opacity = fade.toFixed(3);
  };
  const step = dt => {
    if (dead) return;
    const able = !narrow.matches && !reduce && !failed, back = narrow.matches && !reduce && !failed;
    const vh = window.innerHeight, near = sec.getBoundingClientRect();
    const nearEnough = near.top < vh * 1.5 && near.bottom > -vh * .5;
    if ((able || back) && !asked && nearEnough) ensure();
    const want = rendererReady && (sc || nearEnough) ? (able ? 'hold' : back ? 'back' : 'plain') : 'plain';
    if (want !== mode) setMode(want);
    if (mode === 'back') return stepBack(dt);
    if (mode !== 'hold') return;
    if (!sc || stage.clientWidth !== wide || stage.clientHeight !== tall) measure();
    const r = run.getBoundingClientRect();
    if (r.bottom < -.5 * vh || r.top > 1.5 * vh) { pauseMotion(); return; }            /* no drawing or flame clock while far from the window */
    /* p: how far the page has gone into the hold, px. Everything has moved up by exactly that much. */
    const p = clamp(-r.top, 0, T); at = p;
    /* the view changes: the text goes, the view is exchanged, the text comes back. The page does not move. */
    if (flip !== null) { fade = Math.max(0, fade - dt / .14); if (fade <= 0) { flat = flip; flip = null; sec.classList.toggle('hs-flat', flat); } }
    else if (fade < 1) fade = Math.min(1, fade + dt / .3);
    flatFor = flat ? flatFor + dt : 0;
    const base = flat ? lineYF : lineY, offs = flat ? offF : off3;
    byYear.forEach((rw, j) => put(rw, base - p + offs[j]));
    put(title, flat ? capH + topF - p : lineY - p - titleH - TITLE_AIR * u);
    if (flat && flatFor > .7) { pauseMotion(); return; }                              /* the settled List does not draw or advance the flame */
    /* Nothing rises before the stage is held. Formation follows scroll and reverses to a flat
       field at p=0; the renderer evolves the formed flame's pose independently with time. */
    formation = smooth(p / Math.max(1, Hu * .45));
    const top = ys[N - 1], start = sc.summit + sc.revealSoft, end = sc.foot - sc.revealSoft;
    const reveal = top - (p + Hu * .28) / v;
    revealed = formation * clamp((start - reveal) / Math.max(.001, start - end));
    if (formation === 0) { pulseIndex = -1; pulsePhase = 0; pulses = []; }
    /* A parallel artwork row and the DOM year rule share one -5-degree line. Its endpoint
       at U=sqrt(2) rises by scale*SE*sqrt(2), so offset the canvas camera by the same amount. */
    sc.view(scale, W * CX, lineY + scale * SE * Math.SQRT2, top - p / v);
    /* the window: where the rock is brightest. On arrival it holds the summit above the first level; over the first half
       screen of scrolling it grows down to its full height, and from then on the rock passes through it. on(f): the height
       on the rock that is at this share of the screen's height. The planes: brightest in the window, a little dimmer
       outside it. */
    const on = f => top - (p + Hu * (f - CY_OPEN)) / v, grown = smooth(p / (.6 * Hu));
    const lo = on(lerp(WIN[2], WIN[3], grown)), hi = on(lerp(WIN[0], WIN[1], grown)), c = (lo + hi) / 2, half = (hi - lo) / 2;
    motionActive = !flat && formation > 0 && r.top < vh && r.bottom > 0 && !document.hidden;
    const running = readingPulse(c, dt, motionActive);
    sc.set({ reveal, formation, motionActive, window: [lo, hi], pulses: running, planes: ys.map(y => DIM + (1 - DIM) * clamp(1 - Math.max(0, Math.abs(y - c) - half) / (.5 * sc.g))) });
    sc.frame(dt); watch();
  };
  /* if this ever fails, the years go back to the plain list: no reader is left with a stage that does not move */
  const safe = dt => { try { step(dt); } catch (e) { failed = true; try { setMode('plain'); } catch (e2) {} throw e; } };

  /* the switch: the other view of the same place. Nothing about the page changes but what is drawn. */
  const onView = e => {
    const b = e.target.closest && e.target.closest('.hs-view button');
    if (!b || !sec.contains(b) || mode !== 'hold') return;
    const to = b.getAttribute('data-view') === 'list' ? 'list' : 'rock';
    if (to === choice) return;
    choice = to; flip = to === 'list'; press();
    try { window.sessionStorage.setItem(KEY, choice); } catch (e2) {}
  };
  sec.addEventListener('click', onView);
  /* A hidden tab may stop RAF before the next step; stop its clock immediately.
     Only a subsequent visible, formed artwork frame can enable it again. */
  const onVisibility = () => { if (document.hidden) pauseMotion(); };
  if (document.addEventListener) document.addEventListener('visibilitychange', onVisibility);
  off.push(() => {
    dead = true; sec.removeEventListener('click', onView);
    if (document.removeEventListener) document.removeEventListener('visibilitychange', onVisibility);
    if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', again);
    try { setMode('plain'); } catch (e) {}
    if (sc) { try { sc.destroy(); } catch (e) {} sc = null; }
  });
  frame.push(safe);
  return { state: () => ({ cap: sc ? sc.cap : null, scFor, mode, choice, flat, fade: +fade.toFixed(2), travel: Math.round(T), run: runH, levels: N, p: Math.round(at), arrive: +formation.toFixed(2), formation: +formation.toFixed(4), progress: T > 0 ? +(at / T).toFixed(4) : 0, motionActive, revealed: +revealed.toFixed(3), pulse: { index: pulseIndex, phase: +pulsePhase.toFixed(4) }, pulses: pulses.map(pl => [pl.index, +pl.phase.toFixed(3)]), failed, ready: !!sc, built,
    lines3: off3.map(o => Math.round(lineY - at + o)), linesF: offF.map(o => Math.round(lineYF - at + o)), cornerX: Math.round(cornerX),
    corner: sc ? sc.px(sc.S, ys[N - 1], -sc.S).map(Math.round) : null, corner2: sc ? sc.px(sc.S, ys[N - 1], sc.S).map(Math.round) : null }) };
}

window.V2Hist = { setup };
})();



/* ---- v2.js ---- */
/* v2 mockups, 2 and 3 Dec 2026. Preview only.
   About Us: the page turns dark as the block arrives; Mission to Policy read like a page with a dot panel beside it that takes
   each statement's movement (v2-dots.js, the "sheet" look BJ chose); the eight Values as one row that travels sideways.
   Business: the Projects and Initiatives sections stack. Starting again after the site changes page without reloading. */
(function () {
'use strict';
if (window.__v2) return;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

let live = null;
/* the caret of the homepage map's Back button (storemap-section: the site's hover_caret), used by every arrow button here */
const CARET = '<svg aria-hidden="true" viewBox="0 0 137 113" fill="none"><path d="M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268" stroke="currentColor" stroke-width="12"/></svg>';

/* A line and two arrows for a row that scrolls sideways (BJ 8 Dec: "not everyone knows about this, so there needs to be an
   indicator"): the white part of the line is the share of the row in view and moves with it; the arrows (the homepage map's
   round button) move the row by one item and dim at the ends. No numbers (BJ 6 Dec: "too much numbers around"). Used by the
   Values on phones. */
function sideBar(view, items, name) {
  const el = document.createElement('div'); el.className = 'v2-vbar';
  el.innerHTML = '<span class="v2-vbar-line" aria-hidden="true"><i></i></span><span class="v2-vbar-btns">'
    + '<button type="button" class="v2-barrow v2-bprev" data-go="-1" aria-label="Previous ' + name + '"><span class="v2-bcaret">' + CARET + CARET + '</span></button>'
    + '<button type="button" class="v2-barrow" data-go="1" aria-label="Next ' + name + '"><span class="v2-bcaret">' + CARET + CARET + '</span></button></span>';
  const thumb = el.querySelector('i'), btns = Array.from(el.querySelectorAll('button'));
  const update = () => {
    const max = view.scrollWidth - view.clientWidth, p = max > 0 ? clamp(view.scrollLeft / max) : 0, seen = clamp(view.clientWidth / Math.max(1, view.scrollWidth), .05, 1);
    thumb.style.width = (seen * 100).toFixed(2) + '%';
    thumb.style.transform = 'translate3d(' + (p * (1 - seen) / seen * 100).toFixed(2) + '%,0,0)';
    btns.forEach((b, i) => { const end = i ? p > .995 : p < .005; b.toggleAttribute('data-end', end); b.setAttribute('aria-disabled', end ? 'true' : 'false'); });
  };
  const go = e => {
    const b = e.target.closest && e.target.closest('button');
    if (!b || b.hasAttribute('data-end')) return;
    const it = items[items.length - 1], gap = parseFloat(getComputedStyle(it.parentNode).columnGap) || 0;
    view.scrollBy({ left: +b.getAttribute('data-go') * ((it.offsetWidth || 1) + gap), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  el.addEventListener('click', go); view.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
  return { el, update, destroy: () => { el.removeEventListener('click', go); view.removeEventListener('scroll', update); window.removeEventListener('resize', update); el.remove(); } };
}

/* every character in its own span, so the letters of a headline can change colour one after another */
function chars(el, list) {
  list = list || [];
  Array.from(el.childNodes).forEach(n => {
    if (n.nodeType === 3) { if (!n.textContent.trim()) return; const f = document.createDocumentFragment(); Array.from(n.textContent).forEach(c => { const s = document.createElement('span'); s.textContent = c; f.appendChild(s); list.push(s); }); n.replaceWith(f); }
    else if (n.nodeType === 1 && n.tagName !== 'BR') chars(n, list);
  });
  return list;
}
/* one reading per frame for everything that follows the scroll, and "run this once the element comes into the window" */
function clock(off) {
  const gsap = window.gsap, frame = [], waiting = []; let last = performance.now();
  const tick = () => {
    const now = performance.now(), dt = Math.min(.05, Math.max(.001, (now - last) / 1000)), vh = window.innerHeight; last = now;
    for (let i = 0; i < waiting.length;) { const w = waiting[i], r = w.el.getBoundingClientRect(); if ((r.width || r.height) && r.top < w.share * vh) { waiting.splice(i, 1); w.fn(); } else i++; }
    for (let i = 0; i < frame.length; i++) { try { frame[i](dt); } catch (e) { frame.splice(i--, 1); if (window.console) console.error('v2: a scroll effect stopped.', e); } }
  };
  gsap.ticker.add(tick); off.push(() => gsap.ticker.remove(tick));
  return { frame, when: (el, share, fn) => waiting.push({ el, share, fn }) };
}
function rolls(root, when, reduce) {
  if (reduce) return;
  Array.from(root.querySelectorAll('[data-v2-roll]')).forEach(r => { const el = r.firstElementChild; window.gsap.set(el, { yPercent: 100, rotateX: -90 }); when(r, .9, () => window.gsap.to(el, { yPercent: 0, rotateX: 0, duration: .9, ease: 'power3.out' })); });
}

/* =====================================================================
   The eight Values: one row that travels sideways (BJ chose it on 3 Dec; the version that held the screen and stepped
   through the eight felt like a long scroll to him).
   Desktop: the screen holds while the scroll moves the row; nothing plays by time. Under 992px the row is swiped with the
   finger and nothing holds. Readers who asked for less motion, and a page where this script does not run, get the same
   cards as a plain grid (v2.css). A card's number fills from the foot as the card arrives: the first ones while the section
   rises into the window, the others as they come in from the right, each full once its whole card is in view.
   ===================================================================== */
function setupValues(root, frame, reduce, off, refresh) {
  const sec = root.querySelector('.v2-values');
  if (!sec) return;
  const run = sec.querySelector('.v2-vc-run'), view = sec.querySelector('.v2-vc-view'), track = sec.querySelector('.v2-vc-track');
  const cards = Array.from(sec.querySelectorAll('.v2-vc-card')), head = sec.querySelector('.v2-vc-head');
  const narrow = window.matchMedia('(max-width:991.98px)');
  let mode = '', wide = 0, pad = 0, travel = 0, lefts = [], cardW = 1;
  const clear = () => { track.style.transform = ''; track.style.removeProperty('--sw'); cards.forEach(c => { ['--p', '--cw', '--cx', '--vx'].forEach(k => c.style.removeProperty(k)); }); wide = 0; };
  /* phones and tablets: the line and the arrows under the row (sideBar) */
  let bar = null;
  const makeBar = () => { bar = sideBar(view, cards, 'value'); view.parentNode.insertBefore(bar.el, view.nextSibling); bar.update(); };
  const dropBar = () => { if (bar) { bar.destroy(); bar = null; } };
  /* hold: the desktop row. swipe: the row under the finger. grid: the plain cards. The page's length changes with it. */
  const setMode = m => { mode = m; clear(); view.scrollLeft = 0; sec.classList.toggle('v2-go', m !== 'grid'); if (m === 'swipe' && !bar) makeBar(); if (m !== 'swipe') dropBar(); refresh(); };
  off.push(() => { clear(); dropBar(); sec.classList.remove('v2-go'); });
  const step = () => {
    const want = narrow.matches ? 'swipe' : (reduce ? 'grid' : 'hold');
    if (want !== mode) setMode(want);
    if (mode === 'grid') return;
    const r = run.getBoundingClientRect(), vh = window.innerHeight, vw = document.documentElement.clientWidth;
    if (r.bottom < -vh || r.top > 2 * vh) return;
    let p, at;                                     /* p: how far along the row, 0 to 1. at(k): the left edge of card k in the window */
    if (mode === 'hold') {
      if (vw !== wide) { wide = vw; pad = track.offsetLeft; travel = 0; lefts = cards.map(() => pad); cardW = cards[0].offsetWidth || 1; }      /* the columns fill the row (placed below): it never travels */
      const hold = r.height - vh;
      p = hold > 0 ? clamp(-r.top / hold) : 0;
      const x = -travel * p;
      track.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      at = k => lefts[k] + x;
    } else {
      const max = view.scrollWidth - view.clientWidth, edges = cards.map(c => c.getBoundingClientRect().left);
      p = max > 0 ? clamp(view.scrollLeft / max) : 0;
      pad = parseFloat(getComputedStyle(track).paddingLeft) || 0; cardW = cards[0].offsetWidth || 1;
      at = k => edges[k];
    }
    /* arriving from below: 0 as the head of the cards enters the window, 1 well before the row is in its place */
    const up = clamp((vh * .94 - view.getBoundingClientRect().top) / (vh * .5));
    cards.forEach((c, k) => c.style.setProperty('--p', (reduce ? 1 : Math.min(up, clamp((vw - pad - at(k)) / cardW))).toFixed(3)));
    /* phones and tablets: --fi (which shows the orange mark) is 1 on the value card standing at the row's start, where a
       swipe or an arrow stops, and falls to 0 one card away (8 Dec: it sat on the next card, at the edge of the screen) */
    if (mode === 'swipe') {
      const start = view.getBoundingClientRect().left + pad, gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      cards.forEach((c, k) => c.style.setProperty('--fi', clamp(1 - Math.abs(at(k) - start) / (cardW + gap)).toFixed(3)));
      return;
    }
    /* one at a time (desktop, 4 Dec): --fi is 1 on the value being read and 0 on the others. Between two places the focus
       moves quickly and near each it rests, so a column is fully open for most of its step. */
    const F0 = p * (cards.length - 1), Fr = F0 - Math.floor(F0), F = Math.floor(F0) + (Fr < .5 ? 4 * Fr * Fr * Fr : 1 - Math.pow(-2 * Fr + 2, 3) / 2);
    const fi = cards.map((c, k) => +clamp(1 - Math.abs(k - F)).toFixed(3));
    cards.forEach((c, k) => c.style.setProperty('--fi', fi[k].toFixed(3)));
    /* where each column stands and how wide it is: what the row's own layout gave (the title panel, then the columns, 10 parts
       for the open one to 1 for a slim one, the gap between all), set as a move and a width so that nothing is pushed */
    const g = parseFloat(getComputedStyle(track).columnGap) || 0, hw = head ? head.offsetWidth : 0;
    const free = Math.max(0, track.clientWidth - hw - cards.length * g), parts = fi.reduce((s, f) => s + 1 + 9 * f, 0);
    const dpr = window.devicePixelRatio || 1, snap = v => Math.round(v * dpr) / dpr, sw = free / parts;      /* edges on whole screen pixels */
    track.style.setProperty('--sw', snap(sw) + 'px');
    let x = hw + g;
    cards.forEach((c, k) => {
      const w = free * (1 + 9 * fi[k]) / parts, l = snap(x), r = snap(x + w);
      c.style.setProperty('--cx', l + 'px'); c.style.setProperty('--cw', (r - l) + 'px'); c.style.setProperty('--vx', snap((r - l - snap(sw)) / 2) + 'px');
      x += w + g;
    });
  };
  /* if this ever fails, the cards go back to the plain grid: no reader is left with a row that does not move */
  const safe = () => { try { step(); } catch (e) { clear(); sec.classList.remove('v2-go'); throw e; } };
  safe(); frame.push(safe);
}

function setupAbout(root, off, reduce, page) {
  const $ = (s, el) => (el || root).querySelector(s), $$ = (s, el) => Array.from((el || root).querySelectorAll(s));
  const { frame, when } = clock(off);
  if (!reduce) { root.classList.add('v2-anim'); off.push(() => root.classList.remove('v2-anim')); }

  /* ---- the page turns dark as the block arrives, and light again as it leaves ----
     While the block's first screen rises into the window, the white around it fades to the block's dark; the same in reverse at
     its foot. The block and the sections above and below share the colour at every moment, so there is never an edge. */
  const mix = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
  /* the dot panel's ink, from a dark ember to amber (BJ 4 Dec: "more gradienty with different tones of orange") */
  const EMBER = ['#1e120b', '#6e2810', '#b5390e', '#e8741f', '#ffb45e'];
  let night = -1;
  const last = root.querySelector('.v2-hist') || root.querySelector('.v2-values') || root.lastElementChild;      /* the block's last section: the History (6 Dec), so the dark runs on through it */
  const dusk = () => {
    const r = root.getBoundingClientRect(), vh = window.innerHeight;
    /* turning light again starts when the block's end is 95% down the window; where the last section is shorter than the
       window, not before that section starts to leave through the top */
    const from = clamp(last.offsetHeight / vh - .05, .45, .8), to = Math.max(.08, from - .55);      /* 10 Dec (BJ: the empty space after the History): starts when the end is 80% down (was 95%) */
    const d = Math.round(Math.min(smooth(.92 * vh, .2 * vh, r.top), 1 - smooth(from * vh, to * vh, r.bottom)) * 500) / 500;
    if (d === night) return;
    night = d; page.style.setProperty('--v2-bg', mix([255, 255, 255], [11, 11, 12], d)); page.style.setProperty('--v2-bgv', mix([255, 255, 255], [11, 11, 12], d));     /* one black for the whole block (BJ 4 Dec) */ page.style.setProperty('--v2-night', d);
  };
  dusk(); frame.push(dusk);
  off.push(() => ['--v2-bg', '--v2-bgv', '--v2-night'].forEach(k => page.style.removeProperty(k)));

  /* ---- Mission to Policy: each statement draws in once as it comes into the window (never played backwards); the panel
     beside them takes the movement of the statement being read ---- */
  const sts = $$('.v2-st'), rail = $('.v2-a-rail');
  const field = window.V2Dots ? new window.V2Dots.Field($('canvas[data-v2-dots]'), 'plane', EMBER) : null;
  /* the statement titles: every letter in its own span, numbered, so they can run through orange one after another (v2.css) */
  $$('.v2-hd-j').forEach(h => { if (h.querySelector('.v2-ch')) return; chars(h).forEach((s, k, all) => { s.className = 'v2-ch'; s.style.setProperty('--k', k); s.style.setProperty('--t', all.length > 1 ? (k / (all.length - 1)).toFixed(3) : '0'); }); });
  if (field) off.push(() => field.destroy());
  /* TRY-OUT, only at ?st=b: the card of option B on the options page, with the statements chosen by hand (BJ, 7 Dec;
     v2.css). Nothing follows the scroll and nothing plays by itself. The top row and the four-part line are made here from
     the statements; a statement that is chosen is reset and draws in again, forward. */
  const tryB = window.__v2card === true || /[?&]st=b\b/.test(window.location.search), secA = $('.v2-a');      /* the card version: always on the site (the bundle sets __v2card); ?st=b in the preview */
  let bAt = -1, bTo = -1, bTimer = 0, bEn = null, bGl = null, bNo = null, bParts = [];
  /* Phones and tablets (BJ 8 Dec, his pick of three options): one card, one statement at a time, chosen with the desktop's
     named line at the top of the card; each statement has its own dots in the desktop's framed panel, which draw only while in
     the window. The card is as tall as the statement chosen (no empty space); the page below moves when another is chosen. */
  const narrowB = window.matchMedia('(max-width:991.98px)');
  const stFields = tryB && window.V2Dots ? $$('canvas[data-v2-st-dots]').map((c, k) => { const f = new window.V2Dots.Field(c, 'plane', EMBER); f.go(k, true); return f; }) : [];
  off.push(() => stFields.forEach(f => f.destroy()));
  /* the drawings' sharpness follows the device (budget, above): one watch for the desktop panel, one for the phones' panels */
  const STEPS = [[2, 30], [1.5, 30], [1, 30], [1, 20], [1, 15]], use = f => s => { f.setCap(s[0]); f.setRate(s[1]); };
  const tickD = budget(STEPS, s => { if (field) use(field)(s); }), tickP = budget(STEPS, s => stFields.forEach(f => use(f)(s)));
  window.__v2q = () => ({ panel: field ? [field.cap, field.rate] : null, phone: stFields.length ? [stFields[0].cap, stFields[0].rate] : null });      /* for the tests */
  const OUT = 460;                                  /* ms: how long the statement on show takes to leave (v2.css v2leave) */
  /* the statement on show leaves, then the chosen one comes: the swap itself */
  const swapB = () => {
    bTimer = 0; const k = bTo;
    if (bAt >= 0) sts[bAt].classList.remove('v2-cur', 'v2-on', 'v2-out');
    const st = sts[k]; st.classList.remove('v2-on', 'v2-out'); st.classList.add('v2-cur'); void st.offsetWidth; st.classList.add('v2-on'); bAt = k;
    if (stFields[k] && stFields[k].restart) stFields[k].restart();      /* phones: its lines come in from nothing */
    bEn.textContent = st.getAttribute('data-en'); bGl.textContent = (st.querySelector('.v2-rowhead .v2-jp') || {}).textContent || ''; bNo.innerHTML = '<span class="v2-n">0' + (k + 1) + '</span>';
  };
  /* choose statement k. The word in the line answers at once; a choice made while one is leaving simply becomes the next. */
  const showB = k => {
    k = (k + sts.length) % sts.length;
    if (k === (bTimer ? bTo : bAt)) return;
    bTo = k; bParts.forEach((b, j) => b.setAttribute('aria-pressed', j === k ? 'true' : 'false'));
    if (bAt < 0 || reduce) { if (bTimer) { window.clearTimeout(bTimer); } swapB(); return; }
    if (!bTimer) { sts[bAt].classList.add('v2-out'); if (stFields[bAt] && stFields[bAt].fadeOut) stFields[bAt].fadeOut(); bTimer = window.setTimeout(swapB, OUT); }
  };
  if (tryB) {
    root.classList.add('v2-b');
    const col = secA.querySelector('.v2-a-text'), el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
    const top = el('div', 'v2-btop', '<span class="v2-bgl hero-caption"></span><span class="v2-bno"><button type="button" class="v2-barrow v2-bprev" data-go="-1" aria-label="Previous statement"><span class="v2-bcaret">' + CARET + CARET + '</span></button><b class="hero-caption"></b><button type="button" class="v2-barrow" data-go="1" aria-label="Next statement"><span class="v2-bcaret">' + CARET + CARET + '</span></button></span><span class="v2-ben hero-caption"></span>');
    const prog = el('div', 'v2-bprog'); prog.setAttribute('role', 'group'); prog.setAttribute('aria-label', 'Statement');
    sts.forEach(st => { const b = el('button'); b.type = 'button'; b.textContent = st.getAttribute('data-en'); b.setAttribute('aria-pressed', 'false'); prog.appendChild(b); bParts.push(b); });
    col.insertBefore(top, col.firstChild); col.appendChild(prog);
    /* phones and tablets: every statement's caption row is as tall as the tallest of the four, so nothing below it moves when
       another statement is chosen (the label may take two lines on a narrow phone); the number stays in the middle (v2.css) */
    const fixCaps = () => {
      col.style.removeProperty('--caph');
      if (!narrowB.matches) return;
      let h = 0;
      sts.forEach(st => {
        const hide = !st.classList.contains('v2-cur'), s = st.style;
        if (hide) { s.display = 'block'; s.visibility = 'hidden'; s.position = 'absolute'; s.left = '0'; s.right = '0'; }
        h = Math.max(h, st.querySelector('.v2-rowhead').offsetHeight);
        if (hide) { s.display = s.visibility = s.position = s.left = s.right = ''; }
      });
      col.style.setProperty('--caph', h + 'px');
    };
    fixCaps(); window.addEventListener('resize', fixCaps); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixCaps);
    off.push(() => { window.removeEventListener('resize', fixCaps); col.style.removeProperty('--caph'); });
    /* the lights behind the whole dark block (v2.css .v2-amb): one small canvas, a few lines of shader. Two soft masses at
       fixed places; a slow field of noise bends them (so they flow and have no outline) and each rides up and down. Drawn
       at a sixth of the window's size, every second frame, only on a desktop and only while the block is in the window. */
    const amb = el('div', 'v2-amb', '<canvas></canvas>'); amb.setAttribute('aria-hidden', 'true'); root.insertBefore(amb, root.firstChild);
    const cv = amb.firstChild, narrowL = window.matchMedia('(max-width:991.98px)');
    const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uT; uniform vec2 uR;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= .5; } return s / .875; }
void main(){
  vec2 uv = gl_FragCoord.xy / uR; float asp = uR.x / uR.y; vec2 p = vec2(uv.x * asp, uv.y); float t = uT;
  /* the flow: two slow fields of noise push every point aside */
  vec2 w = vec2(fbm(p * 1.25 + vec2(t * .045, -t * .03)), fbm(p * 1.25 + vec2(-t * .035, t * .04) + 5.2)) - .5;
  vec2 q = p + w * .62;
  /* the two masses: places as shares of the window (y from the foot), each riding up and down and a little sideways */
  vec2 c1 = vec2((.84 + .035 * sin(t * .11)) * asp, .53 + .085 * sin(t * .16 + 1.));
  vec2 c2 = vec2((.07 + .045 * sin(t * .09 + 2.)) * asp, .28 + .075 * sin(t * .13));
  float m1 = smoothstep(1., 0., length((q - c1) / vec2(.36 * asp, .34))); m1 *= m1 * (.6 + .8 * fbm(q * 2.1 + vec2(0., t * .03)));
  float m2 = smoothstep(1., 0., length((q - c2) / vec2(.30 * asp, .27))); m2 *= m2 * (.6 + .8 * fbm(q * 2.4 + vec2(t * .025, 3.)));
  float I = .14 * m1 + .105 * m2;
  I *= 1. - smoothstep(.80, .92, uv.y);                                   /* clear of the label rows at the top of the window */
  I += (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) / 255.;              /* a grain finer than one step of grey, against bands */
  I = max(I, 0.);
  gl_FragColor = vec4(vec3(.49, .49, .525) * I, I);
}`;
    let gl = null, glTried = false, uT = null, uR = null, ambT = 0, ambN = 0, ambDrawn = false;
    const initLights = () => {
      glTried = true;
      try {
        const g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
        if (!g) throw new Error('no WebGL');
        const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
        const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
        if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
        g.useProgram(pr); const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
        const loc = g.getAttribLocation(pr, 'a'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
        uT = g.getUniformLocation(pr, 'uT'); uR = g.getUniformLocation(pr, 'uR'); gl = g;
      } catch (e) { amb.classList.add('is-css'); if (window.console) console.warn('About Us: the background lights are still (no WebGL).', e); }
    };
    frame.push(dt => {
      if (narrowL.matches) return;
      const r = root.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= window.innerHeight) return;
      if (!glTried) initLights();
      if (!gl) return;
      if (reduce) { if (ambDrawn) return; } else { ambT += dt; if (ambN++ & 1) return; }
      const w = Math.max(2, Math.round(amb.clientWidth / 6)), h = Math.max(2, Math.round(amb.clientHeight / 6));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); ambDrawn = false; }
      gl.uniform1f(uT, ambT + 40); gl.uniform2f(uR, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); ambDrawn = true;
    });
    window.__v2amb = () => ({ gl: !!gl, t: +ambT.toFixed(1), size: [cv.width, cv.height] });
    off.push(() => { if (gl) { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); gl = null; } amb.remove(); });
    bEn = top.querySelector('.v2-ben'); bGl = top.querySelector('.v2-bgl'); bNo = top.querySelector('.v2-bno b');
    const onClick = e => { const b = e.target.closest && e.target.closest('button'); if (!b || !col.contains(b)) return; if (b.hasAttribute('data-go')) showB(Math.max(0, bTimer ? bTo : bAt) + +b.getAttribute('data-go')); else if (bParts.indexOf(b) >= 0) showB(bParts.indexOf(b)); };
    const size = () => secA.style.setProperty('--bu', Math.min(document.documentElement.clientWidth / 1512, window.innerHeight / 900).toFixed(4));
    col.addEventListener('click', onClick); window.addEventListener('resize', size); size();
    off.push(() => { if (bTimer) window.clearTimeout(bTimer); col.removeEventListener('click', onClick); window.removeEventListener('resize', size); top.remove(); prog.remove(); root.classList.remove('v2-b'); secA.style.removeProperty('--bu'); sts.forEach(st => st.classList.remove('v2-cur')); });
    window.__v2b = () => ({ at: bAt, to: bTo, leaving: !!bTimer });
  }
  let cur = -1;
  frame.push(dt => {
    const vh = window.innerHeight; let i = 0;
    if (tryB && narrowB.matches) {                 /* phones: one statement at a time (BJ's pick, 8 Dec), drawn in again when chosen */
      if (bAt < 0 && secA.getBoundingClientRect().top < vh * .82) showB(0);
      const f = stFields[bAt], pr = f && f.c.getBoundingClientRect();
      if (f && pr.width && pr.bottom > 0 && pr.top < vh) { f.frame(reduce ? 0 : dt); if (!reduce) tickP(dt); }
      return;
    }
    if (tryB) { if (bAt < 0 && secA.getBoundingClientRect().top < vh * .82) showB(0); i = Math.max(0, bTimer ? bTo : bAt); }      /* the dots start towards the chosen statement at once */
    else sts.forEach((s, k) => { const t = s.getBoundingClientRect().top; if (t < vh * .5) i = k; if (t < vh * .82 && !s.classList.contains('v2-on')) s.classList.add('v2-on'); });
    if (i !== cur) { const first = cur < 0; cur = i; if (field) field.go(i, first); rail.setAttribute('data-v2-at', sts[i].getAttribute('data-en')); }      /* which statement the dots show (no caption since 4 Dec; the test reads it) */
    const r = rail.getBoundingClientRect();
    if (field && r.bottom > 0 && r.top < vh && getComputedStyle(rail).display !== 'none') { field.frame(reduce ? 0 : dt); if (!reduce) tickD(dt); }
  });

  /* ---- the eight Values: one row that travels sideways (see setupValues). Its length differs from the plain grid the page
     starts with, so the site's own scroll effects are told to measure again. ---- */
  const refresh = () => { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); if (window.lenis && window.lenis.resize) window.lenis.resize(); };
  setupValues(root, frame, reduce, off, refresh);
  /* ---- the History: the rock, read from its summit down, newest year first (hist-page.js; BJ 6 Dec). Without that script
     the years stay a plain list. ---- */
  const hist = $('.v2-hist');
  if (hist && window.V2Hist) { window.__v2hist = window.V2Hist.setup(hist, { frame, off, reduce, refresh }) || null; off.push(() => { window.__v2hist = null; }); }
  rolls(root, when, reduce);

}

/* The cards' videos, for slow connections and small phones (BJ 8 Dec). The page asks for none of them while it opens
   (preload none; every video shows a still of its first frame), and every card has two copies, one shown on the desktop and
   one on phones. Here only the copy the page shows is touched: near the window it is told its size (desktop, so a hover
   starts at once) or starts loading (phones); a phone copy plays while at least a quarter of it is in view and stops when it
   leaves. With Data Saver on, a 2G connection, or "reduce motion", the phone copies keep their stills; a hover on the desktop
   still plays (the reader asked for it). */
function cardVideos(page, off, reduce) {
  const vids = Array.from(page.querySelectorAll('video.project-video, video.project-video-m'));
  if (!vids.length || !('IntersectionObserver' in window)) return;
  const net = navigator.connection || {}, lite = !!net.saveData || /(^|-)2g$/.test(net.effectiveType || '');
  const shown = v => v.getClientRects().length > 0 && getComputedStyle(v).visibility !== 'hidden';
  const own = v => v.hasAttribute('data-v2-play');                    /* the phone copy, which plays by itself */
  const near = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (!e.isIntersecting || !shown(v)) return;
    if (own(v)) { if (!lite && !reduce && v.preload !== 'auto') v.preload = 'auto'; }
    else if (v.preload === 'none') v.preload = 'metadata';
  }), { rootMargin: '600px 0px' });
  const seen = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && e.intersectionRatio >= .25 && shown(v) && !lite && !reduce) { const go = v.play(); if (go && go.catch) go.catch(() => {}); }
    else if (!v.paused) v.pause();
  }), { threshold: [0, .25, .5] });
  vids.forEach(v => { near.observe(v); if (own(v)) seen.observe(v); });
  off.push(() => { near.disconnect(); seen.disconnect(); });
}
/* Sharpness that suits the device (BJ 8 Dec: "perform well for ... low tier phones ... without sacrificing too much on the
   quality"). While a drawing is on screen, if its frames come slower than about 42 a second for 1.5 s together (after a
   first second of grace, and each step after a step), it is drawn with fewer pixels, one step at a time down the list (2x,
   1.5x, 1x the page's pixels) and, only on a device that still cannot keep up (one without working graphics acceleration),
   fewer times a second; never back up. A device that keeps up never steps down and sees it exactly as designed.
   steps: the settings to step through; apply(s): use setting s. Returns tick(), called with each drawn frame. */
function budget(steps, apply) {
  let i = 0, t = 0, n = 0, sum = 0, grace = 1, last = 0;
  apply(steps[0]);
  return () => {                                   /* timed on the clock, not the page's capped frame time */
    const now = performance.now(), dt = (now - last) / 1000; last = now;
    if (i >= steps.length - 1 || dt > .5) return;  /* a pause (off screen, another tab) is not a slow frame */
    if (grace > 0) { grace -= dt; return; }
    sum += Math.min(dt, .1); n++; t += dt;
    if (t < 1.5) return;
    const slow = sum / n > 1 / 42; t = 0; n = 0; sum = 0;
    if (slow) { i++; apply(steps[i]); grace = 1; }
  };
}
/* A card's video plays while the pointer is anywhere on the card (BJ 10 Dec: on the MUSASHI card it paused over the two
   buttons). The site's own hover (core.js) plays a card video on mouseover OF THE VIDEO and pauses it a second after
   mouseout; the buttons, the text and the arrow sit on top of the video, so pointing at them counted as leaving it. Here
   anything inside the card keeps the video going, and leaving the card from any part of it starts the same pause. */
function cardHoverVideos(root, off) {
  const wraps = Array.from(root.querySelectorAll('.hover_video_wrapper'));
  const vids = w => Array.from(w.querySelectorAll('video.project-video')).filter(v => v.getClientRects().length);
  const say = (w, type) => vids(w).forEach(v => v.dispatchEvent(new MouseEvent(type)));
  wraps.forEach(w => {
    const over = e => { if (e.target.tagName !== 'VIDEO') say(w, 'mouseover'); };
    const out = e => { if (e.target.tagName !== 'VIDEO' && !w.contains(e.relatedTarget)) say(w, 'mouseout'); };
    w.addEventListener('mouseover', over); w.addEventListener('mouseout', out);
    off.push(() => { w.removeEventListener('mouseover', over); w.removeEventListener('mouseout', out); });
  });
}
/* A card's words fit inside the card at every width, window height and language (BJ 11 Dec: on a narrow desktop window the
   TAIMATSU STUDIO card's text ran out of its top; at tablet widths and in English several did). The text sits on the card's
   foot and the card had a fixed height. Each row of cards now gets --v2-need: the height its longest text needs (the text
   block, its distance from the foot, and a top margin as wide as the side one). v2.css makes that the cards' least height,
   so a row only grows when it must, and the cards in it stay equal. */
function cardTextFit(root, off) {
  const rows = Array.from(root.querySelectorAll('.v2-cardwrap .hover-components'));
  if (!rows.length) return;
  /* A row that grows after the page has set up (the fonts arrive late) moves everything below it, so the scroll-timed
     parts further down (the Projects titles, the Home store map) are measured again; on a resize the site does that itself. */
  let rt = 0, dead = false;
  const measure = refresh => {
    if (dead) return;
    let moved = false;
    rows.forEach(row => {
      let need = 0;
      row.querySelectorAll(':scope > .vertical-cards > .hover_video_wrapper > .hover_video-info').forEach(info => {
        const cs = getComputedStyle(info);
        need = Math.max(need, Math.ceil(info.offsetHeight + (parseFloat(cs.bottom) || 0) + Math.max(20, parseFloat(cs.left) || 0)));
      });
      if (need && Math.abs((parseFloat(row.style.getPropertyValue('--v2-need')) || 0) - need) > 1) { row.style.setProperty('--v2-need', need + 'px'); moved = true; }
    });
    if (moved && refresh && !rt) rt = setTimeout(() => { rt = 0; if (window.ScrollTrigger) window.ScrollTrigger.refresh(); if (window.lenis && window.lenis.resize) window.lenis.resize(); }, 150);
  };
  let q = 0;
  const onResize = () => { if (!q) q = requestAnimationFrame(() => { q = 0; measure(false); }); };
  measure(false);
  window.addEventListener('resize', onResize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => measure(true));
  const t = setTimeout(() => measure(true), 700);
  off.push(() => { dead = true; clearTimeout(t); clearTimeout(rt); if (q) cancelAnimationFrame(q); window.removeEventListener('resize', onResize); rows.forEach(r => r.style.removeProperty('--v2-need')); });
}
function setupBiz(root, off, reduce, page) {
  const { frame, when } = clock(off);
  rolls(root, when, reduce);
  /* The cards are the page's own: the site's script opens them on hover and starts their videos on the desktop. */
  cardVideos(page, off, reduce);
  cardHoverVideos(root, off);
  cardTextFit(root, off);
  /* EXPERIENCE and GROUP on phones: their three cards go sideways (v2.css); a thin line under each row shows the part in view
     (BJ 11 Dec; sideways rows always carry an indicator). On a wider screen the row does not scroll and the line is hidden. */
  root.querySelectorAll('section.v2-sec ~ section.v2-sec .hover-components').forEach(row => {
    const bar = document.createElement('div'), th = document.createElement('i');
    bar.className = 'v2-ind'; bar.setAttribute('aria-hidden', 'true'); bar.appendChild(th);
    row.parentNode.insertBefore(bar, row.nextSibling);
    const upd = () => {
      const max = row.scrollWidth - row.clientWidth, f = row.scrollWidth ? row.clientWidth / row.scrollWidth : 1;
      th.style.width = (f * 100).toFixed(2) + '%';
      th.style.transform = 'translateX(' + (max > 0 ? (row.scrollLeft / max) * (1 / f - 1) * 100 : 0).toFixed(2) + '%)';
      bar.style.visibility = max > 2 ? '' : 'hidden';
    };
    row.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd(); const t0 = setTimeout(upd, 400);
    off.push(() => { clearTimeout(t0); row.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); bar.remove(); });
  });

  /* Projects and Initiatives: each section stays at the top of the window while the next one slides over it; the covered
     one fades a little and moves back a little. A section taller than the window stays once its foot is in view. */
  const wrap = page.querySelector('.projects-wrapper');
  if (!wrap) return;
  const secs = Array.from(wrap.children).filter(e => e.classList.contains('initiatives-section'));
  if (secs.length < 2) return;
  const tops = secs.map(() => 0);
  const fit = () => { const vh = window.innerHeight; secs.forEach((s, i) => { tops[i] = Math.min(0, vh - s.offsetHeight); s.style.top = tops[i] + 'px'; }); };
  wrap.classList.add('v2-stack'); fit();
  window.addEventListener('resize', fit);
  off.push(() => { window.removeEventListener('resize', fit); wrap.classList.remove('v2-stack'); secs.forEach(s => { s.style.removeProperty('--v2-cover'); s.style.top = ''; s.style.visibility = ''; }); });
  const was = secs.map(() => -1);
  frame.push(() => {
    const r = wrap.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < -vh || r.top > 2 * vh) return;
    for (let i = 0; i < secs.length; i++) {
      const s = secs[i], next = secs[i + 1], h = s.offsetHeight;
      const p = next && h && !reduce ? clamp((tops[i] + h - next.getBoundingClientRect().top) / h) : 0, c = Math.round(p * 1000) / 1000;
      if (c === was[i]) continue;
      was[i] = c; s.style.setProperty('--v2-cover', c); s.style.visibility = c >= 1 ? 'hidden' : '';      /* fully covered: nothing left to draw */
    }
  });
}

/* Company page (BJ's chosen design, 11 Dec 2026; prototype o1210-company-page.html, styles company.css). The whole block
   stands inside the page's own orange section, so the orange comes and goes as it always did:
     01 the executives as a line-up (five portrait slices, the pressed one opens; phones: the row slides, his pick A2)
     02 the company profile, 03 the division managers, 04 the group leaders (title on the left, rows or cards on the right)
     05 the store managers, seven across
   Nothing is written here twice: the executives, the profile rows, the OUR DIVISIONS text and every person come from the
   page's own sections, which stay in Webflow and are hidden (company.css), in both languages. So a change made in Webflow
   (a biography, a number, a new manager in a division) shows here by itself.
   People: every person whose role says Manager or Leader, each once (a person who leads two divisions shows both), in the
   site's own member cards. Pointing at a manager or leader (a tap on a phone) shows their division and the first sentence
   of its text over the photo. */
/* The managers and leaders with a published interview (Staff Voices, the CMS collection Interviews; each interview names its
   person in Members through Member Info), keyed by the file id of that person's Members photo, as of 10 Dec: Mayu, Takeru,
   BJ, Moe, Akama, Sabrina. A new interview for a manager or leader means one more line here (read Interviews.member-info). */
const INTERVIEWS = {
  '69b8f03a79ac08e59c9b25c6': 'mayu-nakamura-1', '69b8f7d6b8c8e6bbcd1b8e6d': 'takeru-watanabe', '69b8f4d3e5870272e1b2a032': 'jack-zhu',
  '69b8fad52d333520774e0633': 'moe-matsuda', '69b8f96d3e2231827acd00c4': 'yunosuke-darrell-akama', '69ba835f230330b4f5523a70': 'sabrina-nojiri',
};
const IV_ARROW = '<svg width="1rem" height="1rem" viewBox="0 0 137 113" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268" stroke="currentColor" stroke-width="12"/></svg>';
/* where the face is in a portrait that is wider than the others, so a narrow slice still shows it (keyed by the file id) */
const EXEC_FACE = { '693f690e3f63d50135252532': '53% 0' };
function setupCompany(root, off, reduce, page) {
  const en = /^\/en(\/|$)/.test(window.location.pathname);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const txt = e => (e ? e.textContent : '').replace(/[\u200B\u200C\u200D\uFEFF]/g, '').replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
  const two = n => String(n).padStart(2, '0');
  const title = t => (/[a-z]/.test(t) ? t : t.toLowerCase().replace(/(^|[\s(])([a-z])/g, (m, a, b) => a + b.toUpperCase()));      /* "COMPANY NAME" as "Company Name" */
  const phone = window.matchMedia('(max-width:767px)');
  page.classList.add('v2-k-company');
  off.push(() => page.classList.remove('v2-k-company'));

  /* ---- what the page itself says ---- */
  const tops = Array.from(page.children).filter(s => s.matches && s.matches('section.section'));
  const execs = [];
  let profile = null;
  tops.forEach(s => {
    const row = s.querySelector('.grid-12-columns'), text = row && row.querySelector('.section-content'), h3 = text && text.querySelector('h3');
    if (h3 && /[｜|]/.test(h3.textContent)) {
      const parts = txt(h3).split(/\s*[｜|]\s*/), tt = text.querySelectorAll('.section-title .section-title-text');
      const a = Array.from(text.querySelectorAll('.section-bottom a[href]')).find(x => !x.closest('.hidden') && !x.closest('.w-condition-invisible'));
      const im = row.querySelector('img.about-image') || row.querySelector('img');
      execs.push({ role: parts[0], name: parts.slice(1).join(' '), label: txt(tt[0]), kanji: txt(tt[1]),
        bio: Array.from(text.querySelectorAll('.section-bottom p')).map(txt).filter(Boolean),
        more: a ? { href: a.getAttribute('href'), text: txt(a.querySelector('.button-text-front')) || (en ? 'View article' : '記事をみる') } : null,
        src: im ? im.getAttribute('src') : '', srcset: im ? im.getAttribute('srcset') || '' : '' });
    } else if (s.querySelector('.service-item')) {
      profile = { label: txt(s.querySelector('.section-title-text')), rows: Array.from(s.querySelectorAll('.service-item')).map(r => {
        const t = txt(r.querySelector('.service-title')).split(/\s*[｜|]\s*/);
        return { a: t[0], b: t[1] || '', v: txt(r.querySelector('.service-text')) }; }).filter(r => r.a && r.v) };
    }
  });
  const head = page.querySelector('.orange-section>section.section.orange.no-padding.top-padding');
  const intro = head ? txt(head.querySelector('p')) : '';
  const secs = Array.from(page.querySelectorAll('section[data-v2-old]')).filter(s => s.querySelector('.team-title'));
  if (!execs.length && !secs.length) return;
  const lead = /\b(manager|leader)\b/i;
  const first = t => { t = (t || '').replace(/\s+/g, ' ').trim(); const m = t.match(en ? /^.*?[.!?](\s|$)/ : /^.*?。/); return (m ? m[0] : t).trim(); };
  const people = [], stores = [];
  secs.forEach(s => {
    const name = txt(s.querySelector('.section-title-text'));
    const para = Array.from(s.querySelectorAll('p')).find(p => p.textContent.trim().length > 40);
    const div = { name, line: para ? first(para.textContent) : '' };
    s.querySelectorAll('.team-title').forEach(h => {
      const card = h.closest('.member-card') || h.parentElement;
      const roleEl = card.querySelector('.team-role') || h.nextElementSibling, role = roleEl ? roleEl.textContent.trim() : '';
      const img = card.querySelector('img'), key = (img && img.getAttribute('src')) || h.textContent.trim();
      if (s.id === 'Store-Managers') { stores.push({ card, roleEl, role, divs: [div] }); return; }
      if (!lead.test(role)) return;
      const had = people.find(x => x.key === key);
      if (had) { had.roles.push(role); had.divs.push(div); } else people.push({ card, roleEl, role, roles: [role], key, divs: [div] });
    });
  });
  /* A division head whose division has no section on the page yet (HR org chart of 25 Nov; BJ 10 Dec sent Suzuki-san's
     photo). His card is a copy of a manager's card with his photo and title. It steps aside by itself as soon as the page has
     an Internal Control section of its own (a CMS division and its list), so he is never shown twice. */
  const EXTRA = [{ name: 'Suzuki', role: 'Internal Control Division Manager', div: 'Internal Control Division',
    img: 'https://cdn.prod.website-files.com/68edcfe95180e579dd4518d4/6b1a529dda0b4def3507dcb3_suzuki-internal-control.webp' }];
  EXTRA.forEach(x => {
    if (!people.length || people.some(p => p.roles.some(r => r.indexOf(x.div.replace(' Division', '')) >= 0))) return;
    const card = people[0].card.cloneNode(true);
    const h = card.querySelector('.team-title'), r = card.querySelector('.team-role') || h.nextElementSibling, im = card.querySelector('img');
    h.textContent = x.name; if (r) r.textContent = x.role;
    if (im) { im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.src = x.img; im.alt = x.name + ', ' + x.role; }
    people.push({ card, roleEl: r, role: x.role, roles: [x.role], key: x.img, divs: [{ name: x.div, line: '' }] });
  });
  const joined = roles => {
    const tail = ' Division Manager';
    return roles.every(r => r.endsWith(tail)) ? roles.map(r => r.slice(0, -tail.length)).join(' & ') + tail : roles.join(' / ');
  };
  /* store = a store manager's card (BJ 10 Dec, option A): one size down from the leaders, no text over the photo, and the
     store alone under the name ("Kyoto Sanjo", not "Kyoto Sanjo Store Manager"; the title above already says it). The
     Members CMS keeps the full title from the company org chart. */
  const make = (p, store) => {
    const c = p.card.cloneNode(true);
    c.classList.add('v2-person');
    /* the name one heading level up (h4 to h3; it looks the same): it sits right under its part's heading */
    const t4 = c.querySelector('h4.team-title');
    if (t4) { const h3 = document.createElement('h3'); Array.from(t4.attributes).forEach(a => h3.setAttribute(a.name, a.value)); h3.innerHTML = t4.innerHTML; t4.parentNode.replaceChild(h3, t4); }
    const role = c.querySelector('.team-role') || c.querySelector('.team-title').nextElementSibling;
    if (store) {
      if (role) role.textContent = role.textContent.trim().replace(/\s+Store Manager$/i, '');
    } else {
      c.setAttribute('tabindex', '0');
      if (role && p.roles && p.roles.length > 1) role.textContent = joined(p.roles);
      const wrap = c.querySelector('.team-image-wrapper') || c;
      const cov = document.createElement('div'); cov.className = 'v2-cov'; cov.setAttribute('aria-hidden', 'true');
      cov.innerHTML = p.divs.map(d => '<b>' + esc(d.name) + '</b>' + (d.line ? '<span>' + esc(d.line) + '</span>' : '')).join('');
      wrap.appendChild(cov);
    }
    c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    /* the photo's real width in its grid (performance check, 10 Dec; new widths 11 Dec): the cards come from the old
       full-width layout and told the browser 940px, so phones fetched the full-size originals for a small picture.
       Managers and leaders: three across in two thirds of the page (two on tablets and phones); store managers: seven
       across (five on tablets, three on phones). */
    const im = c.querySelector('img');
    if (im && im.getAttribute('srcset')) im.setAttribute('sizes', store ? '(max-width: 767px) 30vw, (max-width: 991px) 19vw, 13vw' : '(max-width: 767px) 160px, (max-width: 991px) 30vw, 21vw');
    // a photo with no description gets the person's name and title (screen readers and search; content check 10 Dec)
    if (im && !(im.getAttribute('alt') || '').trim()) {
      const nm = (c.querySelector('.team-title') || {}).textContent || '', rl = role ? role.textContent.trim() : '';
      im.setAttribute('alt', nm.trim() + (rl ? ', ' + rl : ''));
    }
    const fid = !store && im && (im.getAttribute('src') || '').match(/\/([0-9a-f]{24})_/), slug = fid && INTERVIEWS[fid[1]];
    return slug ? linked(c, slug) : c;
  };
  /* BJ 10 Dec, option A of three (o1210-interview-links.html): a manager or leader with a published interview has a card that
     opens it. The whole card is the link, the Business cards' diagonal arrow stands beside the name and moves the same way on
     pointing; the photo still shows the division text. Phones: the name and role open it, a tap on the photo still shows the
     text. Same tab, so the site's own page change carries the visitor there (as the executives' "View article"). */
  const linked = (c, slug) => {
    const a = document.createElement('a');
    a.className = c.className + ' v2-iv';
    a.href = (en ? '/en' : '') + '/interviews/' + slug;
    const nm = ((c.querySelector('.team-title') || {}).textContent || '').trim(), rl = ((c.querySelector('.team-role') || {}).textContent || '').trim();
    a.setAttribute('aria-label', nm + (rl ? ', ' + rl : '') + (en ? ': read the interview' : '：インタビューを読む'));
    while (c.firstChild) a.appendChild(c.firstChild);
    const h = a.querySelector('.team-title');
    if (h) {
      const row = document.createElement('div'); row.className = 'v2-nrow';
      h.parentNode.insertBefore(row, h); row.appendChild(h);
      row.insertAdjacentHTML('beforeend', '<span class="v2-iar" aria-hidden="true"><i class="v2-i1">' + IV_ARROW + '</i><i class="v2-i2">' + IV_ARROW + '</i></span>');
    }
    return a;
  };

  /* ---- the block ---- */
  /* what each part is called: the Japanese label, the number, the English word (English pages: a short line in place of the
     Japanese label, as on About Us). The profile's label is the page's own. */
  const W = en ? { lead: 'Our Executives', man: 'Who Leads Each Division', grp: 'Who Leads Each Group', sto: 'Who Runs Each Store', prof: 'Company Overview' }
               : { lead: '役員', man: '責任者', grp: 'グループ長', sto: '店長', prof: '会社概要' };
  let no = 0;
  /* a part without a big title of its own names itself with its caption label, as a heading: the page's headings then step
     down in order (Lighthouse, 11 Dec: names sat under no section heading); it looks the same as the other labels */
  const cap = (label, word, cls, heading) => '<div class="v2c-cap' + (cls ? ' ' + cls : '') + '">' + (heading ? '<h2 class="v2c-capl">' + esc(label) + '</h2>' : '<span>' + esc(label) + '</span>')
    + '<b>' + two(++no) + '</b><span>' + esc(word) + '</span></div>';
  const ARROW = '<span class="v2c-dar" aria-hidden="true">' + IV_ARROW + IV_ARROW + '</span>';
  const chars = s => Array.from(s).map((c, i) => '<span style="--k:' + i + '">' + esc(c) + '</span>').join('');
  const exHead = e => '<div class="v2c-role"><i class="v2c-mk"></i>' + chars(e.role) + '</div><h3 class="v2c-nm">' + esc(e.name) + '</h3>'
    + (e.label && e.label !== e.role ? '<div class="v2c-jp">' + esc(e.label) + '\u3000' + esc(e.kanji) + '</div>' : '');
  const exBio = e => '<div class="v2c-bio">' + e.bio.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>';
  /* an executive's article: the page links the live domain's Japanese article even on the English page; English pages now
     open the English article (it exists at /en/blog-posts/...; reviewer 11 Dec), and a link to this site stays on the site
     the visitor is on (staging stays on staging) */
  const artHref = h => { let u = h; try { const x = new URL(h, location.href); if (/(^|\.)tai-matsu\.jp$/.test(x.hostname) || x.hostname === location.hostname) u = x.pathname + x.search + x.hash; } catch (err) {}
    return en && /^\/blog-posts\//.test(u) ? '/en' + u : u; };
  const exMore = e => (e.more ? '<a class="v2c-tl" href="' + esc(artHref(e.more.href)) + '">' + esc(e.more.text) + ARROW + '</a>' : '');
  const exImg = e => { const id = (e.src.match(/\/([0-9a-f]{24})_/) || [])[1];
    return '<img alt="' + esc(e.name + ', ' + e.role) + '" src="' + esc(e.src) + '"' + (e.srcset ? ' srcset="' + esc(e.srcset) + '" sizes="(max-width: 767px) 300px, 360px"' : '') + ' decoding="async" style="--pos:' + (EXEC_FACE[id] || '50% 0') + '">'; };
  const box = document.createElement('div');
  box.className = 'v2-co v2c' + (en ? ' v2c-en' : '');
  let html = '';
  if (execs.length) {
    html += '<section class="v2c-lead v2c-sec">' + cap(W.lead, 'Leadership', '', true)
      + '<div class="v2c-ind">' + execs.map((e, i) => '<button type="button" data-i="' + i + '" aria-label="' + esc(e.role + ', ' + e.name) + '"><span>' + esc(e.role) + '</span></button>').join('') + '</div>'
      + '<div class="v2c-band">' + execs.map((e, i) => '<div class="v2c-col" data-i="' + i + '" style="--k:' + i + '" role="button" tabindex="0" aria-label="' + esc(e.role + ', ' + e.name) + '"><div class="v2c-ph">' + exImg(e) + '</div>'
        + '<div class="v2c-lb"><b>' + esc(e.role) + '</b><span>' + esc(en ? e.name : e.kanji.replace(/\s+/g, '')) + '</span></div>'
        + '<div class="v2c-tx">' + exHead(e) + exBio(e) + exMore(e) + '</div></div>').join('') + '</div>'
      + '<div class="v2c-mtx">' + execs.map((e, i) => '<div class="v2c-mt" data-i="' + i + '">' + exHead(e) + exBio(e) + exMore(e) + '</div>').join('') + '</div></section>';
  }
  if (profile && profile.rows.length) {
    const label = profile.label && !/^company\b/i.test(profile.label) ? profile.label : W.prof;
    /* the address: its building on a line of its own (Japanese) */
    const val = v => esc(v).replace(' 晴海トリトン', '<br>晴海トリトン').replace(' オフィスタワー', ' <br class="v2c-pbr">オフィスタワー');
    html += '<section class="v2c-prof v2c-sec">' + cap(label, 'Profile') + '<div class="v2c-g12"><h2 class="v2c-big v2c-rv">Company<br>Profile</h2><div class="v2c-tblw v2c-rv" style="--d:120"><dl class="v2c-tbl">'
      + profile.rows.map(r => '<div><dt>' + (r.b ? esc(r.a) + '<i>' + esc(title(r.b)) + '</i>' : esc(title(r.a))) + '</dt><dd>' + val(r.v) + '</dd></div>').join('') + '</dl></div></div></section>';
  }
  box.innerHTML = html;
  /* BJ 10 Dec: managers and leaders each in their own part, managers first, same cards; then the store managers */
  const managers = people.filter(p => p.roles.some(r => /\bmanager\b/i.test(r)));
  const leaders = people.filter(p => managers.indexOf(p) < 0);
  const part = (list, label, word, kind) => {
    if (!list.length) return;
    const s = document.createElement('section');
    s.className = 'v2c-sec' + (kind === 'store' ? '' : ' v2c-div') + (kind === 'leaders' ? ' v2c-div2' : '');
    s.innerHTML = cap(label, word, kind === 'managers' ? 'v2c-stick' : '', kind !== 'managers');
    const g = document.createElement('div');
    g.className = 'v2-co-grid' + (kind === 'store' ? ' v2-co-stores' : ' v2c-pgrid');
    list.forEach((p, i) => { const c = make(p, kind === 'store'); c.style.setProperty('--d', kind === 'store' ? (i % 7) * 50 : (i % 3) * 90); g.appendChild(c); });
    if (kind === 'store') s.appendChild(g);
    else {
      const w = document.createElement('div'); w.className = 'v2c-g12';
      if (kind === 'managers') w.innerHTML = '<div class="v2c-side v2c-rv"><h2 class="v2c-big">Our<br>Divisions</h2>' + (intro ? '<p class="v2c-leadp">' + esc(intro) + '</p>' : '') + '</div>';
      w.appendChild(g); s.appendChild(w);
    }
    box.appendChild(s);
  };
  part(managers, W.man, 'Division Managers', 'managers');
  part(leaders, W.grp, 'Group Leaders', 'leaders');
  part(stores, W.sto, 'Store Managers', 'store');
  const firstSec = box.querySelector('.v2c-sec'); if (firstSec) firstSec.classList.add('v2c-first');
  root.appendChild(box);
  off.push(() => { if (box.parentNode) box.parentNode.removeChild(box); });

  /* the page's own CONTACT caption counts on from the parts above; the hero's Scroll Down lands on the block */
  const cn = Array.from(page.children).filter(s => s.matches && s.matches('.section-top.taimatsu-home')).map(s => s.querySelector('.section-title-number'))[0];
  if (cn) { const was = cn.textContent; cn.textContent = two(no + 1); off.push(() => { cn.textContent = was; }); }
  const anchors = Array.from(page.querySelectorAll('section#Scroll-down'));
  if (anchors.length && !root.id) { anchors.forEach(a => a.removeAttribute('id')); root.id = 'Scroll-down'; off.push(() => { root.removeAttribute('id'); anchors.forEach(a => { a.id = 'Scroll-down'; }); }); }

  /* ---- the line-up ---- */
  const band = box.querySelector('.v2c-band');
  let showLead = () => {}, sizeLead = () => {};
  if (band) {
    const cols = Array.from(band.querySelectorAll('.v2c-col')), n = cols.length, texts = Array.from(box.querySelectorAll('.v2c-mt')), ind = Array.from(box.querySelectorAll('.v2c-ind button'));
    const unit = () => (phone.matches ? 16 : Math.max(12.8, Math.min(18.88, window.innerWidth * .010582, window.innerHeight * .017778)));
    let now = 0;
    /* phones: three people in view, each whole: the chosen one between its two neighbours (the first and the last at the
       row's ends). The chosen one takes the width the two neighbours leave, so nothing is cut at the screen's edges (a
       sliver of a photo read as a stray line, and at 360 a third slice was cut in half; reviewer 11 Dec) */
    const slide = i => { if (!phone.matches) { band.style.transform = ''; return; } const cw = 3.75 * unit(), k = Math.max(0, Math.min(n - 3, i - 1));
      band.style.transform = 'translateX(' + (-k * (cw + 2)).toFixed(1) + 'px)'; };
    /* The open column's text gets the width it will have, and the photograph the step it needs to sit centred behind a
       closed slice (and, on phones, in the open one too, which is narrower than the photograph); all in the row's own terms,
       so nothing is measured while it moves. A narrower window gets slimmer slices. Then, where a biography does not fit
       its column, the text steps down in size (twice at most). */
    const fit = () => { box.classList.remove('v2c-t1', 'v2c-t2'); band.style.removeProperty('--bh'); if (phone.matches) return;
      const overflow = t => t.scrollHeight > t.clientHeight + 1;
      /* packed: the biography has met the title (the free space between them is gone), which reads as crowded although
         nothing is cut; step down then too (reviewer 12 Dec, short windows such as 1280 x 600) */
      const packed = t => { const bio = t.querySelector('.v2c-bio'), above = bio && bio.previousElementSibling;
        return !!(t.clientHeight && bio && above) && bio.offsetTop - (above.offsetTop + above.offsetHeight) < .8 * unit(); };
      const over = () => cols.some(c => overflow(c.querySelector('.v2c-tx')));
      const tight = () => cols.some(c => { const t = c.querySelector('.v2c-tx'); return overflow(t) || packed(t); });
      if (tight()) { box.classList.add('v2c-t1'); if (tight()) box.classList.add('v2c-t2'); }
      /* still too long for the window (a short, narrow one): the line-up grows to the longest text, never cuts it */
      if (over()) band.style.setProperty('--bh', Math.ceil(Math.max(...cols.map(c => c.querySelector('.v2c-tx').scrollHeight)) + 2) + 'px'); };
    sizeLead = () => { const r = unit(), w = window.innerWidth, free = band.clientWidth - 2 * (n - 1);
      let closed, wide, op = w >= 1200 ? 5.7 : w >= 992 ? 6.6 : 8.2, phw;
      if (phone.matches) { closed = 3.75 * r; wide = Math.max(12 * r, band.parentNode.clientWidth - 2 * (closed + 2)); phw = Math.max(wide, 28 * r / 1.5);
        band.style.setProperty('--ow', wide.toFixed(1) + 'px'); band.style.setProperty('--phw', phw.toFixed(1) + 'px'); }
      else { band.style.removeProperty('--ow'); band.style.removeProperty('--phw'); phw = cols[0].querySelector('.v2c-ph').offsetWidth; closed = free / (op + n - 1); wide = closed * op; }
      band.style.setProperty('--open', op); band.style.setProperty('--txw', Math.max(160, wide - phw) + 'px'); band.style.setProperty('--shift', ((closed - phw) / 2).toFixed(1) + 'px');
      band.style.setProperty('--shiftOn', phone.matches ? ((wide - phw) / 2).toFixed(1) + 'px' : '0px'); slide(now); fit(); };
    showLead = i => { now = i;
      cols.forEach((c, k) => { c.classList.toggle('v2c-on', k === i); c.setAttribute('aria-expanded', k === i ? 'true' : 'false'); c.scrollLeft = 0; const tx = c.querySelector('.v2c-tx'); if (tx) tx.inert = k !== i; });
      texts.forEach((t, k) => { t.classList.toggle('v2c-on', k === i); t.inert = k !== i; }); ind.forEach((b, k) => b.classList.toggle('v2c-on', k === i)); slide(i); };
    const press = e => { const c = e.target.closest('.v2c-col'); if (c && !c.classList.contains('v2c-on')) showLead(+c.getAttribute('data-i')); };
    band.addEventListener('click', press);
    /* by keyboard too: Tab reaches each person, Enter or Space opens them */
    band.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('v2c-col')) { e.preventDefault(); press(e); } });
    ind.forEach((b, k) => b.addEventListener('click', () => showLead(k)));
    showLead(0); sizeLead();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (box.parentNode) sizeLead(); });
  }

  /* the text over a person's photo must never be cut: smaller lines where it does not fit, then the division names alone */
  const fitCov = () => box.querySelectorAll('.v2-cov').forEach(c => {
    c.classList.remove('v2-tight', 'v2-short');
    if (c.scrollHeight > c.clientHeight + 1) c.classList.add('v2-tight');
    if (c.scrollHeight > c.clientHeight + 1) c.classList.add('v2-short');
  });
  let fitT = 0;
  const refit = () => { clearTimeout(fitT); fitT = setTimeout(() => { sizeLead(); fitCov(); }, 120); };
  fitCov();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCov);
  window.addEventListener('resize', refit);
  off.push(() => { clearTimeout(fitT); window.removeEventListener('resize', refit); });

  /* The people's photos are fetched before their part arrives, from two windows away: the site's cards ask for them only
     when they are almost in view, and on a slow connection a card then came up empty (seen 11 Dec on a busy line). */
  const lazy = Array.from(box.querySelectorAll('.v2-person img[loading="lazy"]'));
  if (lazy.length && window.IntersectionObserver) {
    const early = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.loading = 'eager'; early.unobserve(e.target); } }), { rootMargin: '200% 0px 200% 0px' });
    lazy.forEach(i => early.observe(i));
    off.push(() => early.disconnect());
  }
  /* things come in once, as they reach the window */
  const seen = e => e.classList.add('v2c-in');
  const targets = Array.from(box.querySelectorAll('.v2c-rv,.v2-person,.v2c-band'));
  if (reduce || !window.IntersectionObserver) targets.forEach(seen);
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(e => io.observe(e));
    off.push(() => io.disconnect());
  }

  /* the orange layer of the page (Webflow shows and hides it): a barely visible dark blur that moves slowly, and the grain */
  const layer = page.querySelector('.orange-section .background-color');
  let draw = null;
  if (layer) {
    const amb = document.createElement('canvas'); amb.className = 'v2c-amb'; amb.setAttribute('aria-hidden', 'true');
    const grain = document.createElement('div'); grain.className = 'v2c-grain'; grain.setAttribute('aria-hidden', 'true');
    layer.appendChild(amb); layer.appendChild(grain);
    off.push(() => { [amb, grain].forEach(e => { if (e.parentNode) e.parentNode.removeChild(e); }); });
    if (!reduce) draw = companyBlur(amb, () => !phone.matches && layer.style.display !== 'none' && layer.style.opacity !== '0' && !!layer.style.display);
  }
  /* the caption row that stays at the top paints its ground only while it is there; and the page is marked while it is
     orange (v2-k-orange), for the things outside the block that were made for a white page (the hero's slider buttons) */
  const sticky = Array.from(box.querySelectorAll('.v2c-cap.v2c-stick'));
  let raf = 0, last = performance.now(), orange = null;
  /* the root is marked too: on an iPhone the page runs on under Safari's status bar and bottom toolbar, where the page's
     fixed orange layer does not reach, so those strips stayed white while the page was orange (BJ's iPhone, 11 Dec) */
  const rootEl = document.documentElement;
  rootEl.classList.add('v2-k-co');
  off.push(() => { page.classList.remove('v2-k-orange'); rootEl.classList.remove('v2-k-orange', 'v2-k-co'); });
  const tick = t => { const dt = Math.min(.1, (t - last) / 1000); last = t;
    const os = page.querySelector('.orange-section'), q = os ? os.getBoundingClientRect() : null, vh = window.innerHeight;
    const o = (!!layer && layer.style.display !== 'none' && parseFloat(layer.style.opacity || '0') > .5) || (!!q && q.top < vh * .67 && q.bottom > vh * .3);
    if (o !== orange) { orange = o; page.classList.toggle('v2-k-orange', o); rootEl.classList.toggle('v2-k-orange', o); }
    sticky.forEach(c => { const r = c.getBoundingClientRect(), s = c.parentNode.getBoundingClientRect(); c.classList.toggle('v2c-stuck', r.top <= .5 && s.top < -1); });
    if (draw) draw(dt);
    raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  off.push(() => cancelAnimationFrame(raf));

  /* phones and tablets: a tap shows the text over a photo, a second tap or a tap elsewhere hides it. On a card that opens an
     interview, only the photo does that; its name and role open the interview. */
  const tap = e => {
    if (window.matchMedia('(hover: hover)').matches) return;
    const card = e.target.closest && e.target.closest('.v2-person'), mine = card && root.contains(card);
    const iv = mine && card.classList.contains('v2-iv');
    if (iv && !e.target.closest('.team-image-wrapper')) return;          // the name and role: the link opens the interview
    root.querySelectorAll('.v2-person.v2-on').forEach(x => { if (x !== card) x.classList.remove('v2-on'); });
    if (!mine) return;
    /* the photo of a card that is a link shows its text instead of opening it: stopped here, in the capture phase, before
       the site's page change (Barba, listening on the document) takes the tap as a click on the link */
    if (iv) { e.preventDefault(); e.stopPropagation(); }
    card.classList.toggle('v2-on');
  };
  document.addEventListener('click', tap, true);
  off.push(() => document.removeEventListener('click', tap, true));
}
/* The dark blur behind the Company block: the About Us background lights' drawing, in black and at about a third of their
   strength (BJ 11 Dec: "lighten it substantially so it's barely visible. I do like the dynamic movement"). Drawn small and
   stretched, every other frame, and only while the orange layer shows. */
function companyBlur(cv, showing) {
  let gl = null, uT, uR, t = 0, n = 0;
  const FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform float uT; uniform vec2 uR;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float noise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }',
    'float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= .5; } return s / .875; }',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / uR; float asp = uR.x / uR.y; vec2 p = vec2(uv.x * asp, uv.y); float t = uT;',
    '  vec2 w = vec2(fbm(p * 1.25 + vec2(t * .045, -t * .03)), fbm(p * 1.25 + vec2(-t * .035, t * .04) + 5.2)) - .5;',
    '  vec2 q = p + w * .62;',
    '  vec2 c1 = vec2((.84 + .035 * sin(t * .11)) * asp, .53 + .085 * sin(t * .16 + 1.));',
    '  vec2 c2 = vec2((.07 + .045 * sin(t * .09 + 2.)) * asp, .28 + .075 * sin(t * .13));',
    '  float m1 = smoothstep(1., 0., length((q - c1) / vec2(.47 * asp, .46))); m1 *= m1 * (.6 + .8 * fbm(q * 2.1 + vec2(0., t * .03)));',
    '  float m2 = smoothstep(1., 0., length((q - c2) / vec2(.40 * asp, .37))); m2 *= m2 * (.6 + .8 * fbm(q * 2.4 + vec2(t * .025, 3.)));',
    '  float I = .075 * m1 + .06 * m2;',
    '  I *= 1. - smoothstep(.80, .92, uv.y);',
    '  I += (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) / 255.;',
    '  I = max(I, 0.);',
    '  gl_FragColor = vec4(0., 0., 0., I);',
    '}'].join('\n');
  try {
    const g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); return o; };
    const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
    g.useProgram(pr); const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(pr, 'a'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    uT = g.getUniformLocation(pr, 'uT'); uR = g.getUniformLocation(pr, 'uR'); gl = g;
  } catch (e) { return null; }
  return dt => { if (!gl || !showing()) return; t += dt; if (n++ & 1) return;
    const w = Math.max(2, Math.round(cv.clientWidth / 6)), h = Math.max(2, Math.round(cv.clientHeight / 6));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform1f(uT, t + 40); gl.uniform2f(uR, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
}

/* =====================================================================
   Part 3. Starting, and starting again after a page change
   ===================================================================== */
/* About Us is dark (BJ chose it on 2 Dec); Business keeps the site's white, the look its cards are made for.
   For a quick comparison a look can still be forced from the address: ?skin=white or ?skin=dark. */
function skinFor(kind) { const q = /[?&]skin=(white|dark)/.exec(window.location.search); return q ? q[1] : (kind === 'about' ? 'dark' : 'white'); }

/* ---- Recruitment and credentials, Home and Recruit, both languages (BJ 12 Dec, "Two doors", picked from three layouts after
   he called the section "one of the ugliest" on 11 Dec). Built from the page's own content, which stays in Webflow and is
   hidden: the two recruitment cards (their words, links and photos) and the S認証 / 100億宣言 block (logos and words), so
   both are still edited in Webflow. The label row is the page's own (on Home a copy of NEWS's, which becomes 05). Home has
   no line of its own under the title, so it carries the Recruit page's (kept here in both languages; on Recruit it is read
   from the page). The link to the Recruit page is the site's own, moved in. Nothing moves but the arrows and a slow
   enlargement of a photo while it is pointed at. ---- */
const REC_LINE = {
  ja: '私たちTAIMATSU株式会社では、伝統と革新を重視する情熱的なメンバーを探しています。新しいアイデアと視点をもたらすことができる人材が必要です。',
  en: 'We at TAIMATSU Co., Ltd., are looking for passionate members who value tradition and innovation. We need people who can bring new ideas and perspectives.'
};
/* its styles travel with it: the Recruit page does not load the package's stylesheet (loading it there woke an unrelated
   error in Safari's engine), and the site already has both fonts */
const REC_CSS = `/* ---- Recruitment and credentials, Home and Recruit (BJ 12 Dec, "Two doors"; built by v2.js recruitBlock): the heading in
   the site's own classes (label row, 12-column heading grid, title in its title column, the line and the Recruit page link
   under it); the two recruitment routes as wide photos with their words under them; the two credentials as a quiet band
   under a thin line, each logo in the same box so both texts start level. ---- */
.v2-rec{--pad:1.875rem;--jp:"Zen Kaku Gothic New","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;position:relative;display:block;padding-bottom:0;color:#000}
.v2-rec-head{margin-left:var(--pad);margin-right:var(--pad)}
.v2-rec-head .section-title{margin-top:0}
.v2-rec-hc{grid-column:3/13;min-width:0}
.v2-rec-link .project-button{margin-top:2rem;max-width:20rem}
.v2-rec *{box-sizing:border-box}
.v2-rec a{color:inherit;text-decoration:none}
.v2-rec-doors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:2rem;margin:0 var(--pad)}
.v2-rec-door{display:block;min-width:0}
.v2-rec-ph{position:relative;display:block;aspect-ratio:16/9;overflow:hidden;background:#141414}
.v2-rec-ph img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform 1.4s cubic-bezier(.16,1,.3,1)}
.v2-rec-door:hover .v2-rec-ph img{transform:scale(1.03)}
.v2-rec-cap{display:grid;grid-template-columns:minmax(0,1fr) 1rem;column-gap:1rem;padding-top:1.3rem}
/* type: the site's own styles (BJ 12 Dec consolidation): names as the news card titles (blog-item-title), the English under a
   Japanese name as the card label (project--initiative-subtitle), lines and credentials as the card texts
   (project--initiative-texts) */
.v2-rec-nm{grid-column:1;font:500 26px/36px Inter,sans-serif;letter-spacing:-1.09px}
.v2-rec-sub{grid-column:1;margin-top:.45rem;font:700 14px/14px Inter,sans-serif;letter-spacing:-.63px;color:#767676}
.v2-rec-ln{grid-column:1;margin-top:.75rem;font:300 14px/30.8px Inter,sans-serif;letter-spacing:-.63px}
.v2-rec-ar{grid-column:2;grid-row:1;align-self:center;position:relative;display:block;width:1rem;height:1rem;overflow:hidden;transform:rotate(-45deg)}
.v2-rec-ar i{position:absolute;inset:0;display:flex;align-items:center;will-change:transform;backface-visibility:hidden}
.v2-rec-ar svg{display:block;width:1rem;height:1rem}
.v2-rec-ar i+i{transform:translateX(-100%)}
.v2-rec-door:hover .v2-rec-ar i:first-child{transform:translateX(100%);transition:transform 1s cubic-bezier(.645,.045,.355,1)}
.v2-rec-door:hover .v2-rec-ar i+i{transform:translateX(0);transition:transform 1s cubic-bezier(.645,.045,.355,1)}
.v2-rec-door:focus-visible{outline:2px solid #e8741f;outline-offset:4px}
.v2-rec-band{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:2rem;margin:4.5rem var(--pad) 0;padding-top:2.25rem;border-top:1px solid rgba(0,0,0,.14)}
.v2-rec-cr{display:grid;grid-template-columns:5.5rem minmax(0,1fr);column-gap:1.75rem;align-items:start;align-content:start}
.v2-rec-lg{display:flex;align-items:flex-start;height:5.5rem}
.v2-rec-lg img{display:block;width:auto;height:auto;max-width:5.5rem;max-height:100%;object-fit:contain}
.v2-rec-ct{margin:0;max-width:32em;font:300 14px/30.8px Inter,sans-serif;letter-spacing:-.63px;color:#1c1c1c;line-break:strict;word-break:auto-phrase;text-wrap:pretty}
@media (max-width:991px){
  .v2-rec-hc{grid-column:1/13}
  .v2-rec-band{grid-template-columns:minmax(0,1fr);row-gap:2.25rem}
}
@media (max-width:767px){
  .v2-rec{--pad:1.25rem}
  .v2-rec-doors{grid-template-columns:minmax(0,1fr);row-gap:2.75rem}
  .v2-rec-ph{aspect-ratio:4/3}
  .v2-rec-band{margin-top:3.5rem}
  /* the logo above its words, which get the full width */
  .v2-rec-cr{grid-template-columns:minmax(0,1fr)}
  .v2-rec-lg{height:4rem;margin-bottom:1rem}
  .v2-rec-lg img{max-width:4.5rem}
}
@media (max-width:479px){.v2-rec{--pad:.9375rem}.v2-rec-nm{font-size:21.6px;line-height:29.9px;letter-spacing:-.91px}}`;
function recruitBlock() {
  const pages = document.querySelectorAll('[data-barba="container"]');
  const page = pages.length ? pages[pages.length - 1] : document.body;
  if (page.querySelector('.v2-rec')) return;
  if (!document.getElementById('v2-rec-css')) { const st = document.createElement('style'); st.id = 'v2-rec-css'; st.textContent = REC_CSS; document.head.appendChild(st); }
  const grid = page.querySelector('.section--block-2-grid'), aw = page.querySelector('.socialawards');
  if (!grid || !aw || !grid.querySelector('a.recruit--grid-block')) return;
  const en = /^\/en(\/|$)/.test(window.location.pathname), recSec = page.querySelector('.recruit-section'), home = !recSec;
  const esc = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const photo = el => { const m = (getComputedStyle(el).backgroundImage || '').match(/url\(["']?[^"')]+["']?\)/g); return m ? m[m.length - 1].replace(/^url\(["']?/, '').replace(/["']?\)$/, '') : ''; };
  /* the doors: "Mid-Career Recruitment（中途採用）" on the Japanese page gives the Japanese name and the English under it;
     the English page has the English name only */
  const doors = Array.from(grid.querySelectorAll('a.recruit--grid-block')).map(a => {
    const t = ((a.querySelector('.recruit--card-title') || a).textContent || '').trim(), m = t.match(/^(.*?)（(.*?)）\s*$/), sm = a.querySelector('.recruit--card-small-text');
    return { href: a.getAttribute('href'), name: m ? m[2].trim() : t, sub: m ? m[1].trim() : '', line: sm ? sm.textContent.trim() : '', img: photo(a) };
  });
  const texts = aw.querySelectorAll('.paragraph');
  const creds = Array.from(aw.querySelectorAll('img')).map((im, i) => ({ logo: im.getAttribute('src') || '', alt: /selections/.test(im.getAttribute('src') || '') ? 'S認証' : '100億宣言', text: texts[i] ? texts[i].textContent.trim() : '' }));
  let line = REC_LINE[en ? 'en' : 'ja'];
  if (recSec) { const p = Array.from(recSec.querySelectorAll('p')).find(x => !aw.contains(x) && !grid.contains(x) && x.textContent.trim().length > 20); if (p) line = p.textContent.trim(); }
  /* the label row */
  let hd = null, news = null, recHead = null;
  if (home) {
    page.querySelectorAll('.section-title').forEach(s => { const n = s.querySelector('.section-title-number'); if (n && n.textContent.trim() === '04') news = s; });
    /* a Japanese label takes the site's Japanese label class, as 事業内容 does */
    if (news) { hd = news.cloneNode(true); const tx = hd.querySelector('.section-title-text'); if (tx) { tx.textContent = en ? 'Recruitment' : '採用情報'; if (!en) tx.classList.add('japanese'); } }
  } else hd = recSec.querySelector('.section-title') ? recSec.querySelector('.section-title').cloneNode(true) : null;
  if (hd) [hd].concat(Array.from(hd.querySelectorAll('*'))).forEach(e => { e.removeAttribute('style'); e.removeAttribute('data-w-id'); e.removeAttribute('id'); });
  const SVG = '<svg width="1rem" height="1rem" viewBox="0 0 137 113" fill="none" aria-hidden="true"><path d="M0 56.4444H127.604M75.4025 108.646L101.503 82.5453L127.604 56.4444L75.4025 4.24268" stroke="currentColor" stroke-width="12"/></svg>';
  const sec = document.createElement('section');
  sec.className = (home ? 'section ' : '') + 'v2-rec' + (en ? ' v2-rec-en' : '');      /* on Home the site's own section spacing */
  /* the heading as the site's other sections build theirs (Home: LATEST NEWS, OUR BUSINESS; BJ 12 Dec: "the section heading
     doesn't adhere to the design system"): the label row, then the site's 12-column heading grid with the title in its title
     column and the line under it, in the site's own classes */
  sec.innerHTML = (home ? '<div class="margin-bottom-large v2-rec-head"><div class="w-layout-grid section-header-grid"><div class="v2-rec-hc"><div class="section-header-container">'
    + '<div class="margin-bottom-small"><h3 class="heading-small">Join our team</h3></div><p data-color-reveal="" class="paragraph japanese">' + esc(line) + '</p><div class="v2-rec-link"></div></div></div></div></div>' : '')
    + '<div class="v2-rec-doors">' + doors.map(d => '<a class="v2-rec-door" href="' + esc(d.href) + '" target="_blank" rel="noopener">'
      + '<span class="v2-rec-ph"><img src="' + esc(d.img) + '" alt="" loading="lazy"></span>'
      + '<span class="v2-rec-cap"><span class="v2-rec-nm">' + esc(d.name) + '</span>' + (d.sub ? '<span class="v2-rec-sub">' + esc(d.sub) + '</span>' : '')
      + '<span class="v2-rec-ln">' + esc(d.line) + '</span><span class="v2-rec-ar" aria-hidden="true"><i>' + SVG + '</i><i>' + SVG + '</i></span></span></a>').join('') + '</div>'
    + '<div class="v2-rec-band">' + creds.map(c => '<div class="v2-rec-cr"><span class="v2-rec-lg"><img src="' + esc(c.logo) + '" alt="' + esc(c.alt) + '" loading="lazy"></span><p class="v2-rec-ct">' + esc(c.text) + '</p></div>').join('') + '</div>';
  if (home) { if (hd) { const h = sec.querySelector('.v2-rec-head'); h.insertBefore(hd, h.firstChild); } }
  else {
    /* Recruit: the page's own heading of this section stays as it is, with its own entrance (the label row rising, the
       emblem wiping in, the title flashing in; BJ 12 Dec: "recruit page titles have an animate in ... you also missed
       that"). Only its title words change, to the JOIN OUR TEAM he approved: a fresh title that carries the site's flash
       reveal, which the site's own script sets up (core.js initFlashReveal). The block replaces only what was under it. */
    recHead = Array.from(recSec.children).find(k => k.querySelector('.section-title') && !k.contains(grid) && !k.contains(aw)) || null;
    const old = recHead && recHead.querySelector('.heading-small');
    if (old) {
      const t = document.createElement('h3');
      t.className = old.className; t.setAttribute('data-flash-reveal', ''); t.textContent = 'Join our team';
      old.parentNode.replaceChild(t, old);
    }
  }
  if (home) {
    const top = grid.closest('.section-top'), awSec = aw.closest('section');
    const vr = top && top.querySelector('a.project-button');
    if (vr) sec.querySelector('.v2-rec-link').appendChild(vr);
    [top, awSec].forEach(e => { if (e) e.style.display = 'none'; });
    awSec.parentNode.insertBefore(sec, awSec.nextSibling);
    const nn = news && news.querySelector('.section-title-number'); if (nn) nn.textContent = '05';
  } else {
    Array.from(recSec.children).forEach(e => { if (e !== recHead) e.style.display = 'none'; });
    if (recHead) recHead.parentNode.insertBefore(sec, recHead.nextSibling); else recSec.appendChild(sec);
  }
  /* the site's own entrance animations for what is new here (they skip what is already set up) */
  try { if (typeof window.initFlashReveal === 'function') window.initFlashReveal(); if (typeof window.initColorReveal === 'function') window.initColorReveal(); } catch (e) {}
}
/* Recruit form: its first sentence on a line of its own (type consolidation, BJ 12 Dec). At the old 26 px size the line
   happened to end after it; at 18 px the two sentences ran together, since the text has only a space there. */
function formIntroBreak() {
  var ps = document.querySelectorAll('.paragraph-large');
  for (var i = 0; i < ps.length; i++) {
    var p = ps[i], t = p.firstChild;
    if (p.querySelector('br.v2-brk') || !t || t.nodeType !== 3) continue;
    var m = t.nodeValue.match(/^(\s*(?:お気軽にお問い合わせください|Feel free to contact us))\s+/);
    if (!m) continue;
    var rest = document.createTextNode(t.nodeValue.slice(m[0].length));
    t.nodeValue = m[1];
    var br = document.createElement('br'); br.className = 'v2-brk';
    p.insertBefore(br, t.nextSibling); p.insertBefore(rest, br.nextSibling);
  }
}

/* Recruit form: its lone number becomes a full label row like every other section (BJ 12 Dec 2026, lines and corners):
   the site's own section-title classes, label お問い合わせ / Contact on the left, the number on the right, the line on top. */
function formLabelRow() {
  var nums = document.querySelectorAll('.margin-bottom-small > .section-title-number:only-child');
  for (var i = 0; i < nums.length; i++) {
    var row = nums[i].parentElement;
    if (!row.closest('section') || !row.closest('section').querySelector('.heading-medium')) continue;
    var en = /^\/en(\/|$)/.test(location.pathname), h = document.createElement('h2');
    h.className = 'section-title-text' + (en ? '' : ' japanese'); h.textContent = en ? 'Contact' : 'お問い合わせ';
    row.classList.add('section-title'); row.insertBefore(h, nums[i]);
  }
}

function start() {
  /* 13 Dec (second review): the page's language as a class on <html>, by address (Barba keeps the first page's lang), and
     two site-wide rules that must reach pages without the package styles (Recruit): English label rows in the English
     label style (some English labels carry .japanese), and the Home ABOUT TAIMATSU card's outline in the 20% dark tone */
  document.documentElement.classList.toggle('v2-page-en', /^\/en(\/|$)/.test(location.pathname));
  if (!document.getElementById('v2-page-css')) { const st = document.createElement('style'); st.id = 'v2-page-css';
    st.textContent = '.v2-page-en .section-title-text.japanese{font-family:Inter,sans-serif!important;font-weight:400!important;letter-spacing:normal!important}html .border-glow-card.w-inline-block{border-color:rgba(255,255,255,.2)}a.footer-link[target="_blank"]{text-transform:uppercase}';
    document.head.appendChild(st); }
  try { recruitBlock(); } catch (e) { if (window.console) console.error('v2: recruitment block', e); }
  try { formLabelRow(); } catch (e) { if (window.console) console.error('v2: form label row', e); }
  try { formIntroBreak(); } catch (e) { if (window.console) console.error('v2: form intro', e); }
  const root = document.querySelector('[data-v2]');
  newsDates(); watchNews();
  heroSizes();
  if (!root) { videosOnly(); return; }
  if (root._v2 || !window.gsap) return;
  root._v2 = true;
  const off = [], reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches, kind = root.getAttribute('data-v2');
  const page = root.closest('[data-barba="container"]') || root.closest('.page-wrapper') || document.body;
  let undo = () => {};
  if (kind === 'about') {
    /* the earlier sections this block stands in for (Vision and Mission, Brand Values, Brand Direction), only those before History */
    const history = page.querySelector('.section.history');
    const olds = Array.from(page.querySelectorAll('section.shortened')).filter(s => !root.contains(s) && (!history || (s.compareDocumentPosition(history) & 4)));
    if (history && root.querySelector('.v2-hist')) olds.push(history);      /* the block now carries its own History (BJ 6 Dec: "replace the current history section") */
    olds.forEach(s => s.classList.add('v2-old')); page.classList.add('v2-live', 'v2-dusk');      /* v2-dusk: the page fades to dark and back around the block (About Us only) */
    const anchor = olds.find(s => s.id === 'Scroll-down');
    if (anchor && !root.id) { anchor.removeAttribute('id'); root.id = 'Scroll-down'; }
    undo = () => { page.classList.remove('v2-live', 'v2-dusk'); olds.forEach(s => s.classList.remove('v2-old')); if (anchor && root.id === 'Scroll-down') { root.removeAttribute('id'); anchor.id = 'Scroll-down'; } };
  } else {
    /* Business: the card grids and headings this block stands in for carry data-v2-old (set in Webflow; in the preview by serve.py) */
    page.classList.add('v2-live');
    undo = () => page.classList.remove('v2-live');
  }
  root.setAttribute('data-skin', skinFor(kind));
  live = { off, undo };
  try { (kind === 'about' ? setupAbout : kind === 'company' ? setupCompany : setupBiz)(root, off, reduce, page); }
  catch (e) { stop(true); if (window.console) console.error('v2: could not start.', e); }
  if (window.ScrollTrigger) window.ScrollTrigger.refresh(true);
  if (window.lenis && window.lenis.resize) window.lenis.resize();
}
/* A page without the new sections (the English pages, until their text is written) can still hold the site's own card
   videos with the lighter tags set in Webflow (nothing fetched at first, no autoplay): they load and play the same way. */
/* News dates (11 Dec 2026). Webflow prints each post's "Published On" day, which moves to the day of any later edit: new
   thumbnails republished three posts on 11 Dec (all would have read 11 Dec), and English shows the day each English
   version was saved (26 Oct on many posts). The day each post shows on the live Japanese site on 11 Dec is kept here, by
   the post's address, and written over the printed day in both languages (cards on Home, About Us, Blogs and under
   articles, and the article's own date). Posts added later are not listed and keep Webflow's day. The lasting fix is a
   Date field in the Blog Posts collection bound in the Designer (the Data API cannot reach that binding). */
const NEWS_DATES = {
  "taimatsuzhu-shi-hui-she-forbes-japan-shi-dai-wokai-kuqi-shou-tati-2027nian-zhu-mu-nori-ben-fa-sutatoatupu100xuan-nixuan-chu": "2026-12-04",
  "kasutamubao-ding-burando-fe-gadong-jing-yuan-su-nixin-dian-pu-woopun-dian-tou-nosirubarobotutoniip-meta-bao-ding-dukurinoxiang-i": "2026-12-02",
  "xin-bao-ding-burando-fe-yuan-su-zhu-xia-tong-rinixin-dian-pu-woopun-yi-ye-zhong-tonokoraboresiyongashi-xian": "2026-11-04",
  "musashi-japan-hawaiwaikikinixin-dian-pu-wogurandoopun-nan-guo-norizotodi-karari-ben-nozhi-ren-ji-woshi-jie": "2026-11-04",
  "rccterebi-imanama-deshao-jie-guang-dao-ben-tong-nohe-bao-ding-zhuan-men-dian-musashi-japan-to-sono2jie-nizhu-muhe-shi-dian-yi-dao": "2026-11-04",
  "jie-zai-noozhi-rase-chuan-jing-zong-he-yan-jiu-suo-yang-ni-taimatsuzhu-shi-hui-she-no-100yi-yuan-xuan-yan-wogoshao-jie-itadakimasita": "2026-10-06",
  "xin-burando-fe-shi-dong--shi-jie-noren-wu-wen-hua-sonoxian-he-zui-xin-ji-shu-dexin-tanabao-ding-nojia-zhi-woti-an": "2026-08-31",
  "ri-ben-nomonodukuriwo-lu-nozhong-deti-yan-suru-wen-hua-ti-yan-burando-fuji-japan-nai-liang-dian-opun": "2026-08-21",
  "rong-qiao-jin-shang-dian-jie-tofa-shan-si-biao-can-dao-sonojiao-chai-dian-nili-tishang-garuting-nore-da-ban-nohuo-qi-wobian-miip-mukong-jian--musashi-japan-da-ban-nan-bo-rong-qiao-dian-opun": "2026-08-17",
  "allen-interview": "2026-08-17",
  "jack-tou": "2026-08-17",
  "allen-wang": "2026-08-17",
  "wen-hua-ji-cheng-nojie-jin-ze-he-shi-jie-hezhan-kai-surumusashi-japangaxin-dian-pu-woopun": "2026-07-28",
  "chuan-tong-toge-xin-ga-dian-nei-woer-fen-suru-musashi-japan-shibui-gu-ben-dian-opun": "2026-07-28",
  "jie-zai-noozhi-rase-kiyariakurahutoyang-nointabiyuji-shi-nidang-she-sutatuhugashao-jie-saremasita": "2026-06-30",
  "counterfeit-notice": "2026-06-12",
  "musashi-japan-shibui-gu-sentajie-dian-gurandoopun-nei-zhuang-wan-cheng-dexin-tanati-yan-kong-jian-hejin-hua": "2026-06-10",
  "tsushima-ocean-knife-receives-the-highest-gold-award-at-omotenashi-selection": "2026-04-28",
  "samurai-tax-partnership-with-tax-refund-japan": "2026-04-27",
  "launch-of-samurai-tax": "2026-04-27",
  "taimatsu-showcases-japanese-knives-at-ambiente-one-of-the-worlds-largest-trade-fairs": "2026-04-27",
  "new-years-greetings-from-taimatsu-co-ltd": "2026-04-27",
  "taimatsu-reduces-co2-emissions-by-23-7-by-utilizing-dhls-sustainable-transportation-service-gogreen-plus": "2026-04-23",
  "musashi-japan-opens-its-first-overseas-store-in-paris-france---officially-accelerating-its-brand-expansion-into-the-global-market-": "2026-04-22",
  "taimatsu-announces-its-10-billion-declaration-to-pioneer-the-future-of-traditional-craftsmanship": "2026-04-22",
  "road-to-shogun---embark-on-your-journey-with-musashi-japan": "2026-04-22",
  "eita-interview": "2026-04-22",
  "musashi-japan-ranked-no-1-in-brand-awareness-across-7-western-markets": "2026-04-22",
  "taimatsu-expands-its-group-by-welcoming-tokyo-katsudo-shashin-launching-taimatsu-studio": "2026-04-22",
  "fuji-japan-japanese-culture-program-now-available-at-kyoto-sanjo-store": "2026-01-30",
  "fuga-interview": "2025-12-26",
  "musashi-japan-hiroshima-hondori-store-opening-anouncement": "2025-12-16",
  "bi-she-ceoga-ling-he-7nian-du-dong-jing-du-zhong-xiao-qi-ye-zhi-de-cai-chan-sinpoziumu-nideng-tan-itasimasita": "2025-12-16",
  "musashi-japan-omotesando-ekimae-store-opening-anouncement": "2025-12-16",
  "mayu-interview": "2025-12-15",
  "akama-blog": "2025-12-15",
  "zhao-interview": "2025-12-15",
  "tabe-interview": "2025-12-15",
  "jack-interview": "2025-12-15",
  "musashi-japan-shibuya-center-street-store-opening-announcement": "2025-12-08",
  "musashi-japan-kyoto-kiyomizu-store-opening-announcement-00971": "2025-12-08",
  "musashi-japan-kyoto-kawaramachi-ekimae-store-opening-anouncement": "2025-12-08",
  "shi-ye-ji-sok-li-qiang-hua-ji-hua-noren-ding-nituite": "2025-12-08",
  "raised-a-total-of-1-billion-yen-through-debt-financing-from-multiple-financial-institutions": "2025-10-14",
  "fuji-japan-asakusa-opening-announcement": "2025-10-14",
  "notice-of-musashi-japan-online-shop-renewal": "2025-10-14",
  "yi-ban-shi-ye-zhu-xing-dong-ji-hua-nogong-biao-nituite": "2025-10-14",
  "musashi-japan-kyoto-shijo-store-opening-announcement": "2025-10-14",
  "musashi-japan-kyoto-kawaramachi-store-open-announcement": "2025-10-14",
  "musashi-japan-nara-store-opening-announcement": "2025-10-14",
  "bestventure100": "2025-10-14",
  "gaijinpotexpo2024": "2025-10-14",
  "dxaward2024": "2025-10-14"
};
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function newsDates(scope) {
  scope = scope || document;
  if (!scope.querySelectorAll) return;
  const en = /^\/en(\/|$)/.test(location.pathname);
  const fmt = iso => { const [y, m, d] = iso.split('-').map(Number); return en ? MONTHS_EN[m - 1] + ' ' + d + ', ' + y : m + '\u6708 ' + d + ', ' + y; };
  const slugOf = href => { const m = /\/blog-posts\/([^/?#]+)/.exec(href || ''); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return m[1]; } };
  const put = (el, slug) => { const iso = NEWS_DATES[slug]; if (iso) { const t = fmt(iso); if (el.textContent.trim() !== t) el.textContent = t; } el.setAttribute('data-v2-d', ''); };
  scope.querySelectorAll('.blog-item-date:not([data-v2-d])').forEach(el => {
    const a = el.closest('a[href*="/blog-posts/"]') || (el.closest('.w-dyn-item') || el.parentElement).querySelector('a[href*="/blog-posts/"]');
    put(el, a ? slugOf(a.getAttribute('href')) : '');
  });
  const art = scope.matches && scope.matches('[data-barba-namespace="blog-cms"]') ? scope : scope.querySelector('[data-barba-namespace="blog-cms"]');
  if (art) { const el = art.querySelector('.hero-caption-first .hero-caption:not([data-v2-d])'); if (el) put(el, slugOf(location.pathname)); }
}
/* lists that grow later (the Blogs page's "load more") get their new cards' days too */
let newsObs = [];
function watchNews() {
  newsObs.forEach(o => o.disconnect()); newsObs = [];
  if (!window.MutationObserver) return;
  document.querySelectorAll('.w-dyn-items').forEach(list => {
    if (!list.querySelector('a[href*="/blog-posts/"]')) return;
    const o = new MutationObserver(() => newsDates(list)); o.observe(list, { childList: true, subtree: true }); newsObs.push(o);
  });
}
/* Article pages (blog-cms): the hero photo stands in a tall frame (1452 x 1170 on a laptop, 360 x 1097 on a phone) but
   Webflow tells the browser it is at most 939 px wide, so a 939 px copy (390 px on phones) was stretched over the frame and
   looked soft (BJ 11 Dec, the Forbes article). The browser is told the width the photo really covers, so it takes a copy big
   enough. */
function heroSizes() {
  const page = document.querySelector('[data-barba-namespace="blog-cms"]');
  if (!page) return;
  page.querySelectorAll('img.image-parallax[srcset]').forEach(img => {
    const fit = () => {
      const r = img.getBoundingClientRect(); if (!r.width || !r.height) return;
      const ar = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1.5;
      const need = Math.ceil(Math.max(r.width, r.height * ar));
      if (img._v2need !== need) { img._v2need = need; img.sizes = need + 'px'; }
    };
    fit();
    if (!(img.complete && img.naturalWidth)) img.addEventListener('load', fit, { once: true });
    if (!img._v2rs) { img._v2rs = true; window.addEventListener('resize', fit); }
  });
}
function videosOnly() {
  const page = document.querySelector('[data-barba="container"]') || document.body;
  if (live || page._v2v || !page.querySelector('video[data-v2-play]')) return;
  page._v2v = true;
  const off = [];
  cardVideos(page, off, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  live = { off, undo: () => {} };
}
function stop(back) {
  if (!live) return;
  const was = live; live = null;
  was.off.reverse().forEach(f => { try { f(); } catch (e) {} });
  if (back === true) was.undo();
}
/* on the site the bundle passes the start through __v2gate, which waits until the sections' styles have loaded */
/* the days are right before anything else runs, and again as a new page comes in */
newsDates();
const go = () => (window.__v2gate ? window.__v2gate(start) : start());
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
if (window.barba && window.barba.hooks) { window.barba.hooks.afterLeave(() => stop(false)); window.barba.hooks.beforeEnter(d => newsDates(d && d.next && d.next.container)); window.barba.hooks.after(() => go()); }
window.__v2 = { start, stop };
})();
