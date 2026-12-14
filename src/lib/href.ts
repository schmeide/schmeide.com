import type { PlanId } from "./plans";

export type AnchorHref = `#${string}`;

export type AppHref = `https://${string}`;

export const GO_CONTRACT = {
  path: "/go",
  params: { plan: "plan", intent: "intent", idea: "idea" },
  intents: ["describe", "pricing", "sign-in"],
  ideaMaxLength: 2000,
} as const;

export type GoIntent = (typeof GO_CONTRACT.intents)[number];

export type AppRoute =
  | { readonly name: "signIn" }
  | { readonly name: "signUp"; readonly plan?: PlanId }
  | {
      readonly name: "go";
      readonly plan?: PlanId;
      readonly intent?: GoIntent;
      readonly idea?: string;
    };

const APP_PATHS = {
  signIn: "/sign-in",
  signUp: "/sign-up",
} as const satisfies Record<Exclude<AppRoute["name"], "go">, string>;

export const isAnchorHref = (href: string): href is AnchorHref =>
  href.startsWith("#");

export const isExternalHref = (href: string): boolean =>
  /^https?:\/\//.test(href);

export const isPlainHref = (href: string): boolean =>
  isAnchorHref(href) || isExternalHref(href);

export const toHomeHref = (href: string): string =>
  isAnchorHref(href) ? `/${href}` : href;

const goHref = (
  appUrl: AppHref,
  route: Extract<AppRoute, { readonly name: "go" }>,
): AppHref => {
  const params = new URLSearchParams();
  if (route.plan !== undefined) {
    params.set(GO_CONTRACT.params.plan, route.plan);
  }
  if (route.intent !== undefined) {
    params.set(GO_CONTRACT.params.intent, route.intent);
  }
  const query = params.toString();
  const trimmedIdea = route.idea?.trim() ?? "";
  const fragment =
    trimmedIdea !== "" && trimmedIdea.length <= GO_CONTRACT.ideaMaxLength
      ? `#${new URLSearchParams({ [GO_CONTRACT.params.idea]: trimmedIdea })}`
      : "";
  return `${appUrl}${GO_CONTRACT.path}${query ? `?${query}` : ""}${fragment}`;
};

export const appHref = (appUrl: AppHref, route: AppRoute): AppHref => {
  if (route.name === "go") {
    return goHref(appUrl, route);
  }
  const query =
    route.name === "signUp" && route.plan !== undefined
      ? `?${new URLSearchParams({ plan: route.plan })}`
      : "";
  return `${appUrl}${APP_PATHS[route.name]}${query}`;
};
