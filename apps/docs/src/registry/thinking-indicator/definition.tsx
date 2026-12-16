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
  showElapsed: boolean;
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
          "The current step in words, announced politely to screen readers.",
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
          "full is the centerpiece; inline is a 28px figure beside the label, for chats and buttons.",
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
        description: "Color of the points (hex).",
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
        name: "showElapsed",
        type: "boolean",
        defaultValue: "true",
        description: "Show the seconds elapsed once the wait passes 10 s.",
      },
      {
        name: "onStop",
        type: "() => void",
        description:
          "When set, a stop button appears after 30 s with no answer.",
      },
      {
        name: "stopLabel",
        type: "string",
        defaultValue: '"Stop"',
        description: "Text of the stop button.",
      },
      {
        name: "slowLabel",
        type: "string",
        defaultValue: '"Taking longer than usual"',
        description: "Note shown after 30 s (full variant).",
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
      color: "#ffd6aa",
      accentColor: "#ffaf55",
      interactive: true,
      showElapsed: true,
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
      {
        key: "showElapsed",
        label: "Show elapsed time",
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
  showElapsed={${config.showElapsed}}
  onStop={() => controller.abort()}
/>`;
    },
  });
