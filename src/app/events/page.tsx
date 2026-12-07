import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { PastEventsCarousel } from "@/components/events/PastEventsCarousel";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { SourceBadge } from "@/components/events/SourceBadge";
import { UpcomingEventsStripSkeleton } from "@/components/events/UpcomingEventsStrip";
import { ChapterSocial, ChapterSocialSkeleton } from "@/components/social/ChapterSocial";
import { getUpcomingEvents } from "@/lib/events";
import { pastEvents } from "@/content/past-events";
import { galleryPhotos, galleryTitle } from "@/content/gallery";
import { PhotoGallery } from "@/components/events/PhotoGallery";

export const metadata: Metadata = {
  title: "Events | Girls Into VC",
  description: "Stay updated with GIVC events around the world. New events are added regularly, so check back for updates.",
};

async function UpcomingEvents() {
  const { events, source, error } = await getUpcomingEvents();
  return (
    <>
      <div className="mt-3">
        <SourceBadge source={source} error={error} />
      </div>
      <EventsExplorer events={events} />
    </>
  );
}

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-16">
      <h1 className="ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">Events</h1>

      <section className="mt-14">
        <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Upcoming Events</h2>
        <Suspense fallback={<UpcomingEventsStripSkeleton />}>
          <UpcomingEvents />
        </Suspense>
      </section>

      <section className="mt-20">
        <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">From our chapters</h2>
        <Suspense fallback={<ChapterSocialSkeleton />}>
          <ChapterSocial />
        </Suspense>
      </section>

      <section className="mt-20">
        <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">{galleryTitle}</h2>
        <PhotoGallery photos={galleryPhotos} />
      </section>

      <section className="mt-20">
        <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Past Events</h2>
        <div id="past-events">
          <PastEventsCarousel events={pastEvents} />
        </div>
        <div className="mt-12 flex flex-col gap-6 rounded-xl bg-soft/60 p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <h3 className="font-display text-2xl text-navy">Want to be in the next event feature?</h3>
            <p className="mt-2 text-navy/75">Subscribe to our monthly newsletter for upcoming events.</p>
          </div>
          <NewsletterForm id="events-newsletter-email" className="w-full" />
        </div>
      </section>
    </section>
  );
}
