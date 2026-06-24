import { useNavigate } from "react-router-dom";
import { CardCarousel } from "@/components/composite/card-carousel";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { ROUTES } from "@/data/config/routing/routes";
import { ITEM_CATEGORY_UI } from "@/entities/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useLatestItems } from "../../../hooks/item";
import { ItemCardFallback } from "./item-card-fallback/ItemCardFallback";
import styles from "./ItemCarousel.module.css";

export function ItemCarousel() {
  const navigate = useNavigate();
  const { items, loading } = useLatestItems();

  if (loading) return null;

  if (items.length === 0) {
    return (
      <div className={styles.wrapper}>
        <Heading level={4}>
          {translateKey(LOCALE_KEYS.common.latestItems)}
        </Heading>
        <Text tone={TEXT_TONES.muted}>
          {translateKey(LOCALE_KEYS.inventory.item.errors.emptyList)}
        </Text>
      </div>
    );
  }

  const carouselItems = items.map((item, index) => ({
    id: item.id,
    title: `${index + 1}. ${item.name}`,
    image: item.image ? { src: item.image, alt: item.name } : undefined,
    fallback: (
      <ItemCardFallback
        quantity={item.quantity}
        weightedAverage={item.weightedAverage}
        warehouseName={item.warehouseName}
        category={ITEM_CATEGORY_UI[item.itemCategory]}
      />
    ),
  }));

  return (
    <div className={styles.wrapper}>
      <Heading level={4}>
        {translateKey(LOCALE_KEYS.common.latestItems)}
      </Heading>
      <CardCarousel
        items={carouselItems}
        onItemClick={(id) =>
          navigate(ROUTES.inventory.itemDetail.to(id), {
            state: { from: "home" },
          })
        }
      />
    </div>
  );
}
