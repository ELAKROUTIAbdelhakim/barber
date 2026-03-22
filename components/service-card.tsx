import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/site-data";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <Card className="group h-full rounded-[30px]">
      <CardHeader className="space-y-6">
        <div className="flex items-center justify-between">
          <Badge variant="outline">{service.accent}</Badge>
          <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            {service.duration}
          </span>
        </div>
        <div className="space-y-3">
          <CardTitle className="text-3xl">{service.name}</CardTitle>
          <p className="text-sm leading-7">{service.description}</p>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            À partir de
          </p>
          <p className="font-serif text-4xl text-foreground">
            {formatPrice(service.price)}
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href={`/reservation?service=${service.slug}`}>
            Réserver
            <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
