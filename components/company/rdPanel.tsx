import Image from "next/image";
import { CustomLink } from "../customLink";

// Shown on /company/about-us only, which uses the light and dark themes, so the
// card takes its colours from the theme tokens.
export const RDPanel = () => {
  return (
    <section className="flex h-full flex-col rounded-card border-0.75 border-stroke-weak bg-card p-6 text-sm leading-relaxed text-muted-foreground md:p-7 dark:border-hairline">
      <p className="m-0 text-xs font-semibold uppercase tracking-widest text-brand">
        Microsoft Regional Director
      </p>
      <h3 className="m-0 mt-3 p-0 text-xl font-semibold text-foreground">
        SSW&#39;s Chief Architect is one of two Microsoft Regional Directors in
        Australia!
      </h3>
      {/* White in both themes: the logos are drawn on white. */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-6 rounded-lg bg-white p-4">
        <Image
          className="m-0 h-auto w-44 max-w-full"
          src="/images/company/Microsoft_Regional_Director.png"
          alt="Microsoft Regional Director logo"
          width={600}
          height={140}
          sizes="200px"
        />
        <Image
          className="m-0 h-auto w-36 max-w-full"
          src="/images/company/mvp_logo.png"
          alt="Microsoft MVP Logo"
          width={354}
          height={142}
          sizes="170px"
        />
      </div>
      <p className="m-0 mt-5">
        RDs are 120 partners in 50 countries. They speak many languages and have
        various areas of technical expertise. They are master presenters and
        consistently get the best scores when presenting to our customers.
        Regional directors are independent developers and architects, volunteers
        chosen for their leadership in their local technology circles, whose
        primary purpose is to share information about Microsoft technologies
        with their developer communities and to provide feedback from developers
        to Microsoft.
      </p>
      <p className="m-0 mt-3">
        Regional directors have gained developers&#39; trust by providing an
        objective viewpoint. Regional Directors are not Microsoft employees, so
        they tend to be very open about our products, both good and bad.
      </p>
      <p className="m-0 mt-3">
        Adam is also a Microsoft Most Valued Professional (MVP) for Microsoft
        Visual Studio Azure DevOps (formerly ALM... Visual Studio Team System...
        TFS).
      </p>
      <p className="m-0 mt-auto pt-4">
        <CustomLink
          href="https://mvp.microsoft.com/en-us/RD"
          className="font-semibold text-foreground hover:text-brand"
        >
          More about Microsoft Regional Director program
        </CustomLink>
      </p>
    </section>
  );
};
