import type {
  HistoryRow,
  InspectionCase,
  InspectionJobStatus,
  InspectionJobSubmission,
  PartModuleRecord,
  SelectedUploadFile,
} from '../types/inspection';
import { DEMO_PART_FIXTURES } from '../mocks/partsFixtures';
import {
  DEMO_HISTORY_ROWS,
  DEMO_INSPECTION_CASES,
} from '../mocks/inspectionFixtures';

export interface CreatePartModuleInput {
  name: string;
  code: string;
  revision: string;
  description: string;
  partType: PartModuleRecord['partType'];
  material: string;
  dxfFile: SelectedUploadFile | null;
  stepFile: SelectedUploadFile | null;
  referenceImage: SelectedUploadFile | null;
  outerDiameterOrSizeMm: number | null;
  defaultTolMm: number | null;
}

/**
 * Backend integration boundary.
 * Replace MockInspectionProvider with an Axios/HTTP implementation
 * targeting the Python inspection backend without modifying UI pages.
 */
export interface IInspectionProvider {
  readonly modeLabel: 'demo-mock' | 'backend-api';
  listParts(): Promise<PartModuleRecord[]>;
  createPart(input: CreatePartModuleInput): Promise<PartModuleRecord>;
  listHistory(): Promise<HistoryRow[]>;
  listCases(): Promise<Record<string, InspectionCase>>;
  getCaseById(caseId: string): Promise<InspectionCase | null>;
  prepareInspectionJob(
    submission: InspectionJobSubmission,
  ): Promise<InspectionJobStatus>;
}

export class MockInspectionProvider implements IInspectionProvider {
  readonly modeLabel = 'demo-mock' as const;

  async listParts(): Promise<PartModuleRecord[]> {
    return DEMO_PART_FIXTURES.map((item) => ({ ...item }));
  }

  async createPart(input: CreatePartModuleInput): Promise<PartModuleRecord> {
    const cleanName = input.name.trim();
    if (!cleanName) {
      throw new Error('Part Name is required before saving a module.');
    }

    return {
      id: `part-local-${Date.now()}`,
      code: input.code.trim() ? input.code.trim().toUpperCase() : `PART-${Date.now().toString().slice(-4)}`,
      name: cleanName,
      revision: input.revision.trim() || 'Rev A',
      description: input.description.trim(),
      partType: input.partType,
      material: input.material.trim() || 'User-supplied CAD metadata',
      dxfFile: input.dxfFile,
      stepFile: input.stepFile,
      referenceImage: input.referenceImage,
      addedDate: new Date().toISOString().slice(0, 10),
      outerDiameterOrSizeMm: input.outerDiameterOrSizeMm,
      defaultTolMm: input.defaultTolMm,
      previewVariant:
        input.partType === 'round'
          ? 'flange'
          : input.partType === 'rectangular'
            ? 'bracket'
            : 'plate',
      processingState: 'local-unparsed',
      isDemoData: true,
    };
  }

  async listHistory(): Promise<HistoryRow[]> {
    return DEMO_HISTORY_ROWS.map((row) => ({ ...row }));
  }

  async listCases(): Promise<Record<string, InspectionCase>> {
    return { ...DEMO_INSPECTION_CASES };
  }

  async getCaseById(caseId: string): Promise<InspectionCase | null> {
    return DEMO_INSPECTION_CASES[caseId] ?? null;
  }

  async prepareInspectionJob(
    submission: InspectionJobSubmission,
  ): Promise<InspectionJobStatus> {
    const targetId =
      submission.mode === 'drawing-free'
        ? 'INSP-2026-0839'
        : submission.demoScenarioCaseId || 'INSP-2026-0842';

    return {
      jobId: `job-demo-${Date.now()}`,
      state: 'success',
      stageLabel: 'Demo fixture payload ready (no backend execution)',
      progressPct: null,
      errorMessage: null,
      resultCaseId: targetId,
    };
  }
}

export const defaultInspectionProvider: IInspectionProvider =
  new MockInspectionProvider();

/*
 * FUTURE BACKEND INTEGRATION ADAPTER TEMPLATE (AXIOS):
 *
 * When connecting to the existing Python inspection backend:
 * 1. Implement `AxiosInspectionProvider implements IInspectionProvider` in a dedicated client module.
 * 2. Use `FormData` to send `partImage.file`, `dxfFile.file`, and `stepFile.file` to `/api/...`.
 * 3. Swap `defaultInspectionProvider` in AppContext without changing page components.
 */
