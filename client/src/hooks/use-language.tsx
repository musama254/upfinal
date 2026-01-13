import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "zh" | "es";

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

export const translations: Translations = {
  home: { en: "Home", zh: "首页", es: "Inicio" },
  guides: { en: "Guides", zh: "指南", es: "Guías" },
  progress: { en: "Progress", zh: "进度", es: "Progreso" },
  quiz: { en: "Quiz", zh: "测试", es: "Cuestionario" },
  heroTitle: { en: "Your Potential is", zh: "你的潜力是", es: "Tu potencial es" },
  heroSubtitle: { en: "Limitless", zh: "无限的", es: "Ilimitado" },
  heroDesc: { en: "Every day is an opportunity to grow, inspire, and lift others up.", zh: "每一天都是成长、启发和提升他人的机会。", es: "Cada día es una oportunidad para crecer, inspirar y elevar a los demás." },
  startJourney: { en: "Health Tips", zh: "健康贴士", es: "Consejos de salud" },
  exploreGuides: { en: "Explore Guides", zh: "探索指南", es: "Explorar guías" },
  coreValues: { en: "Our Core Values", zh: "核心价值", es: "Nuestros valores" },
  mentalHealthTitle: { en: "Understanding Mental Health", zh: "了解心理健康", es: "Entender la salud mental" },
  healthTipsTitle: { en: "Health & Wellness Tips", zh: "健康与保健贴士", es: "Consejos de salud y bienestar" },
  nutrition: { en: "Nutrition First", zh: "营养优先", es: "Nutrición primero" },
  movement: { en: "Consistent Movement", zh: "持续运动", es: "Movimiento constante" },
  sleep: { en: "Sleep Quality", zh: "睡眠质量", es: "Calidad del sueño" },
  mentalReset: { en: "Mental Reset", zh: "心理重置", es: "Reinicio mental" },
  mindfulCaffeine: { en: "Mindful Caffeine", zh: "正念咖啡因", es: "Cafeína consciente" },
  listenBody: { en: "Listen to Your Body", zh: "倾听你的身体", es: "Escucha a tu cuerpo" },
  returnDashboard: { en: "Return to Dashboard", zh: "返回仪表板", es: "Volver al tablero" },
  smallSteps: { en: "Small Steps, ", zh: "小步走，", es: "Pasos pequeños, " },
  bigChanges: { en: "Big Changes", zh: "大改变", es: "Grandes cambios" },
  healthDescription: { en: "Improving your health isn't about perfection. It's about making better choices today than you did yesterday.", zh: "改善健康并不在于完美。而在于今天做出比昨天更好的选择。", es: "Mejorar tu salud no se trata de perfección. Se trata de tomar mejores decisiones hoy que ayer." },
  recommended: { en: "Recommended", zh: "推荐", es: "Recomendado" },
  nutritionDesc: { en: "Focus on whole foods. Incorporate more greens and stay hydrated throughout the day.", zh: "专注于天然食品。加入更多绿色蔬菜，并全天保持水分。", es: "Céntrate en alimentos integrales. Incorpora más verduras y mantente hidratado durante todo el día." },
  movementDesc: { en: "You don't need hours at the gym. A brisk 20-minute walk daily makes a massive difference.", zh: "你不需要在健身房待上几个小时。每天快走20分钟就会产生巨大的变化。", es: "No necesitas horas en el gimnasio. Una caminata rápida de 20 minutos al día marca una gran diferencia." },
  sleepDesc: { en: "Aim for 7-9 hours of restful sleep. Create a wind-down routine without screens.", zh: "目标是 7-9 小时的充足睡眠。制定一个没有屏幕的放松程序。", es: "Apunta a 7-9 horas de sueño reparador. Crea una rutina de relajación sin pantallas." },
  mentalResetDesc: { en: "Practice mindfulness or meditation for just 5 minutes to reduce cortisol levels.", zh: "练习正念或冥想仅 5 分钟即可降低皮质醇水平。", es: "Practica mindfulness o meditación durante solo 5 minutos para reducir los niveles de cortisol." },
  mindfulCaffeineDesc: { en: "Limit caffeine intake after noon to ensure your natural sleep cycle isn't disrupted.", zh: "中午以后限制咖啡因摄入量，以确保自然睡眠周期不受干扰。", es: "Limita la ingesta de cafeína después del mediodía para asegurar que tu ciclo natural de sueño no se vea interrumpido." },
  listenBodyDesc: { en: "Rest is just as important as work. If you feel burnt out, give yourself permission to pause.", zh: "休息和工作一样重要。如果你感到精疲力竭，请允许自己暂停一下。", es: "El descanso es tan importante como el trabajo. Si te sientes agotado, date permiso para hacer una pausa." },
  quizComplete: { en: "Quiz Complete!", zh: "测试完成！", es: "¡Cuestionario completado!" },
  tryAgain: { en: "Try Again", zh: "再试一次", es: "Intentar de nuevo" },
  backHome: { en: "Back Home", zh: "返回首页", es: "Volver al inicio" },
  question: { en: "Question", zh: "问题", es: "Pregunta" },
  of: { en: "of", zh: "之", es: "de" },
  nextQuestion: { en: "Next Question", zh: "下一题", es: "Siguiente pregunta" },
  finishQuiz: { en: "Finish Quiz", zh: "完成测试", es: "Finalizar" },
  wellnessGuides: { en: "Wellness Guides", zh: "健康指南", es: "Guías de bienestar" },
  mentalWellnessTips: { en: "Tips for Mental Wellness", zh: "心理健康贴士", es: "Consejos para el bienestar mental" },
  mentalHealthGuidance: { en: "Mental Health Guidance", zh: "心理健康指导", es: "Orientación de salud mental" },
  mentalHealthDesc: { en: "Real support for real struggles. Whether you're facing depression, anxiety, chronic conditions, or systemic challenges, these guides offer practical wisdom and compassion.", zh: "为真实的挣扎提供真正的支持。无论您面临抑郁、焦虑、慢性疾病还是系统性挑战，这些指南都提供实用的智慧和同情心。", es: "Apoyo real para luchas reales. Ya sea que enfrentes depresión, ansiedad, condiciones crónicas o desafíos sistémicos, estas guías ofrecen sabiduría práctica y compasión." },
  liftOthersTitle: { en: "Lift Others", zh: "提升他人", es: "Elevar a otros" },
  liftOthersDesc: { en: "Every action you take to help someone else creates ripples of positive change in the world.", zh: "你为帮助他人所做的每一个行动都会在世界上产生积极变化的涟漪。", es: "Cada acción que realizas para ayudar a alguien más crea ondas de cambio positivo en el mundo." },
  buildCommunityTitle: { en: "Build Community", zh: "建立社区", es: "Construir comunidad" },
  buildCommunityDesc: { en: "Together we're stronger. Connect with others who share your passion for growth and impact.", zh: "齐心协力，我们更强大。与分享你对成长和影响的热情的人建立联系。", es: "Juntos somos más fuertes. Conéctate con otros que comparten tu pasión por el crecimiento y el impacto." },
  stayInspiredTitle: { en: "Stay Inspired", zh: "保持启发", es: "Mantente inspirado" },
  stayInspiredDesc: { en: "Inspiration is contagious. Share your journey and watch others light up with possibility.", zh: "灵感是有感染力的。分享你的旅程，看著别人因可能性而亮起来。", es: "La inspiración es contagiosa. Comparte tu viaje y observa cómo otros se iluminan con posibilidades." },
  makeItCountTitle: { en: "Make It Count", zh: "让它变得有意义", es: "Haz que valga la pena" },
  makeItCountDesc: { en: "Your efforts matter. Transform data into insights that create real, meaningful change.", zh: "你的努力很重要。将数据转化为创造真正、有意义变化的见解。", es: "Tus esfuerzos importan. Transforma los datos en conocimientos que creen un cambio real y significativo." },
  depressionTitle: { en: "Depression", zh: "抑郁症", es: "Depresión" },
  depressionDesc: { en: "More than just sadness, depression is a persistent feeling of hopelessness and loss of interest. It affects how you feel, think, and handle daily activities.", zh: "抑郁症不仅仅是悲伤，而是一种持久的绝望感和兴趣丧失。它影响你的感受、思考和处理日常活动的方式。", es: "Más que solo tristeza, la depresión es un sentimiento persistente de desesperanza y pérdida de interés. Afecta cómo te sientes, piensas y manejas las actividades diarias." },
  anxietyTitle: { en: "Anxiety", zh: "焦虑症", es: "Ansiedad" },
  anxietyDesc: { en: "Anxiety involves intense, excessive, and persistent worry and fear about everyday situations. It can feel like a constant state of 'high alert.'", zh: "焦虑涉及对日常情况的强烈、过度和持久的忧虑和恐惧。它可能感觉像是一种持续的“高度警惕”状态。", es: "La ansiedad implica una preocupación y un miedo intensos, excesivos y persistentes sobre las situaciones cotidianas. Puede sentirse como un estado constante de 'alerta máxima'." },
  mentalHealthGeneral: { en: "Mental Health", zh: "心理健康", es: "Salud Mental" },
  mentalHealthGeneralDesc: { en: "Your mental health includes emotional, psychological, and social well-being. It affects how we think, feel, and act as we handle life's stress.", zh: "你的心理健康包括情感、心理和社会福祉。它影响我们在应对生活压力时的思考、感受和行动方式。", es: "Tu salud mental incluye el bienestar emocional, psicológico y social. Afecta cómo pensamos, sentimos y actuamos al manejar el estrés de la vida." },
  knowledgeStep: { en: "Knowledge is the first step toward healing and supporting those we love.", zh: "知识是治愈和支持我们所爱的人的第一步。", es: "El conocimiento es el primer paso hacia la sanación y el apoyo a quienes amamos." },
  whatItLeadsTo: { en: "What it can lead to:", zh: "它可能导致：", es: "A qué puede conducir:" },
  impactOnLife: { en: "Impact on Life:", zh: "对生活的影响：", es: "Impacto en la vida:" },
  recoveringDepression: { en: "Recovering from Depression", zh: "从抑郁中恢复", es: "Recuperarse de la depresión" },
  recoveringDepressionDesc: { en: "Hope is real. Recovery is possible. Learn practical steps to emerge from depression's darkness.", zh: "希望是真实的。康复是可能的。学习走出抑郁阴霾的实际步骤。", es: "La esperanza es real. La recuperación es posible. Aprende pasos prácticos para emergir de la oscuridad de la depresión." },
  managingAnxiety: { en: "Managing Anxiety", zh: "管理焦虑", es: "Manejar la ansiedad" },
  managingAnxietyDesc: { en: "From temporary worries to severe anxiety—techniques that help you regain control and calm your nervous system.", zh: "从暂时的忧虑到严重的焦虑——帮助你重获控制并冷静神经系统的技术。", es: "Desde preocupaciones temporales hasta ansiedad severa: técnicas que te ayudan a recuperar el control y calmar tu sistema nervioso." },
  chronicMentalHealth: { en: "Chronic Mental Health", zh: "慢性心理健康", es: "Salud mental crónica" },
  chronicMentalHealthDesc: { en: "Living with long-term conditions requires strategy and compassion. You can thrive despite your diagnosis.", zh: "患有长期病症需要策略和同情心。尽管有诊断结果，你仍然可以蓬勃发展。", es: "Vivir con condiciones a largo plazo requiere estrategia y compasión. Puedes prosperar a pesar de tu diagnóstico." },
  systemicChallenges: { en: "Systemic Challenges", zh: "系统性挑战", es: "Desafíos sistémicos" },
  systemicChallengesDesc: { en: "Facing discrimination, poverty, and injustice affects mental health. Your pain is valid. Healing includes fighting for change.", zh: "面对歧视、贫困和不公正会影响心理健康。你的痛苦是正当的。治愈包括争取改变。", es: "Enfrentar la discriminación, la pobreza y la injusticia afecta la salud mental. Tu dolor es válido. La sanación incluye luchar por el cambio." },
  readGuide: { en: "Read Guide", zh: "阅读指南", es: "Leer guía" },
  progressJourney: { en: "Your Progress Journey", zh: "你的进步旅程", es: "Tu viaje de progreso" },
  beforeProceed: { en: "Before you proceed...", zh: "在继续之前...", es: "Antes de continuar..." },
  intentionalityDesc: { en: "True growth requires intentionality. Before you press the button below, we invite you to reflect on 7 things you can improve about yourself.", zh: "真正的成长需要意图。在你按下下面的按钮之前，我们邀请你反思你可以改进自己的 7 件事。", es: "El verdadero crecimiento requiere intencionalidad. Antes de presionar el botón de abajo, te invitamos a reflexionar sobre 7 cosas que puedes mejorar de ti mismo." },
  pressMotivation: { en: "Press for Motivation", zh: "按下以获得动力", es: "Presiona para motivarte" },
  voicesOfWisdom: { en: "Voices of Wisdom", zh: "智慧之声", es: "Voces de sabiduría" },
  clickToExpand: { en: "Click to expand", zh: "点击展开", es: "Haz clic para expandir" },
  realStruggleTitle: { en: "Real Struggle", zh: "真实的挣扎", es: "Lucha real" },
  realStruggleDesc: { en: "Understand the authentic challenges of growth and find strategies to overcome self-doubt.", zh: "了解成长的真实挑战，并找到克服自我怀疑的策略。", es: "Comprende los desafíos auténticos del crecimiento y encuentra estrategias para superar la duda de uno mismo." },
  contactUsTitle: { en: "Contact Us", zh: "联系我们", es: "Contáctanos" },
  contactUsDesc: { en: "Join our vibrant community, share your story, and connect with fellow seekers.", zh: "加入我们充满活力的社区，分享你的故事，并与其他探索者建立联系。", es: "Únete a nuestra vibrante comunidad, comparte tu historia y conéctate con otros buscadores." },
  rememberTitle: { en: "Remember", zh: "记住", es: "Recuerda" },
  rememberDesc: { en: "Your mental health matters. You deserve support. Healing is possible—not always easy, but always possible. Take these tips at your own pace, and reach out for professional help whenever you need it.", zh: "你的心理健康很重要。你值得拥有支持。康复是可能的——并不总是容易，但总是可能的。按照你自己的步调采取这些贴士，并随时寻求专业帮助。", es: "Tu salud mental importa. Mereces apoyo. La sanación es posible; no siempre fácil, pero siempre posible. Toma estos consejos a tu propio ritmo y busca ayuda profesional cuando la necesites." },
  tellUsImprove: { en: "Tell us what you want to improve about yourself", zh: "告诉我们你想在哪些方面改进自己", es: "Cuéntanos qué quieres mejorar de ti mismo" },
  shareThoughts: { en: "Share your thoughts here...", zh: "在这里分享你的想法...", es: "Comparte tus pensamientos aquí..." },
  saveReflection: { en: "Save Reflection", zh: "保存反思", es: "Guardar reflexión" },
  analyzing: { en: "Analyzing...", zh: "分析中...", es: "Analizando..." },
  unstoppable: { en: "UNSTOPPABLE!", zh: "势不可挡！", es: "¡IMPARABLE!" },
  motivation1: { en: "YOUR POTENTIAL IS ABSOLUTELY LIMITLESS! You are crushing your goals and every single step you take is a massive victory.", zh: "你的潜力绝对是无限的！你正在粉碎你的目标，你迈出的每一步都是巨大的胜利。", es: "¡TU POTENCIAL ES ABSOLUTAMENTE ILIMITADO! Estás superando tus metas y cada paso que das es una victoria masiva." },
  motivation2: { en: "YOU ARE A FORCE OF NATURE! Nothing can stop your growth. Keep pushing forward with relentless passion!", zh: "你是大自然的力量！没有什么能阻止你的成长。以不懈的热情继续前进！", es: "¡ERES UNA FUERZA DE LA NATURALEZA! Nada puede detener tu crecimiento. ¡Sigue presionando hacia adelante con una pasión implacable!" },
  motivation3: { en: "THE WORLD NEEDS YOUR UNIQUE LIGHT! Every challenge you face is just fuel for your eventual triumph.", zh: "世界需要你独特的光芒！你面临的每一个挑战都只是你最终胜利的燃料。", es: "¡EL MUNDO NECESITA TU LUZ ÚNICA! Cada desafío que enfrentas es solo combustible para tu triunfo eventual." },
  motivation4: { en: "YOU HAVE THE STRENGTH OF A THOUSAND SUNS! Your discipline is building a future beyond your wildest dreams.", zh: "你拥有一千个太阳的力量！你的纪律正在建设一个超出你最疯狂梦想的未来。", es: "¡TIENES LA FUERZA DE MIL SOLES! Tu disciplina está construyendo un futuro más allá de tus sueños más salvajes." },
  motivation5: { en: "YOUR PROGRESS IS INSPIRING! The effort you put in today is the success you celebrate tomorrow.", zh: "你的进步令人鼓舞！你今天的努力就是你明天庆祝的成功。", es: "¡TU PROGRESO ES INSPIRADOR! El esfuerzo que pones hoy es el éxito que celebrarás mañana." },
  motivation6: { en: "BREAK ALL LIMITS! You were born to achieve greatness, and you are well on your way there right now!", zh: "打破所有限制！你生而伟大，现在正朝着目标迈进！", es: "¡ROMPE TODOS LOS LÍMITES! ¡Naciste para alcanzar la grandeza y ahora mismo estás en camino!" },
  motivation7: { en: "STAY FOCUSED, STAY HUNGRY! Your journey is unique and your destination is absolute victory.", zh: "保持专注，保持渴望！你的旅程是独特的，你的终点是绝对的胜利。", es: "¡MANTENTE ENFOCADO, MANTENTE HAMBRIENTO! Tu viaje es único y tu destino es la victoria absoluta." },
  reflectionSuccess: { en: "Reflection Saved", zh: "反思已保存", es: "Reflexión guardada" },
  errorAnalyze: { en: "Failed to analyze progress. Please try again.", zh: "分析进度失败。请再试一次。", es: "Error al analizar el progreso. Por favor, inténtalo de nuevo." },
  q1: { en: "What is a common myth about mental health?", zh: "关于心理健康的常见误区是什么？", es: "¿Cuál es un mito común sobre la salud mental?" },
  q1o1: { en: "Mental health is just as important as physical health", zh: "心理健康与身体健康同样重要", es: "La salud mental es tan importante como la salud física" },
  q1o2: { en: "People with mental health issues can't work", zh: "有心理健康问题的人无法工作", es: "Las personas con problemas de salud mental no pueden trabajar" },
  q1o3: { en: "Therapy can be helpful for anyone", zh: "治疗对任何人都可能有帮助", es: "La terapia puede ser útil para cualquier persona" },
  q1o4: { en: "Mental health conditions are common", zh: "心理健康状况很普遍", es: "Las condiciones de salud mental son comunes" },
  q2: { en: "Which of these is a healthy way to cope with stress?", zh: "以下哪项是应对压力的健康方式？", es: "¿Cuál de estas es una forma saludable de lidiar con el estrés?" },
  q2o1: { en: "Ignoring the problem", zh: "忽略问题", es: "Ignorar el problema" },
  q2o2: { en: "Regular physical activity and mindfulness", zh: "定期体育活动和正念", es: "Actividad física regular y mindfulness" },
  q2o3: { en: "Staying up late every night", zh: "每晚熬夜", es: "Quedarse despierto hasta tarde todas las noches" },
  q2o4: { en: "Withdrawing from friends", zh: "远离朋友", es: "Alejarse de los amigos" },
  q3: { en: "What does 'stigma' mean in the context of mental health?", zh: "在心理健康背景下，“污名”是什么意思？", es: "¿Qué significa 'estigma' en el contexto de la salud mental?" },
  q3o1: { en: "A type of medication", zh: "一种药物", es: "Un tipo de medicamento" },
  q3o2: { en: "A mark of disgrace or negative stereotype", zh: "耻辱的标志或负面刻板印象", es: "Una marca de desgracia o estereotipo negativo" },
  q3o3: { en: "A diagnostic tool", zh: "一种诊断工具", es: "Una herramienta de diagnóstico" },
  q3o4: { en: "A feeling of intense joy", zh: "一种强烈的快乐感", es: "Un sentimiento de intensa alegría" },
  q4: { en: "Which professional can prescribe medication for mental health?", zh: "哪位专业人士可以开具心理健康药物？", es: "¿Qué profesional puede recetar medicamentos para la salud mental?" },
  q4o1: { en: "Life Coach", zh: "生活教练", es: "Coach de vida" },
  q4o2: { en: "Social Worker", zh: "社会工作者", es: "Trabajador social" },
  q4o3: { en: "Psychiatrist", zh: "精神科医生", es: "Psiquiatra" },
  q4o4: { en: "Counselor", zh: "辅导师", es: "Consejero" },
  q5: { en: "What is the importance of 'Self-Care'?", zh: "“自我护理”的重要性是什么？", es: "¿Cuál es la importancia del 'autocuidado'?" },
  q5o1: { en: "It is selfish and unnecessary", zh: "这是自私且不必要的", es: "Es egoísta e innecesario" },
  q5o2: { en: "It helps maintain overall well-being and resilience", zh: "它有助于维持整体福祉和韧性", es: "Ayuda a mantener el bienestar general y la resiliencia" },
  q5o3: { en: "It's only for people with diagnosed conditions", zh: "它只针对被诊断出患有疾病的人", es: "Es solo para personas con condiciones diagnosticadas" },
  q5o4: { en: "It means ignoring other people's needs", zh: "它意味着忽略他人的需求", es: "Significa ignorar las necesidades de otras personas" },
  q6: { en: "What is an effective way to support a friend struggling with their mental health?", zh: "支持心理健康挣扎中的朋友的有效方法是什么？", es: "¿Cuál es una forma efectiva de apoyar a un amigo que lucha con su salud mental?" },
  q6o1: { en: "Telling them to just 'snap out of it'", zh: "告诉他们“振作起来”", es: "Decirles que simplemente 'se recuperen'" },
  q6o2: { en: "Listening without judgment and encouraging professional help", zh: "不带偏见地倾听并鼓励寻求专业帮助", es: "Escuchar sin juzgar y alentar la ayuda profesional" },
  q6o3: { en: "Avoiding them until they feel better", zh: "避开他们直到他们感觉好转", es: "Evitarlos hasta que se sientan mejor" },
  q6o4: { en: "Comparing their struggle to your own", zh: "将他们的挣扎与你自己的相比", es: "Comparar su lucha con la tuya" },
  q7: { en: "True or False: Most people with mental health problems can recover completely.", zh: "对或错：大多数有心理健康问题的人都可以完全康复。", es: "Verdadero o Falso: La mayoría de las personas con problemas de salud mental pueden recuperarse por completo." },
  q7o1: { en: "True", zh: "对", es: "Verdadero" },
  q7o2: { en: "False", zh: "错", es: "Falso" },
  q8: { en: "When things get difficult, why is 'perseverance' key?", zh: "当事情变得困难时，为什么“坚持”是关键？", es: "Cuando las cosas se ponen difíciles, ¿por qué es clave la 'perseverancia'?" },
  q8o1: { en: "It guarantees instant success", zh: "它保证即时成功", es: "Garantiza el éxito instantáneo" },
  q8o2: { en: "It helps you learn from failure and keep moving forward", zh: "它帮助你从失败中学习并继续前进", es: "Te ayuda a aprender del fracaso y seguir adelante" },
  q8o3: { en: "It means you never have to ask for help", zh: "它意味着你永远不需要寻求帮助", es: "Significa que nunca tienes que pedir ayuda" },
  q8o4: { en: "It's a way to show off to others", zh: "这是一种向他人炫耀的方式", es: "Es una forma de presumir ante los demás" },
  q9: { en: "What should you do when you feel like giving up on a long-term goal?", zh: "当你感到想放弃长期目标时该怎么办？", es: "¿Qué debes hacer cuando sientas que te rindes en una meta a largo plazo?" },
  q9o1: { en: "Quit immediately", zh: "立即放弃", es: "Rendirse de inmediato" },
  q9o2: { en: "Remind yourself of your 'why' and take a small break", zh: "提醒自己“为什么”开始并休息一下", es: "Recuérdate tu 'por qué' y tómate un pequeño descanso" },
  q9o3: { en: "Change your goal every time it gets hard", zh: "每当困难时就改变目标", es: "Cambiar tu meta cada vez que se ponga difícil" },
  q9o4: { en: "Blame others for the difficulty", zh: "因困难而指责他人", es: "Culpar a otros por la dificultad" },
  q10: { en: "Which mindset best supports 'never giving up'?", zh: "哪种心态最支持“永不放弃”？", es: "¿Qué mentalidad apoya mejor el 'nunca rendirse'?" },
  q10o1: { en: "Fixed Mindset (I'm born this way)", zh: "固定心态（我天生如此）", es: "Mentalidad fija (nací así)" },
  q10o2: { en: "Growth Mindset (I can learn and improve)", zh: "成长心态（我可以学习和提高）", es: "Mentalidad de crecimiento (puedo aprender y mejorar)" },
  q10o3: { en: "Passive Mindset (Whatever happens, happens)", zh: "被动心态（顺其自然）", es: "Mentalidad pasiva (lo que pase, pasará)" },
  q10o4: { en: "Defensive Mindset (It's not my fault)", zh: "防御心态（这不是我的错）", es: "Mentalidad defensiva (no es mi culpa)" }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("uplifterra_lang");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("uplifterra_lang", language);
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
