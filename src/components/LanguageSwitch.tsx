import { useLanguage } from "../i18n/LanguageContext";
import { Lang } from "../i18n/translations";

const options: { lang: Lang; label: string; name: string }[] = [
  { lang: "sk", label: "SK", name: "Slovenčina" },
  { lang: "en", label: "EN", name: "English" },
];

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="language-switch" role="group" aria-label={t.languageLabel}>
      {options.map((option) => (
        <button
          key={option.lang}
          type="button"
          lang={option.lang}
          className="language-switch__option"
          aria-pressed={lang === option.lang}
          aria-label={option.name}
          title={option.name}
          onClick={() => setLang(option.lang)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
