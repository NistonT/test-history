import { BREAK_POINTS } from "@Shared/config/breakpoints";

export type BreakpointsFlags = `is${Capitalize<keyof typeof BREAK_POINTS>}`;

export type BreakpointsState = Record<BreakpointsFlags, boolean>;
