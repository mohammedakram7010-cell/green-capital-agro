import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import {
  STATIC_VIDEOS,
  fetchVideos,
  type VideoBriefingItem,
} from '../lib/api';
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function VideosPage() {
  const [videos, setVideos] = useState<VideoBriefingItem[]>(STATIC_VIDEOS);

  useEffect(() => {
    let active = true;
    fetchVideos().then((rows) => {
      if (active) setVideos(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageMeta
        title="Videos | Green Capital Agro Private Limited"
        description="Video briefings and plant walkthrough placeholders for Green Capital Agro Private Limited and MolaSafe™ technology."
      />
      <PageHero
        eyebrow="Media & Briefings"
        badge="Video Showcase"
        title="Field, Plant & MolaSafe™ Video Library"
        titleSegments={[
          { text: 'Field, Plant & MolaSafe™' },
          { text: 'Video', italic: true, accent: true },
          { text: 'Library' },
        ]}
        description="Curated video slots ready for Green Capital Agro's plant walkthroughs, farmer interviews, and MolaSafe™ technical demonstrations."
        image="/images/hero-molasses-field.jpg"
        imageAlt="Golden-hour Tamil Nadu sugarcane fields with warm amber molasses tones"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {videos.map((video) => (
              <StaggerItem key={video.id}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <div>
                    <div className="relative h-48 overflow-hidden rounded-xl border border-[#E1DDD1] bg-[#0E2E22]">
                      <img
                        src={video.image}
                        alt={video.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover brightness-[1.03] contrast-[1.06] transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#061A12]/45 p-4 text-center text-white backdrop-blur-[1px]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                          <PlayCircle className="h-7 w-7 text-[#C98A2B]" />
                        </div>
                        <span className="font-mono-tech mt-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/95">
                          {video.duration}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono-tech mt-4 inline-block text-[11px] font-medium uppercase tracking-[0.14em] text-[#1F6B43]">
                      {video.tag}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-bold text-[#0E2E22]">
                      {video.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#4E5B54]">{video.summary}</p>
                  </div>

                  {video.videoUrl ? (
                    <a
                      href={video.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6B43] hover:text-[#0E2E22]"
                    >
                      Watch Briefing
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="group/link mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6B43] hover:text-[#0E2E22]"
                    >
                      Request Live Demo / Video Link
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  )}
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </ScrollReveal>
    </>
  );
}
