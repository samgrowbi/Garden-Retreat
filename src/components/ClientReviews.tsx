import { Star } from "lucide-react";
import { motion } from "motion/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useTreatment } from "@/context/TreatmentContext";
import { DEFAULT_CLIENT_REVIEWS } from "@/config/clientReviews";


export function ClientReviews() {
  const treatment = useTreatment();
  const reviews = treatment.clientReviews || DEFAULT_CLIENT_REVIEWS;
  return (
    <section className="py-4 md:py-6 bg-blue-50/60 overflow-hidden" dir="ltr">
      <div className="container mx-auto px-5">

        {/* Reviews Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
              direction: "ltr",
              dragFree: true,
              containScroll: "trimSnaps",
              duration: 30,
            }}
            plugins={[
              Autoplay({
                delay: 2000,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              }),
            ]}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-3">
              {reviews.map((review) => (
                <CarouselItem key={review.id} className="pl-3 basis-full md:basis-1/2 lg:basis-1/3">
                  <div className="bg-white border border-gray-200 rounded-xl p-4 lg:p-6 h-full shadow-sm hover:shadow-md transition-shadow">
                    {/* Header */}
                    <div className="flex items-center gap-3 lg:gap-4 mb-3 lg:mb-4">
                      <img 
                        src={review.image} 
                        alt={review.name}
                        loading="lazy"
                        className="w-11 h-11 lg:w-14 lg:h-14 rounded-full object-cover" decoding="async" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-base lg:text-lg">{review.name}</h4>
                        <p className="text-xs lg:text-sm text-gray-500">{review.timeAgo}</p>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex mb-3 lg:mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 lg:w-5 lg:h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-600 text-sm lg:text-base leading-relaxed font-light line-clamp-5">"{review.review}"</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
