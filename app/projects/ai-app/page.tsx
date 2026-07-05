/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";
import type { ProjectImage } from "@/types/project";

const heroImage: ProjectImage = {
  src: "/project/ai-app/hero.png",
  alt: "AI App hero",
};

const designProcessImage: ProjectImage = {
  src: "/design%20process%201.png",
  alt: "AI App design process 1",
};

const finalDesignImages: ProjectImage[] = [
  {
    src: "/project/ai-app/solution1.png",
    alt: "AI App solution 1",
  },
  {
    src: "/project/ai-app/solution2.png",
    alt: "AI App solution 2",
  },
  {
    src: "/project/ai-app/solution3.png",
    alt: "AI App solution 3",
  },
];

export const metadata: Metadata = {
  title: "AI-powered education tool | Lixia Design",
  description:
    "An experimental AI education product exploring personalized study paths for students and career changers.",
};

export default function AiAppProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />
      <ProjectHero statement="Customizing study path">
        <div className="space-y-8 text-lg leading-6 text-neutral-700">
          <p>
            This project was an experimental exploration aimed at leveraging AI
            to tackle a real-world challenge: helping graduating students and
            career changers identify their strengths, set clear learning goals,
            and build personalized study plans.
          </p>
          <p>
            Unlike a purely commercial product, the focus was on testing ideas
            and understanding how AI could enhance the user experience in the
            education and career development space.
          </p>
        </div>

        <ProjectMeta
          items={[
            {
              label: "Product type",
              values: ["SaaS", "AI", "Education"],
            },
            {
              label: "Capabilities",
              values: [
                "UX strategy",
                "UX research",
                "UX/UI Design",
                "Prototyping",
                "Design System",
              ],
            },
            {
              label: "Design awards",
              values: ["TBA"],
            },
          ]}
        />
      </ProjectHero>

      <figure className="mt-28 w-full">
        <img src={heroImage.src} alt={heroImage.alt} className="h-auto w-full" />
      </figure>

      <section className="mx-auto mt-40 max-w-6xl space-y-5 text-base leading-5 text-neutral-800">
        <h2 className="text-sm font-medium text-neutral-500">Challenge</h2>
        <p>
          As the solo designer, I led the end-to-end design process, from shaping
          the product vision to delivering the final UI and brand identity.
        </p>
        <p>
          Key challenges included clarifying AI concepts through visual
          storytelling, defining user goals through research-based learning
          journeys, and building an AI-driven identity that felt modern,
          trustworthy, and approachable.
        </p>
       
      </section>

      <section className="mx-auto mt-40 max-w-6xl space-y-5 text-base leading-5 text-neutral-800">
        <h2 className="text-sm font-medium text-neutral-500">Design Process</h2>
        <p>
          The design process focused on turning an abstract AI concept into a
          clear product structure. I used information architecture, user flows,
          and prototyping to clarify how users would move from
          self-understanding to goal setting and then into a practical study
          plan.
        </p>
      
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src={designProcessImage.src}
          alt={designProcessImage.alt}
          className="h-auto w-full"
        />
      </figure>

 <section className="mx-auto mt-20 max-w-6xl space-y-6 text-base leading-7 text-neutral-800">
  <h2 className="text-sm font-medium text-neutral-500">Solution</h2>

  <p>
    A key part of the approach was understanding the user&apos;s current
    situation through a scientific personal ability assessment. Instead of
    relying on subjective self-judgment, the assessment was built on
    established psychological and management models. By answering carefully
    designed questions based on these theories, users receive a data-driven
    diagnosis of their skills, strengths, and growth areas, creating a stronger
    foundation for personalized learning recommendations.
  </p>

  <img
    src={finalDesignImages[0].src}
    alt={finalDesignImages[0].alt}
    className="mt-12 h-auto w-full"
  />
</section>



<section className="mx-auto mt-20 max-w-6xl space-y-6 text-base leading-7 text-neutral-800">
 

  <p>
‍‍Once the user’s abilities are understood, the product helps them create a clear, actionable learning plan through three steps:Goal Alignment – Identify the right learning direction based on personal ambitions and career goals.Skill Mapping & Breakdown – Define what to learn by mapping required skills and breaking them into manageable parts.Personalized Plan – Design a step-by-step plan that covers how and when to learn, tailored to the user’s pace and lifestyle.This structured approach turns vague aspirations into a practical roadmap for growth and career transformation.
  </p>

   <img
    src={finalDesignImages[1].src}
    alt={finalDesignImages[1].alt}
    className="mt-12 h-auto w-full"
  />
</section>



<section className="mx-auto mt-12 max-w-6xl space-y-5 text-base leading-7 text-neutral-800">
 

  <p>
AI-Powered Learning Assistance
‍To help users stay motivated and on track, the product offers AI-driven support throughout their learning journey:

‍Smart recommendations for resources and next steps based on progress.Real-time feedback to guide users and keep them improving.
‍
‍Motivation and accountability through reminders, insights, and personalized encouragement.

With AI as a supportive companion, users can learn more effectively and consistently, making steady progress toward their goals.  </p>

   <img
    src={finalDesignImages[2].src}
    alt={finalDesignImages[2].alt}
    className="mt-12 h-auto w-full"
  />
</section>






    </main>
  );
}
