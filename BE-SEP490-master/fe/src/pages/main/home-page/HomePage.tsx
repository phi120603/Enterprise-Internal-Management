import { WelcomeBanner } from "@/components/composite/welcome-banner";
import { useMyProfile } from "@/features/account/hooks/profile";
import { ItemCarousel } from "@/features/inventory/components/item/item-carousel/ItemCarousel";
import { DraftCarousel } from "@/features/rd/components/draft/draft-carousel/DraftCarousel";
import { SketchCarousel } from "@/features/rd/components/sketch/sketch-carousel/SketchCarousel";
import {
  LatestApplicationsMiniList,
  PendingApplicationsMiniList,
} from "@/features/application/components/application";
import styles from "./HomePage.module.css";

export function HomePage() {
  const { profile, perms } = useMyProfile();

  return (
    <section className={styles.pageContent}>
      {profile && <WelcomeBanner username={profile.userName} />}

      {perms?.canViewHomeDraftCarousel && <DraftCarousel />}

      {perms?.canViewHomeSketchCarousel && <SketchCarousel />}

      {perms?.canViewHomeItemCarousel && <ItemCarousel />}

      {perms?.canViewHomePendingApplicationsCarousel && (
        <PendingApplicationsMiniList />
      )}

      {perms?.canViewHomeLatestApplicationsCarousel && (
        <LatestApplicationsMiniList />
      )}
    </section>
  );
}
