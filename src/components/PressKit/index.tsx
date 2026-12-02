"use client";
import PressKitEN from './PressKitEN';
import PressKitNL from './PressKitNL';

const PressKit = ({ locale, githubStars }: { locale: string; githubStars: number | null }) => {

  if (locale === 'nl') {
    return <PressKitNL githubStars={githubStars} />;
  }

  return <PressKitEN githubStars={githubStars} />;
};

export default PressKit;