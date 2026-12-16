import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  POINT_COUNT,
  createCrystal,
  createKnot,
  parseHexColor,
} from "./figures";
import { ThinkingIndicator } from "./thinking-indicator";

beforeEach(() => {
  // jsdom has no 2D canvas; the indicator must render without one.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("ThinkingIndicator", () => {
  it("maps props to data attributes and CSS variables", () => {
    const { container } = render(
      <ThinkingIndicator
        status="searching"
        variant="full"
        size={240}
        color="#aabbcc"
        accentColor="#ff0000"
      />,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveAttribute("data-status", "searching");
    expect(root).toHaveAttribute("data-variant", "full");
    expect(root).toHaveAttribute("aria-busy", "true");
    expect(root.style.getPropertyValue("--thinking-size")).toBe("240px");
    expect(root.style.getPropertyValue("--thinking-color")).toBe("#aabbcc");
    expect(root.style.getPropertyValue("--thinking-accent")).toBe("#ff0000");
  });

  it("uses a 28px figure inline", () => {
    const { container } = render(
      <ThinkingIndicator variant="inline" size={400} />,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root.style.getPropertyValue("--thinking-size")).toBe("28px");
  });

  it("announces the label and marks the figure as emission", () => {
    const { container } = render(
      <ThinkingIndicator label="Searching 4 sources" />,
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Searching 4 sources",
    );
    expect(container.querySelector("canvas")).toHaveAttribute(
      "data-calarys-material",
      "emission",
    );
  });

  it("is no longer busy when done", () => {
    const { container } = render(<ThinkingIndicator status="done" />);

    expect(container.firstElementChild).toHaveAttribute("aria-busy", "false");
  });

  it("shows the elapsed time after 10 s and offers to stop after 30 s", () => {
    vi.useFakeTimers();

    const onStop = vi.fn();

    render(<ThinkingIndicator onStop={onStop} />);

    expect(screen.queryByText(/\d+ s/)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(11_000);
    });

    expect(screen.getByText("11 s")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(20_000);
    });

    expect(screen.getByText("Taking longer than usual")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Stop" }));

    expect(onStop).toHaveBeenCalledOnce();
  });

  it("hides the elapsed time when showElapsed is false", () => {
    vi.useFakeTimers();

    render(<ThinkingIndicator showElapsed={false} />);

    act(() => {
      vi.advanceTimersByTime(12_000);
    });

    expect(screen.queryByText("12 s")).not.toBeInTheDocument();
  });
});

describe("figures", () => {
  it("builds every figure with the same number of points", () => {
    expect(createKnot()).toHaveLength(POINT_COUNT);
    expect(createCrystal()).toHaveLength(POINT_COUNT);
  });

  it("parses hex colors and falls back otherwise", () => {
    expect(parseHexColor("#ffaf55", [0, 0, 0])).toEqual([255, 175, 85]);
    expect(parseHexColor("#fff", [0, 0, 0])).toEqual([255, 255, 255]);
    expect(parseHexColor("tomato", [1, 2, 3])).toEqual([1, 2, 3]);
  });
});
