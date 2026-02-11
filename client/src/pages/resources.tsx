import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSelector } from "@/components/language-selector";
import logoImage from "@assets/iiii-removebg-preview_1767771324733.png";
import { Phone, Globe, Heart, BookOpen, Brain, Utensils, GraduationCap, ExternalLink, Moon, Sun, ArrowLeft } from "lucide-react";

const translations = {
  en: {
    title: "Resources",
    subtitle: "Professional support and tools to help you on your mental health journey.",
    backHome: "Back Home",
    crisisTitle: "Crisis & Emergency",
    crisisSubtitle: "Immediate help when you need it most. These services are available 24/7.",
    orgsTitle: "Mental Health Organizations",
    orgsSubtitle: "Trusted organizations providing education, advocacy, and support.",
    wellnessTitle: "Wellness & Self-Care",
    wellnessSubtitle: "Tools and apps to support your daily mental wellness practice.",
    nutritionTitle: "Nutrition & Physical Health",
    nutritionSubtitle: "Resources connecting physical health, nutrition, and mental well-being.",
    educationTitle: "Educational Resources",
    educationSubtitle: "Courses and talks to deepen your understanding of mental health.",
    suicideLifeline: "National Suicide Prevention Lifeline",
    suicideLifelineDesc: "Free, confidential support for people in distress. Call or text 988 anytime.",
    crisisTextLine: "Crisis Text Line",
    crisisTextLineDesc: "Free crisis counseling via text message. Text HOME to 741741.",
    samhsa: "SAMHSA National Helpline",
    samhsaDesc: "Free, confidential, 24/7 treatment referral and information service.",
    iasp: "International Association for Suicide Prevention",
    iaspDesc: "Global network of crisis centers providing support worldwide.",
    nami: "National Alliance on Mental Illness (NAMI)",
    namiDesc: "The nation's largest grassroots mental health organization providing advocacy and support.",
    mha: "Mental Health America",
    mhaDesc: "Promoting mental health as a critical part of overall wellness through screening and resources.",
    who: "WHO - Mental Health",
    whoDesc: "Global mental health information, research, and policy guidance from the World Health Organization.",
    psychToday: "Psychology Today - Find a Therapist",
    psychTodayDesc: "Search a comprehensive directory to find a therapist near you.",
    headspace: "Headspace",
    headspaceDesc: "Guided meditation and mindfulness exercises for stress, sleep, and focus.",
    calm: "Calm",
    calmDesc: "Meditation, sleep stories, and relaxation tools for better mental wellness.",
    sevenCups: "7 Cups",
    sevenCupsDesc: "Free online therapy and counseling with trained listeners available anytime.",
    eatRight: "Academy of Nutrition and Dietetics",
    eatRightDesc: "Evidence-based nutrition information and guidance for a healthier lifestyle.",
    nih: "NIH Office of Dietary Supplements",
    nihDesc: "Scientific information on dietary supplements and their impact on health.",
    mindFood: "Mind (UK) - Food and Mood",
    mindFoodDesc: "Practical guidance on how food choices can affect your mental health and mood.",
    coursera: "Coursera Mental Health Courses",
    courseraDesc: "Online courses from top universities covering mental health topics.",
    ted: "TED Talks - Mental Health",
    tedDesc: "Inspiring talks from experts and advocates on mental health awareness and resilience.",
    visitWebsite: "Visit Website",
    callNow: "Call Now",
    textNow: "Text Now",
  },
  es: {
    title: "Recursos",
    subtitle: "Apoyo profesional y herramientas para ayudarte en tu camino hacia la salud mental.",
    backHome: "Volver al inicio",
    crisisTitle: "Crisis y Emergencia",
    crisisSubtitle: "Ayuda inmediata cuando más la necesitas. Estos servicios están disponibles 24/7.",
    orgsTitle: "Organizaciones de Salud Mental",
    orgsSubtitle: "Organizaciones confiables que brindan educación, defensa y apoyo.",
    wellnessTitle: "Bienestar y Autocuidado",
    wellnessSubtitle: "Herramientas y aplicaciones para apoyar tu práctica diaria de bienestar mental.",
    nutritionTitle: "Nutrición y Salud Física",
    nutritionSubtitle: "Recursos que conectan la salud física, la nutrición y el bienestar mental.",
    educationTitle: "Recursos Educativos",
    educationSubtitle: "Cursos y charlas para profundizar tu comprensión de la salud mental.",
    suicideLifeline: "Línea Nacional de Prevención del Suicidio",
    suicideLifelineDesc: "Apoyo gratuito y confidencial para personas en crisis. Llama o envía un mensaje de texto al 988.",
    crisisTextLine: "Línea de Texto de Crisis",
    crisisTextLineDesc: "Asesoramiento gratuito de crisis por mensaje de texto. Envía HOME al 741741.",
    samhsa: "Línea Nacional de SAMHSA",
    samhsaDesc: "Servicio gratuito, confidencial, 24/7 de referencia e información sobre tratamiento.",
    iasp: "Asociación Internacional para la Prevención del Suicidio",
    iaspDesc: "Red global de centros de crisis que brindan apoyo en todo el mundo.",
    nami: "Alianza Nacional de Enfermedades Mentales (NAMI)",
    namiDesc: "La organización de salud mental comunitaria más grande del país que brinda defensa y apoyo.",
    mha: "Mental Health America",
    mhaDesc: "Promoviendo la salud mental como parte fundamental del bienestar general a través de evaluaciones y recursos.",
    who: "OMS - Salud Mental",
    whoDesc: "Información global sobre salud mental, investigación y orientación política de la OMS.",
    psychToday: "Psychology Today - Encontrar un Terapeuta",
    psychTodayDesc: "Busca en un directorio completo para encontrar un terapeuta cerca de ti.",
    headspace: "Headspace",
    headspaceDesc: "Meditación guiada y ejercicios de atención plena para el estrés, el sueño y la concentración.",
    calm: "Calm",
    calmDesc: "Meditación, historias para dormir y herramientas de relajación para un mejor bienestar mental.",
    sevenCups: "7 Cups",
    sevenCupsDesc: "Terapia y asesoramiento en línea gratuitos con oyentes capacitados disponibles en cualquier momento.",
    eatRight: "Academia de Nutrición y Dietética",
    eatRightDesc: "Información nutricional basada en evidencia y orientación para un estilo de vida más saludable.",
    nih: "Oficina de Suplementos Dietéticos del NIH",
    nihDesc: "Información científica sobre suplementos dietéticos y su impacto en la salud.",
    mindFood: "Mind (UK) - Alimentación y Estado de Ánimo",
    mindFoodDesc: "Orientación práctica sobre cómo las elecciones alimentarias pueden afectar tu salud mental y estado de ánimo.",
    coursera: "Cursos de Salud Mental en Coursera",
    courseraDesc: "Cursos en línea de las mejores universidades que cubren temas de salud mental.",
    ted: "TED Talks - Salud Mental",
    tedDesc: "Charlas inspiradoras de expertos y defensores sobre la conciencia y resiliencia en salud mental.",
    visitWebsite: "Visitar Sitio Web",
    callNow: "Llamar Ahora",
    textNow: "Enviar Texto",
  },
  zh: {
    title: "资源",
    subtitle: "专业支持和工具，帮助您踏上心理健康之旅。",
    backHome: "返回首页",
    crisisTitle: "危机与紧急情况",
    crisisSubtitle: "在您最需要的时候提供即时帮助。这些服务全天候提供。",
    orgsTitle: "心理健康组织",
    orgsSubtitle: "提供教育、倡导和支持的可信赖组织。",
    wellnessTitle: "健康与自我护理",
    wellnessSubtitle: "支持您日常心理健康实践的工具和应用。",
    nutritionTitle: "营养与身体健康",
    nutritionSubtitle: "连接身体健康、营养和心理健康的资源。",
    educationTitle: "教育资源",
    educationSubtitle: "加深您对心理健康理解的课程和演讲。",
    suicideLifeline: "全国自杀预防生命线",
    suicideLifelineDesc: "为处于困境中的人提供免费、保密的支持。随时拨打或发短信至988。",
    crisisTextLine: "危机短信热线",
    crisisTextLineDesc: "通过短信提供免费的危机咨询。发送HOME至741741。",
    samhsa: "SAMHSA全国求助热线",
    samhsaDesc: "免费、保密、全天候的治疗转介和信息服务。",
    iasp: "国际自杀预防协会",
    iaspDesc: "在全球范围内提供支持的危机中心全球网络。",
    nami: "全国精神疾病联盟 (NAMI)",
    namiDesc: "全国最大的基层心理健康组织，提供倡导和支持。",
    mha: "美国心理健康协会",
    mhaDesc: "通过筛查和资源将心理健康作为整体健康的关键部分加以推广。",
    who: "世卫组织 - 心理健康",
    whoDesc: "来自世界卫生组织的全球心理健康信息、研究和政策指导。",
    psychToday: "今日心理学 - 寻找治疗师",
    psychTodayDesc: "搜索全面的目录，找到您附近的治疗师。",
    headspace: "Headspace",
    headspaceDesc: "引导冥想和正念练习，缓解压力、改善睡眠和提高专注力。",
    calm: "Calm",
    calmDesc: "冥想、睡眠故事和放松工具，促进更好的心理健康。",
    sevenCups: "7 Cups",
    sevenCupsDesc: "免费在线治疗和咨询，随时可用的训练有素的倾听者。",
    eatRight: "营养与饮食学院",
    eatRightDesc: "基于证据的营养信息和更健康生活方式的指导。",
    nih: "NIH膳食补充剂办公室",
    nihDesc: "关于膳食补充剂及其对健康影响的科学信息。",
    mindFood: "Mind (UK) - 食物与情绪",
    mindFoodDesc: "关于食物选择如何影响心理健康和情绪的实用指导。",
    coursera: "Coursera心理健康课程",
    courseraDesc: "来自顶尖大学的在线课程，涵盖心理健康主题。",
    ted: "TED演讲 - 心理健康",
    tedDesc: "来自专家和倡导者关于心理健康意识和韧性的鼓舞人心的演讲。",
    visitWebsite: "访问网站",
    callNow: "立即拨打",
    textNow: "发送短信",
  },
};

interface Resource {
  title: string;
  description: string;
  url?: string;
  phone?: string;
  textInfo?: string;
  type: "link" | "phone" | "text";
}

interface ResourceCategory {
  titleKey: string;
  subtitleKey: string;
  icon: typeof Phone;
  resources: {
    titleKey: string;
    descKey: string;
    url?: string;
    phone?: string;
    textInfo?: string;
    type: "link" | "phone" | "text";
  }[];
}

const categories: ResourceCategory[] = [
  {
    titleKey: "crisisTitle",
    subtitleKey: "crisisSubtitle",
    icon: Phone,
    resources: [
      { titleKey: "suicideLifeline", descKey: "suicideLifelineDesc", phone: "988", type: "phone" },
      { titleKey: "crisisTextLine", descKey: "crisisTextLineDesc", textInfo: "HOME to 741741", type: "text" },
      { titleKey: "samhsa", descKey: "samhsaDesc", phone: "1-800-662-4357", type: "phone" },
      { titleKey: "iasp", descKey: "iaspDesc", url: "https://www.iasp.info/resources/Crisis_Centres/", type: "link" },
    ],
  },
  {
    titleKey: "orgsTitle",
    subtitleKey: "orgsSubtitle",
    icon: Globe,
    resources: [
      { titleKey: "nami", descKey: "namiDesc", url: "https://www.nami.org", type: "link" },
      { titleKey: "mha", descKey: "mhaDesc", url: "https://www.mhanational.org", type: "link" },
      { titleKey: "who", descKey: "whoDesc", url: "https://www.who.int/health-topics/mental-health", type: "link" },
      { titleKey: "psychToday", descKey: "psychTodayDesc", url: "https://www.psychologytoday.com/us/therapists", type: "link" },
    ],
  },
  {
    titleKey: "wellnessTitle",
    subtitleKey: "wellnessSubtitle",
    icon: Heart,
    resources: [
      { titleKey: "headspace", descKey: "headspaceDesc", url: "https://www.headspace.com", type: "link" },
      { titleKey: "calm", descKey: "calmDesc", url: "https://www.calm.com", type: "link" },
      { titleKey: "sevenCups", descKey: "sevenCupsDesc", url: "https://www.7cups.com", type: "link" },
    ],
  },
  {
    titleKey: "nutritionTitle",
    subtitleKey: "nutritionSubtitle",
    icon: Utensils,
    resources: [
      { titleKey: "eatRight", descKey: "eatRightDesc", url: "https://www.eatright.org", type: "link" },
      { titleKey: "nih", descKey: "nihDesc", url: "https://ods.od.nih.gov", type: "link" },
      { titleKey: "mindFood", descKey: "mindFoodDesc", url: "https://www.mind.org.uk/information-support/tips-for-everyday-living/food-and-mood/", type: "link" },
    ],
  },
  {
    titleKey: "educationTitle",
    subtitleKey: "educationSubtitle",
    icon: GraduationCap,
    resources: [
      { titleKey: "coursera", descKey: "courseraDesc", url: "https://www.coursera.org/browse/health/mental-health", type: "link" },
      { titleKey: "ted", descKey: "tedDesc", url: "https://www.ted.com/topics/mental+health", type: "link" },
    ],
  },
];

export default function Resources() {
  const { theme, setTheme } = useTheme();
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2">
            <Link href="/">
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                <img
                  src={logoImage}
                  alt="Uplifterra Logo"
                  className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
                  data-testid="img-logo"
                />
                <span className="text-lg sm:text-xl font-bold tracking-tight text-primary">Uplifterra</span>
              </div>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSelector />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-4" data-testid="button-back-home">
              <ArrowLeft className="h-4 w-4" />
              {t.backHome}
            </Button>
          </Link>
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
            <BookOpen className="inline h-4 w-4 mr-1.5 -mt-0.5" />
            {t.title}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold mb-2" data-testid="text-resources-title">
            {t.title}
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl" data-testid="text-resources-subtitle">
            {t.subtitle}
          </p>
        </div>

        {categories.map((category, catIndex) => {
          const Icon = category.icon;
          return (
            <section key={catIndex} className="mb-10 sm:mb-14" data-testid={`section-category-${catIndex}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className="icon-container w-10 h-10 sm:w-12 sm:h-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold" data-testid={`text-category-title-${catIndex}`}>
                    {(t as any)[category.titleKey]}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {(t as any)[category.subtitleKey]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4">
                {category.resources.map((resource, resIndex) => (
                  <Card
                    key={resIndex}
                    className="modern-card hover-elevate overflow-visible flex flex-col"
                    data-testid={`card-resource-${catIndex}-${resIndex}`}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg">
                        {(t as any)[resource.titleKey]}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-3">
                      <CardDescription className="text-sm leading-relaxed flex-1">
                        {(t as any)[resource.descKey]}
                      </CardDescription>
                      {resource.type === "phone" && resource.phone && (
                        <a
                          href={`tel:${resource.phone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`link-resource-${catIndex}-${resIndex}`}
                        >
                          <Button variant="outline" className="w-full gap-2">
                            <Phone className="h-4 w-4" />
                            {t.callNow}: {resource.phone}
                          </Button>
                        </a>
                      )}
                      {resource.type === "text" && (
                        <div className="flex items-center gap-2 text-sm font-medium text-primary" data-testid={`link-resource-${catIndex}-${resIndex}`}>
                          <Phone className="h-4 w-4" />
                          {t.textNow}: {resource.textInfo}
                        </div>
                      )}
                      {resource.type === "link" && resource.url && (
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`link-resource-${catIndex}-${resIndex}`}
                        >
                          <Button variant="outline" className="w-full gap-2">
                            {t.visitWebsite}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        </a>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
