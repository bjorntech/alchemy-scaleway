import { describe, expect, test } from "bun:test";
import * as Data from "effect/Data";
import * as Cause from "effect/Cause";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import { normalizeProviderError, providerCallback, ScalewayError } from "../src/Errors.ts";

class ExistingProviderError extends Data.TaggedError("ExistingProviderError")<{
  message: string;
}> {}

describe("provider lifecycle error normalization", () => {
  test("normalizes plain errors at the provider callback boundary", async () => {
    const callback = providerCallback("test.operation", () =>
      Effect.fail(Object.assign(new Error("boom"), { statusCode: 503, code: "busy" })),
    );
    const error = await Effect.runPromise(Effect.flip(callback()));

    expect(error).toBeInstanceOf(ScalewayError);
    if (!(error instanceof ScalewayError)) return;
    expect(error.message).toBe("boom");
    expect(error.operation).toBe("test.operation");
    expect(error.statusCode).toBe(503);
    expect(error.code).toBe("busy");
    expect(error.retryable).toBe(true);
    expect(error.cause).toBeInstanceOf(Error);
  });

  test("normalizes unknown failures without discarding their text", () => {
    const error = normalizeProviderError("unknown failure", "test.operation");

    expect(error).toBeInstanceOf(ScalewayError);
    if (!(error instanceof ScalewayError)) return;
    expect(error.message).toBe("unknown failure");
    expect(error.cause).toBe("unknown failure");
  });

  test("preserves existing tagged errors and ScalewayError identity", () => {
    const tagged = new ExistingProviderError({ message: "tagged" });
    const scaleway = new ScalewayError({
      message: "already normalized",
      operation: "test.operation",
      cause: tagged,
    });

    expect(normalizeProviderError(tagged, "ignored")).toBe(tagged);
    expect(normalizeProviderError(scaleway, "ignored")).toBe(scaleway);
  });

  test("does not turn defects into typed failures", async () => {
    const exit = await Effect.runPromiseExit(
      providerCallback("test.operation", () => Effect.die("defect"))(),
    );

    expect(Exit.isFailure(exit)).toBe(true);
    if (!Exit.isFailure(exit)) return;
    expect(exit.cause.reasons.some(Cause.isDieReason)).toBe(true);
  });

  test("does not turn interruption into a typed failure", async () => {
    const exit = await Effect.runPromiseExit(
      providerCallback("test.operation", () => Effect.interrupt)(),
    );

    expect(Exit.isFailure(exit)).toBe(true);
    if (!Exit.isFailure(exit)) return;
    expect(exit.cause.reasons.some(Cause.isInterruptReason)).toBe(true);
  });
});
