import { thinkingIndicatorDefinition } from "./thinking-indicator";

export const componentRegistry = {
  "thinking-indicator": thinkingIndicatorDefinition,
} as const;

export type ComponentId = keyof typeof componentRegistry;

export type RegisteredComponent =
  (typeof componentRegistry)[ComponentId];

export function isComponentId(
  value: string,
): value is ComponentId {
  return value in componentRegistry;
}

export function getComponentDefinition(
  componentId: ComponentId,
) {
  return componentRegistry[componentId];
}

export function getComponentDefinitions(): RegisteredComponent[] {
  return Object.values(componentRegistry) as RegisteredComponent[];
}

export type ComponentDefinition =
  ReturnType<typeof getComponentDefinition>;

export type ComponentDefinitions =
  ReturnType<typeof getComponentDefinitions>;