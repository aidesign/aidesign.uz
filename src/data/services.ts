import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import type { ServiceDefinition } from "./services-types";

export type {
  FaqItem,
  ServiceComparisonRow,
  ServiceDefinition,
  ServiceDeliverable,
  ServiceLocaleCopy,
  ServiceProcessStep,
} from "./services-types";

export const SERVICES_DATA: ServiceDefinition[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
];

export const VALID_SERVICE_SLUGS = new Set(SERVICES_DATA.map((s) => s.slug));
