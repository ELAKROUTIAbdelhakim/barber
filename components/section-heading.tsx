import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-5",
        align === "center" && "mx-auto max-w-3xl text-center",
      )}
    >
      <Badge variant="outline" className="text-primary">
        {eyebrow}
      </Badge>
      <div className="space-y-4">
        <h2 className="text-balance text-4xl leading-none font-semibold text-foreground md:text-6xl">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-8 md:text-lg">{description}</p>
      </div>
    </div>
  );
}
