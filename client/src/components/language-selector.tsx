import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
    { code: "es", label: "ES" },
  ];

  const currentIndex = languages.findIndex(l => l.code === language);
  const currentLabel = languages[currentIndex]?.label || "EN";

  const cycleLanguage = () => {
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex].code as any);
  };

  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={cycleLanguage}
      className="hover-elevate font-medium min-w-[3rem]"
      data-testid="button-language-cycle"
    >
      {currentLabel}
    </Button>
  );
}
