/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";

export const metadata: Metadata = {
  title: "End-to-end Blockchain-Powered circular economy platform | Lixia Design",
  description:
    "Blockchain-powered product passport enabling transparent supply chains and circular economy initiatives.",
};

export default function EmpowerProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />

      <ProjectHero statement="Build & operate circular supply chains">
        <div className="space-y-6 text-lg leading-7 text-neutral-700">
          <p>
            Empower Tracking is a disruptive solution for solving plastic waste
            pollution in developing countries and bringing transparency to the
            recycling industry.
          </p>
          <p>
            Transaction data is secured by blockchain technology to achieve
            traceability and immutability. This increases the value of recycled
            plastic and benefits every level of the recycling supply chain,
            especially suppliers and waste pickers.
          </p>
          <p>
            Such a digital tracking infrastructure helps shape a truly circular
            economy. It brings the recycling process to a transparent and
            traceable level, helping combat greenwashing while protecting the
            environment and reducing poverty.
          </p>
        </div>

        <ProjectMeta
          items={[
            {
              label: "Field",
              values: [
                "B2B & B2C",
                "SaaS product",
                "Blockchain",
                "Circular economy",
              ],
            },
            {
              label: "Capabilities",
              values: [
                "UX research",
                "UX Design",
                "Prototyping",
                "Design System",
                "UI Design",
              ],
            },
            {
              label: "Design awards",
              values: [
                "iF DESIGN AWARD 2023",
                "UX Design Awards 2023 nomination",
                "Red Dot Design Concept Awards finalist",
                "A' Design UX Design Runner Up",
              ],
            },
          ]}
        />
      </ProjectHero>

      <figure className="mt-28 w-full">
        <img
          src="/project/empower/hero.jpg"
          alt="Empower project hero"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-10 text-base leading-7 text-neutral-800 md:grid-cols-3">
        <div className="space-y-5">
          <h2 className="text-sm font-medium text-neutral-500">Challenge</h2>
          <p>
            I joined Empower in the company&apos;s early stage in 2019, when
            all digital products needed to be developed from scratch. I worked
            with the product manager and stakeholders to interpret ideas, build
            MVPs, test quickly, and continuously iterate.
          </p>
        </div>
        <div className="space-y-5">
          <h2 className="text-sm font-medium text-neutral-500">Approach</h2>
          <p>
            The design process followed a user-centered methodology across
            understanding, discovery and definition, design, and prototype
            testing. Product iterations balanced business requirements with user
            feedback.
          </p>
        </div>
        <div className="space-y-5">
          <h2 className="text-sm font-medium text-neutral-500">Result</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Over two years of design, implementation, and iteration.</li>
            <li>Over 40 organizations registered and over 2000 active users.</li>
            <li>
              Ongoing collaboration with two of the world&apos;s largest
              petrochemical companies: DOW and BASF.
            </li>
            <li>Total kilograms incentivized and tracked: 7,663,179.</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Opportunity and challenges
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            The EU incentivizes businesses at different levels to be part of the
            circular economy, which means using recycled materials instead of raw
            materials to minimize material consumption in production and protect
            the environment.
          </p>
          <p>
            Trust is a key challenge: raw materials may be labelled as recycled
            materials due to high market demand. At the same time, sourcing
            suppliers and predicting production time and budget can be difficult
            without a transparent system.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/empower/background.png"
          alt="Empower circular economy background"
          className="h-auto w-full"
        />
      </figure>


      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Solution: data encrypted in the tracking process
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            Empower Tracking System is the core product of the Empower digital
            infrastructure. With blockchain technology, the system supports waste
            management infrastructure and traceable supply chains where lack of
            transparency is a problem.
          </p>
          <p>
            This global digital tracking infrastructure helps shape a circular
            economy. Retail companies can prove their use of responsible
            recycled plastic and show the story behind the products to their
            customers.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/empower/solution1.png"
          alt="Empower solution overview"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsystem.png"
          alt="Empower tracking system"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsystem2.png"
          alt="Empower tracking system interface"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsystem3.gif"
          alt="Empower tracking system animation"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsystem4.png"
          alt="Empower tracking system details"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsyste5.png"
          alt="Empower tracking system showcase"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_trackingsyste6.jpg"
          alt="Empower tracking system mobile showcase"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Empower Marketplace
          </h2>
        </div>
        <div>
          <p>
            Empower Marketplace is for recycled plastic that is fully certified
            and documented with verified provenance, social impact data, and
            environmental impact data. It makes it easy to track the origin of
            recycled plastic and bring transparency to the market.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/empower/solution_marketplace.png"
          alt="Empower marketplace interface"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_marketplace2.jpg"
          alt="Empower marketplace product view"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Product Passport
          </h2>
        </div>
        <div>
          <p>
            Empower Product Passport shows customers the environmentally
            positive journey of products made from recycled materials. It
            engages customers with a narrative journey from the exact cleanup
            operation behind the plastic content to the final product in their
            hands.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/empower/solution_productpassport.png"
          alt="Empower product passport"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_productpassport2.jpeg"
          alt="Empower product passport detail"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/solution_productpassport3.jpg"
          alt="Empower product passport interface"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Challenges and approaches in the design process
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            Considering the confidential nature of the project, I do not show
            the full design process. Instead, this section outlines the
            challenges I met and the approaches used to tackle them.
          </p>
          <p>
            In B2B products, personas may include decision-makers, key users,
            and support teams. Understanding these different roles helped the
            team make better prioritization decisions.
          </p>
          <p>
            I was also involved in the company&apos;s internal systems, which
            meant many features had to be considered across platforms to avoid
            missing dependencies in the overall process.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/empower/challenge1.png"
          alt="Empower design challenge 1"
          className="h-auto w-full"
        />
         <img
          src="/project/empower/challenge2.jpeg"
          alt="Empower design challenge 2"
          className="h-auto w-full"
        />
    
        <img
          src="/project/empower/approach1.png"
          alt="Empower approach persona"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/approach2.png"
          alt="Empower approach cross-platform"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/approach3.png"
          alt="Empower information architecture"
          className="h-auto w-full"
        />

          <img
          src="/project/empower/approach4.png"
          alt="Empower task flow"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            User interface
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            The design system evolved from Figma to Storybook. To improve
            efficiency across the product team and reduce back and forth between
            designers and front-end developers, the component library was built
            with Chromatic and viewed in Storybook.
          </p>
          <p>
            Due to limited capacity, responsive design was applied
            incrementally after the first product versions were released. The UI
            continued to evolve as new features, content, structure, and
            usability improvements were added.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/empower/Empower_ui1.png"
          alt="Empower design system"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/Empower_ui2.png"
          alt="Empower responsive interface"
          className="h-auto w-full"
        />
        <img
          src="/project/empower/Empower_ui3.png"
          alt="Empower UI evolution"
          className="h-auto w-full"
        />
      </section>
    </main>
  );
}
