import { Heading } from "@/components/typography/heading";
import { Logo } from "@/components/composite/logo";
import { useTheme } from "@/app/providers";
import { translateKeyWithParams } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getThemeLogo } from "@/utils";
import styles from "./WelcomeBanner.module.css";

type WelcomeBannerProps = {
  username: string;
};

export function WelcomeBanner({ username }: WelcomeBannerProps) {
  const { theme } = useTheme();
  const logoSrc = getThemeLogo(theme);
  const message = translateKeyWithParams(LOCALE_KEYS.common.welcomeBack, {
    username,
  });

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox="0 0 1440 335"
        preserveAspectRatio="none"
        className={styles.waves}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="wbWaveGradient1"
            x1="-430.513"
            y1="608.265"
            x2="1771.77"
            y2="608.265"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.3931" stopColor="#0082F3" />
            <stop offset="1" stopColor="#0088FF" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="wbWaveGradient2"
            x1="-260.647"
            y1="494.103"
            x2="1778.47"
            y2="494.103"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.3931" stopColor="#0082F3" />
            <stop offset="1" stopColor="#0088FF" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="wbWaveGradient3"
            x1="1894.34"
            y1="1069.64"
            x2="-486.389"
            y2="1.4691"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.582188" stopColor="#0082F3" />
            <stop offset="1" stopColor="#0088FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          opacity="0.07"
          d="M-378.765 28.6719C-378.765 28.6719 -273.646 289.801 192.053 258.772C560.967 234.192 677.023 51.2893 1066.85 152.601C1322.32 218.958 1514.76 303.073 1736.28 161.479L1771.88 1170.11L-430.5 1187.87L-378.765 28.6719Z"
          fill="url(#wbWaveGradient1)"
        />
        <path
          opacity="0.08"
          d="M-219.308 29.4193C-219.308 29.4193 -85.0234 214.752 214.448 174.003C513.919 133.254 699.852 -59.4619 975.195 18.2975C1250.62 96.15 1398.61 236.996 1601.74 155.404C1804.86 73.9066 1777.25 988.229 1777.25 988.229H-260.626L-219.308 29.4193Z"
          fill="url(#wbWaveGradient2)"
        />
        <path
          opacity="0.07"
          d="M-382.931 193.069C-382.931 193.069 -265.921 52.2231 -48.9991 33.7178C167.836 15.2127 490.657 248.678 881.617 214.097C1329.09 174.563 1454.86 -65.5374 1689.41 21.3811C1969.35 125.123 1900.52 1003.65 1900.52 1003.65L-424.25 1007.39L-382.931 193.069Z"
          fill="url(#wbWaveGradient3)"
        />
      </svg>

      <div className={styles.content}>
        <Logo
          key={theme}
          src={logoSrc}
          alt="App logo"
          className={styles.logo}
        />
        <Heading level={2} className={styles.heading}>
          {message}
        </Heading>
      </div>
    </div>
  );
}
