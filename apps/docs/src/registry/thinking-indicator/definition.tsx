import { defineComponent } from "../../features/playground/types/playground";

import { ThinkingIndicatorDemo } from "./thinking-indicator-demo";

export type ThinkingIndicatorConfig = {
  simulate: boolean;
  status: "thinking" | "searching" | "comparing" | "done";
  answer: string;
  variant: "full" | "inline";
  size: number;
  color: string;
  accentColor: string;
  interactive: boolean;
};

export const thinkingIndicatorDefinition =
  defineComponent<ThinkingIndicatorConfig>({
    id: "thinking-indicator",

    name: "Thinking Indicator",

    description:
      "A thousand points that show an AI at work: a knot while it thinks and searches, a crystal while it compares, the first words of the answer when it is done.",

    version: "0.1.0",

    category: "ai",

    tags: ["ai", "loading", "thinking", "agent", "status", "canvas"],

    exportName: "ThinkingIndicator",

    props: [
      {
        name: "status",
        type: '"thinking" | "searching" | "comparing" | "done"',
        defaultValue: '"thinking"',
        description:
          "What the AI is doing. Each change sends the points to a new figure; searching loosens it, comparing tightens it.",
      },
      {
        name: "label",
        type: "string",
        description:
          "The current step in words. Announced politely to screen readers and never shown: the component is only the figure.",
      },
      {
        name: "answer",
        type: "string",
        defaultValue: '""',
        description:
          "First words of the answer. When status is done the points write them; without it they gather into one point.",
      },
      {
        name: "variant",
        type: '"full" | "inline"',
        defaultValue: '"full"',
        description:
          "full is the centerpiece; inline is a 28px figure to place beside your own text, in chats and buttons.",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "320",
        description: "Figure size in px (full variant only).",
      },
      {
        name: "color",
        type: "string",
        defaultValue: '"#ffd6aa"',
        description:
          "Color of the points (hex). Light colors glow on dark surfaces; on light surfaces use a darker one, like #c8641a.",
      },
      {
        name: "accentColor",
        type: "string",
        defaultValue: '"#ffaf55"',
        description:
          "Color of points lit by activity: travelling pulses and paired flashes (hex).",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "true",
        description:
          "The pointer pushes nearby points away with a small ripple. The figure itself never tilts.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra class for the root element.",
      },
    ],

    defaultConfig: {
      simulate: true,
      status: "thinking",
      answer: "CSS first",
      variant: "full",
      size: 320,
      // The site is light, so the preview starts with the colors for light
      // surfaces; the component defaults are the ones for dark surfaces.
      color: "#c8641a",
      accentColor: "#a84a00",
      interactive: true,
    },

    controls: [
      {
        key: "simulate",
        label: "Simulate a request",
        type: "toggle",
      },
      {
        key: "status",
        label: "Status (when not simulating)",
        type: "select",
        options: [
          { label: "Thinking", value: "thinking" },
          { label: "Searching", value: "searching" },
          { label: "Comparing", value: "comparing" },
          { label: "Done", value: "done" },
        ],
      },
      {
        key: "variant",
        label: "Variant",
        type: "select",
        options: [
          { label: "Full", value: "full" },
          { label: "Inline", value: "inline" },
        ],
      },
      {
        key: "size",
        label: "Size",
        type: "range",
        min: 160,
        max: 480,
        step: 8,
        suffix: "px",
      },
      {
        key: "color",
        label: "Color",
        type: "color",
      },
      {
        key: "accentColor",
        label: "Accent color",
        type: "color",
      },
      {
        key: "interactive",
        label: "Pointer ripple",
        type: "toggle",
      },
    ],

    render: (config) => <ThinkingIndicatorDemo {...config} />,

    generateCode: (config) => {
      return `<ThinkingIndicator
  status="${config.status}"
  label="Searching 4 sources"
  answer="${config.answer}"
  variant="${config.variant}"
  size={${config.size}}
  color="${config.color}"
  accentColor="${config.accentColor}"
  interactive={${config.interactive}}
/>`;
    },
  });
