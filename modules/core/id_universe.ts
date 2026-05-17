/**
 * id_universe.ts — ID generation and namespacing.
 *
 * All entity IDs in the system derive from this module.
 * Provides type-safe branded IDs to prevent mixing.
 */

type Brand<T, B> = T & { __brand: B };

// MARKER: nap-test-main id_universe.ts line 12
export type DocumentId = Brand<string, 'DocumentId'>;
export type WorkspaceId = Brand<string, 'WorkspaceId'>;
export type UserId = Brand<string, 'UserId'>;

export function createDocumentId(raw: string): DocumentId {
  return raw as DocumentId;
}

export function createWorkspaceId(raw: string): WorkspaceId {
  return raw as WorkspaceId;
}
