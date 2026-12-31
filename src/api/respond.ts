const DELAY_MS = 250;

/** Stands in for a network call: answers after a short delay, or fails if `answer` throws. */
export async function respond<T>(answer: () => T, delay = DELAY_MS): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delay));
  return answer();
}
