import { AnalyticsLink } from "@/components/analytics-link";
import { plan, planWaitlistHref } from "@/lib/site";

type PlanButtonProps = {
  className: string;
  eventLocation: string;
};

export function PlanButton({ className, eventLocation }: PlanButtonProps) {
  return (
    <AnalyticsLink
      className={className}
      href={plan.checkoutUrl ?? planWaitlistHref}
      eventName={plan.checkoutUrl ? "checkout_started" : "waitlist_email_opened"}
      eventLocation={eventLocation}
    >
      {plan.checkoutUrl ? "Get the plan" : "Email me when it opens"}{" "}
      <span aria-hidden="true">↗</span>
    </AnalyticsLink>
  );
}
