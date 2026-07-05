/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";

export const metadata: Metadata = {
  title: "Blockchain crowdfunding APP for clean solar energy | Lixia Design",
  description:
    "A Soliga+ concept for addressing climate change through transparent renewable energy participation.",
};

export default function SolarPanelAppProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />
      <ProjectHero statement="Address climate change in a direct and transparent way">
        <div className="space-y-6 text-lg leading-7 text-neutral-700">
          <p>
            Soliga+ lets people address climate change in a direct and
            transparent way. With the help of blockchain technology, the product
            explores disruptive transparency and direct CO2 emission reduction
            tracking.
          </p>
          <p>
            By continuously feeding more clean energy into grids around the
            world, the concept supports the transition away from dirty energy
            while also encouraging the democratization and decentralization of
            renewable energy production.
          </p>
        </div>
        <ProjectMeta
          items={[
            {
              label: "Product type",
              values: [
                "B2C",
                "SaaS product",
                "Solar power",
                "Blockchain crowdsourcing",
              ],
            },
            {
              label: "Capabilities",
              values: ["Concept Design", "Prototyping", "Wireframing"],
            },
            {
              label: "Design awards",
              values: [
                "iF DESIGN AWARD 2023",
                "Red Dot Design Concept Awards 2023 finalist",
              ],
            },
          ]}
        />
      </ProjectHero>

      <figure className="mt-28 w-full">
        <img
          src="/project/solar-panel-app/hero.png"
          alt="Solar Panel App hero"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 max-w-6xl space-y-6 text-base leading-7 text-neutral-800">
        <h2 className="text-sm font-medium text-neutral-500">
          Background & Business Opportunity
        </h2>
        <p>
          The transition to renewable energy requires direct participation from
          more people and communities. Soliga+ explores how a digital product can
          make renewable energy contribution more transparent, accessible, and
          traceable by connecting solar power participation with visible
          environmental impact.
        </p>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/solar-panel-app/background.png"
          alt="Solar Panel App background"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-20 max-w-6xl space-y-6 text-base leading-7 text-neutral-800">
        <h2 className="text-sm font-medium text-neutral-500">Challenge</h2>
        <p>
          The design challenge was to communicate a complex system involving
          solar power, blockchain, crowdsourcing, and CO2 reduction in a way that
          feels simple and trustworthy for everyday users.
        </p>
      </section>

      <section className="mx-auto mt-20 max-w-6xl space-y-6 text-base leading-7 text-neutral-800">
        <h2 className="text-sm font-medium text-neutral-500">Solution</h2>
        <p>
          The final concept presents Soliga+ as a transparent solar power
          participation platform. It helps users understand how their
          contribution supports clean energy production, tracks direct CO2
          emission reduction, and connects individual action to a broader
          decentralized renewable energy system.
        </p>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/solar-panel-app/product1.png"
          alt="Solar Panel App product screen 1"
          className="h-auto w-full"
        />
        <img
          src="/project/solar-panel-app/product2.png"
          alt="Solar Panel App product screen 2"
          className="h-auto w-full"
        />
      </section>
    </main>
  );
}
