---
name: "LoveLink"
description: "نظام تصميم عربي رومانسي فاخر لمنصة LoveLink لإنشاء الهدايا الرقمية المخصصة ومشاركتها برابط خاص."
---

## Overview

تُعد **LoveLink** مساحة رقمية دافئة وشاعرية لصناعة هدايا رومانسية مخصصة ومشاركتها عبر رابط خاص محمي بكلمة مرور. يعتمد التصميم على واجهة عربية بالكامل باتجاه `dir="rtl"` مع تدرجات لونية دافئة من العاجي والخمري العميق والذهبي الهادئ، مما يمنح كل ذكرى حضوراً سينمائياً مؤثراً بعيداً عن القوالب الإدارية التقليدية.

## Colors

تجمع اللوحة الرئيسية بين خلفية عاجية دافئة ولون خمري عميق للأزرار الأساسية، مع لمسات ذهبية راقية وتدرجات خاصة لكل قالب من القوالب الأربعة (الحب الملكي، الحلم، ذكرياتنا، البساطة).

```yaml
colors:
  accent: "#B8862D"
  royal-burgundy: "#580F24"
  royal-wine: "#3D0817"
  royal-gold: "#D4AF37"
  dream-pink: "#FCE7F3"
  dream-lavender: "#EDE9FE"
  dream-ivory: "#FDF9F6"
  vintage-paper: "#F4ECD8"
  memories-ink: "#3B2B23"
  minimal-cream: "#FAF6EE"
  minimal-stone: "#E5DFD5"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#6B142C"
    on-primary: "#FFFFFF"
    primary-container: "#8C1D3B"
    on-primary-container: "#FFFFFF"
    secondary: "#8A5A19"
    on-secondary: "#FFFFFF"
    secondary-container: "#F9EFE0"
    on-secondary-container: "#4A2E07"
    tertiary: "#7A3E52"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8F4"
    on-background: "#23191C"
    surface: "#FBF8F4"
    surface-dim: "#E8E0D8"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F1EB"
    surface-container: "#EFE8DF"
    surface-container-high: "#E8DFD4"
    surface-container-highest: "#E0D5C8"
    on-surface: "#23191C"
    surface-variant: "#F3E6EA"
    on-surface-variant: "#5C474E"
    outline: "#8B747B"
    outline-variant: "#DECED3"
    inverse-surface: "#2E1F24"
    inverse-on-surface: "#FBF8F4"
  dark:
    primary: "#F2B8C6"
    on-primary: "#4A091B"
    primary-container: "#8C1D3B"
    on-primary-container: "#FFFFFF"
    secondary: "#E6C17A"
    on-secondary: "#3B2404"
    secondary-container: "#5C3D12"
    on-secondary-container: "#F9EFE0"
    tertiary: "#E5B4C3"
    on-tertiary: "#421B28"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#181013"
    on-background: "#F5ECEF"
    surface: "#181013"
    surface-dim: "#120B0E"
    surface-bright: "#332429"
    surface-container-lowest: "#120B0E"
    surface-container-low: "#21161A"
    surface-container: "#291C21"
    surface-container-high: "#332429"
    surface-container-highest: "#3E2D33"
    on-surface: "#F5ECEF"
    surface-variant: "#4F3A41"
    on-surface-variant: "#D7C2C8"
    outline: "#A18A91"
    outline-variant: "#4F3A41"
    inverse-surface: "#F5ECEF"
    inverse-on-surface: "#23191C"
```

## Typography

تُكتب العناوين بخط **Alexandria** لحضوره التحريري الفاخر وتوازنه الهندسي، بينما تُكتب النصوص الوصفية والأزرار والحقول بخط **IBM Plex Sans Arabic** لضمان وضوح استثنائي وأناقة معاصرة على الهواتف والأجهزة اللوحية وسطح المكتب.

```yaml
typography:
  display-lg:
    fontFamily: "Alexandria"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Alexandria"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Alexandria"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Alexandria"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Alexandria"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  mono-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

تلتزم جميع الصفحات باتجاه `dir="rtl"` وشبكة مرنة متجاوبة على الهواتف والأجهزة اللوحية وسطح المكتب (بحد أقصى `1280px`)، مع مساحات تنفس واسعة تبرز الصور والرسائل والبطاقات التفاعلية.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

تعتمد الواجهة على التدرج اللوني الناعم بين السطوح والحدود الرقيقة الدافئة مع ظلال خفيفة للغاية للبطاقات المميزة وإطارات المعاينة المباشرة.

## Shapes

تستخدم البطاقات وإطارات المعاينة زوايا دائرية ناعمة (`16px` و`24px`) تمنح الواجهة طابعاً دافئاً، مع أزرار بحواف `12px` وشارات دائرية بالكامل.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

تتحرك البطاقات القابلة للقلب (3D flip cards) والانتقالات بين خطوات إنشاء الهدية بسلاسة وهدوء، مع انتقالات لونية فورية للأزرار.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

تتحدث LoveLink بلهجة عربية مصرية راقية، دافئة، وطبيعية قريبة من القلب، خالية من المصطلحات التقنية الجامدة أو الإنجليزية.

## Components

- `components/button.html`
- `components/card.html`
- `components/input-field.html`
- `components/badge.html`
- `components/stepper.html`
