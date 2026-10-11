import React from "react";

interface WorkPreviewProps {
  name: string;
  index: number;
  accent: string;
  link?: string;
  image?: string;
}

export default function WorkPreview({
  name,
  index,
  accent,
  link,
  image,
}: WorkPreviewProps) {
  const getMockupImage = () => {
    if (image) return image;
    if (name === "SaaSCRM" || name === "SaaS CRM")
      return "/mockups/saascrm_mockup.png";
    if (name === "Roventa" || name === "Roventa Shop")
      return "/mockups/roventa_mockup.jpg";
    if (name === "Reet's CRM" || name === "Reet CRM")
      return "/mockups/reet_crm_mockup.jpg";
    if (name === "MasalaKing" || name === "Bharat Restaurant" || name === "Bharat")
      return "/mockups/masalaking_mockup.jpg";
    if (name === "Leads Flow")
      return "/mockups/leads_flow_mockup_1790670806575.jpg";
    if (name === "ReijonixAI")
      return "/mockups/reijonixai_mockup_1790670819623.jpg";
    if (name === "Housiland")
      return "/mockups/housiland_mockup_1790670834467.jpg";
    if (name === "HireRank")
      return "/mockups/hirerank_mockup_1790670853621.jpg";
    if (name === "NxtRole") return "/mockups/nxtrole_mockup_1790670868322.jpg";
    if (name === "Utsavly") return "/mockups/utsavly_mockup_1790670881359.jpg";
    return null;
  };

  const imageSrc = getMockupImage();

  return (
    <div
      className={`relative h-60 w-full overflow-hidden border-b border-border bg-slate-100 group-hover:opacity-95 transition-opacity`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`Mockup of ${name}`}
          loading="lazy"
          className="relative z-10 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${accent}`} />
      )}

      {/* Subtle overlay to blend the border nicely */}
      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.03)] pointer-events-none z-20" />
    </div>
  );
}
