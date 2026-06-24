import { type ReactNode, useMemo } from "react";
import { Accordion } from "@/components/composite/accordion";
import { useExpandedPhases } from "@/features/planning/hooks/phase";

type PhaseDetailAccordionProps = {
  phases: { id: string }[];
  children: ReactNode;
};

export function PhaseDetailAccordion({
  phases,
  children,
}: PhaseDetailAccordionProps) {
  const phaseIds = useMemo(() => phases.map((p) => p.id), [phases]);

  const { expandedPhases, setExpandedPhases } = useExpandedPhases(phaseIds);

  return (
    <Accordion
      allowMultiple
      openItems={expandedPhases}
      onOpenChange={setExpandedPhases}
    >
      {children}
    </Accordion>
  );
}
