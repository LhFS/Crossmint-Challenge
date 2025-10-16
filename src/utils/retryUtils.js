export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const withRetry = async (fn, maxRetries = 5, baseDelay = 800) => {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (err) {
            const status = err?.response?.status;
            const reason =
                err.message;

            if (status === 429 || status >= 500) {
                const delay = baseDelay * attempt;
                console.warn(
                    `Attempt ${attempt}/${maxRetries} failed (${status} ${reason}). Retrying in ${delay}ms...`
                );
                await sleep(delay);
            } else {
                console.error(`Non-retryable error: ${reason}`);
                throw err;
            }
        }
    }
    throw new Error(`Failed after ${maxRetries} retries`);
};
