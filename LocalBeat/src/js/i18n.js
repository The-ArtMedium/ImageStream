// LocalBeat in seven languages. Each line: English, Español, Français, Português, العربية, 中文, हिन्दी
"use strict";

const LANG_CODES = ["en", "es", "fr", "pt", "ar", "zh", "hi"];
const LANG_NAMES = ["English", "Español", "Français", "Português", "العربية", "中文", "हिन्दी"];

const T = {
  // top bar, transport
  new: ["New", "Nuevo", "Nouveau", "Novo", "جديد", "新建", "नया"],
  open: ["Open…", "Abrir…", "Ouvrir…", "Abrir…", "فتح…", "打开…", "खोलें…"],
  save: ["Save", "Guardar", "Enregistrer", "Salvar", "حفظ", "保存", "सेव करें"],
  settings: ["Settings", "Ajustes", "Réglages", "Ajustes", "الإعدادات", "设置", "सेटिंग्स"],
  quickStart: ["Quick Start", "Guía rápida", "Prise en main", "Guia rápido", "بداية سريعة", "快速入门", "क्विक स्टार्ट"],
  kofiTip: ["LocalBeat is free. If it helps you, you can support it on Ko-fi.", "LocalBeat es gratis. Si te ayuda, puedes apoyarlo en Ko-fi.",
            "LocalBeat est gratuit. S’il vous aide, vous pouvez le soutenir sur Ko-fi.", "O LocalBeat é gratuito. Se ele te ajuda, você pode apoiá-lo no Ko-fi.",
            "LocalBeat مجاني. إن كان يفيدك، يمكنك دعمه على Ko-fi.", "LocalBeat 免费使用。如果它对你有帮助，可以在 Ko-fi 上支持它。",
            "LocalBeat मुफ़्त है। अगर यह आपके काम आए, तो Ko-fi पर इसका साथ दें।"],
  play: ["Play", "Reproducir", "Lecture", "Tocar", "تشغيل", "播放", "चलाएँ"],
  pause: ["Pause", "Pausa", "Pause", "Pausar", "إيقاف مؤقت", "暂停", "रोकें"],
  toStart: ["To the start (Home)", "Al inicio (Inicio)", "Au début (Début)", "Para o início (Home)", "إلى البداية (Home)", "回到开头（Home）", "शुरुआत पर (Home)"],
  back5: ["Back 5 seconds", "Atrás 5 segundos", "Reculer de 5 secondes", "Voltar 5 segundos", "رجوع 5 ثوانٍ", "后退 5 秒", "5 सेकंड पीछे"],
  fwd5: ["Forward 5 seconds", "Adelante 5 segundos", "Avancer de 5 secondes", "Avançar 5 segundos", "تقدّم 5 ثوانٍ", "前进 5 秒", "5 सेकंड आगे"],
  timelineTip: ["The whole mix: every layer at its place in time. Click to move the playhead.", "Toda la mezcla: cada capa en su lugar en el tiempo. Haz clic para mover el cabezal.",
                "Tout le mixage : chaque piste à sa place dans le temps. Cliquez pour déplacer la tête de lecture.", "A mixagem inteira: cada camada no seu lugar no tempo. Clique para mover o cursor.",
                "المزج كله: كل طبقة في مكانها من الزمن. انقر لتحريك المؤشر.", "整个混音：每一层都在它的时间位置上。点击可移动播放头。",
                "पूरा मिक्स: हर परत समय में अपनी जगह पर। प्लेहेड हिलाने के लिए क्लिक करें।"],
  addLayer: ["Add a layer", "Añadir una capa", "Ajouter une piste", "Adicionar camada", "إضافة طبقة", "添加一层", "परत जोड़ें"],
  import: ["Import", "Importar", "Importer", "Importar", "استيراد", "导入", "इम्पोर्ट"],
  samples: ["Sounds", "Sonidos", "Sons", "Sons", "أصوات", "声音", "ध्वनियाँ"],
  beatMaker: ["Beat maker", "Ritmos", "Boîte à rythmes", "Batidas", "صانع الإيقاع", "节拍制作", "बीट मेकर"],
  tone: ["Tone", "Tono", "Note", "Tom", "نغمة", "音调", "स्वर"],
  record: ["Record", "Grabar", "Enregistrer", "Gravar", "تسجيل", "录音", "रिकॉर्ड"],
  export: ["Export", "Exportar", "Exporter", "Exportar", "تصدير", "导出", "एक्सपोर्ट"],
  mixing: ["Mixing…", "Mezclando…", "Mixage…", "Mixando…", "جارٍ المزج…", "正在混音……", "मिक्स हो रहा है…"],
  dropHere: ["Drop sounds here", "Suelta los sonidos aquí", "Déposez les sons ici", "Solte os sons aqui", "أفلت الأصوات هنا", "把声音拖到这里", "ध्वनियाँ यहाँ छोड़ें"],
  myMix: ["My mix", "Mi mezcla", "Mon mixage", "Minha mixagem", "مزيجي", "我的混音", "मेरा मिक्स"],

  // layers
  layer: ["Layer", "Capa", "Piste", "Camada", "طبقة", "层", "परत"],
  layerName: ["Name of the layer", "Nombre de la capa", "Nom de la piste", "Nome da camada", "اسم الطبقة", "层的名称", "परत का नाम"],
  emptyLayer: ["Empty. Put a sound here:", "Vacía. Pon un sonido aquí:", "Vide. Mettez un son ici :", "Vazia. Coloque um som aqui:", "فارغة. ضع صوتًا هنا:", "空的。在这里放一个声音：", "ख़ाली। यहाँ एक ध्वनि डालें:"],
  remove: ["Remove", "Quitar", "Supprimer", "Remover", "إزالة", "删除", "हटाएँ"],
  confirmRemove: ["Remove this layer?", "¿Quitar esta capa?", "Supprimer cette piste ?", "Remover esta camada?", "إزالة هذه الطبقة؟", "删除这一层吗？", "यह परत हटाएँ?"],
  volume: ["Volume", "Volumen", "Volume", "Volume", "مستوى الصوت", "音量", "आवाज़"],
  mute: ["Mute", "Silenciar", "Couper le son", "Silenciar", "كتم", "静音", "म्यूट"],
  waveHelp: ["Drag the two handles to keep only the part you want. Click inside to move the playhead.",
             "Arrastra los dos tiradores para quedarte solo con la parte que quieres. Haz clic dentro para mover el cabezal.",
             "Faites glisser les deux poignées pour ne garder que la partie voulue. Cliquez dedans pour déplacer la tête de lecture.",
             "Arraste as duas alças para ficar só com a parte que quer. Clique dentro para mover o cursor.",
             "اسحب المقبضين لتحتفظ بالجزء الذي تريده فقط. انقر داخله لتحريك المؤشر.",
             "拖动两个把手，只保留你想要的部分。在里面点击可移动播放头。",
             "जो हिस्सा चाहिए सिर्फ़ वही रखने के लिए दोनों हैंडल खींचें। प्लेहेड हिलाने के लिए अंदर क्लिक करें।"],
  trimHint: ["Trim: drag the handles at the start and end of the sound.", "Recortar: arrastra los tiradores al inicio y al final del sonido.",
             "Couper : faites glisser les poignées au début et à la fin du son.", "Cortar: arraste as alças no início e no fim do som.",
             "القص: اسحب المقبضين عند بداية الصوت ونهايته.", "修剪：拖动声音开头和结尾的把手。", "ट्रिम: ध्वनि की शुरुआत और अंत के हैंडल खींचें।"],
  fadeIn: ["Fade in", "Entrada suave", "Fondu d’entrée", "Entrada suave", "ظهور تدريجي", "淡入", "धीरे शुरू"],
  fadeOut: ["Fade out", "Salida suave", "Fondu de sortie", "Saída suave", "تلاشٍ تدريجي", "淡出", "धीरे ख़त्म"],
  split: ["Split", "Dividir", "Couper en deux", "Dividir", "تقسيم", "分割", "बाँटें"],
  splitTip: ["Cut this layer in two at the playhead", "Cortar esta capa en dos en el cabezal", "Couper cette piste en deux à la tête de lecture",
             "Cortar esta camada em duas no cursor", "قسّم هذه الطبقة إلى اثنتين عند المؤشر", "在播放头处把这一层一分为二", "प्लेहेड पर इस परत को दो हिस्सों में काटें"],
  splitDone: ["Split in two. The second part is a new layer.", "Dividida en dos. La segunda parte es una capa nueva.", "Coupée en deux. La seconde partie est une nouvelle piste.",
              "Dividida em duas. A segunda parte é uma camada nova.", "قُسّمت إلى اثنتين. الجزء الثاني طبقة جديدة.", "已一分为二。第二部分是新的一层。", "दो हिस्सों में बँट गई। दूसरा हिस्सा नई परत है।"],
  duplicate: ["Copy", "Copiar", "Copier", "Copiar", "نسخ", "复制", "कॉपी"],
  duplicateTip: ["Make a copy that starts where this one ends", "Hacer una copia que empieza donde termina esta", "Faire une copie qui commence où celle-ci finit",
                 "Fazer uma cópia que começa onde esta termina", "اصنع نسخة تبدأ حيث تنتهي هذه", "复制一份，从这一层结束的地方开始", "ऐसी कॉपी बनाएँ जो यहाँ ख़त्म होने पर शुरू हो"],
  normalize: ["Even out", "Nivelar", "Niveler", "Nivelar", "موازنة", "调匀", "बराबर करें"],
  normalizeTip: ["Bring the loudest point of this sound to full level, without distortion", "Llevar el punto más fuerte de este sonido al nivel máximo, sin distorsión",
                 "Amener le point le plus fort de ce son au niveau maximal, sans distorsion", "Levar o ponto mais alto deste som ao nível máximo, sem distorção",
                 "ارفع أعلى نقطة في هذا الصوت إلى المستوى الكامل، بلا تشويه", "把这个声音最响的地方调到满音量，不失真", "इस ध्वनि के सबसे ऊँचे हिस्से को बिना बिगाड़े पूरे स्तर तक लाएँ"],
  normalizeDone: ["Level evened out.", "Nivel ajustado.", "Niveau ajusté.", "Nível ajustado.", "تمت موازنة المستوى.", "音量已调匀。", "स्तर बराबर हो गया।"],
  startsAt: ["Starts at", "Empieza en", "Commence à", "Começa em", "يبدأ عند", "开始于", "यहाँ से शुरू"],
  atPlayhead: ["At playhead", "En el cabezal", "À la tête de lecture", "No cursor", "عند المؤشر", "到播放头", "प्लेहेड पर"],
  startHereTip: ["Make this layer start where the playhead is", "Hacer que esta capa empiece donde está el cabezal", "Faire commencer cette piste à la tête de lecture",
                 "Fazer esta camada começar onde está o cursor", "اجعل هذه الطبقة تبدأ حيث المؤشر", "让这一层从播放头的位置开始", "इस परत को वहाँ से शुरू करें जहाँ प्लेहेड है"],
  trimStart: ["Keep from", "Desde", "Garder de", "Manter de", "من", "保留自", "यहाँ से रखें"],
  trimEnd: ["to", "hasta", "à", "até", "إلى", "到", "तक"],
  fadeInSec: ["Fade in (s)", "Entrada (s)", "Fondu entrée (s)", "Entrada (s)", "ظهور (ث)", "淡入（秒）", "धीरे शुरू (से.)"],
  fadeOutSec: ["Fade out (s)", "Salida (s)", "Fondu sortie (s)", "Saída (s)", "تلاشٍ (ث)", "淡出（秒）", "धीरे ख़त्म (से.)"],
  repeat: ["Repeat ×", "Repetir ×", "Répéter ×", "Repetir ×", "تكرار ×", "重复 ×", "दोहराएँ ×"],
  noSound: ["This layer has no sound yet.", "Esta capa aún no tiene sonido.", "Cette piste n’a pas encore de son.", "Esta camada ainda não tem som.",
            "لا صوت في هذه الطبقة بعد.", "这一层还没有声音。", "इस परत में अभी कोई ध्वनि नहीं है।"],
  splitRepeat: ["Set Repeat to 1 before splitting.", "Pon Repetir en 1 antes de dividir.", "Mettez Répéter à 1 avant de couper.", "Coloque Repetir em 1 antes de dividir.",
                "اجعل التكرار 1 قبل التقسيم.", "分割前请把“重复”设为 1。", "बाँटने से पहले दोहराएँ को 1 करें।"],
  splitOutside: ["Move the playhead inside this layer first (in the top bar or by clicking its waveform).", "Primero mueve el cabezal dentro de esta capa (en la barra de arriba o haciendo clic en su onda).",
                 "Placez d’abord la tête de lecture dans cette piste (dans la barre du haut ou en cliquant sur sa forme d’onde).", "Primeiro leve o cursor para dentro desta camada (na barra de cima ou clicando na onda).",
                 "حرّك المؤشر أولًا داخل هذه الطبقة (في الشريط العلوي أو بالنقر على موجتها).", "请先把播放头移到这一层里面（在上方时间条里，或点击它的波形）。",
                 "पहले प्लेहेड को इस परत के अंदर लाएँ (ऊपर की पट्टी में या इसकी तरंग पर क्लिक करके)।"],
  tooManyLayers: ["No more room: LocalBeat has up to 12 layers.", "No hay más espacio: LocalBeat tiene hasta 12 capas.", "Plus de place : LocalBeat a jusqu’à 12 pistes.",
                  "Sem espaço: o LocalBeat tem até 12 camadas.", "لا مكان إضافي: يتسع LocalBeat لـ 12 طبقة.", "没有位置了：LocalBeat 最多 12 层。", "और जगह नहीं: LocalBeat में 12 परतें तक होती हैं।"],

  // adding sounds
  couldNotOpen: ["Could not open:", "No se pudo abrir:", "Impossible d’ouvrir :", "Não foi possível abrir:", "تعذّر الفتح:", "无法打开：", "नहीं खुल सका:"],
  added1: ["Added.", "Añadido.", "Ajouté.", "Adicionado.", "أُضيف.", "已添加。", "जुड़ गया।"],
  addedN: ["{n} sounds added.", "{n} sonidos añadidos.", "{n} sons ajoutés.", "{n} sons adicionados.", "أُضيفت {n} أصوات.", "已添加 {n} 个声音。", "{n} ध्वनियाँ जुड़ गईं।"],
  listen: ["Listen", "Escuchar", "Écouter", "Ouvir", "استمع", "试听", "सुनें"],
  add: ["Add", "Añadir", "Ajouter", "Adicionar", "إضافة", "添加", "जोड़ें"],
  addAsLayer: ["Add as a layer", "Añadir como capa", "Ajouter comme piste", "Adicionar como camada", "أضف كطبقة", "添加为一层", "परत के रूप में जोड़ें"],
  howTo: ["📖 How to use", "📖 Cómo se usa", "📖 Mode d'emploi", "📖 Como usar", "📖 طريقة الاستخدام", "📖 使用方法", "📖 कैसे इस्तेमाल करें"],
  howToTip: ["A picture guide on one page, ready to print.", "Una guía con dibujos en una sola página, lista para imprimir.",
    "Un guide illustré sur une seule page, prêt à imprimer.", "Um guia ilustrado numa só página, pronto para imprimir.",
    "دليل مصوّر في صفحة واحدة، جاهز للطباعة.", "一页图解指南，可直接打印。", "एक पन्ने की चित्र-गाइड, प्रिंट के लिए तैयार।"],
  howToPrint: ["🖨 Print", "🖨 Imprimir", "🖨 Imprimer", "🖨 Imprimir", "🖨 طباعة", "🖨 打印", "🖨 प्रिंट"],
  howToOnline: ["Open in the web browser", "Abrir en el navegador", "Ouvrir dans le navigateur", "Abrir no navegador",
    "افتح في المتصفح", "在浏览器中打开", "वेब ब्राउज़र में खोलें"],
  close: ["Close", "Cerrar", "Fermer", "Fechar", "إغلاق", "关闭", "बंद करें"],
  done: ["Done", "Listo", "Terminé", "Pronto", "تم", "完成", "हो गया"],
  samplesNote: ["Made for LocalBeat and free to use in anything you make. They work offline.", "Hechos para LocalBeat y libres de usar en lo que hagas. Funcionan sin internet.",
                "Créés pour LocalBeat et libres d’utilisation dans tout ce que vous faites. Ils fonctionnent hors ligne.", "Feitos para o LocalBeat e livres para usar em tudo o que você fizer. Funcionam sem internet.",
                "صُنعت لـ LocalBeat ويمكنك استخدامها بحرية في أي عمل. تعمل دون إنترنت.", "为 LocalBeat 制作，可以自由用在你的任何作品里。无需联网。",
                "LocalBeat के लिए बनी हैं और आप जो भी बनाएँ उसमें मुफ़्त इस्तेमाल करें। बिना इंटरनेट चलती हैं।"],
  moreSounds: ["More sounds online", "Más sonidos en internet", "Plus de sons en ligne", "Mais sons na internet", "مزيد من الأصوات على الإنترنت", "网上更多声音", "ऑनलाइन और ध्वनियाँ"],
  moreSoundsNote: ["Free libraries (internet needed). Download a sound, then use Import. Check each sound’s licence.", "Bibliotecas gratuitas (requiere internet). Descarga un sonido y usa Importar. Revisa la licencia de cada sonido.",
                   "Bibliothèques gratuites (internet nécessaire). Téléchargez un son, puis utilisez Importer. Vérifiez la licence de chaque son.", "Bibliotecas gratuitas (precisa de internet). Baixe um som e use Importar. Confira a licença de cada som.",
                   "مكتبات مجانية (تحتاج إنترنت). نزّل صوتًا ثم استخدم استيراد. تحقّق من ترخيص كل صوت.", "免费素材库（需要联网）。下载声音后用“导入”。请查看每个声音的许可。",
                   "मुफ़्त लाइब्रेरी (इंटरनेट चाहिए)। ध्वनि डाउनलोड करें, फिर इम्पोर्ट करें। हर ध्वनि का लाइसेंस देखें।"],
  cat_beats: ["Drums", "Batería", "Batterie", "Bateria", "طبول", "鼓", "ड्रम"],
  cat_world: ["World", "Del mundo", "Du monde", "Do mundo", "من العالم", "世界", "दुनिया"],
  cat_tones: ["Tones", "Tonos", "Notes", "Tons", "نغمات", "音色", "स्वर"],
  cat_ambient: ["Nature", "Naturaleza", "Nature", "Natureza", "طبيعة", "自然", "प्रकृति"],
  cat_fx: ["Effects", "Efectos", "Effets", "Efeitos", "مؤثرات", "音效", "इफ़ेक्ट"],
  s_kick: ["Kick drum", "Bombo", "Grosse caisse", "Bumbo", "طبلة كبيرة", "底鼓", "किक ड्रम"],
  s_snare: ["Snare", "Caja", "Caisse claire", "Caixa", "طبلة حادة", "军鼓", "स्नेयर"],
  s_hihat: ["Hi-hat", "Charles", "Charleston", "Chimbal", "صنج", "踩镲", "हाई-हैट"],
  s_openHihat: ["Open hi-hat", "Charles abierto", "Charleston ouvert", "Chimbal aberto", "صنج مفتوح", "开镲", "खुला हाई-हैट"],
  s_clap: ["Hand clap", "Palmas", "Claquement de mains", "Palmas", "تصفيق", "拍手", "ताली"],
  s_rim: ["Rim shot", "Aro", "Cercle", "Aro", "ضربة الإطار", "边击", "रिम शॉट"],
  s_handDrum: ["Hand drum", "Tambor de mano", "Tambour à main", "Tambor de mão", "طبلة يد", "手鼓", "हाथ का ढोल"],
  s_djembeSlap: ["Djembe slap", "Golpe de yembé", "Claque de djembé", "Tapa de djembê", "ضربة جيمبي", "非洲鼓拍击", "जेम्बे थाप"],
  s_shakerLoop: ["Shaker loop", "Maraca en bucle", "Shaker en boucle", "Ganzá em loop", "هزّاز متكرر", "沙锤循环", "शेकर लूप"],
  s_kalimba: ["Kalimba note", "Nota de kalimba", "Note de kalimba", "Nota de kalimba", "نغمة كاليمبا", "拇指琴音", "कलिम्बा स्वर"],
  s_lowDrone: ["Low drone", "Bordón grave", "Bourdon grave", "Bordão grave", "طنين منخفض", "低音持续音", "गहरा सुर"],
  s_warmPad: ["Warm chord", "Acorde cálido", "Accord chaleureux", "Acorde quente", "تآلف دافئ", "温暖和弦", "मधुर कॉर्ड"],
  s_bell: ["Bell", "Campana", "Cloche", "Sino", "جرس", "钟声", "घंटी"],
  s_rain: ["Rain", "Lluvia", "Pluie", "Chuva", "مطر", "雨", "बारिश"],
  s_wind: ["Wind", "Viento", "Vent", "Vento", "رياح", "风", "हवा"],
  s_ocean: ["Ocean waves", "Olas del mar", "Vagues", "Ondas do mar", "أمواج البحر", "海浪", "समुद्र की लहरें"],
  s_swoosh: ["Swoosh", "Barrido", "Souffle", "Varrida", "صفير", "嗖声", "सरसराहट"],
  s_riser: ["Riser", "Subida", "Montée", "Subida", "تصاعد", "上升音", "उठान"],
  s_click: ["Click", "Clic", "Clic", "Clique", "نقرة", "咔哒", "क्लिक"],

  // beat maker
  beatNote: ["Tap the squares to place each drum on the 16 steps of a bar, or start from a pattern.", "Toca los cuadros para poner cada tambor en los 16 pasos de un compás, o empieza con un ritmo.",
             "Touchez les cases pour placer chaque percussion sur les 16 pas d’une mesure, ou partez d’un rythme.", "Toque nos quadrados para colocar cada tambor nos 16 passos de um compasso, ou comece com um ritmo.",
             "انقر المربعات لتضع كل طبلة على الخطوات الـ16 في المازورة، أو ابدأ من إيقاع جاهز.", "点击方格，把每种鼓放在一小节的 16 步上，或从一个节奏开始。",
             "हर ड्रम को एक बार के 16 क़दमों पर रखने के लिए ख़ाने दबाएँ, या किसी तैयार ताल से शुरू करें।"],
  p_oneDrop: ["Reggae one drop", "Reggae one drop", "Reggae one drop", "Reggae one drop", "ريغي ون دروب", "雷鬼 One Drop", "रेगे वन ड्रॉप"],
  p_steppers: ["Reggae steppers", "Reggae steppers", "Reggae steppers", "Reggae steppers", "ريغي ستيبرز", "雷鬼 Steppers", "रेगे स्टेपर्स"],
  p_fourFloor: ["Four on the floor", "Cuatro en el piso", "Quatre temps", "Quatro no chão", "أربعة على الأرض", "四四拍", "फ़ोर ऑन द फ़्लोर"],
  p_hipHop: ["Hip-hop", "Hip-hop", "Hip-hop", "Hip-hop", "هيب هوب", "嘻哈", "हिप-हॉप"],
  p_empty: ["Clear", "Vaciar", "Effacer", "Limpar", "مسح", "清空", "साफ़"],
  tempo: ["Tempo", "Tempo", "Tempo", "Andamento", "السرعة", "速度", "गति"],
  bars: ["Bars", "Compases", "Mesures", "Compassos", "مازورات", "小节数", "बार"],
  swing: ["Swing", "Swing", "Swing", "Swing", "تأرجح", "摇摆", "स्विंग"],
  beatName: ["Beat {bpm} BPM", "Ritmo {bpm} BPM", "Rythme {bpm} BPM", "Batida {bpm} BPM", "إيقاع {bpm} BPM", "节拍 {bpm} BPM", "बीट {bpm} BPM"],

  // tone
  toneNote: ["A steady note, for tuning, a drone under a voice, or a signal.", "Una nota continua, para afinar, un bordón bajo una voz o una señal.",
             "Une note continue, pour s’accorder, un bourdon sous une voix ou un signal.", "Uma nota contínua, para afinar, um bordão sob uma voz ou um sinal.",
             "نغمة ثابتة، للدوزنة أو طنين تحت صوت أو إشارة.", "持续的音，用来调音、垫在人声下面，或作为信号。", "एक स्थिर स्वर — सुर मिलाने, आवाज़ के नीचे सुर, या संकेत के लिए।"],
  pitch: ["Pitch", "Altura", "Hauteur", "Altura", "الحدّة", "音高", "सुर"],
  length: ["Length", "Duración", "Durée", "Duração", "المدة", "时长", "लंबाई"],
  waveShape: ["Sound", "Sonido", "Son", "Som", "الصوت", "音色", "ध्वनि"],
  w_sine: ["Smooth (sine)", "Suave (seno)", "Doux (sinus)", "Suave (seno)", "ناعم (جيبي)", "柔和（正弦）", "मुलायम (साइन)"],
  w_triangle: ["Soft (triangle)", "Hueco (triángulo)", "Feutré (triangle)", "Oco (triângulo)", "مكتوم (مثلثي)", "柔润（三角）", "नरम (त्रिकोण)"],
  w_square: ["Buzzy (square)", "Zumbante (cuadrada)", "Bourdonnant (carré)", "Zumbido (quadrada)", "طنّان (مربع)", "嗡嗡（方波）", "भिनभिनाता (स्क्वेयर)"],
  w_saw: ["Bright (sawtooth)", "Brillante (sierra)", "Brillant (dent de scie)", "Brilhante (dente de serra)", "ساطع (منشاري)", "明亮（锯齿）", "तीखा (सॉटूथ)"],
  toneName: ["Tone {hz} Hz", "Tono {hz} Hz", "Note {hz} Hz", "Tom {hz} Hz", "نغمة {hz} هرتز", "音调 {hz} Hz", "स्वर {hz} Hz"],

  // record
  recNote: ["Records from the computer’s microphone. The first time, the computer asks your permission.", "Graba con el micrófono de la computadora. La primera vez, la computadora te pide permiso.",
            "Enregistre avec le micro de l’ordinateur. La première fois, l’ordinateur vous demande la permission.", "Grava pelo microfone do computador. Na primeira vez, o computador pede sua permissão.",
            "يسجّل من ميكروفون الحاسوب. في المرة الأولى يطلب الحاسوب إذنك.", "用电脑的麦克风录音。第一次时电脑会请求你的许可。", "कंप्यूटर के माइक्रोफ़ोन से रिकॉर्ड करता है। पहली बार कंप्यूटर आपकी अनुमति माँगता है।"],
  recReady: ["Ready", "Listo", "Prêt", "Pronto", "جاهز", "就绪", "तैयार"],
  recStart: ["Start recording", "Empezar a grabar", "Commencer", "Começar a gravar", "ابدأ التسجيل", "开始录音", "रिकॉर्डिंग शुरू करें"],
  recStop: ["Stop", "Detener", "Arrêter", "Parar", "إيقاف", "停止", "रोकें"],
  recDone: ["Recorded {len}", "Grabado {len}", "Enregistré {len}", "Gravado {len}", "سُجّل {len}", "已录 {len}", "{len} रिकॉर्ड हुआ"],
  recordingName: ["Recording", "Grabación", "Enregistrement", "Gravação", "تسجيل", "录音", "रिकॉर्डिंग"],
  noMic: ["No microphone, or permission was refused. Check the computer’s privacy settings.", "No hay micrófono, o se negó el permiso. Revisa los ajustes de privacidad de la computadora.",
          "Pas de micro, ou la permission a été refusée. Vérifiez les réglages de confidentialité de l’ordinateur.", "Sem microfone, ou a permissão foi negada. Confira os ajustes de privacidade do computador.",
          "لا ميكروفون، أو رُفض الإذن. تحقّق من إعدادات الخصوصية في الحاسوب.", "没有麦克风，或权限被拒绝。请检查电脑的隐私设置。", "माइक्रोफ़ोन नहीं है, या अनुमति नहीं मिली। कंप्यूटर की प्राइवेसी सेटिंग देखें।"],

  // export, projects
  exportNote: ["Mixes every layer into one sound file of {len}.", "Mezcla todas las capas en un solo archivo de sonido de {len}.", "Mixe toutes les pistes en un seul fichier son de {len}.",
               "Mixa todas as camadas num único arquivo de som de {len}.", "يمزج كل الطبقات في ملف صوت واحد مدته {len}.", "把所有层混成一个 {len} 的声音文件。", "सभी परतों को {len} की एक ध्वनि फ़ाइल में मिलाता है।"],
  normalizeMix: ["Even out the final level (as loud as possible without distortion)", "Nivelar el volumen final (lo más fuerte posible sin distorsión)",
                 "Niveler le volume final (le plus fort possible sans distorsion)", "Nivelar o volume final (o mais alto possível sem distorção)",
                 "موازنة المستوى النهائي (أعلى ما يمكن بلا تشويه)", "调匀最终音量（尽量响但不失真）", "आख़िरी स्तर बराबर करें (बिना बिगाड़े जितना ऊँचा हो सके)"],
  bits24: ["24-bit (for further studio work)", "24 bits (para seguir trabajando en estudio)", "24 bits (pour retravailler en studio)", "24 bits (para continuar no estúdio)",
           "24 بت (لمزيد من العمل في الاستوديو)", "24 位（便于继续在录音室处理）", "24-बिट (आगे स्टूडियो काम के लिए)"],
  saveWav: ["Save as WAV…", "Guardar como WAV…", "Enregistrer en WAV…", "Salvar como WAV…", "حفظ بصيغة WAV…", "存为 WAV……", "WAV के रूप में सेव करें…"],
  sendLocalEdit: ["Send to LocalEdit", "Enviar a LocalEdit", "Envoyer à LocalEdit", "Enviar para o LocalEdit", "إرسال إلى LocalEdit", "发送到 LocalEdit", "LocalEdit को भेजें"],
  sendLocalEditNote: ["Send to LocalEdit puts the WAV in Documents › LocalSuite › LocalBeat. In LocalEdit, choose it as your song.",
                      "Enviar a LocalEdit pone el WAV en Documentos › LocalSuite › LocalBeat. En LocalEdit, elígelo como canción.",
                      "Envoyer à LocalEdit place le WAV dans Documents › LocalSuite › LocalBeat. Dans LocalEdit, choisissez-le comme chanson.",
                      "Enviar para o LocalEdit coloca o WAV em Documentos › LocalSuite › LocalBeat. No LocalEdit, escolha-o como música.",
                      "«إرسال إلى LocalEdit» يضع ملف WAV في المستندات › LocalSuite › LocalBeat. اختره في LocalEdit كأغنية.",
                      "“发送到 LocalEdit”会把 WAV 放进 文稿 › LocalSuite › LocalBeat。在 LocalEdit 里把它选作歌曲。",
                      "LocalEdit को भेजें WAV को Documents › LocalSuite › LocalBeat में रखता है। LocalEdit में इसे अपना गाना चुनें।"],
  sentToLocalEdit: ["Sent. It is in Documents › LocalSuite › LocalBeat, ready for LocalEdit.", "Enviado. Está en Documentos › LocalSuite › LocalBeat, listo para LocalEdit.",
                    "Envoyé. Il est dans Documents › LocalSuite › LocalBeat, prêt pour LocalEdit.", "Enviado. Está em Documentos › LocalSuite › LocalBeat, pronto para o LocalEdit.",
                    "أُرسل. تجده في المستندات › LocalSuite › LocalBeat، جاهزًا لـ LocalEdit.", "已发送。它在 文稿 › LocalSuite › LocalBeat，LocalEdit 可以直接使用。",
                    "भेज दिया। यह Documents › LocalSuite › LocalBeat में है, LocalEdit के लिए तैयार।"],
  exported: ["Saved: {name}", "Guardado: {name}", "Enregistré : {name}", "Salvo: {name}", "حُفظ: {name}", "已保存：{name}", "सेव हुआ: {name}"],
  exportFailed: ["The export did not work.", "La exportación no funcionó.", "L’exportation n’a pas fonctionné.", "A exportação não funcionou.", "لم ينجح التصدير.", "导出没有成功。", "एक्सपोर्ट नहीं हो सका।"],
  nothingYet: ["There is no sound yet. Add a sound to a layer first.", "Aún no hay sonido. Primero añade un sonido a una capa.", "Il n’y a pas encore de son. Ajoutez d’abord un son à une piste.",
               "Ainda não há som. Primeiro adicione um som a uma camada.", "لا صوت بعد. أضف صوتًا إلى طبقة أولًا.", "还没有声音。请先给一层加上声音。", "अभी कोई ध्वनि नहीं है। पहले किसी परत में ध्वनि जोड़ें।"],
  saved: ["Saved. Open it again any time with Open…", "Guardado. Ábrelo cuando quieras con Abrir…", "Enregistré. Rouvrez-le quand vous voulez avec Ouvrir…",
          "Salvo. Abra de novo quando quiser com Abrir…", "حُفظ. افتحه متى شئت من فتح…", "已保存。随时可以用“打开……”再打开。", "सेव हो गया। कभी भी खोलें… से फिर खोलें।"],
  opened: ["Project opened.", "Proyecto abierto.", "Projet ouvert.", "Projeto aberto.", "فُتح المشروع.", "项目已打开。", "प्रोजेक्ट खुल गया।"],
  notProject: ["This is not a LocalBeat project.", "Esto no es un proyecto de LocalBeat.", "Ce n’est pas un projet LocalBeat.", "Isto não é um projeto do LocalBeat.",
               "هذا ليس مشروع LocalBeat.", "这不是 LocalBeat 项目。", "यह LocalBeat प्रोजेक्ट नहीं है।"],
  loseChanges: ["The changes that are not saved will be lost. Continue?", "Se perderán los cambios no guardados. ¿Continuar?", "Les modifications non enregistrées seront perdues. Continuer ?",
                "As mudanças não salvas serão perdidas. Continuar?", "ستضيع التغييرات غير المحفوظة. هل تتابع؟", "未保存的修改会丢失。继续吗？", "जो बदलाव सेव नहीं हुए वे खो जाएँगे। जारी रखें?"],

  // settings, help
  language: ["Language", "Idioma", "Langue", "Idioma", "اللغة", "语言", "भाषा"],
  automatic: ["Automatic (computer’s language)", "Automático (idioma de la computadora)", "Automatique (langue de l’ordinateur)", "Automático (idioma do computador)",
              "تلقائي (لغة الحاسوب)", "自动（电脑的语言）", "अपने-आप (कंप्यूटर की भाषा)"],
  textSize: ["Text size", "Tamaño del texto", "Taille du texte", "Tamanho do texto", "حجم النص", "文字大小", "टेक्स्ट का आकार"],
  size_small: ["Small", "Pequeño", "Petit", "Pequeno", "صغير", "小", "छोटा"],
  size_medium: ["Medium", "Mediano", "Moyen", "Médio", "متوسط", "中", "मध्यम"],
  size_large: ["Large", "Grande", "Grand", "Grande", "كبير", "大", "बड़ा"],
  size_xl: ["Extra large", "Muy grande", "Très grand", "Muito grande", "كبير جدًا", "特大", "बहुत बड़ा"],
  highContrast: ["High contrast", "Alto contraste", "Contraste élevé", "Alto contraste", "تباين عالٍ", "高对比度", "ऊँचा कंट्रास्ट"],
  showNumbers: ["Show exact numbers (start, trim, fades, repeat)", "Mostrar números exactos (inicio, recorte, fundidos, repetición)",
                "Afficher les valeurs exactes (début, coupe, fondus, répétition)", "Mostrar números exatos (início, corte, transições, repetição)",
                "إظهار الأرقام الدقيقة (البداية، القص، التلاشي، التكرار)", "显示精确数值（开始、修剪、淡入淡出、重复）", "सटीक अंक दिखाएँ (शुरुआत, ट्रिम, फ़ेड, दोहराव)"],
  aboutLine: ["Part of ImageStream. Free to use, offline, nothing leaves your computer.", "Parte de ImageStream. Libre de usar, sin internet, nada sale de tu computadora.",
              "Fait partie d’ImageStream. Libre d’utilisation, hors ligne, rien ne quitte votre ordinateur.", "Parte do ImageStream. Livre para usar, offline, nada sai do seu computador.",
              "جزء من ImageStream. مجاني الاستخدام، دون إنترنت، ولا يغادر شيء حاسوبك.", "ImageStream 的一部分。免费使用，离线工作，任何东西都不会离开你的电脑。",
              "ImageStream का हिस्सा। मुफ़्त इस्तेमाल, बिना इंटरनेट, कुछ भी आपके कंप्यूटर से बाहर नहीं जाता।"],
  qsIntro: ["LocalBeat prepares sound for your videos and songs: cut, layer, make a beat, record, and mix to one file.",
            "LocalBeat prepara el sonido para tus videos y canciones: recorta, superpone, crea un ritmo, graba y mezcla en un solo archivo.",
            "LocalBeat prépare le son de vos vidéos et chansons : couper, superposer, créer un rythme, enregistrer et mixer en un seul fichier.",
            "O LocalBeat prepara o som dos seus vídeos e músicas: corte, sobreponha, crie uma batida, grave e mixe num só arquivo.",
            "يجهّز LocalBeat الصوت لفيديوهاتك وأغانيك: قص، وطبقات، وصنع إيقاع، وتسجيل، ومزج في ملف واحد.",
            "LocalBeat 为你的视频和歌曲准备声音：剪切、叠加、做节拍、录音，再混成一个文件。",
            "LocalBeat आपके वीडियो और गानों के लिए ध्वनि तैयार करता है: काटें, परतें बनाएँ, बीट बनाएँ, रिकॉर्ड करें, और एक फ़ाइल में मिलाएँ।"],
  qs1t: ["Put sounds in", "Pon sonidos", "Mettez des sons", "Coloque sons", "أدخل الأصوات", "放入声音", "ध्वनियाँ डालें"],
  qs1: ["Import your own files (MP3, WAV, M4A…), drop them on the window, or use Sounds, Beat maker, Tone or Record. Each sound gets its own layer.",
        "Importa tus archivos (MP3, WAV, M4A…), suéltalos en la ventana, o usa Sonidos, Ritmos, Tono o Grabar. Cada sonido tiene su propia capa.",
        "Importez vos fichiers (MP3, WAV, M4A…), déposez-les sur la fenêtre, ou utilisez Sons, Boîte à rythmes, Note ou Enregistrer. Chaque son a sa propre piste.",
        "Importe seus arquivos (MP3, WAV, M4A…), solte-os na janela, ou use Sons, Batidas, Tom ou Gravar. Cada som ganha sua própria camada.",
        "استورد ملفاتك (MP3، WAV، M4A…)، أو أفلتها على النافذة، أو استخدم أصوات أو صانع الإيقاع أو نغمة أو تسجيل. لكل صوت طبقته.",
        "导入你自己的文件（MP3、WAV、M4A……），拖进窗口，或使用“声音”“节拍制作”“音调”“录音”。每个声音占一层。",
        "अपनी फ़ाइलें (MP3, WAV, M4A…) इम्पोर्ट करें, विंडो पर छोड़ें, या ध्वनियाँ, बीट मेकर, स्वर या रिकॉर्ड इस्तेमाल करें। हर ध्वनि की अपनी परत होती है।"],
  qs2t: ["Trim", "Recorta", "Coupez", "Corte", "قصّ", "修剪", "ट्रिम करें"],
  qs2: ["Drag the two handles on the waveform to keep only the part you want. Nothing is lost: drag them back any time.",
        "Arrastra los dos tiradores de la onda para quedarte con la parte que quieres. No se pierde nada: puedes volver a moverlos.",
        "Faites glisser les deux poignées de la forme d’onde pour ne garder que la partie voulue. Rien n’est perdu : vous pouvez les remettre.",
        "Arraste as duas alças da onda para ficar só com a parte que quer. Nada se perde: você pode voltar quando quiser.",
        "اسحب المقبضين على الموجة لتحتفظ بالجزء الذي تريده. لا يضيع شيء: أعدهما متى شئت.",
        "拖动波形上的两个把手，只保留想要的部分。什么都不会丢：随时可以拖回来。",
        "तरंग पर दोनों हैंडल खींचकर सिर्फ़ चाहा हुआ हिस्सा रखें। कुछ नहीं खोता: कभी भी वापस खींच लें।"],
  qs3t: ["Shape", "Da forma", "Façonnez", "Molde", "شكّل", "塑形", "आकार दें"],
  qs3: ["Volume, Fade in and Fade out make it start and end softly. Even out brings a quiet sound up to full level. Split cuts a layer in two at the playhead.",
        "Volumen, Entrada suave y Salida suave hacen que empiece y termine con suavidad. Nivelar sube un sonido bajo al nivel máximo. Dividir corta una capa en dos en el cabezal.",
        "Volume, Fondu d’entrée et Fondu de sortie le font commencer et finir en douceur. Niveler monte un son faible au niveau maximal. Couper en deux sépare une piste à la tête de lecture.",
        "Volume, Entrada suave e Saída suave fazem começar e terminar com suavidade. Nivelar sobe um som baixo ao nível máximo. Dividir corta uma camada em duas no cursor.",
        "مستوى الصوت والظهور والتلاشي التدريجي تجعل البداية والنهاية ناعمتين. «موازنة» ترفع الصوت الخافت إلى المستوى الكامل. «تقسيم» يقطع الطبقة إلى اثنتين عند المؤشر.",
        "音量、淡入和淡出让声音柔和地开始和结束。“调匀”把小声的声音提到满音量。“分割”在播放头处把一层一分为二。",
        "आवाज़, धीरे शुरू और धीरे ख़त्म से ध्वनि नरमी से शुरू और ख़त्म होती है। बराबर करें धीमी ध्वनि को पूरे स्तर तक लाता है। बाँटें प्लेहेड पर परत को दो में काटता है।"],
  qs4t: ["Place in time", "Coloca en el tiempo", "Placez dans le temps", "Posicione no tempo", "ضعه في الزمن", "安排时间", "समय में रखें"],
  qs4: ["Turn on exact numbers in Settings to set where each layer starts, and how many times a beat repeats. The bar at the top shows the whole mix.",
        "Activa los números exactos en Ajustes para elegir dónde empieza cada capa y cuántas veces se repite un ritmo. La barra de arriba muestra toda la mezcla.",
        "Activez les valeurs exactes dans Réglages pour choisir où commence chaque piste et combien de fois un rythme se répète. La barre du haut montre tout le mixage.",
        "Ative os números exatos em Ajustes para escolher onde cada camada começa e quantas vezes uma batida se repete. A barra de cima mostra a mixagem inteira.",
        "فعّل الأرقام الدقيقة في الإعدادات لتحدد أين تبدأ كل طبقة وكم مرة يتكرر الإيقاع. الشريط العلوي يعرض المزج كله.",
        "在“设置”里打开精确数值，就能设定每层从哪里开始、节拍重复几次。上方的条显示整个混音。",
        "सेटिंग्स में सटीक अंक चालू करें ताकि हर परत कहाँ से शुरू हो और बीट कितनी बार दोहराए, तय कर सकें। ऊपर की पट्टी पूरा मिक्स दिखाती है।"],
  qs5t: ["Listen", "Escucha", "Écoutez", "Ouça", "استمع", "试听", "सुनें"],
  qs5: ["Space plays and pauses. Click the top bar or inside a waveform to jump.", "Espacio reproduce y pausa. Haz clic en la barra de arriba o en una onda para saltar.",
        "Espace lance et met en pause. Cliquez sur la barre du haut ou dans une forme d’onde pour sauter.", "Espaço toca e pausa. Clique na barra de cima ou numa onda para pular.",
        "المسافة تشغّل وتوقف. انقر الشريط العلوي أو داخل موجة للانتقال.", "空格键播放和暂停。点击上方的条或波形里面即可跳转。", "स्पेस से चलाएँ और रोकें। कूदने के लिए ऊपर की पट्टी या किसी तरंग में क्लिक करें।"],
  qs6t: ["Export", "Exporta", "Exportez", "Exporte", "صدّر", "导出", "एक्सपोर्ट करें"],
  qs6: ["Export mixes everything into one WAV: save it anywhere, or send it to LocalEdit for your video. Save keeps the project to change later.",
        "Exportar mezcla todo en un WAV: guárdalo donde quieras o envíalo a LocalEdit para tu video. Guardar conserva el proyecto para cambiarlo después.",
        "Exporter mixe tout en un WAV : enregistrez-le où vous voulez, ou envoyez-le à LocalEdit pour votre vidéo. Enregistrer garde le projet pour le modifier plus tard.",
        "Exportar mixa tudo num WAV: salve onde quiser, ou envie para o LocalEdit para o seu vídeo. Salvar guarda o projeto para mudar depois.",
        "«تصدير» يمزج كل شيء في ملف WAV واحد: احفظه حيث شئت أو أرسله إلى LocalEdit لفيديوك. «حفظ» يحتفظ بالمشروع لتعديله لاحقًا.",
        "“导出”把一切混成一个 WAV：存到任何地方，或发送到 LocalEdit 用在视频里。“保存”会保留项目，以后还能修改。",
        "एक्सपोर्ट सब कुछ एक WAV में मिलाता है: कहीं भी सेव करें, या अपने वीडियो के लिए LocalEdit को भेजें। सेव करें प्रोजेक्ट रखता है ताकि बाद में बदल सकें।"],
  qsKeys: ["Keys: Space play / pause · Home back to the start · Ctrl+S or ⌘S save · Esc close a window", "Teclas: Espacio reproducir / pausa · Inicio volver al principio · Ctrl+S o ⌘S guardar · Esc cerrar una ventana",
           "Touches : Espace lecture / pause · Début retour au début · Ctrl+S ou ⌘S enregistrer · Échap fermer une fenêtre", "Teclas: Espaço tocar / pausar · Home voltar ao início · Ctrl+S ou ⌘S salvar · Esc fechar uma janela",
           "المفاتيح: المسافة تشغيل/إيقاف · Home العودة للبداية · Ctrl+S أو ⌘S حفظ · Esc إغلاق نافذة", "按键：空格 播放/暂停 · Home 回到开头 · Ctrl+S 或 ⌘S 保存 · Esc 关闭窗口",
           "कुंजियाँ: स्पेस चलाएँ / रोकें · Home शुरुआत पर · Ctrl+S या ⌘S सेव · Esc विंडो बंद"],
  qsShow: ["Show this when LocalBeat starts", "Mostrar esto al abrir LocalBeat", "Afficher ceci au démarrage de LocalBeat", "Mostrar isto ao abrir o LocalBeat",
           "اعرض هذا عند بدء LocalBeat", "LocalBeat 启动时显示", "LocalBeat शुरू होने पर यह दिखाएँ"],
  gotIt: ["Got it", "Entendido", "Compris", "Entendi", "فهمت", "知道了", "समझ गया"],
};

const LANGUAGES = {};
LANG_CODES.forEach((c, i) => {
  LANGUAGES[c] = { _name: LANG_NAMES[i], _dir: c === "ar" ? "rtl" : "ltr" };
  for (const k in T) LANGUAGES[c][k] = T[k][i] || T[k][0];
});

let currentLang = "en";

function t(key) {
  const L = LANGUAGES[currentLang] || LANGUAGES.en;
  return L[key] || LANGUAGES.en[key] || key;
}

function computerLanguage() {
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
  for (const p of prefs) {
    const c = String(p).toLowerCase().split("-")[0];
    if (LANGUAGES[c]) return c;
  }
  return "en";
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = LANGUAGES[currentLang]._dir;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const v = t(el.getAttribute("data-i18n-title"));
    el.title = v; el.setAttribute("aria-label", v);
  });
}

function initLanguage() {
  const saved = localStorage.getItem("localbeat_lang") || "auto";
  currentLang = saved === "auto" || !LANGUAGES[saved] ? computerLanguage() : saved;
  applyLanguage();
}

function chooseLanguage(code) {
  localStorage.setItem("localbeat_lang", code);
  initLanguage();
  if (typeof updateTitle === "function") updateTitle();
  if (typeof renderLayers === "function") renderLayers();
  if (typeof openSettings === "function") openSettings();
}
