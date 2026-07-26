/* eslint-disable @next/next/no-img-element */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const items = [
  {
    id: "01",
    title: "What services do you offer?",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    content:
      "We offer comprehensive digital marketing services including paid advertising (Google & Meta), video production, creative design, website development, and full brand identity packages tailored to your business needs.",
  },
  {
    id: "02",
    title: "How do you measure success?",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    content:
      "We use data-driven analytics with full-funnel attribution tracking. Every campaign is monitored with clear KPIs, weekly reporting, and strategy calls to ensure we're meeting your growth objectives.",
  },
  {
    id: "03",
    title: "What's your pricing model?",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    content:
      "We offer flexible pricing packages starting from Rs. 8,000 for starter plans to Rs. 25,000 for comprehensive brand packages. All pricing is transparent with no hidden fees.",
  },
  {
    id: "04",
    title: "How quickly can we see results?",
    img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    content:
      "Results vary by campaign type, but typically you'll see initial data within 2 weeks. For paid campaigns, optimization happens in the first month, with significant growth usually visible by month 2-3.",
  },
  {
    id: "05",
    title: "Do you work with small businesses?",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    content:
      "Absolutely! Our Starter package is designed specifically for small businesses and startups. We scale our services to match your growth stage and budget, ensuring you get maximum ROI.",
  },
];


export function FAQ() {
  return (
    <div className="w-full border max-w-3xl mx-auto">
      <Accordion type="single" defaultValue="02" collapsible className="w-full">
        {items.map((item) => (
          <AccordionItem className="relative" value={item.id} key={item.id}>
            <AccordionTrigger className="pl-6 hover:no-underline [&>svg]:hidden">
              <h1 className="text-lg md:text-xl font-semibold">{item.title}</h1>
            </AccordionTrigger>
            <AccordionContent className="space-y-6 text-muted-foreground w-full h-full md:h-full grid md:grid-cols-2">
              <div className="px-6 space-y-6">
                <p> {item.content}</p>
                <Button>Learn More</Button>
              </div>
              <img
                className="h-full md:border-l border-t md:border-t-0 md:absolute md:w-1/2 object-cover right-0 top-0"
                src={item.img}
                alt={item.img}
                aria-hidden="true"
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
