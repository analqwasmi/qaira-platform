export type LabResult = { score: number; data: Record<string, unknown> };
export type LabProps = { onComplete?: (r: LabResult) => void };
