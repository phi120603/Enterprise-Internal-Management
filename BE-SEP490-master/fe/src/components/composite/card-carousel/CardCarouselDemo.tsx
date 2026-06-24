import { CardCarousel, type CardCarouselItem } from "./CardCarousel";

function fakeNavigate(id: string) {
  console.log("Navigate to item:", id);
  // replace with your router later
  // navigate(`/product/${id}`)
}

export function CardCarouselDemo() {
  const items: CardCarouselItem[] = [
    {
      id: "1",
      title: "ID 1",
      image: {
        src: "https://picsum.photos/400/300?random=1",
        alt: "Áo thun",
      },
    },
    {
      id: "2",
      title: "ID 2",
      image: {
        src: "https://picsum.photos/400/300?random=2",
        alt: "Quần jean",
      },
    },
    {
      id: "3",
      title: "ID 3",
      image: {
        src: "https://picsum.photos/400/300?random=3",
        alt: "Hoodie",
      },
    },
    {
      id: "4",
      title: "ID 4",
      image: {
        src: "https://picsum.photos/400/300?random=4",
        alt: "Sneaker",
      },
    },
    {
      id: "5",
      title: "ID 5",
      image: {
        src: "https://picsum.photos/400/300?random=5",
        alt: "Túi",
      },
    },
    {
      id: "6",
      title: "ID 6",
      image: {
        src: "https://picsum.photos/400/300?random=6",
        alt: "Sneaker",
      },
    },
    {
      id: "7",
      title: "ID 7",
      image: {
        src: "https://picsum.photos/400/300?random=7",
        alt: "Túi",
      },
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Card Carousel Demo</h2>
      <h2>Card Carousel 1</h2>
      <CardCarousel
        items={items}
        intervalMs={3000}
        onItemClick={fakeNavigate}
      />
      <h2>Card Carousel 2</h2>
      <CardCarousel
        items={items}
        intervalMs={6000}
        onItemClick={fakeNavigate}
      />
      <h2>Card Carousel no autoplay</h2>
      <CardCarousel items={items} onItemClick={fakeNavigate} autoPlay={false} />
    </div>
  );
}
