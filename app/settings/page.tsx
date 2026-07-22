"use client";

import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Toggle from "@/components/ui/Toggle";
import { useSettingsStore } from "@/lib/store/useSettingsStore";
import { useHydrated } from "@/lib/hooks/useHydrated";

export default function SettingsPage() {
  const hydrated = useHydrated(useSettingsStore);
  const reducedMotionOverride = useSettingsStore(
    (state) => state.reducedMotionOverride,
  );
  const setReducedMotionOverride = useSettingsStore(
    (state) => state.setReducedMotionOverride,
  );

  return (
    <>
      <PageHeader
        title="Settings"
        description="Saved on this device only — nothing leaves your phone."
      />
      <div className="px-4">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">
                Reduce motion
              </p>
              <p className="mt-0.5 text-sm text-foreground-muted">
                Turns off transitions and animations everywhere in the app,
                regardless of your device setting.
              </p>
            </div>
            {hydrated ? (
              <Toggle
                checked={reducedMotionOverride}
                onChange={setReducedMotionOverride}
                label="Reduce motion"
              />
            ) : (
              <div
                aria-hidden="true"
                className="h-7 w-12 shrink-0 rounded-full bg-surface-raised"
              />
            )}
          </div>
        </Card>
      </div>
    </>
  );
}
