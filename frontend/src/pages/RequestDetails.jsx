import { ArrowLeft } from "lucide-react";
import ActivityTimeline from "../components/ActivityTimeline";
import RequestActionsPanel from "../components/RequestActionsPanel";
import { StatusBadge, UrgencyBadge } from "../components/StatusBadge";
import { formatDate } from "../utils/format";

function Card({ title, children, className = "" }) {
  return (
    <section className={`rounded-md border border-ink/10 bg-white p-5 sm:p-6 ${className}`}>
      <h2 className="mb-4 font-serif text-lg text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wider text-ink/60">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  );
}

const NotAssigned = () => <span className="italic text-ink/50">Not yet assigned</span>;

function RequestDetails({
  request,
  staff,
  backLabel,
  onBack,
  onAcknowledge,
  onAssignDepartment,
  onAssignStaff,
  onUpdateStatus,
}) {
  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to {backLabel}
      </button>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start">
        <div className="space-y-6">
          <header className="rounded-md border border-ink/10 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-medium tabular-nums text-ink/70">{request.id}</span>
              <UrgencyBadge urgency={request.urgency} />
              <StatusBadge status={request.status} />
              {!request.acknowledged && (
                <span className="text-xs font-medium text-clay">Awaiting acknowledgement</span>
              )}
            </div>
            <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
              {request.subject}
            </h2>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-5 sm:grid-cols-3">
              <Field label="Request ID">{request.id}</Field>
              <Field label="Category">{request.category}</Field>
              <Field label="Submitted">{formatDate(request.submittedAt)}</Field>
              <Field label="Recommended department">{request.recommendedDepartment}</Field>
              <Field label="Assigned department">{request.assignedDepartment ?? <NotAssigned />}</Field>
              <Field label="Assigned staff">{request.assignedStaff ?? <NotAssigned />}</Field>
            </dl>
          </header>

          <Card title="Concern">
            <p className="whitespace-pre-line text-[0.95rem] leading-relaxed text-ink/85">{request.description}</p>
          </Card>

          <Card title="Student information">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <Field label="Name">{request.studentName}</Field>
              <Field label="Student ID">{request.studentId}</Field>
              <Field label="Email">
                <a href={`mailto:${request.studentEmail}`} className="text-forest underline-offset-2 hover:underline">
                  {request.studentEmail}
                </a>
              </Field>
              <Field label="Programme">{request.program}</Field>
            </dl>
          </Card>

          <Card title="Activity timeline">
            <ActivityTimeline events={request.timeline} />
          </Card>
        </div>

        <RequestActionsPanel
          request={request}
          currentStaffName={staff.name}
          onAcknowledge={onAcknowledge}
          onAssignDepartment={onAssignDepartment}
          onAssignStaff={onAssignStaff}
          onUpdateStatus={onUpdateStatus}
        />
      </div>
    </div>
  );
}

export default RequestDetails;
