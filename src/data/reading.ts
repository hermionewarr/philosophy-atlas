import { analyticReading } from "./reading/analytic.ts"
import { ancientReading } from "./reading/ancient.ts"
import { continentalReading } from "./reading/continental.ts"
import { criticalPragmatismReading } from "./reading/critical-pragmatism.ts"
import { earlyModernReading } from "./reading/early-modern.ts"
import { easternReading } from "./reading/eastern.ts"
import { existentialismStructuralismReading } from "./reading/existentialism-structuralism.ts"
import { medievalReading } from "./reading/medieval.ts"
import type { ReadingPath } from "./types.ts"

export const readingPaths: Record<string, ReadingPath> = {
  ...ancientReading,
  ...medievalReading,
  ...earlyModernReading,
  ...continentalReading,
  ...existentialismStructuralismReading,
  ...criticalPragmatismReading,
  ...analyticReading,
  ...easternReading,
}
