// hooks/use-plan-access.js
export function usePlanAccess() {
  // Force everything as unlocked
  const isPro = true;
  const isFree = false;

  // All tools available
  const planAccess = {
    resize: true,
    crop: true,
    adjust: true,
    text: true,
    background: true,     // unlocked
    ai_extender: true,    // unlocked
    ai_edit: true,        // unlocked
  };

  const hasAccess = (toolId) => {
    return planAccess[toolId] === true;
  };

  const getRestrictedTools = () => {
    return []; // No tools are restricted
  };

  const canCreateProject = (currentProjectCount) => {
    return true; // No project limit
  };

  const canExport = (currentExportsThisMonth) => {
    return true; // No export limit
  };

  return {
    userPlan: "pro", // Always show as pro
    isPro,
    isFree,
    hasAccess,
    planAccess,
    getRestrictedTools,
    canCreateProject,
    canExport,
  };
}
