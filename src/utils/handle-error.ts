/**
 * Handles errors by either throwing them for further processing or notifying the user.
 * This function can be extended to display user-friendly error messages, e.g., via a toast notification.
 *
 * @param error - The error object to handle.
 * @throws {Error} Re-throws the provided error for upstream handling.
 */
export function handleError({ error }: { error: Error }) {
  throw error;
}
