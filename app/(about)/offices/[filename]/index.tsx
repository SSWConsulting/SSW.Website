"use client";

import { OfficePage as OfficeTemplate } from "@/components/offices/officePage";

export default function OfficePage({ props, tinaProps }) {
  const { data } = tinaProps;

  return (
    <OfficeTemplate
      office={data.offices}
      relativePath={props.variables.relativePath}
    />
  );
}
