import { Card } from "@/components/Card";

export default function Loading() {
  return (
    <Card>
      <p className="label-kicker" role="status">Loading league content…</p>
      <div className="loading-rule mt-6" aria-hidden="true" />
      <div className="loading-rule mt-4 max-w-xl" aria-hidden="true" />
      <div className="loading-rule mt-4 max-w-sm" aria-hidden="true" />
    </Card>
  );
}
