import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Accordion } from "@/components/ui/Accordion";

const items = [
  { id: "a", index: "01", title: "Development", summary: "Code", content: <p>Dev details</p> },
  { id: "b", index: "02", title: "Creative", summary: "Video", content: <p>Creative details</p> },
];

afterEach(cleanup);

describe("Accordion", () => {
  it("opens one row at a time and exposes state to assistive tech", () => {
    render(<Accordion items={items} />);
    const [a, b] = screen.getAllByRole("button");
    expect(a.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(a);
    expect(a.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("region").textContent).toContain("Dev details");
    expect(screen.getByRole("region").getAttribute("aria-labelledby")).toBe(a.id);

    fireEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(a.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes an open row when clicked again", () => {
    render(<Accordion items={items} />);
    const [a] = screen.getAllByRole("button");
    fireEvent.click(a);
    fireEvent.click(a);
    expect(a.getAttribute("aria-expanded")).toBe("false");
  });
});
