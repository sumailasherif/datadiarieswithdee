export interface AttachedFileMeta {
  name: string;
  sizeLabel: string;
  uploadedAt: string;
}

export interface ProjectMilestonePanelProps {
  title: string;
  weight: number;
  windowStatus: string;
  isClosed?: boolean;
  mandatoryDone: number;
  mandatoryTotal: number;
  finalScorePercent: number | null;
  attachedFile?: AttachedFileMeta | null;
  onAttachFile?: (file: File) => void;
  onRemoveFile?: () => void;
  onDryRunReview?: () => void;
  onViewResults?: () => void;
}

export function ProjectMilestonePanel({
  title,
  weight,
  windowStatus,
  isClosed = false,
  mandatoryDone,
  mandatoryTotal,
  finalScorePercent,
  attachedFile,
  onAttachFile,
  onRemoveFile,
  onDryRunReview,
  onViewResults,
}: ProjectMilestonePanelProps) {
  return (
    <section className="lms-milestone-stack" aria-label="Project milestone summary and submission">
      <div className="lms-project-meta-strip">
        <span className="lms-weight-badge lms-tabular">Weight: {weight}</span>
        <span className="lms-window-status">
          {windowStatus}
          {isClosed && <span className="lms-closed-pill">Closed</span>}
        </span>
      </div>

      <div className="lms-nutshell-card">
        <div className="lms-nutshell-head">In a nutshell…</div>
        <div className="lms-nutshell-grid lms-tabular">
          <div className="lms-nutshell-metric">
            <span className="lms-nutshell-label">Mandatory</span>
            <strong className="lms-nutshell-value">
              {mandatoryDone}/{mandatoryTotal} mandatory
            </strong>
          </div>
          <div className="lms-nutshell-metric">
            <span className="lms-nutshell-label">Final score</span>
            <strong className="lms-nutshell-value lms-nutshell-score">
              {finalScorePercent !== null ? `${finalScorePercent}%` : "Pending"}
            </strong>
          </div>
        </div>
      </div>

      <div className="lms-milestone-banner">
        <div className="lms-milestone-banner-inner">
          <span className="lms-milestone-pill">Milestone</span>
          <strong className="lms-milestone-banner-title">{title}</strong>
          <span className="lms-milestone-banner-sub">
            Upload your completed deliverable, run a dry-run check, and view instant results.
          </span>
        </div>
      </div>

      <div className="lms-submission-panel">
        <div className="lms-submission-head">
          <strong>Submit Your Deliverable</strong>
          <span className="lms-submission-hint">PDF, XLSX, CSV, or ZIP. Up to 5 MB</span>
        </div>

        {!isClosed && (
          <label className="lms-dropzone">
            <input
              type="file"
              className="lms-dropzone-input"
              accept=".pdf,.xlsx,.csv,.sql,.ipynb,.zip,.doc,.docx"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f && onAttachFile) onAttachFile(f);
              }}
            />
            <span className="lms-dropzone-title">Drop your file here or click to browse</span>
            <span className="lms-dropzone-sub">PDF. Up to 5 MB · Saved locally for review</span>
          </label>
        )}

        {attachedFile && (
          <div className="lms-file-row">
            <div className="lms-file-meta">
              <span className="lms-file-name">{attachedFile.name}</span>
              <span className="lms-file-size lms-tabular">
                {attachedFile.sizeLabel} · Attached {attachedFile.uploadedAt}
              </span>
            </div>
            {!isClosed && onRemoveFile && (
              <button type="button" className="lms-btn lms-btn-sm" onClick={onRemoveFile}>
                Remove
              </button>
            )}
          </div>
        )}

        {isClosed && (
          <div className="lms-closed-notice">
            Submission window closed. Your file is locked for review — you can still inspect Dry-run review or View results.
          </div>
        )}

        <div className="lms-submission-actions">
          <button type="button" className="lms-btn" onClick={onDryRunReview}>
            Dry-run review
          </button>
          <button type="button" className="lms-btn" onClick={onViewResults}>
            View results
          </button>
        </div>
      </div>
    </section>
  );
}
