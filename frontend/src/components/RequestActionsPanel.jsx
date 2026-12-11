import { Check, Building2, UserCheck } from "lucide-react";
import { useState } from "react";
import { DEPARTMENTS, STAFF_MEMBERS, STATUSES } from "../data/referenceData";
import { formatDateTime } from "../utils/format";
import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";
import SelectField from "./SelectField";
import { StatusBadge } from "./StatusBadge";

function PanelSection({ title, children }) {
  return (
    <section className="border-t border-ink/10 pt-5">
      <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-ink/65">{title}</h3>
      {children}
    </section>
  );
}

/**
 * The "Manage request" sidebar. It keeps unsaved dropdown choices in local
 * state and only calls the parent handlers when the person confirms.
 */
function RequestActionsPanel({
  request,
  currentStaffName,
  onAcknowledge,
  onAssignDepartment,
  onAssignStaff,
  onUpdateStatus,
}) {
  const [departmentDraft, setDepartmentDraft] = useState(request.assignedDepartment ?? "");
  const [staffDraft, setStaffDraft] = useState(request.assignedStaff ?? "");
  const [statusDraft, setStatusDraft] = useState(request.status);
  const [pendingStatus, setPendingStatus] = useState(null);

  const acknowledgement = request.timeline.find((event) => event.type === "acknowledged");

  const staffOptions = STAFF_MEMBERS.some((member) => member.name === currentStaffName)
    ? STAFF_MEMBERS
    : [...STAFF_MEMBERS, { id: "CURRENT", name: currentStaffName, department: "Support Team" }];

  const confirmationText = pendingStatus
    ? `${request.id} will move from “${request.status}” to “${pendingStatus}”. ${
        pendingStatus === "Resolved" ? "The student’s concern will be marked as resolved. " : ""
      }This change will be recorded in the activity history.`
    : "";

  const handleConfirmStatus = () => {
    onUpdateStatus(pendingStatus);
    setPendingStatus(null);
  };

  return (
    <aside
      aria-label="Manage request"
      className="space-y-5 rounded-md border border-ink/10 bg-white p-5 lg:sticky lg:top-28"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-lg text-ink">Manage request</h2>
        <StatusBadge status={request.status} />
      </div>

      <PanelSection title="Acknowledgement">
        {request.acknowledged ? (
          <div className="flex items-start gap-2.5 rounded-md bg-sage/25 p-3 text-sm text-sage-dark">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Acknowledged
              {acknowledgement && (
                <span className="block text-xs text-sage-dark/80">
                  {acknowledgement.actor} · {formatDateTime(acknowledgement.timestamp)}
                </span>
              )}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-sm text-ink/70">Let the student know their concern has been seen.</p>
            <Button className="w-full" icon={Check} onClick={onAcknowledge}>
              Acknowledge request
            </Button>
          </>
        )}
      </PanelSection>

      <PanelSection title="Department">
        <p className="mb-3 text-sm text-ink/70">
          Recommended: <span className="font-medium text-ink">{request.recommendedDepartment}</span>
          {departmentDraft !== request.recommendedDepartment && (
            <button
              type="button"
              onClick={() => setDepartmentDraft(request.recommendedDepartment)}
              className="ml-2 text-forest underline-offset-2 hover:underline"
            >
              Use this
            </button>
          )}
        </p>
        <SelectField
          id="assign-department"
          label="Assign department"
          hideLabel
          value={departmentDraft}
          onChange={setDepartmentDraft}
          options={DEPARTMENTS}
          placeholder="Choose a department"
        />
        <Button
          variant="secondary"
          icon={Building2}
          className="mt-3 w-full"
          disabled={!departmentDraft || departmentDraft === request.assignedDepartment}
          onClick={() => onAssignDepartment(departmentDraft)}
        >
          Assign department
        </Button>
      </PanelSection>

      <PanelSection title="Staff member">
        <SelectField
          id="assign-staff"
          label="Assign staff member"
          hideLabel
          value={staffDraft}
          onChange={setStaffDraft}
          options={staffOptions.map((member) => ({
            value: member.name,
            label: `${member.name} — ${member.department}`,
          }))}
          placeholder="Choose a staff member"
        />
        <button
          type="button"
          onClick={() => setStaffDraft(currentStaffName)}
          className="mt-2 text-xs text-forest underline-offset-2 hover:underline"
        >
          Assign to me
        </button>
        <Button
          variant="secondary"
          icon={UserCheck}
          className="mt-3 w-full"
          disabled={!staffDraft || staffDraft === request.assignedStaff}
          onClick={() => onAssignStaff(staffDraft)}
        >
          Assign staff member
        </Button>
      </PanelSection>

      <PanelSection title="Status">
        <SelectField
          id="update-status"
          label="Update status"
          hideLabel
          value={statusDraft}
          onChange={setStatusDraft}
          options={STATUSES}
        />
        <Button
          className="mt-3 w-full"
          disabled={statusDraft === request.status}
          onClick={() => setPendingStatus(statusDraft)}
        >
          Update status
        </Button>
      </PanelSection>

      <ConfirmDialog
        open={Boolean(pendingStatus)}
        title={`Change status to ${pendingStatus}?`}
        description={confirmationText}
        confirmLabel={pendingStatus === "Resolved" ? "Mark as resolved" : "Confirm change"}
        onConfirm={handleConfirmStatus}
        onCancel={() => {
          setPendingStatus(null);
          setStatusDraft(request.status);
        }}
      />
    </aside>
  );
}

export default RequestActionsPanel;
