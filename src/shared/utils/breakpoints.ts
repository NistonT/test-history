import { BREAK_POINTS } from "@Shared/config/breakpoints";
import { BreakpointsFlags, BreakpointsState } from "@Shared/types/breakpoints";

export const getBreakpoints = () =>
    Object.entries(BREAK_POINTS).reduce((acc, [key, value]) => {
        acc[`is${key[0].toUpperCase()}${key.slice(1)}` as BreakpointsFlags] = innerWidth >= value;

        return acc;
    }, {} as BreakpointsState);
