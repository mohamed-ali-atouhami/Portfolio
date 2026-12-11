"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import type { ProjectImage } from "@/lib/content"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

export function ProjectGallery({ images }: { images: readonly ProjectImage[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return

    const viewport = api
      .rootNode()
      .querySelector<HTMLElement>('[data-slot="carousel-content"]')

    const sync = () => {
      const index = api.selectedScrollSnap()
      setCurrent(index)

      const slide = api.slideNodes()[index]
      if (viewport && slide) {
        viewport.style.height = `${slide.getBoundingClientRect().height}px`
      }
    }

    sync()
    api.on("select", sync)
    api.on("reInit", sync)
    window.addEventListener("resize", sync)

    const imagesInCarousel = api
      .rootNode()
      .querySelectorAll("img")
    imagesInCarousel.forEach((image) => {
      if (!image.complete) image.addEventListener("load", sync, { once: true })
    })

    return () => {
      api.off("select", sync)
      api.off("reInit", sync)
      window.removeEventListener("resize", sync)
    }
  }, [api])

  if (images.length === 0) return null

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: false, align: "start" }}
      className="project-gallery"
      aria-label="Project screenshots"
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={`${image.src}-${index}`}>
            <div className="project-slide">
              <div className="project-slide-copy">
                {image.eyebrow ? (
                  <p className="project-slide-eyebrow">{image.eyebrow}</p>
                ) : null}
                {image.title ? (
                  <h2 className="project-slide-title">{image.title}</h2>
                ) : null}
                <p className="project-caption">{image.caption}</p>
              </div>
              <div className="project-shot">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 36rem, 100vw"
                  priority={index === 0}
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="project-gallery-nav">
        <CarouselPrevious />
        <p className="project-gallery-count">
          {current + 1} / {images.length}
        </p>
        <CarouselNext />
      </div>
    </Carousel>
  )
}
