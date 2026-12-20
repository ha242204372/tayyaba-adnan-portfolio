import { createFileRoute } from "@tanstack/react-router";
import PortfolioPage from "@/components/portfolio/PortfolioPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Tayyaba Adnan | Managing Director, VizPro Solutions & Full-Stack Engineer",
      },
      {
        name: "description",
        content:
          "Portfolio of Tayyaba Adnan — Managing Director of VizPro Solutions and VizTech Solutions, Senior .NET & Healthcare MIS Architect with 20+ years across Pakistan, Saudi Arabia and the UAE.",
      },
    ],
  }),
  component: PortfolioPage,
});